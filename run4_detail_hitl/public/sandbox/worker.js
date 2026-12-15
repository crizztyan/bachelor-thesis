'use strict';
// Läuft in einem Web Worker. Die CSP dieser Datei verbietet jeden Netzwerkzugriff.
// Der Worker wird für jede Ausführung neu gestartet und vom Hauptthread nach Zeitablauf beendet.
for (const name of ['fetch', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'importScripts', 'indexedDB', 'caches']) {
  try { Object.defineProperty(self, name, { value: undefined, configurable: true }); } catch { /* ignorieren */ }
}

const AsyncFunction = (async () => {}).constructor;
const realSetTimeout = self.setTimeout.bind(self);
let pending = 0;
const lines = [];

function track(fn, ms, ...args) {
  pending++;
  return realSetTimeout(() => { try { fn(...args); } finally { pending--; } }, ms);
}
self.setTimeout = (fn, ms, ...args) => track(typeof fn === 'function' ? fn : () => {}, ms, ...args);
self.setInterval = () => { throw new Error('setInterval ist in dieser Lernumgebung nicht verfügbar.'); };

function inspect(v, depth = 0, nested = false) {
  if (typeof v === 'string') return nested ? JSON.stringify(v) : v;
  if (typeof v === 'bigint') return `${v}n`;
  if (typeof v === 'function') return `[Function: ${v.name || 'anonym'}]`;
  if (typeof v === 'symbol') return v.toString();
  if (v === null || typeof v !== 'object') return String(v);
  if (v instanceof Error) return `${v.name}: ${v.message}`;
  if (v instanceof Promise) return 'Promise { … }';
  if (depth > 3) return Array.isArray(v) ? '[…]' : '{…}';
  if (Array.isArray(v)) return v.length ? `[ ${v.map((x) => inspect(x, depth + 1, true)).join(', ')} ]` : '[]';
  if (v instanceof Map) return `Map(${v.size}) { ${[...v].map(([k, x]) => `${inspect(k, depth + 1, true)} => ${inspect(x, depth + 1, true)}`).join(', ')} }`;
  if (v instanceof Set) return `Set(${v.size}) { ${[...v].map((x) => inspect(x, depth + 1, true)).join(', ')} }`;
  if (v instanceof Date) return v.toISOString();
  const keys = Object.keys(v);
  const name = v.constructor && v.constructor.name && v.constructor.name !== 'Object' ? `${v.constructor.name} ` : '';
  return keys.length ? `${name}{ ${keys.map((k) => `${k}: ${inspect(v[k], depth + 1, true)}`).join(', ')} }` : `${name}{}`;
}

function capture(level) {
  return (...args) => {
    if (lines.length < 500) lines.push({ level, text: args.map((a) => inspect(a)).join(' ') });
  };
}
const consoleShim = { log: capture('log'), info: capture('info'), warn: capture('warn'), error: capture('error'), debug: capture('log') };
consoleShim.table = (data) => consoleShim.log(data);
self.console = consoleShim;

async function settle() {
  for (;;) {
    await new Promise((r) => realSetTimeout(r, 0));
    if (pending === 0) {
      await new Promise((r) => realSetTimeout(r, 0));
      if (pending === 0) return;
    }
  }
}

function stable(v) {
  return JSON.stringify(v, (_, x) => (x && typeof x === 'object' && !Array.isArray(x)
    ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x));
}

const describeError = (e) => (e && e.name ? `${e.name}: ${e.message}` : String(e));

async function runExample(code) {
  let error = null;
  try {
    const fn = new AsyncFunction(code);
    await fn();
    await settle();
  } catch (e) {
    error = describeError(e);
  }
  return { lines, error };
}

async function runTests(code, tests) {
  const results = [];
  for (const t of tests) {
    const entry = { description: t.description, call: t.call, expected: t.expected, ok: false };
    try {
      const fn = new AsyncFunction(`'use strict';\n${code}\n;return (${t.call});`);
      const actual = await fn();
      await settle();
      entry.actual = actual === undefined ? 'undefined' : inspect(actual, 0, true);
      entry.ok = stable(actual === undefined ? null : actual) === stable(t.expected) && actual !== undefined;
    } catch (e) {
      entry.error = describeError(e);
    }
    results.push(entry);
  }
  return { results, passed: results.every((r) => r.ok), lines };
}

self.onmessage = async (ev) => {
  const { kind, code, tests } = ev.data;
  let out;
  try {
    out = kind === 'tests' ? await runTests(code, tests) : await runExample(code);
  } catch (e) {
    out = { error: describeError(e), lines };
  }
  self.postMessage(out);
};
