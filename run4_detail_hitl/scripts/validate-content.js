'use strict';
/**
 * Prüft alle Lerninhalte in ./content auf Struktur und Korrektheit:
 *  - Aufbau (Lektionen, Blocktypen, 5–10 Fragen, alle vier Fragetypen)
 *  - Musterlösungen bestehen ihre Tests, Startcode besteht sie nicht
 *  - Musterlösungen offener Fragen werden von den akzeptierten Antworten erkannt
 * Aufgaben mit env: 'dom' werden nur strukturell geprüft (kein DOM in Node).
 */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { grade } = require('../server/grading');

const dir = path.join(__dirname, '..', 'content');
const files = fs.readdirSync(dir).filter((f) => /^\d{2}-.+\.js$/.test(f)).sort();
const only = process.argv[2];
const BLOCKS = ['text', 'heading', 'list', 'olist', 'code', 'example', 'demo', 'note', 'tip', 'warning', 'table'];
let errors = 0;
let warnings = 0;

const fail = (file, msg) => { errors++; console.error(`✖ ${file}: ${msg}`); };
const warn = (file, msg) => { warnings++; console.warn(`! ${file}: ${msg}`); };

// Vergleich wie im Browser (public/sandbox/*.js): unabhängig von der Reihenfolge der Objektschlüssel.
function stable(v) {
  return JSON.stringify(v, (_, x) => (x && typeof x === 'object' && !Array.isArray(x)
    ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x));
}
function deepEqual(a, b) {
  return stable(a) === stable(b);
}

// Wie im Browser: Nutzercode + Aufrufausdruck, Promises werden abgewartet (max. 2 s).
async function runTest(code, call) {
  const src = `(function(){ 'use strict';\n${code}\n;return (${call}); })()`;
  const sandbox = { console: { log() {}, error() {}, warn() {}, info() {} }, setTimeout, clearTimeout, Promise };
  const result = vm.runInNewContext(src, sandbox, { timeout: 1000 });
  return Promise.race([
    Promise.resolve(result),
    new Promise((_, rej) => setTimeout(() => rej(new Error('Zeitüberschreitung')), 2000)),
  ]);
}

