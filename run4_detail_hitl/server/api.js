'use strict';
const crypto = require('node:crypto');
const { grade, sanitizeResponse } = require('./grading');
const { PASS_THRESHOLD } = require('./config');
const { transaction } = require('./db');

class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function createApi(db) {
  const q = {
    modules: db.prepare('SELECT * FROM modules ORDER BY position'),
    moduleBySlug: db.prepare('SELECT * FROM modules WHERE slug = ?'),
    sections: db.prepare('SELECT id, position, title FROM sections WHERE module_id = ? ORDER BY position'),
    sectionByPos: db.prepare('SELECT id, position, title FROM sections WHERE module_id = ? AND position = ?'),
    blocks: db.prepare('SELECT type, lang, body FROM content_blocks WHERE section_id = ? ORDER BY position'),
    doneSections: db.prepare(`SELECT sp.section_id FROM section_progress sp
      JOIN sections s ON s.id = sp.section_id WHERE sp.user_id = ? AND s.module_id = ?`),
    questions: db.prepare('SELECT * FROM questions WHERE module_id = ? ORDER BY position'),
    questionById: db.prepare('SELECT * FROM questions WHERE id = ?'),
    options: db.prepare('SELECT id, text, is_correct FROM answer_options WHERE question_id = ? ORDER BY position'),
    accepted: db.prepare('SELECT match_type, value FROM accepted_answers WHERE question_id = ?'),
    exercise: db.prepare('SELECT * FROM code_exercises WHERE question_id = ?'),
    tests: db.prepare('SELECT description, call_expr, expected FROM code_tests WHERE question_id = ? ORDER BY position'),
    ensureUser: db.prepare('INSERT INTO users (id) VALUES (?)'),
    user: db.prepare('SELECT id FROM users WHERE id = ?'),
    touchUser: db.prepare("UPDATE users SET last_seen = datetime('now') WHERE id = ?"),
    completeSection: db.prepare('INSERT OR IGNORE INTO section_progress (user_id, section_id) VALUES (?, ?)'),
    stats: db.prepare(`
      SELECT m.id AS module_id,
        (SELECT COUNT(*) FROM sections s WHERE s.module_id = m.id) AS sections,
        (SELECT COUNT(*) FROM section_progress sp JOIN sections s ON s.id = sp.section_id
           WHERE s.module_id = m.id AND sp.user_id = :u) AS sections_done,
        (SELECT COUNT(*) FROM questions qu WHERE qu.module_id = m.id) AS questions,
        (SELECT COUNT(*) FROM attempts a WHERE a.module_id = m.id AND a.user_id = :u AND a.finished_at IS NOT NULL) AS attempts,
        (SELECT MAX(a.score_percent) FROM attempts a WHERE a.module_id = m.id AND a.user_id = :u AND a.finished_at IS NOT NULL) AS best_score,
        (SELECT MAX(a.passed) FROM attempts a WHERE a.module_id = m.id AND a.user_id = :u AND a.finished_at IS NOT NULL) AS passed,
        (SELECT COUNT(*) FROM question_results r JOIN questions qu ON qu.id = r.question_id
           WHERE qu.module_id = m.id AND r.user_id = :u AND r.last_correct = 0) AS wrong
      FROM modules m ORDER BY m.position`),
    wrongQuestions: db.prepare(`SELECT qu.id FROM questions qu JOIN question_results r ON r.question_id = qu.id
      WHERE qu.module_id = ? AND r.user_id = ? AND r.last_correct = 0 ORDER BY qu.position`),
    createAttempt: db.prepare('INSERT INTO attempts (user_id, module_id, question_ids) VALUES (?, ?, ?)'),
    attempt: db.prepare('SELECT * FROM attempts WHERE id = ?'),
    finishAttempt: db.prepare(`UPDATE attempts SET finished_at = datetime('now'), correct_count = ?, total = ?,
      score_percent = ?, passed = ? WHERE id = ?`),
    saveAnswer: db.prepare('INSERT OR REPLACE INTO attempt_answers (attempt_id, question_id, response, is_correct) VALUES (?, ?, ?, ?)'),
    saveResult: db.prepare(`INSERT INTO question_results (user_id, question_id, last_correct, times_correct, times_wrong)
      VALUES (:u, :q, :c, :tc, :tw)
      ON CONFLICT(user_id, question_id) DO UPDATE SET last_correct = :c,
        times_correct = times_correct + :tc, times_wrong = times_wrong + :tw, updated_at = datetime('now')`),
    history: db.prepare(`SELECT id, finished_at, correct_count, total, score_percent, passed FROM attempts
      WHERE user_id = ? AND module_id = ? AND finished_at IS NOT NULL ORDER BY id DESC LIMIT 10`),
  };

