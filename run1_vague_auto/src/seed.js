import { pathToFileURL } from 'node:url';
import { openDatabase, DEFAULT_DB_PATH, transaction } from './db.js';
import { modules as defaultModules } from '../content/index.js';

const BLOCK_TYPES = ['heading', 'text', 'code', 'note', 'warning'];

export function validateContent(modules) {
  const errors = [];
  const slugs = new Set();
  for (const mod of modules) {
    if (!mod.slug || !mod.title || !mod.description) errors.push(`Modul unvollständig: ${mod.slug}`);
    for (const lesson of mod.lessons) {
      const where = `${mod.slug}/${lesson.slug}`;
      if (slugs.has(lesson.slug)) errors.push(`Doppelter Lektions-Slug: ${lesson.slug}`);
      slugs.add(lesson.slug);
      if (!lesson.title || !lesson.summary) errors.push(`Lektion unvollständig: ${where}`);
      if (!lesson.blocks?.length) errors.push(`Lektion ohne Inhalt: ${where}`);
      for (const [type, content] of lesson.blocks ?? []) {
        if (!BLOCK_TYPES.includes(type) || !content) errors.push(`Ungültiger Block in ${where}: ${type}`);
      }
      if (!lesson.questions?.length) errors.push(`Lektion ohne Fragen: ${where}`);
      (lesson.questions ?? []).forEach((question, i) => {
        const label = `${where} Frage ${i + 1}`;
        if (!question.prompt || !question.explanation) errors.push(`${label}: Text oder Erklärung fehlt`);
        if (question.type === 'text') {
          if (!question.accepted?.length) errors.push(`${label}: keine akzeptierten Antworten`);
        } else if (question.type === 'single' || question.type === 'multiple') {
          const n = question.options?.length ?? 0;
          const correct = [].concat(question.correct ?? []);
          if (n < 2) errors.push(`${label}: zu wenige Optionen`);
          if (new Set(question.options).size !== n) errors.push(`${label}: doppelte Optionen`);
          if (!correct.length || correct.some((c) => !Number.isInteger(c) || c < 0 || c >= n)) {
            errors.push(`${label}: ungültiger Index für richtige Antwort`);
          }
          if (question.type === 'single' && correct.length !== 1) errors.push(`${label}: genau eine richtige Option nötig`);
          if (question.type === 'multiple' && (correct.length < 2 || correct.length >= n)) {
            errors.push(`${label}: Mehrfachauswahl braucht mehrere, aber nicht alle richtigen Optionen`);
          }
        } else {
          errors.push(`${label}: unbekannter Fragetyp ${question.type}`);
        }
      });
    }
  }
  return errors;
}

export function seedDatabase(db, { force = false, modules = defaultModules } = {}) {
  const exists = db.prepare('SELECT COUNT(*) AS n FROM modules').get().n > 0;
  if (exists && !force) return null;

  const errors = validateContent(modules);
  if (errors.length) throw new Error(`Kursinhalt ungültig:\n- ${errors.join('\n- ')}`);

  const insertModule = db.prepare('INSERT INTO modules (slug, title, description, position) VALUES (?, ?, ?, ?)');
  const insertLesson = db.prepare('INSERT INTO lessons (module_id, slug, title, summary, position) VALUES (?, ?, ?, ?, ?)');
  const insertBlock = db.prepare('INSERT INTO lesson_blocks (lesson_id, position, type, content) VALUES (?, ?, ?, ?)');
  const insertQuestion = db.prepare(
    'INSERT INTO questions (lesson_id, position, type, prompt, code, explanation) VALUES (?, ?, ?, ?, ?, ?)',
  );
  const insertAnswer = db.prepare('INSERT INTO answers (question_id, position, text, is_correct) VALUES (?, ?, ?, ?)');

  const counts = { modules: 0, lessons: 0, questions: 0 };
  transaction(db, () => {
    if (force) db.exec('DELETE FROM modules');
    modules.forEach((mod, mi) => {
      const moduleId = insertModule.run(mod.slug, mod.title, mod.description, mi + 1).lastInsertRowid;
      counts.modules++;
      mod.lessons.forEach((lesson, li) => {
        const lessonId = insertLesson.run(moduleId, lesson.slug, lesson.title, lesson.summary, li + 1).lastInsertRowid;
        counts.lessons++;
        lesson.blocks.forEach(([type, content], bi) => insertBlock.run(lessonId, bi + 1, type, content.trim()));
        lesson.questions.forEach((question, qi) => {
          const questionId = insertQuestion.run(
            lessonId,
            qi + 1,
            question.type,
            question.prompt,
            question.code?.trim() ?? null,
            question.explanation,
          ).lastInsertRowid;
          counts.questions++;
          if (question.type === 'text') {
            question.accepted.forEach((text, ai) => insertAnswer.run(questionId, ai + 1, text, 1));
          } else {
            const correct = new Set([].concat(question.correct));
            question.options.forEach((text, ai) => insertAnswer.run(questionId, ai + 1, text, correct.has(ai) ? 1 : 0));
          }
        });
      });
    });
  });
  return counts;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const force = process.argv.includes('--force');
  const dbPath = process.env.DB_PATH || DEFAULT_DB_PATH;
  const db = openDatabase(dbPath);
  const result = seedDatabase(db, { force });
  if (result) {
    console.log(`Fertig: ${result.modules} Module, ${result.lessons} Lektionen, ${result.questions} Fragen in ${dbPath}.`);
  } else {
    console.log('Datenbank enthält bereits Inhalte. Mit "npm run reseed" werden Inhalte (und Lernfortschritt) neu geschrieben.');
  }
  db.close();
}
