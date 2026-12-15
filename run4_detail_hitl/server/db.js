'use strict';
const path = require('node:path');
const crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');
const config = require('./config');
const schema = require('./schema');

function open(file) {
  const db = new DatabaseSync(file);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec(schema);
  return db;
}

function openDefault() {
  const dir = config.dataDir();
  return { db: open(path.join(dir, 'lernapp.db')), dir };
}

function transaction(db, fn) {
  db.exec('BEGIN');
  try {
    const result = fn();
    db.exec('COMMIT');
    return result;
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

const hashOf = (obj) => crypto.createHash('sha256').update(JSON.stringify(obj)).digest('hex');

function block(b) {
  const [type, body, lang] = b;
  return [type, typeof body === 'string' ? body : JSON.stringify(body), lang || null];
}

/**
 * Überträgt die Lerninhalte idempotent in die Datenbank.
 * Datensätze werden über ihre Position/Slug identifiziert, damit IDs (und damit
 * der Lernfortschritt der Nutzer) bei Inhaltsänderungen erhalten bleiben.
 */
function syncContent(db, modules) {
  const stats = { updated: 0, unchanged: 0 };
  transaction(db, () => {
    const getModule = db.prepare('SELECT id, content_hash FROM modules WHERE slug = ?');
    const upsertModule = db.prepare(`
      INSERT INTO modules (slug, position, title, summary, mdn_url, content_hash)
      VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(slug) DO UPDATE SET position = excluded.position, title = excluded.title,
        summary = excluded.summary, mdn_url = excluded.mdn_url, content_hash = excluded.content_hash`);
    // Positionen vorübergehend verschieben, um UNIQUE-Konflikte beim Umsortieren zu vermeiden
    db.exec('UPDATE modules SET position = position + 100000');

    for (const mod of modules) {
      const hash = hashOf(mod);
      const existing = getModule.get(mod.slug);
      if (existing && existing.content_hash === hash) {
        db.prepare('UPDATE modules SET position = ? WHERE id = ?').run(mod.position, existing.id);
        stats.unchanged++;
        continue;
      }
      upsertModule.run(mod.slug, mod.position, mod.title, mod.summary, mod.mdnUrl || null, hash);
      const moduleId = getModule.get(mod.slug).id;
      syncSections(db, moduleId, mod.sections);
      syncQuestions(db, moduleId, mod.questions);
      stats.updated++;
    }
    const slugs = modules.map((m) => m.slug);
    const marks = slugs.map(() => '?').join(',');
    db.prepare(`DELETE FROM modules WHERE slug NOT IN (${marks})`).run(...slugs);
  });
  return stats;
}

function syncSections(db, moduleId, sections) {
  db.prepare('UPDATE sections SET position = position + 100000 WHERE module_id = ?').run(moduleId);
  sections.forEach((sec, i) => {
    const pos = i + 1;
    const row = db.prepare('SELECT id FROM sections WHERE module_id = ? AND position = ?').get(moduleId, pos + 100000);
    let sectionId;
    if (row) {
      sectionId = row.id;
      db.prepare('UPDATE sections SET position = ?, title = ? WHERE id = ?').run(pos, sec.title, sectionId);
      db.prepare('DELETE FROM content_blocks WHERE section_id = ?').run(sectionId);
    } else {
      sectionId = Number(db.prepare('INSERT INTO sections (module_id, position, title) VALUES (?, ?, ?)')
        .run(moduleId, pos, sec.title).lastInsertRowid);
    }
    const ins = db.prepare('INSERT INTO content_blocks (section_id, position, type, body, lang) VALUES (?, ?, ?, ?, ?)');
    sec.blocks.forEach((b, j) => {
      const [type, body, lang] = block(b);
      ins.run(sectionId, j + 1, type, body, lang);
    });
  });
  db.prepare('DELETE FROM sections WHERE module_id = ? AND position > 100000').run(moduleId);
}

function syncQuestions(db, moduleId, questions) {
  db.prepare('UPDATE questions SET position = position + 100000 WHERE module_id = ?').run(moduleId);
  questions.forEach((q, i) => {
    const pos = i + 1;
    const row = db.prepare('SELECT id FROM questions WHERE module_id = ? AND position = ?').get(moduleId, pos + 100000);
    const sample = q.type === 'code' ? q.solution : (q.sample || null);
    let qid;
    if (row) {
      qid = row.id;
      db.prepare(`UPDATE questions SET position = ?, type = ?, prompt = ?, hint = ?, explanation = ?, sample_solution = ?
                  WHERE id = ?`).run(pos, q.type, q.prompt, q.hint || null, q.explanation, sample, qid);
      db.prepare('DELETE FROM answer_options WHERE question_id = ?').run(qid);
      db.prepare('DELETE FROM accepted_answers WHERE question_id = ?').run(qid);
      db.prepare('DELETE FROM code_exercises WHERE question_id = ?').run(qid);
    } else {
      qid = Number(db.prepare(`INSERT INTO questions (module_id, position, type, prompt, hint, explanation, sample_solution)
                               VALUES (?, ?, ?, ?, ?, ?, ?)`)
        .run(moduleId, pos, q.type, q.prompt, q.hint || null, q.explanation, sample).lastInsertRowid);
    }
    if (q.type === 'single' || q.type === 'multiple') {
      const ins = db.prepare('INSERT INTO answer_options (question_id, position, text, is_correct) VALUES (?, ?, ?, ?)');
      q.options.forEach(([text, correct], k) => ins.run(qid, k + 1, text, correct ? 1 : 0));
    } else if (q.type === 'open') {
      const ins = db.prepare('INSERT INTO accepted_answers (question_id, match_type, value) VALUES (?, ?, ?)');
      q.accepted.forEach(([kind, value]) => ins.run(qid, kind, value));
    } else if (q.type === 'code') {
      db.prepare(`INSERT INTO code_exercises (question_id, environment, setup_html, starter_code, solution_code)
                  VALUES (?, ?, ?, ?, ?)`).run(qid, q.env || 'js', q.html || null, q.starter, q.solution);
      const ins = db.prepare(`INSERT INTO code_tests (question_id, position, description, call_expr, expected)
                              VALUES (?, ?, ?, ?, ?)`);
      q.tests.forEach((t, k) => ins.run(qid, k + 1, t.description, t.call, JSON.stringify(t.expected)));
    }
  });
  db.prepare('DELETE FROM questions WHERE module_id = ? AND position > 100000').run(moduleId);
}

module.exports = { open, openDefault, syncContent, transaction };
