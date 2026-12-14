// Entwickler-Werkzeug: führt alle ausführbaren ```js-Blöcke der Lektionen aus und zeigt Ausgabe bzw. Fehler.
// Aufruf: node tools/check-lessons.js [Kapitelcode, z. B. 6.3]
// Beispiele, die absichtlich einen Fehler zeigen, sind in ABSICHTLICH markiert.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const initSqlJs = require('../vendor/sql-asm.js');

const root = path.join(__dirname, '..');
const sandbox = { setTimeout, clearTimeout, console, URL };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(root, 'js', 'runner.js'), 'utf8') + '\nthis.Runner = Runner;', sandbox);
const core = sandbox.Runner.core;
const only = process.argv[2];

async function main() {
  const SQL = await initSqlJs();
  const db = new SQL.Database(fs.readFileSync(path.join(root, 'data', 'content.sqlite')));
  const st = db.prepare('SELECT c.code, l.title, l.body FROM lessons l JOIN chapters c ON c.id = l.chapter_id ORDER BY c.position, l.position');
  let blocks = 0;
  let unexpected = 0;
  while (st.step()) {
    const { code, title, body } = st.getAsObject();
    if (only && code !== only) continue;
    const re = /```js\n([\s\S]*?)```/g;
    let m;
    let n = 0;
    while ((m = re.exec(body))) {
      n++;
      blocks++;
      const res = await core({ code: m[1], tests: [] });
      const out = res.logs.map((l) => l.text).join(' | ');
      const err = res.error ? ` !! ${res.error}` : '';
      if (res.error) unexpected++;
      console.log(`[${code} · ${title} · Block ${n}] ${out}${err}`);
    }
  }
  console.log(`\n${blocks} Blöcke ausgeführt, ${unexpected} mit Fehler (prüfen, ob beabsichtigt).`);
}

main();
