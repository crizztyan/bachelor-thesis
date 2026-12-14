// Ausführungskern für Lernenden-Code. Wird sowohl im Web Worker (reines JavaScript)
// als auch im sandboxed iframe (mit DOM) verwendet.
(function (g) {
  'use strict';

  const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
  const orig = {
    setTimeout: g.setTimeout.bind(g),
    clearTimeout: g.clearTimeout.bind(g),
    setInterval: g.setInterval.bind(g),
    clearInterval: g.clearInterval.bind(g),
    fetch: g.fetch ? g.fetch.bind(g) : null,
  };
  const sleep = (ms) => new Promise((r) => orig.setTimeout(r, ms));

  // ---------------------------------------------------------------- Ausgabe formatieren
  function inspect(value, depth, seen) {
    const t = typeof value;
    if (value === null) return 'null';
    if (t === 'string') return depth === 0 ? value : `'${value}'`;
    if (t === 'undefined' || t === 'number' || t === 'boolean' || t === 'symbol') return String(value);
    if (t === 'bigint') return `${value}n`;
    if (t === 'function') return `[Function: ${value.name || 'anonym'}]`;
    if (value instanceof Error) return `${value.name}: ${value.message}`;
    if (g.Node && value instanceof g.Node) {
      return value.nodeType === 1 ? `<${value.tagName.toLowerCase()}>` : `[${value.nodeName}]`;
    }
    if (seen.includes(value)) return '[Circular]';
    if (depth > 3) return Array.isArray(value) ? '[Array]' : '[Object]';
    const next = [...seen, value];
    if (Array.isArray(value)) {
      if (!value.length) return '[]';
      return `[ ${value.map((v) => inspect(v, depth + 1, next)).join(', ')} ]`;
    }
    if (value instanceof Map) {
      return `Map(${value.size}) { ${[...value].map(([k, v]) => `${inspect(k, 1, next)} => ${inspect(v, 1, next)}`).join(', ')} }`;
    }
    if (value instanceof Set) {
      return `Set(${value.size}) { ${[...value].map((v) => inspect(v, 1, next)).join(', ')} }`;
    }
    if (value instanceof Date) return value.toISOString();
    if (value instanceof Promise) return 'Promise { … }';
    if (g.Response && value instanceof g.Response) return `Response { status: ${value.status}, ok: ${value.ok} }`;
    const keys = Object.keys(value);
    if (!keys.length) return '{}';
    return `{ ${keys.map((k) => `${k}: ${inspect(value[k], depth + 1, next)}`).join(', ')} }`;
  }

  const format = (args) => args.map((a) => inspect(a, 0, [])).join(' ').slice(0, 4000);

  // ---------------------------------------------------------------- Laufzeitumgebung
  // Verfolgt offene Timer und Netzwerkanfragen, um zu erkennen, wann ein Programm "fertig" ist.
  function createSandbox(send, logsSink) {
    let pending = 0;
    let indent = '';
    const timeouts = new Set();
    const intervals = new Set();
    const counters = {};
    const timers = {};

    const emit = (level, text) => {
      const line = indent + text;
      if (logsSink) logsSink.push(line);
      send({ type: 'log', level, text: line });
    };
    const logger = (level) => (...args) => emit(level, format(args));

    const consoleShim = {
      log: logger('log'), info: logger('info'), debug: logger('log'),
      warn: logger('warn'), error: logger('error'), dir: logger('log'),
      table: (data) => emit('log', inspect(data, 1, [])),
      group: (...a) => { if (a.length) emit('log', format(a)); indent += '  '; },
      groupEnd: () => { indent = indent.slice(2); },
      assert: (cond, ...a) => { if (!cond) emit('error', 'Assertion failed' + (a.length ? ': ' + format(a) : '')); },
      count: (label = 'default') => { counters[label] = (counters[label] || 0) + 1; emit('log', `${label}: ${counters[label]}`); },
      time: (label = 'default') => { timers[label] = Date.now(); },
      timeEnd: (label = 'default') => { emit('log', `${label}: ${Date.now() - (timers[label] || Date.now())} ms`); },
      clear: () => {},
    };
    g.console = consoleShim;
    g.alert = (msg) => emit('info', `alert: ${msg}`);

    g.setTimeout = (fn, ms, ...args) => {
      const id = orig.setTimeout(() => { timeouts.delete(id); if (typeof fn === 'function') fn(...args); }, ms);
      timeouts.add(id);
      return id;
    };
    g.clearTimeout = (id) => { timeouts.delete(id); orig.clearTimeout(id); };
    g.setInterval = (fn, ms, ...args) => {
      const id = orig.setInterval(() => { if (typeof fn === 'function') fn(...args); }, ms);
      intervals.add(id);
      return id;
    };
    g.clearInterval = (id) => { intervals.delete(id); orig.clearInterval(id); };

    if (orig.fetch) {
      g.fetch = (...a) => { pending++; return orig.fetch(...a).finally(() => { pending--; }); };
      for (const name of ['json', 'text', 'blob', 'arrayBuffer']) {
        const original = g.Response.prototype[name];
        g.Response.prototype[name] = function patched() {
          pending++;
          return original.call(this).finally(() => { pending--; });
        };
      }
    }

    const onError = (message) => emit('error', `Uncaught ${message}`);
    g.addEventListener('error', (e) => { onError(e.error ? inspect(e.error, 0, []) : e.message); e.preventDefault(); });
    g.addEventListener('unhandledrejection', (e) => {
      onError(`(in promise) ${e.reason instanceof Error ? inspect(e.reason, 0, []) : inspect(e.reason, 0, [])}`);
      e.preventDefault();
    });

    return {
      isBusy: () => pending > 0 || timeouts.size > 0 || intervals.size > 0,
      clearAll() {
        for (const id of timeouts) orig.clearTimeout(id);
        for (const id of intervals) orig.clearInterval(id);
        timeouts.clear();
        intervals.clear();
      },
      hasIntervals: () => intervals.size > 0,
    };
  }

  async function waitUntilIdle(box, maxMs) {
    const deadline = Date.now() + maxMs;
    let quiet = 0;
    while (Date.now() < deadline) {
      await sleep(40);
      quiet = box.isBusy() ? 0 : quiet + 1;
      if (quiet >= 4) return true;
    }
    return false;
  }

  const describeError = (e) => (e instanceof Error ? `${e.name}: ${e.message}` : String(e));

  // ---------------------------------------------------------------- Öffentliche API
  // Führt Code aus ("Ausführen"-Button).
  async function run(code, send) {
    const box = createSandbox(send, null);
    let error = null;
    try {
      await new AsyncFunction(code)();
    } catch (e) {
      error = describeError(e);
      send({ type: 'log', level: 'error', text: `Uncaught ${error}` });
    }
    const settled = await waitUntilIdle(box, 6000);
    if (!settled) {
      send({ type: 'log', level: 'info', text: 'Das Programm läuft noch (z. B. setInterval) und wurde nach 6 Sekunden beendet.' });
      box.clearAll();
    }
    send({ type: 'done', error });
  }

  // Führt für jeden Test den Lernenden-Code frisch aus und anschließend den Testcode.
  // Der Test sieht alle Ausgaben des Codes in `__logs` und muss `true` zurückgeben.
  async function test(code, tests, send, prepare) {
    const results = [];
    let compileError = null;
    for (const t of tests) {
      if (prepare) prepare();
      const logs = [];
      const box = createSandbox(() => {}, logs);
      let fn;
      try {
        fn = new AsyncFunction('__logs', `${code}\n;\nreturn (async () => {\n${t.code}\n})();`);
      } catch (e) {
        compileError = describeError(e);
        results.push({ pass: false, message: compileError });
        continue;
      }
      try {
        const value = await Promise.race([
          fn(logs),
          sleep(4000).then(() => { throw new Error('Zeitüberschreitung: Der Test hat zu lange gedauert.'); }),
        ]);
        results.push(value === true ? { pass: true } : { pass: false, message: 'Das Ergebnis stimmt noch nicht.' });
      } catch (e) {
        results.push({ pass: false, message: describeError(e) });
      }
      box.clearAll();
    }
    send({ type: 'done', results, error: compileError });
  }

  g.Runner = { run, test, AsyncFunction };
})(self);