  function loadQuestion(row) {
    const question = { ...row };
    if (row.type === 'single' || row.type === 'multiple') question.options = q.options.all(row.id);
    if (row.type === 'open') question.accepted = q.accepted.all(row.id);
    if (row.type === 'code') {
      question.exercise = q.exercise.get(row.id);
      question.tests = q.tests.all(row.id);
    }
    return question;
  }

  /** Aufgabe ohne Lösung für den Client. */
  function publicQuestion(row) {
    const full = loadQuestion(row);
    const out = { id: full.id, type: full.type, prompt: full.prompt, hint: full.hint };
    if (full.options) out.options = shuffle(full.options).map((o) => ({ id: o.id, text: o.text }));
    if (full.type === 'code') {
      out.exercise = {
        environment: full.exercise.environment,
        setupHtml: full.exercise.setup_html,
        starter: full.exercise.starter_code,
        tests: full.tests.map((t) => ({ description: t.description, call: t.call_expr, expected: JSON.parse(t.expected) })),
      };
    }
    return out;
  }

  /** Auflösung (erst nach der Abgabe). */
  function reveal(full, correct, response) {
    const out = { questionId: full.id, correct, explanation: full.explanation };
    if (full.options) out.correctOptionIds = full.options.filter((o) => o.is_correct).map((o) => o.id);
    if (full.type === 'open') out.sample = full.sample_solution;
    if (full.type === 'code') out.solution = full.sample_solution;
    if (response) out.response = response;
    return out;
  }

  function recordResult(userId, questionId, correct) {
    q.saveResult.run({ u: userId, q: questionId, c: correct ? 1 : 0, tc: correct ? 1 : 0, tw: correct ? 0 : 1 });
  }

  function getModule(slug) {
    const m = q.moduleBySlug.get(slug);
    if (!m) throw new HttpError(404, 'Modul nicht gefunden');
    return m;
  }

  function moduleStatus(s) {
    if (s.passed) return 'passed';
    if (s.sections_done > 0 || s.attempts > 0) return 'in_progress';
    return 'new';
  }

  function statsFor(userId) {
    const byId = new Map(q.stats.all({ u: userId }).map((s) => [s.module_id, s]));
    return byId;
  }

  const routes = [];
  const route = (method, pattern, handler, opts = {}) => {
    const keys = [];
    const re = new RegExp('^' + pattern.replace(/:(\w+)/g, (_, k) => { keys.push(k); return '([^/]+)'; }) + '$');
    routes.push({ method, re, keys, handler, auth: opts.auth !== false });
  };

  route('POST', '/api/users', () => {
    const id = crypto.randomUUID();
    q.ensureUser.run(id);
    return { id };
  }, { auth: false });

  route('GET', '/api/overview', ({ userId }) => {
    const stats = statsFor(userId);
    const modules = q.modules.all().map((m) => {
      const s = stats.get(m.id);
      return {
        slug: m.slug, position: m.position, title: m.title, summary: m.summary,
        sections: s.sections, sectionsDone: s.sections_done, questions: s.questions,
        attempts: s.attempts, bestScore: s.best_score, passed: !!s.passed, wrong: s.wrong,
        status: moduleStatus(s),
      };
    });
    return { threshold: PASS_THRESHOLD, modules };
  });

  route('GET', '/api/modules/:slug', ({ userId, params }) => {
    const m = getModule(params.slug);
    const done = new Set(q.doneSections.all(userId, m.id).map((r) => r.section_id));
    const s = statsFor(userId).get(m.id);
    return {
      slug: m.slug, position: m.position, title: m.title, summary: m.summary, mdnUrl: m.mdn_url,
      threshold: PASS_THRESHOLD,
      sections: q.sections.all(m.id).map((x) => ({ id: x.id, position: x.position, title: x.title, completed: done.has(x.id) })),
      quiz: { questions: s.questions, attempts: s.attempts, bestScore: s.best_score, passed: !!s.passed, wrong: s.wrong },
      history: q.history.all(userId, m.id).map((h) => ({
        id: h.id, finishedAt: h.finished_at, correct: h.correct_count, total: h.total, score: h.score_percent, passed: !!h.passed,
      })),
    };
  });

