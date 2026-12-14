import express from 'express';
import { transaction } from '../db.js';
import { PASS_PERCENT } from '../config.js';
import { gradeAnswer, isPassed, percent } from '../grading.js';

class HttpError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

const LEARNER_ID = /^[A-Za-z0-9-]{16,64}$/;

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const toInt = (value, name) => {
  const n = Number(value);
  if (!Number.isInteger(n) || n < 0) throw new HttpError(400, 'BAD_REQUEST', `Ungültiger Wert für ${name}.`);
  return n;
};

export function createApiRouter(db) {
  const router = express.Router();
  const q = (sql) => db.prepare(sql);

  // ------------------------------------------------------------ Lernende
  // Die Lernenden-ID kommt aus dem Browser (X-Learner-Id). Es gibt keine Konten und keine
  // personenbezogenen Daten; die ID dient nur dazu, den Lernfortschritt zuzuordnen.
  function learnerId(req, { required }) {
    const id = req.get('X-Learner-Id');
    if (!id) {
      if (required) throw new HttpError(400, 'LEARNER_REQUIRED', 'Header X-Learner-Id fehlt.');
      return null;
    }
    if (!LEARNER_ID.test(id)) throw new HttpError(400, 'LEARNER_INVALID', 'Ungültige Lernenden-ID.');
    return id;
  }

  function touchLearner(id) {
    q(`INSERT INTO learners (id) VALUES (?)
       ON CONFLICT(id) DO UPDATE SET last_seen_at = datetime('now')`).run(id);
  }

  function getModule(slug) {
    const mod = q('SELECT * FROM modules WHERE slug = ?').get(slug);
    if (!mod) throw new HttpError(404, 'NOT_FOUND', 'Lerneinheit nicht gefunden.');
    return mod;
  }

  // ------------------------------------------------------------ Fortschritt
  const progressSql = `
    SELECT m.id, m.slug, m.position, m.title, m.summary, m.minutes, m.mdn_url,
      (SELECT COUNT(*) FROM sections s WHERE s.module_id = m.id) AS section_count,
      (SELECT COUNT(*) FROM questions qu WHERE qu.module_id = m.id) AS question_count,
      (SELECT COUNT(*) FROM section_progress sp JOIN sections s ON s.id = sp.section_id
         WHERE s.module_id = m.id AND sp.learner_id = :learner) AS sections_read,
      (SELECT COUNT(*) FROM attempts a WHERE a.learner_id = :learner AND a.module_id = m.id
         AND a.mode = 'quiz' AND a.finished_at IS NOT NULL) AS quiz_attempts,
      (SELECT MAX(a.score_percent) FROM attempts a WHERE a.learner_id = :learner AND a.module_id = m.id
         AND a.mode = 'quiz' AND a.finished_at IS NOT NULL) AS best_score,
      (SELECT COALESCE(MAX(a.passed), 0) FROM attempts a WHERE a.learner_id = :learner AND a.module_id = m.id
         AND a.mode = 'quiz' AND a.finished_at IS NOT NULL) AS passed,
      (SELECT COUNT(*) FROM v_latest_answers la JOIN questions qu ON qu.id = la.question_id
         WHERE la.learner_id = :learner AND qu.module_id = m.id AND la.is_correct = 0) AS wrong_count
    FROM modules m`;

  function shapeProgress(row) {
    const passed = row.passed === 1;
    const started = row.sections_read > 0 || row.quiz_attempts > 0;
    return {
      id: row.id,
      slug: row.slug,
      position: row.position,
      title: row.title,
      summary: row.summary,
      minutes: row.minutes,
      mdnUrl: row.mdn_url,
      sectionCount: row.section_count,
      questionCount: row.question_count,
      sectionsRead: row.sections_read,
      quizAttempts: row.quiz_attempts,
      bestScore: row.best_score,
      passed,
      wrongCount: row.wrong_count,
      status: passed ? 'passed' : started ? 'in_progress' : 'open',
    };
  }

  function overview(learner) {
    const rows = q(`${progressSql} ORDER BY m.position`).all({ learner: learner ?? '' });
    const modules = rows.map(shapeProgress);
    const passedCount = modules.filter((m) => m.passed).length;
    return {
      passPercent: PASS_PERCENT,
      modules,
      summary: {
        total: modules.length,
        passed: passedCount,
        percent: modules.length ? Math.round((passedCount * 100) / modules.length) : 0,
        sectionsRead: modules.reduce((n, m) => n + m.sectionsRead, 0),
        sectionsTotal: modules.reduce((n, m) => n + m.sectionCount, 0),
      },
    };
  }

  router.get('/health', (req, res) => {
    res.json({ status: 'ok', modules: q('SELECT COUNT(*) AS n FROM modules').get().n });
  });

  router.get('/modules', (req, res) => {
    res.json(overview(learnerId(req, { required: false })));
  });

  router.get('/modules/:slug', (req, res) => {
    const learner = learnerId(req, { required: false }) ?? '';
    const mod = getModule(req.params.slug);
    const progress = shapeProgress(q(`${progressSql} WHERE m.id = :id`).get({ learner, id: mod.id }));
    const goals = q('SELECT text FROM module_goals WHERE module_id = ? ORDER BY position').all(mod.id).map((g) => g.text);
    const read = new Set(
      q(`SELECT sp.section_id FROM section_progress sp JOIN sections s ON s.id = sp.section_id
         WHERE sp.learner_id = ? AND s.module_id = ?`).all(learner, mod.id).map((r) => r.section_id),
    );
    const sections = q('SELECT id, position, title, body_md FROM sections WHERE module_id = ? ORDER BY position')
      .all(mod.id)
      .map((s) => ({ id: s.id, position: s.position, title: s.title, body: s.body_md, read: read.has(s.id) }));
    const neighbours = q('SELECT slug, title, position FROM modules ORDER BY position').all();
    const idx = neighbours.findIndex((m) => m.slug === mod.slug);
    res.json({
      ...progress,
      goals,
      sections,
      passPercent: PASS_PERCENT,
      previous: neighbours[idx - 1] ?? null,
      next: neighbours[idx + 1] ?? null,
    });
  });

  router.post('/modules/:slug/sections/:position/read', (req, res) => {
    const learner = learnerId(req, { required: true });
    const mod = getModule(req.params.slug);
    const section = q('SELECT id FROM sections WHERE module_id = ? AND position = ?').get(mod.id, toInt(req.params.position, 'position'));
    if (!section) throw new HttpError(404, 'NOT_FOUND', 'Abschnitt nicht gefunden.');
    touchLearner(learner);
    q('INSERT OR IGNORE INTO section_progress (learner_id, section_id) VALUES (?, ?)').run(learner, section.id);
    res.json({ ok: true });
  });

  router.delete('/progress', (req, res) => {
    const learner = learnerId(req, { required: true });
    q('DELETE FROM learners WHERE id = ?').run(learner);
    res.json({ ok: true });
  });

  // ------------------------------------------------------------ Quiz / Üben
  function loadQuestions(ids) {
    if (!ids.length) return [];
    const marks = ids.map(() => '?').join(',');
    const questions = q(`SELECT * FROM questions WHERE id IN (${marks})`).all(...ids);
    const options = q(`SELECT * FROM answer_options WHERE question_id IN (${marks}) ORDER BY position`).all(...ids);
    const accepted = q(`SELECT * FROM accepted_answers WHERE question_id IN (${marks}) ORDER BY id`).all(...ids);
    const tests = q(`SELECT * FROM code_tests WHERE question_id IN (${marks}) ORDER BY position`).all(...ids);
    return questions.map((row) => ({
      ...row,
      options: options.filter((o) => o.question_id === row.id),
      accepted: accepted.filter((a) => a.question_id === row.id),
      tests: tests.filter((t) => t.question_id === row.id),
    }));
  }

  // Frageobjekt ohne Loesungsdaten (wird an den Browser geschickt).
  function publicQuestion(row, index) {
    return {
      id: row.id,
      number: index + 1,
      type: row.type,
      prompt: row.prompt,
      options: shuffle(row.options.map((o) => ({ id: o.id, text: o.text }))),
      starter: row.type === 'code' ? row.code_starter : undefined,
      html: row.type === 'code' ? row.html_fixture : undefined,
      tests: row.type === 'code' ? row.tests.map((t) => ({ id: t.id, description: t.description, code: t.test_code })) : undefined,
    };
  }

  function getAttempt(req) {
    const learner = learnerId(req, { required: true });
    const attempt = q('SELECT * FROM attempts WHERE id = ? AND learner_id = ?').get(toInt(req.params.id, 'id'), learner);
    if (!attempt) throw new HttpError(404, 'NOT_FOUND', 'Durchlauf nicht gefunden.');
    return attempt;
  }

  router.post('/modules/:slug/attempts', (req, res) => {
    const learner = learnerId(req, { required: true });
    const mod = getModule(req.params.slug);
    const mode = req.body?.mode === 'practice' ? 'practice' : 'quiz';
    const scope = req.body?.scope === 'all' ? 'all' : 'wrong';

    let ids = q('SELECT id FROM questions WHERE module_id = ? ORDER BY position').all(mod.id).map((r) => r.id);
    if (mode === 'practice' && scope === 'wrong') {
      const wrong = new Set(
        q(`SELECT la.question_id FROM v_latest_answers la JOIN questions qu ON qu.id = la.question_id
           WHERE la.learner_id = ? AND qu.module_id = ? AND la.is_correct = 0`).all(learner, mod.id).map((r) => r.question_id),
      );
      ids = ids.filter((id) => wrong.has(id));
      if (!ids.length) throw new HttpError(409, 'NOTHING_TO_PRACTICE', 'Es gibt aktuell keine falsch beantworteten Fragen zum Üben.');
    }

    touchLearner(learner);
    const attemptId = transaction(db, () => {
      const { id } = q('INSERT INTO attempts (learner_id, module_id, mode, total_count) VALUES (?, ?, ?, ?) RETURNING id')
        .get(learner, mod.id, mode, ids.length);
      ids.forEach((qid, i) => q('INSERT INTO attempt_questions (attempt_id, question_id, position) VALUES (?, ?, ?)').run(id, qid, i + 1));
      return id;
    });
    const byId = new Map(loadQuestions(ids).map((r) => [r.id, r]));
    res.status(201).json({
      attempt: { id: attemptId, mode, total: ids.length, passPercent: PASS_PERCENT },
      questions: ids.map((id, i) => publicQuestion(byId.get(id), i)),
    });
  });

  // Vollständige Rückmeldung zu einer Frage (inkl. Lösung).
  function review(row, answerRow, number) {
    const given = answerRow ? JSON.parse(answerRow.answer_json) : null;
    return {
      questionId: row.id,
      number,
      type: row.type,
      prompt: row.prompt,
      answered: Boolean(answerRow) && answerRow.answer_json !== 'null',
      correct: answerRow ? answerRow.is_correct === 1 : false,
      given,
      explanation: row.explanation,
      options: row.options.map((o) => ({ id: o.id, text: o.text, correct: o.is_correct === 1 })),
      solution: row.solution,
      tests: row.type === 'code' ? row.tests.map((t) => ({ description: t.description })) : undefined,
    };
  }

  router.post('/attempts/:id/answers', (req, res) => {
    const attempt = getAttempt(req);
    if (attempt.finished_at) throw new HttpError(409, 'ATTEMPT_FINISHED', 'Dieser Durchlauf ist bereits abgeschlossen.');
    const questionId = toInt(req.body?.questionId, 'questionId');
    const member = q('SELECT position FROM attempt_questions WHERE attempt_id = ? AND question_id = ?').get(attempt.id, questionId);
    if (!member) throw new HttpError(400, 'BAD_REQUEST', 'Frage gehört nicht zu diesem Durchlauf.');

    const [question] = loadQuestions([questionId]);
    const answer = req.body?.answer;
    const correct = gradeAnswer(question, answer);
    const stored = JSON.stringify(answer ?? null);
    if (stored.length > 30000) throw new HttpError(413, 'TOO_LARGE', 'Antwort zu lang.');
    q(`INSERT INTO attempt_answers (attempt_id, question_id, answer_json, is_correct) VALUES (?, ?, ?, ?)
       ON CONFLICT(attempt_id, question_id) DO UPDATE SET answer_json = excluded.answer_json,
         is_correct = excluded.is_correct, answered_at = datetime('now')`).run(attempt.id, questionId, stored, correct ? 1 : 0);

    // Im Quiz wird erst am Ende ausgewertet; beim Üben gibt es sofort Rückmeldung.
    if (attempt.mode === 'practice') {
      res.json({ saved: true, feedback: review(question, { answer_json: stored, is_correct: correct ? 1 : 0 }, member.position) });
    } else {
      res.json({ saved: true });
    }
  });

  function result(attempt) {
    const rows = q('SELECT question_id, position FROM attempt_questions WHERE attempt_id = ? ORDER BY position').all(attempt.id);
    const questions = new Map(loadQuestions(rows.map((r) => r.question_id)).map((r) => [r.id, r]));
    const answers = new Map(q('SELECT * FROM attempt_answers WHERE attempt_id = ?').all(attempt.id).map((a) => [a.question_id, a]));
    const mod = q('SELECT slug, title FROM modules WHERE id = ?').get(attempt.module_id);
    return {
      attempt: {
        id: attempt.id,
        mode: attempt.mode,
        module: mod,
        total: attempt.total_count,
        correct: attempt.correct_count,
        percent: attempt.score_percent,
        passed: attempt.passed === null ? null : attempt.passed === 1,
        passPercent: PASS_PERCENT,
        finishedAt: attempt.finished_at,
      },
      review: rows.map((r) => review(questions.get(r.question_id), answers.get(r.question_id), r.position)),
    };
  }

  router.post('/attempts/:id/finish', (req, res) => {
    let attempt = getAttempt(req);
    if (!attempt.finished_at) {
      // Unbeantwortete Fragen zählen als falsch und erscheinen damit auch in "falsche Fragen üben".
      q(`INSERT OR IGNORE INTO attempt_answers (attempt_id, question_id, answer_json, is_correct)
         SELECT attempt_id, question_id, 'null', 0 FROM attempt_questions WHERE attempt_id = ?`).run(attempt.id);
      const { n } = q('SELECT COUNT(*) AS n FROM attempt_answers WHERE attempt_id = ? AND is_correct = 1').get(attempt.id);
      const total = attempt.total_count;
      const passed = attempt.mode === 'quiz' ? (isPassed(n, total, PASS_PERCENT) ? 1 : 0) : null;
      q(`UPDATE attempts SET finished_at = datetime('now'), correct_count = ?, score_percent = ?, passed = ? WHERE id = ?`)
        .run(n, percent(n, total), passed, attempt.id);
      attempt = q('SELECT * FROM attempts WHERE id = ?').get(attempt.id);
    }
    res.json(result(attempt));
  });

  router.get('/attempts/:id', (req, res) => {
    const attempt = getAttempt(req);
    if (!attempt.finished_at) throw new HttpError(409, 'ATTEMPT_OPEN', 'Dieser Durchlauf ist noch nicht abgeschlossen.');
    res.json(result(attempt));
  });

  router.get('/modules/:slug/attempts', (req, res) => {
    const learner = learnerId(req, { required: false }) ?? '';
    const mod = getModule(req.params.slug);
    const rows = q(`SELECT id, mode, finished_at, total_count, correct_count, score_percent, passed FROM attempts
                    WHERE learner_id = ? AND module_id = ? AND finished_at IS NOT NULL
                    ORDER BY id DESC LIMIT 20`).all(learner, mod.id);
    res.json(rows.map((r) => ({
      id: r.id, mode: r.mode, finishedAt: r.finished_at, total: r.total_count,
      correct: r.correct_count, percent: r.score_percent, passed: r.passed === null ? null : r.passed === 1,
    })));
  });

  router.use((req, res) => {
    res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Unbekannter API-Endpunkt.' } });
  });

  return router;
}

export { HttpError };
