import { transaction } from './db.js';

const PUBLIC_QUESTION_FIELDS = 'q.id, q.lesson_id AS lessonId, q.type, q.prompt, q.code';

export function normalizeText(value) {
  return String(value ?? '')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\s*;+$/, '');
}

export function createRepository(db) {
  const stmt = (sql) => db.prepare(sql);

  const q = {
    modules: stmt('SELECT id, slug, title, description FROM modules ORDER BY position'),
    lessonsByModule: stmt(`
      SELECT l.id, l.slug, l.title, l.summary,
             (SELECT COUNT(*) FROM questions WHERE lesson_id = l.id) AS questionCount,
             (SELECT COUNT(*) FROM questions qq WHERE qq.lesson_id = l.id AND
                (SELECT is_correct FROM attempts a WHERE a.question_id = qq.id ORDER BY a.id DESC LIMIT 1) = 1
             ) AS masteredCount,
             EXISTS (SELECT 1 FROM lesson_progress p WHERE p.lesson_id = l.id) AS completed
      FROM lessons l WHERE l.module_id = ? ORDER BY l.position`),
    lesson: stmt(`
      SELECT l.id, l.slug, l.title, l.summary, m.slug AS moduleSlug, m.title AS moduleTitle,
             EXISTS (SELECT 1 FROM lesson_progress p WHERE p.lesson_id = l.id) AS completed
      FROM lessons l JOIN modules m ON m.id = l.module_id WHERE l.slug = ?`),
    orderedLessons: stmt(`
      SELECT l.id, l.slug, l.title FROM lessons l
      JOIN modules m ON m.id = l.module_id ORDER BY m.position, l.position`),
    blocks: stmt('SELECT type, content FROM lesson_blocks WHERE lesson_id = ? ORDER BY position'),
    questionsByLesson: stmt(
      `SELECT ${PUBLIC_QUESTION_FIELDS} FROM questions q WHERE q.lesson_id = ? ORDER BY q.position`,
    ),
    questionById: stmt('SELECT id, lesson_id AS lessonId, type, prompt, code, explanation FROM questions WHERE id = ?'),
    optionsByQuestion: stmt('SELECT id, text FROM answers WHERE question_id = ? ORDER BY position'),
    answersFull: stmt('SELECT id, text, is_correct AS isCorrect FROM answers WHERE question_id = ? ORDER BY position'),
    insertAttempt: stmt('INSERT INTO attempts (question_id, given, is_correct) VALUES (?, ?, ?)'),
    completeLesson: stmt('INSERT OR IGNORE INTO lesson_progress (lesson_id) VALUES (?)'),
    uncompleteLesson: stmt('DELETE FROM lesson_progress WHERE lesson_id = ?'),
    quizAll: stmt(`SELECT ${PUBLIC_QUESTION_FIELDS} FROM questions q ORDER BY RANDOM() LIMIT ?`),
    quizModule: stmt(`
      SELECT ${PUBLIC_QUESTION_FIELDS} FROM questions q
      JOIN lessons l ON l.id = q.lesson_id JOIN modules m ON m.id = l.module_id
      WHERE m.slug = ? ORDER BY RANDOM() LIMIT ?`),
    quizReview: stmt(`
      SELECT ${PUBLIC_QUESTION_FIELDS} FROM questions q
      WHERE (SELECT is_correct FROM attempts a WHERE a.question_id = q.id ORDER BY a.id DESC LIMIT 1) = 0
      ORDER BY RANDOM() LIMIT ?`),
    totals: stmt(`
      SELECT
        (SELECT COUNT(*) FROM lessons) AS lessons,
        (SELECT COUNT(*) FROM lesson_progress) AS lessonsCompleted,
        (SELECT COUNT(*) FROM questions) AS questions,
        (SELECT COUNT(*) FROM questions qq WHERE
           (SELECT is_correct FROM attempts a WHERE a.question_id = qq.id ORDER BY a.id DESC LIMIT 1) = 1) AS questionsMastered,
        (SELECT COUNT(*) FROM questions qq WHERE
           (SELECT is_correct FROM attempts a WHERE a.question_id = qq.id ORDER BY a.id DESC LIMIT 1) = 0) AS questionsToReview,
        (SELECT COUNT(*) FROM attempts) AS attempts,
        (SELECT COALESCE(SUM(is_correct), 0) FROM attempts) AS attemptsCorrect`),
    resetAttempts: stmt('DELETE FROM attempts'),
    resetLessons: stmt('DELETE FROM lesson_progress'),
    countModules: stmt('SELECT COUNT(*) AS n FROM modules'),
  };

  const withOptions = (question) => {
    if (question.type === 'text') return { ...question, options: [] };
    return { ...question, options: q.optionsByQuestion.all(question.id) };
  };

  return {
    isEmpty: () => q.countModules.get().n === 0,

    listCourse() {
      return q.modules.all().map((m) => ({ ...m, lessons: q.lessonsByModule.all(m.id).map(toBool('completed')) }));
    },

    getLesson(slug) {
      const lesson = q.lesson.get(slug);
      if (!lesson) return null;
      const ordered = q.orderedLessons.all();
      const idx = ordered.findIndex((l) => l.id === lesson.id);
      return {
        ...toBool('completed')(lesson),
        blocks: q.blocks.all(lesson.id),
        previous: idx > 0 ? { slug: ordered[idx - 1].slug, title: ordered[idx - 1].title } : null,
        next: idx < ordered.length - 1 ? { slug: ordered[idx + 1].slug, title: ordered[idx + 1].title } : null,
      };
    },

    getLessonQuestions(slug) {
      const lesson = q.lesson.get(slug);
      if (!lesson) return null;
      return q.questionsByLesson.all(lesson.id).map(withOptions);
    },

    getQuiz({ mode = 'random', module, count = 10 }) {
      const limit = Math.min(Math.max(Number.parseInt(count, 10) || 10, 1), 50);
      let rows;
      if (mode === 'review') rows = q.quizReview.all(limit);
      else if (mode === 'module') rows = q.quizModule.all(module ?? '', limit);
      else rows = q.quizAll.all(limit);
      return rows.map(withOptions);
    },

    checkAnswer(questionId, payload) {
      const question = q.questionById.get(questionId);
      if (!question) return null;
      const answers = q.answersFull.all(questionId);
      const correctIds = answers.filter((a) => a.isCorrect).map((a) => a.id);
      let correct;
      let given;

      if (question.type === 'text') {
        given = normalizeText(payload?.text);
        correct = given !== '' && answers.some((a) => normalizeText(a.text) === given);
      } else {
        const selected = [...new Set(Array.isArray(payload?.selected) ? payload.selected.map(Number) : [])];
        given = JSON.stringify(selected.sort((a, b) => a - b));
        const sortedCorrect = [...correctIds].sort((a, b) => a - b);
        correct = selected.length === sortedCorrect.length && selected.every((id, i) => id === sortedCorrect[i]);
      }

      q.insertAttempt.run(questionId, given, correct ? 1 : 0);
      return {
        correct,
        explanation: question.explanation,
        correctAnswerIds: question.type === 'text' ? [] : correctIds,
        acceptedAnswers: question.type === 'text' ? answers.map((a) => a.text) : [],
      };
    },

    setLessonCompleted(slug, completed) {
      const lesson = q.lesson.get(slug);
      if (!lesson) return null;
      (completed ? q.completeLesson : q.uncompleteLesson).run(lesson.id);
      return { slug, completed: Boolean(completed) };
    },

    getProgress() {
      return q.totals.get();
    },

    resetProgress() {
      transaction(db, () => {
        q.resetAttempts.run();
        q.resetLessons.run();
      });
    },
  };
}

function toBool(...keys) {
  return (row) => {
    const copy = { ...row };
    for (const k of keys) copy[k] = Boolean(copy[k]);
    return copy;
  };
}