  route('GET', '/api/modules/:slug/sections/:pos', ({ params }) => {
    const m = getModule(params.slug);
    const sec = q.sectionByPos.get(m.id, Number(params.pos));
    if (!sec) throw new HttpError(404, 'Lektion nicht gefunden');
    return {
      id: sec.id, position: sec.position, title: sec.title,
      blocks: q.blocks.all(sec.id).map((b) => ({
        type: b.type,
        lang: b.lang,
        body: b.type === 'demo' || b.type === 'table' ? JSON.parse(b.body) : b.body,
      })),
    };
  });

  route('POST', '/api/modules/:slug/sections/:pos/complete', ({ userId, params }) => {
    const m = getModule(params.slug);
    const sec = q.sectionByPos.get(m.id, Number(params.pos));
    if (!sec) throw new HttpError(404, 'Lektion nicht gefunden');
    q.completeSection.run(userId, sec.id);
    return { ok: true };
  });

  route('POST', '/api/modules/:slug/quiz/start', ({ userId, params }) => {
    const m = getModule(params.slug);
    const rows = q.questions.all(m.id);
    if (!rows.length) throw new HttpError(404, 'Keine Fragen vorhanden');
    const attemptId = Number(q.createAttempt.run(userId, m.id, JSON.stringify(rows.map((r) => r.id))).lastInsertRowid);
    return { attemptId, threshold: PASS_THRESHOLD, questions: rows.map(publicQuestion) };
  });

  route('POST', '/api/attempts/:id/submit', ({ userId, params, body }) => {
    const attempt = q.attempt.get(Number(params.id));
    if (!attempt || attempt.user_id !== userId) throw new HttpError(404, 'Testversuch nicht gefunden');
    if (attempt.finished_at) throw new HttpError(409, 'Dieser Test wurde bereits abgegeben');
    const ids = JSON.parse(attempt.question_ids);
    const answers = new Map((Array.isArray(body.answers) ? body.answers : []).map((a) => [Number(a.questionId), a]));
    return transaction(db, () => {
      let correctCount = 0;
      const results = ids.map((id) => {
        const full = loadQuestion(q.questionById.get(id));
        const answer = answers.get(id);
        const correct = answer ? grade(full, answer) : false;
        if (correct) correctCount++;
        const response = sanitizeResponse(full, answer);
        q.saveAnswer.run(attempt.id, id, JSON.stringify(response), correct ? 1 : 0);
        recordResult(userId, id, correct);
        return reveal(full, correct, response);
      });
      const total = ids.length;
      const score = Math.round((correctCount / total) * 1000) / 10;
      const passed = correctCount * 100 >= PASS_THRESHOLD * total;
      q.finishAttempt.run(correctCount, total, score, passed ? 1 : 0, attempt.id);
      return { attemptId: attempt.id, correct: correctCount, total, score, passed, threshold: PASS_THRESHOLD, results };
    });
  });

  route('GET', '/api/modules/:slug/practice', ({ userId, params, query }) => {
    const m = getModule(params.slug);
    const mode = query.get('mode') === 'all' ? 'all' : 'wrong';
    const rows = mode === 'all'
      ? q.questions.all(m.id)
      : q.wrongQuestions.all(m.id, userId).map((r) => q.questionById.get(r.id));
    return { mode, questions: shuffle(rows).map(publicQuestion) };
  });

  route('POST', '/api/practice/check', ({ userId, body }) => {
    const row = q.questionById.get(Number(body.questionId));
    if (!row) throw new HttpError(404, 'Frage nicht gefunden');
    const full = loadQuestion(row);
    const correct = grade(full, body);
    recordResult(userId, full.id, correct);
    return reveal(full, correct, null);
  });

  route('POST', '/api/reset', ({ userId }) => {
    for (const t of ['section_progress', 'attempts', 'question_results']) {
      db.prepare(`DELETE FROM ${t} WHERE user_id = ?`).run(userId);
    }
    return { ok: true };
  });

  route('GET', '/api/health', () => ({ ok: true }), { auth: false });

  function handle(method, pathname, headers, query, body) {
    for (const r of routes) {
      if (r.method !== method) continue;
      const m = r.re.exec(pathname);
      if (!m) continue;
      const params = {};
      r.keys.forEach((k, i) => { params[k] = decodeURIComponent(m[i + 1]); });
      let userId = null;
      if (r.auth) {
        userId = String(headers['x-user-id'] || '');
        if (!UUID.test(userId) || !q.user.get(userId)) throw new HttpError(401, 'Unbekannter Nutzer');
        q.touchUser.run(userId);
      }
      return r.handler({ userId, params, query, body: body || {} });
    }
    return undefined;
  }

  return { handle, HttpError };
}

module.exports = { createApi, HttpError };
