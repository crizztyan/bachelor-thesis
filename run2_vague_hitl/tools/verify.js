// Entwickler-Werkzeug: prüft anhand von data/content.sqlite, dass jede Musterlösung ihre Tests besteht
// und dass der Startcode die Tests NICHT (vollständig) besteht.
// DOM-Übungen (mit HTML-Vorlage) brauchen einen Browser und werden hier übersprungen (siehe tools/verify-browser.html).
// Aufruf: node tools/verify.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const initSqlJs = require('../vendor/sql-asm.js');

const root = path.join(__dirname, '..');
const sandbox = { setTimeout, clearTimeout, console, URL, Blob: undefined, Worker: undefined };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(root, 'js', 'runner.js'), 'utf8') + '\nthis.Runner = Runner;', sandbox);
const core = sandbox.Runner.core;

async function main() {
  const SQL = await initSqlJs();
  const db = new SQL.Database(fs.readFileSync(path.join(root, 'data', 'content.sqlite')));
  const q = (sql, p = []) => {
    const st = db.prepare(sql);
    st.bind(p);
    const out = [];
    while (st.step()) out.push(st.getAsObject());
    st.free();
    return out;
  };

  let failures = 0;
  let checked = 0;
  let skipped = 0;
  for (const ex of q('SELECT e.*, c.code FROM exercises e JOIN chapters c ON c.id = e.chapter_id ORDER BY c.position, e.position')) {
    if (ex.html_fixture) { skipped++; continue; }
    const tests = q('SELECT description, expression, expected FROM exercise_tests WHERE exercise_id = ? ORDER BY position', [ex.id])
      .map((t) => ({ description: t.description, expression: t.expression, expected: JSON.parse(t.expected) }));
    const label = `${ex.code} "${ex.title}"`;
    const sol = await core({ code: ex.solution, tests });
    checked++;
    if (sol.error || !sol.results.every((r) => r.passed)) {
      failures++;
      console.error(`✘ Lösung scheitert: ${label}`);
      if (sol.error) console.error('   ', sol.error);
      sol.results.filter((r) => !r.passed).forEach((r) => console.error('   ', r.description, '| erwartet', r.expectedText, '| erhalten', r.actual, r.message || ''));
    }
    const start = await core({ code: ex.starter_code, tests });
    if (!start.error && start.results.every((r) => r.passed)) {
      failures++;
      console.error(`✘ Startcode besteht bereits alle Tests: ${label}`);
    }
  }
  console.log(`${checked} Übungen geprüft, ${skipped} DOM-Übungen übersprungen, ${failures} Fehler.`);
  process.exit(failures ? 1 : 0);
}

main();
