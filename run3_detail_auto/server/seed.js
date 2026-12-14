import { pathToFileURL } from 'node:url';
import { openDatabase, transaction } from './db.js';
import { loadContent } from './content-loader.js';
import { demoTodos, demoUsers } from './content/demo-data.js';

// Spielt die Lerninhalte idempotent in die Datenbank ein. Bestehende IDs bleiben stabil
// (Upsert ueber slug / position / key), damit der Lernfortschritt beim Aktualisieren der
// Inhalte erhalten bleibt.
export async function seedContent(db, contentDir) {
  const modules = await loadContent(contentDir);

  transaction(db, () => {
    const upsertModule = db.prepare(`
      INSERT INTO modules (slug, position, title, summary, minutes, mdn_url)
      VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(slug) DO UPDATE SET position = excluded.position, title = excluded.title,
        summary = excluded.summary, minutes = excluded.minutes, mdn_url = excluded.mdn_url
      RETURNING id`);
    const upsertSection = db.prepare(`
      INSERT INTO sections (module_id, position, title, body_md) VALUES (?, ?, ?, ?)
      ON CONFLICT(module_id, position) DO UPDATE SET title = excluded.title, body_md = excluded.body_md`);
    const upsertQuestion = db.prepare(`
      INSERT INTO questions (module_id, position, key, type, prompt, explanation, solution, code_starter, html_fixture)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(key) DO UPDATE SET module_id = excluded.module_id, position = excluded.position,
        type = excluded.type, prompt = excluded.prompt, explanation = excluded.explanation,
        solution = excluded.solution, code_starter = excluded.code_starter, html_fixture = excluded.html_fixture
      RETURNING id`);
    const upsertOption = db.prepare(`
      INSERT INTO answer_options (question_id, position, text, is_correct) VALUES (?, ?, ?, ?)
      ON CONFLICT(question_id, position) DO UPDATE SET text = excluded.text, is_correct = excluded.is_correct`);

    // Positionen koennen sich verschieben: erst freiraeumen, damit UNIQUE-Constraints nicht kollidieren.
    db.exec('UPDATE modules SET position = -id');
    db.exec('UPDATE questions SET position = -id');

    const keepModules = [];
    for (const mod of modules) {
      const { id: moduleId } = upsertModule.get(mod.slug, mod.position, mod.title, mod.summary, mod.minutes, mod.mdnUrl);
      keepModules.push(moduleId);

      db.prepare('DELETE FROM module_goals WHERE module_id = ?').run(moduleId);
      mod.goals.forEach((g, i) => db.prepare('INSERT INTO module_goals (module_id, position, text) VALUES (?, ?, ?)').run(moduleId, i + 1, g));

      mod.sections.forEach((s, i) => upsertSection.run(moduleId, i + 1, s.title, s.body));
      db.prepare('DELETE FROM sections WHERE module_id = ? AND position > ?').run(moduleId, mod.sections.length);

      const keys = [];
      mod.questions.forEach((q, i) => {
        keys.push(q.key);
        const { id: qid } = upsertQuestion.get(moduleId, i + 1, q.key, q.type, q.prompt, q.explanation, q.solution, q.starter, q.html);
        q.options.forEach((o, j) => upsertOption.run(qid, j + 1, o.text, o.correct ? 1 : 0));
        db.prepare('DELETE FROM answer_options WHERE question_id = ? AND position > ?').run(qid, q.options.length);
        db.prepare('DELETE FROM accepted_answers WHERE question_id = ?').run(qid);
        for (const a of q.accepted) db.prepare('INSERT INTO accepted_answers (question_id, answer, is_regex) VALUES (?, ?, 0)').run(qid, a);
        for (const a of q.regex) db.prepare('INSERT INTO accepted_answers (question_id, answer, is_regex) VALUES (?, ?, 1)').run(qid, a);
        db.prepare('DELETE FROM code_tests WHERE question_id = ?').run(qid);
        q.tests.forEach((t, j) => db.prepare('INSERT INTO code_tests (question_id, position, description, test_code) VALUES (?, ?, ?, ?)').run(qid, j + 1, t.description, t.code));
      });
      const marks = keys.map(() => '?').join(',');
      db.prepare(`DELETE FROM questions WHERE module_id = ? AND key NOT IN (${marks})`).run(moduleId, ...keys);
    }
    const marks = keepModules.map(() => '?').join(',');
    db.prepare(`DELETE FROM modules WHERE id NOT IN (${marks})`).run(...keepModules);

    db.exec('DELETE FROM demo_users; DELETE FROM demo_todos;');
    for (const u of demoUsers) db.prepare('INSERT INTO demo_users (id, name, city, email) VALUES (?, ?, ?, ?)').run(...u);
    for (const t of demoTodos) db.prepare('INSERT INTO demo_todos (id, title, done, user_id) VALUES (?, ?, ?, ?)').run(...t);
  });
  return modules.length;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const db = openDatabase();
  const n = await seedContent(db);
  console.log(`${n} Lerneinheiten in die Datenbank geschrieben.`);
}
