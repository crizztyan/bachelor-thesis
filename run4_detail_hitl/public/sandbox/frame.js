'use strict';
// Läuft in einem Iframe mit sandbox="allow-scripts" (undurchsichtiger Ursprung, kein Zugriff auf die Eltern-Seite)
// und strenger CSP (kein Netzwerk). Hier steht ein echtes DOM für DOM- und Event-Lektionen zur Verfügung.
const AsyncFunction = (async () => {}).constructor;
const send = (msg) => parent.postMessage(msg, '*');

function inspect(v, nested = false, depth = 0) {
  if (typeof v === 'string') return nested ? JSON.stringify(v) : v;
  if (typeof v === 'function') return `[Function: ${v.name || 'anonym'}]`;
  if (v === null || typeof v !== 'object') return String(v);
  if (v instanceof Error) return `${v.name}: ${v.message}`;
  if (v instanceof Node) return v.nodeType === 1 ? `<${v.nodeName.toLowerCase()}${v.id ? ` id="${v.id}"` : ''}>` : `#${v.nodeName}`;
  if (v instanceof Event) return `${v.constructor.name} { type: "${v.type}" }`;
  if (depth > 2) return Array.isArray(v) ? '[…]' : '{…}';
  if (Array.isArray(v)) return `[ ${v.map((x) => inspect(x, true, depth + 1)).join(', ')} ]`;
  try {
    return `{ ${Object.keys(v).map((k) => `${k}: ${inspect(v[k], true, depth + 1)}`).join(', ')} }`;
  } catch { return String(v); }
}

const lines = [];
for (const level of ['log', 'info', 'warn', 'error', 'debug']) {
  console[level] = (...args) => {
    const line = { level: level === 'debug' ? 'log' : level, text: args.map((a) => inspect(a)).join(' ') };
    lines.push(line);
    send({ type: 'console', line });
  };
}
window.addEventListener('error', (e) => send({ type: 'console', line: { level: 'error', text: `${e.error ? e.error.name : 'Error'}: ${e.message}` } }));
window.addEventListener('unhandledrejection', (e) => send({ type: 'console', line: { level: 'error', text: `Unbehandelte Promise-Ablehnung: ${e.reason && e.reason.message ? e.reason.message : e.reason}` } }));

function stable(v) {
  return JSON.stringify(v, (_, x) => (x && typeof x === 'object' && !Array.isArray(x)
    ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x));
}

const describeError = (e) => (e && e.name ? `${e.name}: ${e.message}` : String(e));
const tick = () => new Promise((r) => setTimeout(r, 0));

async function runDemo({ html, css, js }) {
  document.body.querySelectorAll(':scope > :not(script)').forEach((n) => n.remove());
  document.body.insertAdjacentHTML('afterbegin', html || '');
  document.getElementById('user-style').textContent = css || '';
  try {
    await new AsyncFunction(js || '')();
  } catch (e) {
    send({ type: 'console', line: { level: 'error', text: describeError(e) } });
  }
}

async function runTests({ html, code, tests }) {
  const results = [];
  for (const t of tests) {
    document.body.querySelectorAll(':scope > :not(script)').forEach((n) => n.remove());
    document.body.insertAdjacentHTML('afterbegin', html || '');
    const entry = { description: t.description, call: t.call, expected: t.expected, ok: false };
    try {
      const actual = await new AsyncFunction(`'use strict';\n${code}\n;return (${t.call});`)();
      await tick();
      entry.actual = actual === undefined ? 'undefined' : inspect(actual, true);
      entry.ok = actual !== undefined && stable(actual) === stable(t.expected);
    } catch (e) {
      entry.error = describeError(e);
    }
    results.push(entry);
  }
  return { results, passed: results.every((r) => r.ok), lines };
}

window.addEventListener('message', async (ev) => {
  if (ev.source !== parent) return;
  const m = ev.data;
  if (m.type === 'demo') { await runDemo(m); send({ type: 'done', id: m.id }); }
  if (m.type === 'tests') send({ type: 'result', id: m.id, ...(await runTests(m)) });
});
send({ type: 'ready' });
