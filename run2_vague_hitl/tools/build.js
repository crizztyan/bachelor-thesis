// Entwickler-Werkzeug: erzeugt data/content.sqlite und data/content-db.js aus tools/content/*.js
// Aufruf: node tools/build.js   (Node wird nur zum Erzeugen der Datenbank benötigt, nicht zum Lernen.)
const fs = require('fs');
const path = require('path');
const initSqlJs = require('../vendor/sql-asm.js');

const root = path.join(__dirname, '..');
const contentDir = path.join(__dirname, 'content');

// Jede Einheit liegt in tools/content/NN-name/: index.js (Metadaten, Fragen, Übungen) + lesson-N.md
// (erste Zeile "# Titel", danach der Lektionstext als Markdown-Teilmenge).
function loadChapters() {
  return fs.readdirSync(contentDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort()
    .map((name) => {
      const dir = path.join(contentDir, name);
      const chapter = require(path.join(dir, 'index.js'));
      chapter.lessons = fs.readdirSync(dir)
        .filter((f) => /^lesson-\d+\.md$/.test(f))
        .sort((a, b) => parseInt(a.match(/\d+/)[0], 10) - parseInt(b.match(/\d+/)[0], 10))
        .map((f) => {
          const [first, ...rest] = fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r\n/g, '\n').split('\n');
          if (!first.startsWith('# ')) throw new Error(`${name}/${f}: erste Zeile muss "# Titel" sein`);
          return { title: first.slice(2).trim(), body: rest.join('\n') };
        });
      return chapter;
    });
}

// Erwartete Werte werden wie im Runner (js/runner.js, tag()) getaggt gespeichert,
// damit undefined, NaN und Infinity als JSON darstellbar sind.
function tag(v) {
  if (v === undefined) return { $: 'undefined' };
  if (typeof v === 'number') {
    if (Number.isNaN(v)) return { $: 'NaN' };
    if (v === Infinity) return { $: 'Infinity' };
    if (v === -Infinity) return { $: '-Infinity' };
    return v;
  }
  if (Array.isArray(v)) return v.map(tag);
  if (v && typeof v === 'object' && !('$' in v)) {
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, tag(x)]));
  }
  return v;
}

function validate(chapters) {
  const errors = [];
  const codes = new Set();
  for (const ch of chapters) {
    if (codes.has(ch.code)) errors.push(`Doppeltes Kapitel ${ch.code}`);
    codes.add(ch.code);
    if (!ch.lessons.length) errors.push(`${ch.code}: keine Lektionen`);
    if (ch.questions.length < 5) errors.push(`${ch.code}: weniger als 5 Fragen`);
    ch.questions.forEach((q, i) => {
      const correct = q.answers.filter((a) => a[1]).length;
      if (q.answers.length < 3) errors.push(`${ch.code} Frage ${i + 1}: weniger als 3 Antworten`);
      if (correct < 1) errors.push(`${ch.code} Frage ${i + 1}: keine richtige Antwort`);
    });
  }
  return errors;
}

async function main() {
  const chapters = loadChapters();
  const errors = validate(chapters);
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exit(1);
  }

  const SQL = await initSqlJs();
  const db = new SQL.Database();
  db.run(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));

  db.run('INSERT INTO meta(key, value) VALUES (?, ?), (?, ?), (?, ?)', [
    'title', 'JavaScript Selbstlernkurs',
    'language', 'de',
    'pass_threshold', '0.8',
  ]);

  const insChapter = db.prepare('INSERT INTO chapters(position, code, title, summary, outcomes) VALUES (?,?,?,?,?)');
  const insLesson = db.prepare('INSERT INTO lessons(chapter_id, position, title, body) VALUES (?,?,?,?)');
  const insQuestion = db.prepare('INSERT INTO questions(chapter_id, position, text, explanation) VALUES (?,?,?,?)');
  const insAnswer = db.prepare('INSERT INTO answers(question_id, position, text, is_correct) VALUES (?,?,?,?)');
  const insExercise = db.prepare('INSERT INTO exercises(chapter_id, position, title, description, starter_code, solution, html_fixture) VALUES (?,?,?,?,?,?,?)');
  const insTest = db.prepare('INSERT INTO exercise_tests(exercise_id, position, description, expression, expected) VALUES (?,?,?,?,?)');
  const lastId = () => db.exec('SELECT last_insert_rowid()')[0].values[0][0];

  chapters.forEach((ch, ci) => {
    insChapter.run([ci + 1, ch.code, ch.title, ch.summary, JSON.stringify(ch.outcomes)]);
    const chapterId = lastId();
    ch.lessons.forEach((l, i) => insLesson.run([chapterId, i + 1, l.title, l.body.trim()]));
    ch.questions.forEach((q, i) => {
      insQuestion.run([chapterId, i + 1, q.q, q.explanation]);
      const qid = lastId();
      q.answers.forEach((a, j) => insAnswer.run([qid, j + 1, a[0], a[1] ? 1 : 0]));
    });
    (ch.exercises || []).forEach((e, i) => {
      insExercise.run([chapterId, i + 1, e.title, e.description.trim(), e.starter.trim() + '\n', e.solution.trim() + '\n', e.html || null]);
      const eid = lastId();
      e.tests.forEach((t, j) => insTest.run([eid, j + 1, t.desc, t.expr, JSON.stringify(tag(t.expected))]));
    });
  });

  [insChapter, insLesson, insQuestion, insAnswer, insExercise, insTest].forEach((s) => s.free());
  db.run('VACUUM');

  const bytes = Buffer.from(db.export());
  fs.mkdirSync(path.join(root, 'data'), { recursive: true });
  fs.writeFileSync(path.join(root, 'data', 'content.sqlite'), bytes);
  // Eingebettete Kopie, damit die App auch per Doppelklick (file://) ohne Webserver funktioniert.
  fs.writeFileSync(
    path.join(root, 'data', 'content-db.js'),
    `window.CONTENT_DB_BASE64 = "${bytes.toString('base64')}";\n`
  );

  const count = (t) => db.exec(`SELECT COUNT(*) FROM ${t}`)[0].values[0][0];
  console.log(`Kapitel: ${count('chapters')}, Lektionen: ${count('lessons')}, Fragen: ${count('questions')}, ` +
    `Antworten: ${count('answers')}, Übungen: ${count('exercises')}, Tests: ${count('exercise_tests')}`);
}

main();
