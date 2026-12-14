// Führt Lernenden-Code isoliert aus (Web Worker bzw. sandboxed iframe) und prüft Übungstests.
// Der Code läuft nie im Kontext der Lern-App selbst.
const Runner = (() => {
  const TIMEOUT_MS = 5000;

  // Wird als Quelltext in Worker bzw. iframe eingebettet -> darf keine äußeren Variablen verwenden.
  async function core(data) {
    const logs = [];

    function tag(v, depth = 0) {
      if (v === undefined) return { $: 'undefined' };
      if (v === null || typeof v === 'boolean' || typeof v === 'string') return v;
      if (typeof v === 'number') {
        if (Number.isNaN(v)) return { $: 'NaN' };
        if (v === Infinity) return { $: 'Infinity' };
        if (v === -Infinity) return { $: '-Infinity' };
        return Object.is(v, -0) ? 0 : v;
      }
      if (typeof v === 'bigint') return { $: 'bigint', v: String(v) };
      if (typeof v === 'symbol') return { $: 'symbol', v: String(v) };
      if (typeof v === 'function') return { $: 'function' };
      if (depth > 8) return { $: 'zu tief verschachtelt' };
      if (v instanceof Date) return { $: 'date', v: Number.isNaN(v.getTime()) ? 'Invalid Date' : v.toISOString() };
      if (v instanceof Error) return { $: 'error', v: `${v.name}: ${v.message}` };
      if (typeof Node !== 'undefined' && v instanceof Node) return { $: 'node', v: v.nodeName.toLowerCase() };
      if (v instanceof Map) return { $: 'map', v: [...v].map((e) => tag(e, depth + 1)) };
      if (v instanceof Set) return { $: 'set', v: [...v].map((e) => tag(e, depth + 1)) };
      if (Array.isArray(v)) return v.map((e) => tag(e, depth + 1));
      const o = {};
      for (const k of Object.keys(v)) o[k] = tag(v[k], depth + 1);
      return o;
    }

    function canon(t) {
      if (Array.isArray(t)) return `[${t.map(canon).join(',')}]`;
      if (t && typeof t === 'object') {
        return `{${Object.keys(t).sort().map((k) => `${JSON.stringify(k)}:${canon(t[k])}`).join(',')}}`;
      }
      return JSON.stringify(t);
    }

    function showTag(t, top) {
      if (typeof t === 'string') return top ? t : `'${t}'`;
      if (Array.isArray(t)) return `[${t.map((e) => showTag(e)).join(', ')}]`;
      if (t && typeof t === 'object') {
        if ('$' in t) {
          if (t.$ === 'date' || t.$ === 'node' || t.$ === 'error' || t.$ === 'symbol' || t.$ === 'bigint') return String(t.v);
          if (t.$ === 'map' || t.$ === 'set') return `${t.$ === 'map' ? 'Map' : 'Set'}(${showTag(t.v)})`;
          return t.$ === 'function' ? '[Function]' : t.$;
        }
        const keys = Object.keys(t);
        return keys.length ? `{ ${keys.map((k) => `${k}: ${showTag(t[k])}`).join(', ')} }` : '{}';
      }
      return String(t);
    }

    const show = (v) => showTag(tag(v), true);
    const push = (type) => (...args) => { logs.push({ type, text: args.map(show).join(' ') }); };
    const fakeConsole = {
      log: push('log'), info: push('log'), debug: push('log'), warn: push('warn'), error: push('error'),
    };

    let pending = 0;
    const timers = new Map();
    const realSetTimeout = setTimeout;
    const realClearTimeout = clearTimeout;
    const trackedSetTimeout = (fn, ms, ...args) => {
      pending++;
      const id = realSetTimeout(() => {
        if (timers.delete(id)) pending--;
        try { if (typeof fn === 'function') fn(...args); } catch (e) { logs.push({ type: 'error', text: `Uncaught ${e}` }); }
      }, ms);
      timers.set(id, true);
      return id;
    };
    const trackedClearTimeout = (id) => {
      if (timers.delete(id)) pending--;
      realClearTimeout(id);
    };

    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    const tests = data.tests || [];
    let fn;
    try {
      fn = new AsyncFunction(
        'console', 'setTimeout', 'clearTimeout', '__tests', '__tag',
        `${data.code}
;const __out = [];
for (const __t of __tests) {
  try { __out.push({ ok: true, value: __tag(await eval(__t.expression)) }); }
  catch (__e) { __out.push({ ok: false, error: String((__e && __e.message) || __e) }); }
}
return __out;`
      );
    } catch (e) {
      return { error: `${e.name}: ${e.message}`, logs, results: [] };
    }

    let raw;
    try {
      raw = await fn(fakeConsole, trackedSetTimeout, trackedClearTimeout, tests, tag);
    } catch (e) {
      return { error: `${e && e.name ? e.name : 'Error'}: ${e && e.message ? e.message : e}`, logs, results: [] };
    }

    await new Promise((r) => realSetTimeout(r, 0)); // laufende Promise-Ketten zu Ende arbeiten lassen
    const start = Date.now();
    while (pending > 0 && Date.now() - start < 3000) await new Promise((r) => realSetTimeout(r, 20));

    const results = raw.map((r, i) => {
      const t = tests[i];
      if (!r.ok) return { passed: false, description: t.description, message: r.error };
      const expected = t.expected;
      return {
        passed: canon(r.value) === canon(expected),
        description: t.description,
        actual: showTag(r.value),
        expectedText: showTag(expected),
      };
    });
    return { error: null, logs, results };
  }

  const coreSource = core.toString();

  function workerSource() {
    return `const core = ${coreSource};
self.onmessage = async (e) => {
  try { self.postMessage(await core(e.data)); }
  catch (err) { self.postMessage({ error: String(err), logs: [], results: [] }); }
};`;
  }

  function iframeSource(data) {
    const payload = JSON.stringify(data).replace(/</g, '\\u003c');
    return `<!doctype html><html><body>${data.html || ''}<script>
const core = ${coreSource};
core(${payload}).then(
  (r) => parent.postMessage({ runnerId: ${JSON.stringify(data.id)}, result: r }, '*'),
  (err) => parent.postMessage({ runnerId: ${JSON.stringify(data.id)}, result: { error: String(err), logs: [], results: [] } }, '*')
);
<\/script></body></html>`;
  }

  function viaWorker(data) {
    return new Promise((resolve, reject) => {
      let worker;
      let url;
      try {
        url = URL.createObjectURL(new Blob([workerSource()], { type: 'text/javascript' }));
        worker = new Worker(url);
      } catch (err) {
        if (url) URL.revokeObjectURL(url);
        reject(err);
        return;
      }
      let settled = false;
      const done = (fn, value) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        worker.terminate();
        URL.revokeObjectURL(url);
        fn(value);
      };
      const timer = setTimeout(() => done(resolve, {
        error: 'Zeitüberschreitung: Der Code lief länger als 5 Sekunden (Endlosschleife?).', logs: [], results: [],
      }), TIMEOUT_MS);
      worker.onmessage = (e) => done(resolve, e.data);
      worker.onerror = (e) => done(reject, new Error(e.message || 'Worker-Fehler'));
      worker.postMessage(data);
    });
  }

  function viaIframe(data) {
    return new Promise((resolve) => {
      const id = `run-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const frame = document.createElement('iframe');
      frame.setAttribute('sandbox', 'allow-scripts');
      frame.setAttribute('aria-hidden', 'true');
      frame.tabIndex = -1;
      frame.style.cssText = 'position:absolute;width:0;height:0;border:0;visibility:hidden';
      const finish = (result) => {
        window.removeEventListener('message', onMessage);
        clearTimeout(timer);
        frame.remove();
        resolve(result);
      };
      const onMessage = (e) => {
        if (e.source === frame.contentWindow && e.data && e.data.runnerId === id) finish(e.data.result);
      };
      const timer = setTimeout(() => finish({
        error: 'Zeitüberschreitung: Der Code lief länger als 5 Sekunden.', logs: [], results: [],
      }), TIMEOUT_MS);
      window.addEventListener('message', onMessage);
      frame.srcdoc = iframeSource({ ...data, id });
      document.body.appendChild(frame);
    });
  }

  // data: { code, tests?: [{description, expression, expected}], html? }
  async function run(data) {
    if (data.html) return viaIframe(data); // DOM-Übungen brauchen ein Dokument
    try {
      return await viaWorker(data);
    } catch (err) {
      return viaIframe(data); // Fallback, falls Worker (z. B. unter file://) nicht erlaubt sind
    }
  }

  return { run, core, TIMEOUT_MS }; // core wird auch von tools/verify.js zum Prüfen der Musterlösungen genutzt
})();
