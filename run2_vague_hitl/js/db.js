// Datenzugriff: Inhalte (schreibgeschützt) und Lernfortschritt (lokal) liegen in SQLite-Datenbanken,
// die per sql.js direkt im Browser laufen. Alle Inhalte werden bei Bedarf per SQL abgefragt.
const Store = (() => {
  const PROGRESS_KEY = 'jsKurs.progress.v1';
  const PROGRESS_SCHEMA = `
    CREATE TABLE IF NOT EXISTS lesson_progress (
      lesson_id    INTEGER PRIMARY KEY,
      chapter_id   INTEGER NOT NULL,
      completed_at TEXT    NOT NULL
    );
    CREATE TABLE IF NOT EXISTS quiz_attempts (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      chapter_id INTEGER NOT NULL,
      taken_at   TEXT    NOT NULL,
      correct    INTEGER NOT NULL,
      total      INTEGER NOT NULL,
      passed     INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS attempt_answers (
      attempt_id  INTEGER NOT NULL,
      question_id INTEGER NOT NULL,
      selected    TEXT    NOT NULL,
      is_correct  INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS exercise_progress (
      exercise_id INTEGER PRIMARY KEY,
      chapter_id  INTEGER NOT NULL,
      passed      INTEGER NOT NULL DEFAULT 0,
      code        TEXT    NOT NULL,
      updated_at  TEXT    NOT NULL
    );`;

  let SQL;
  let content;
  let progress;
  let persistent = true;
  let threshold = 0.8;

  const toBase64 = (bytes) => {
    let s = '';
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s);
  };
  const fromBase64 = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));

  function rows(db, sql, params = []) {
    const stmt = db.prepare(sql);
    stmt.bind(params);
    const out = [];
    while (stmt.step()) out.push(stmt.getAsObject());
    stmt.free();
    return out;
  }
  const one = (db, sql, params) => rows(db, sql, params)[0] || null;
  const now = () => new Date().toISOString();

  async function loadContentBytes() {
    if (/^https?:$/.test(location.protocol)) {
      try {
        const res = await fetch('data/content.sqlite', { cache: 'no-cache' });
        if (res.ok) return new Uint8Array(await res.arrayBuffer());
      } catch (e) { /* Fallback auf eingebettete Kopie */ }
    }
    if (window.CONTENT_DB_BASE64) return fromBase64(window.CONTENT_DB_BASE64);
    throw new Error('Die Inhaltsdatenbank (data/content.sqlite) konnte nicht geladen werden.');
  }

  function openProgress(bytes) {
    const db = bytes ? new SQL.Database(bytes) : new SQL.Database();
    db.run(PROGRESS_SCHEMA);
    return db;
  }

  function savePending() {
    try {
      localStorage.setItem(PROGRESS_KEY, toBase64(progress.export()));
      persistent = true;
    } catch (e) {
      persistent = false;
    }
  }

  async function init() {
    SQL = await initSqlJs();
    content = new SQL.Database(await loadContentBytes());
    const meta = rows(content, 'SELECT key, value FROM meta');
    const t = meta.find((m) => m.key === 'pass_threshold');
    if (t) threshold = Number(t.value);

    let stored = null;
    try {
      const b64 = localStorage.getItem(PROGRESS_KEY);
      if (b64) stored = fromBase64(b64);
    } catch (e) {
      persistent = false;
    }
    try {
      progress = openProgress(stored);
    } catch (e) {
      progress = openProgress(null); // beschädigter Fortschritt -> neu beginnen
    }
  }

  // ---------- Inhalte ----------
  function getChapters() {
    const chapters = rows(content, `
      SELECT c.id, c.position, c.code, c.title, c.summary,
        (SELECT COUNT(*) FROM lessons   l WHERE l.chapter_id = c.id) AS lesson_count,
        (SELECT COUNT(*) FROM questions q WHERE q.chapter_id = c.id) AS question_count,
        (SELECT COUNT(*) FROM exercises e WHERE e.chapter_id = c.id) AS exercise_count
      FROM chapters c ORDER BY c.position`);
    const quiz = quizSummary();
    const lessons = rows(progress, 'SELECT chapter_id, COUNT(*) AS n FROM lesson_progress GROUP BY chapter_id');
    const exercises = rows(progress, 'SELECT chapter_id, COUNT(*) AS n FROM exercise_progress WHERE passed = 1 GROUP BY chapter_id');
    return chapters.map((c) => {
      const q = quiz[c.id] || { attempts: 0, bestCorrect: 0 };
      const exercisesDone = (exercises.find((e) => e.chapter_id === c.id) || { n: 0 }).n;
      return {
        ...c,
        lessons_done: (lessons.find((l) => l.chapter_id === c.id) || { n: 0 }).n,
        exercises_done: exercisesDone,
        quiz: { attempts: q.attempts, bestCorrect: q.bestCorrect },
        unit: unitScore(c, q, exercisesDone),
      };
    });
  }

  // Einheitsergebnis: richtige Quizantworten (bester Versuch) + gelöste Übungen, bezogen auf alle Fragen + Übungen.
  function unitScore(c, quiz, exercisesDone) {
    const total = c.question_count + c.exercise_count;
    const earned = Math.min(quiz.bestCorrect, c.question_count) + Math.min(exercisesDone, c.exercise_count);
    const ratio = total ? earned / total : 0;
    return {
      earned,
      total,
      ratio,
      started: quiz.attempts > 0 || exercisesDone > 0,
      passed: quiz.attempts > 0 && ratio >= threshold - 1e-9,
    };
  }

  function getChapter(id) {
    const c = one(content, 'SELECT * FROM chapters WHERE id = ?', [id]);
    if (!c) return null;
    c.outcomes = JSON.parse(c.outcomes);
    return c;
  }

  const getLessons = (chapterId) => rows(content,
    'SELECT id, chapter_id, position, title FROM lessons WHERE chapter_id = ? ORDER BY position', [chapterId])
    .map((l) => ({ ...l, done: !!one(progress, 'SELECT 1 AS x FROM lesson_progress WHERE lesson_id = ?', [l.id]) }));

  const getLesson = (id) => one(content, 'SELECT * FROM lessons WHERE id = ?', [id]);

  // Fragen und Antwortoptionen – ohne Lösung (die wird erst beim Auswerten aus der DB gelesen)
  function getQuiz(chapterId) {
    const questions = rows(content, `
      SELECT q.id, q.text,
        (SELECT COUNT(*) FROM answers a WHERE a.question_id = q.id AND a.is_correct = 1) AS correct_count
      FROM questions q WHERE q.chapter_id = ? ORDER BY q.position`, [chapterId]);
    return questions.map((q) => ({
      ...q,
      answers: rows(content, 'SELECT id, text FROM answers WHERE question_id = ? ORDER BY position', [q.id]),
    }));
  }

  // selections: { [questionId]: [answerId, ...] }
  function gradeQuiz(chapterId, selections) {
    const questions = rows(content, 'SELECT id, text, explanation FROM questions WHERE chapter_id = ? ORDER BY position', [chapterId]);
    const review = questions.map((q) => {
      const answers = rows(content, 'SELECT id, text, is_correct FROM answers WHERE question_id = ? ORDER BY position', [q.id]);
      const selected = (selections[q.id] || []).map(Number);
      const correctIds = answers.filter((a) => a.is_correct).map((a) => a.id);
      const isCorrect = selected.length === correctIds.length && correctIds.every((id) => selected.includes(id));
      return { ...q, answers, selected, isCorrect };
    });
    const correct = review.filter((r) => r.isCorrect).length;
    const total = review.length;
    const passed = total > 0 && correct / total >= threshold - 1e-9;

    progress.run('INSERT INTO quiz_attempts(chapter_id, taken_at, correct, total, passed) VALUES (?,?,?,?,?)',
      [chapterId, now(), correct, total, passed ? 1 : 0]);
    const attemptId = one(progress, 'SELECT last_insert_rowid() AS id').id;
    review.forEach((r) => progress.run(
      'INSERT INTO attempt_answers(attempt_id, question_id, selected, is_correct) VALUES (?,?,?,?)',
      [attemptId, r.id, JSON.stringify(r.selected), r.isCorrect ? 1 : 0]));
    savePending();
    const unit = getChapters().find((c) => c.id === chapterId).unit;
    return { correct, total, passed, unit, threshold, review };
  }

  function quizSummary() {
    const out = {};
    rows(progress, `
      SELECT chapter_id, COUNT(*) AS attempts, MAX(correct) AS best_correct
      FROM quiz_attempts GROUP BY chapter_id`).forEach((r) => {
      out[r.chapter_id] = { attempts: r.attempts, bestCorrect: r.best_correct };
    });
    return out;
  }

  function getExercises(chapterId) {
    return rows(content, 'SELECT id, chapter_id, position, title FROM exercises WHERE chapter_id = ? ORDER BY position', [chapterId])
      .map((e) => {
        const p = one(progress, 'SELECT passed FROM exercise_progress WHERE exercise_id = ?', [e.id]);
        return { ...e, passed: !!(p && p.passed) };
      });
  }

  function getExercise(id) {
    const e = one(content, 'SELECT * FROM exercises WHERE id = ?', [id]);
    if (!e) return null;
    e.tests = rows(content,
      'SELECT description, expression, expected FROM exercise_tests WHERE exercise_id = ? ORDER BY position', [id])
      .map((t) => ({ ...t, expected: JSON.parse(t.expected) }));
    const p = one(progress, 'SELECT code, passed FROM exercise_progress WHERE exercise_id = ?', [id]);
    e.savedCode = p ? p.code : null;
    e.passed = !!(p && p.passed);
    return e;
  }

  // ---------- Fortschritt ----------
  function markLesson(lessonId, chapterId) {
    progress.run('INSERT OR IGNORE INTO lesson_progress(lesson_id, chapter_id, completed_at) VALUES (?,?,?)',
      [lessonId, chapterId, now()]);
    savePending();
  }

  function saveExercise(exerciseId, chapterId, code, passed) {
    progress.run(`
      INSERT INTO exercise_progress(exercise_id, chapter_id, passed, code, updated_at) VALUES (?,?,?,?,?)
      ON CONFLICT(exercise_id) DO UPDATE SET
        passed = MAX(passed, excluded.passed), code = excluded.code, updated_at = excluded.updated_at`,
    [exerciseId, chapterId, passed ? 1 : 0, code, now()]);
    savePending();
  }

  function getAttempts(chapterId) {
    return rows(progress, 'SELECT taken_at, correct, total, passed FROM quiz_attempts WHERE chapter_id = ? ORDER BY id DESC LIMIT 10', [chapterId]);
  }

  function resetProgress() {
    progress.close();
    progress = openProgress(null);
    savePending();
  }

  const exportProgress = () => progress.export();

  function importProgress(bytes) {
    const candidate = new SQL.Database(bytes);
    try {
      rows(candidate, 'SELECT COUNT(*) FROM quiz_attempts');
      rows(candidate, 'SELECT COUNT(*) FROM lesson_progress');
      rows(candidate, 'SELECT COUNT(*) FROM exercise_progress');
    } catch (e) {
      candidate.close();
      throw new Error('Die Datei ist keine gültige Fortschrittsdatei.');
    }
    progress.close();
    progress = candidate;
    savePending();
  }

  return {
    init, getChapters, getChapter, getLessons, getLesson, getQuiz, gradeQuiz, getAttempts,
    getExercises, getExercise, markLesson, saveExercise, resetProgress, exportProgress, importProgress,
    get persistent() { return persistent; },
    get threshold() { return threshold; },
  };
})();