async function check(file, mod) {
  const f = file;
  for (const k of ['slug', 'title', 'summary', 'mdnUrl']) if (!mod[k] || typeof mod[k] !== 'string') fail(f, `Feld "${k}" fehlt`);
  if (!/^[a-z0-9-]+$/.test(mod.slug || '')) fail(f, 'slug nur a-z, 0-9, -');
  if (!Array.isArray(mod.sections) || mod.sections.length < 4) fail(f, 'mindestens 4 Lektionen nötig');
  (mod.sections || []).forEach((s, i) => {
    const where = `Lektion ${i + 1}`;
    if (!s.title) fail(f, `${where}: Titel fehlt`);
    if (!Array.isArray(s.blocks) || s.blocks.length < 4) fail(f, `${where}: zu wenige Blöcke`);
    let words = 0;
    (s.blocks || []).forEach((b, j) => {
      if (!Array.isArray(b) || !BLOCKS.includes(b[0])) return fail(f, `${where} Block ${j + 1}: unbekannter Typ ${b && b[0]}`);
      if (b[0] === 'demo') {
        if (!b[1] || typeof b[1] !== 'object' || typeof b[1].html !== 'string') fail(f, `${where} Block ${j + 1}: demo braucht {html, css?, js?}`);
      } else if (b[0] === 'table') {
        if (!b[1] || !Array.isArray(b[1].head) || !Array.isArray(b[1].rows)) fail(f, `${where} Block ${j + 1}: table braucht {head, rows}`);
      } else if (typeof b[1] !== 'string' || !b[1].trim()) fail(f, `${where} Block ${j + 1}: leerer Text`);
      if (typeof b[1] === 'string' && ['text', 'note', 'tip', 'warning', 'list', 'olist'].includes(b[0])) words += b[1].split(/\s+/).length;
      if (b[0] === 'example' && typeof b[1] === 'string') {
        try { new vm.Script(`(async function(){\n${b[1]}\n})`); } catch (e) { fail(f, `${where} Block ${j + 1}: Beispielcode hat Syntaxfehler: ${e.message}`); }
      }
    });
    if (words < 120) warn(f, `${where} hat nur ${words} Wörter Erklärtext`);
  });

  const qs = mod.questions || [];
  if (qs.length < 5 || qs.length > 10) fail(f, `${qs.length} Fragen – erlaubt sind 5 bis 10`);
  const types = new Set(qs.map((q) => q.type));
  for (const t of ['single', 'multiple', 'open', 'code']) if (!types.has(t)) fail(f, `Fragetyp "${t}" fehlt im Test`);
  for (const [i, q] of qs.entries()) {
    const where = `Frage ${i + 1} (${q.type})`;
    if (!q.prompt || !q.explanation) fail(f, `${where}: prompt/explanation fehlt`);
    if (q.type === 'single' || q.type === 'multiple') {
      const opts = q.options || [];
      const correct = opts.filter((o) => o[1]).length;
      if (opts.length < 3 || opts.length > 5) fail(f, `${where}: 3–5 Antwortoptionen erwartet`);
      if (q.type === 'single' && correct !== 1) fail(f, `${where}: genau eine richtige Option nötig`);
      if (q.type === 'multiple' && (correct < 2 || correct === opts.length)) fail(f, `${where}: mindestens 2 richtige, aber nicht alle Optionen richtig`);
      if (new Set(opts.map((o) => o[0])).size !== opts.length) fail(f, `${where}: doppelte Optionen`);
    } else if (q.type === 'open') {
      if (!q.sample) fail(f, `${where}: sample (Musterantwort) fehlt`);
      if (!Array.isArray(q.accepted) || !q.accepted.length) { fail(f, `${where}: accepted fehlt`); continue; }
      for (const [kind, value] of q.accepted) {
        if (!['exact', 'regex'].includes(kind)) fail(f, `${where}: match-Typ ${kind}`);
        if (kind === 'regex') { try { new RegExp(value, 'i'); } catch { fail(f, `${where}: ungültiger Regex ${value}`); } }
      }
      const rows = q.accepted.map(([match_type, value]) => ({ match_type, value }));
      const probe = q.sampleAnswer || q.sample;
      if (!grade({ type: 'open', accepted: rows }, { text: probe })) fail(f, `${where}: Musterantwort "${probe}" wird nicht akzeptiert`);
      if (grade({ type: 'open', accepted: rows }, { text: '' })) fail(f, `${where}: leere Antwort wird akzeptiert`);
      if (grade({ type: 'open', accepted: rows }, { text: 'keine ahnung' })) fail(f, `${where}: Regex zu locker ('keine ahnung' passt)`);
    } else if (q.type === 'code') {
      if (!q.starter || !q.solution) { fail(f, `${where}: starter/solution fehlt`); continue; }
      if (!Array.isArray(q.tests) || q.tests.length < 2) { fail(f, `${where}: mindestens 2 Tests`); continue; }
      q.tests.forEach((t, k) => {
        if (!t.description || !t.call || !('expected' in t)) fail(f, `${where} Test ${k + 1}: description/call/expected nötig`);
        if (t.expected === undefined || (typeof t.expected === 'number' && !Number.isFinite(t.expected))) fail(f, `${where} Test ${k + 1}: expected muss JSON-fähig sein`);
      });
      if (q.env === 'dom') continue;
      let startPasses = 0;
      for (const [k, t] of q.tests.entries()) {
        try {
          const actual = await runTest(q.solution, t.call);
          if (!deepEqual(actual, t.expected)) fail(f, `${where} Test ${k + 1} "${t.description}": Lösung liefert ${JSON.stringify(actual)}, erwartet ${JSON.stringify(t.expected)}`);
        } catch (e) { fail(f, `${where} Test ${k + 1}: Lösung wirft ${e.message}`); }
        try {
          if (deepEqual(await runTest(q.starter, t.call), t.expected)) startPasses++;
        } catch { /* Startcode darf scheitern */ }
      }
      if (startPasses === q.tests.length) fail(f, `${where}: Startcode besteht bereits alle Tests`);
    }
  }
}

(async () => {
for (const file of files) {
  if (only && !file.includes(only)) continue;
  try {
    await check(file, require(path.join(dir, file)));
  } catch (e) {
    fail(file, `nicht ladbar: ${e.message}`);
  }
}
const slugs = files.map((f) => require(path.join(dir, f)).slug);
if (new Set(slugs).size !== slugs.length) fail('*', 'doppelte slugs');
console.log(`\n${files.length} Module geprüft – ${errors} Fehler, ${warnings} Warnungen.`);
process.exit(errors ? 1 : 0);
})();
