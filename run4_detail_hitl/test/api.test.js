'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const schema = require('../server/schema');
const { syncContent } = require('../server/db');
const { createServer } = require('../server/index');
const { loadModules } = require('../server/content');

let server, base, db, userId;
const call = async (method, url, body, uid = userId) => {
  const res = await fetch(base + url, {
    method, headers: { 'Content-Type': 'application/json', ...(uid ? { 'X-User-Id': uid } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  return { status: res.status, body: await res.json() };
};

test.before(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lernapp-'));
  db = new DatabaseSync(path.join(dir, 't.db'));
  db.exec(schema);
  syncContent(db, loadModules());
  server = createServer(db);
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}`;
  userId = (await call('POST', '/api/users', {}, null)).body.id;
});
test.after(() => { server.close(); db.close(); });

test('Inhalte: 16 Einheiten, je 5–10 Fragen mit allen Fragetypen', async () => {
  const { body } = await call('GET', '/api/overview');
  assert.equal(body.modules.length, 16);
  for (const m of body.modules) assert.ok(m.questions >= 5 && m.questions <= 10, m.slug);
  const types = db.prepare('SELECT module_id, COUNT(DISTINCT type) AS t FROM questions GROUP BY module_id').all();
  assert.ok(types.every((x) => x.t === 4));
});

test('ohne Nutzer-ID kein Zugriff', async () => {
  assert.equal((await call('GET', '/api/overview', undefined, null)).status, 401);
  assert.equal((await call('GET', '/api/overview', undefined, '11111111-1111-1111-1111-111111111111')).status, 401);
});

test('Quiz-Start verrät keine richtigen Antworten', async () => {
  const { body } = await call('POST', '/api/modules/variablen/quiz/start', {});
  const text = JSON.stringify(body);
  assert.ok(!text.includes('is_correct') && !text.includes('solution') && !text.includes('explanation'));
  assert.equal(body.questions.length, 8);
});

function answerAll(questions, correctSet) {
  return questions.map((q) => {
    const row = db.prepare('SELECT * FROM questions WHERE id = ?').get(q.id);
    if (!correctSet.has(q.id)) return { questionId: q.id };
    if (row.type === 'single' || row.type === 'multiple') {
      return { questionId: q.id, selected: db.prepare('SELECT id FROM answer_options WHERE question_id=? AND is_correct=1').all(q.id).map((o) => o.id) };
    }
    if (row.type === 'open') return { questionId: q.id, text: row.sample_solution };
    return { questionId: q.id, passed: true, code: 'x' };
  });
}

test('80 %-Schwelle: 6/8 nicht bestanden, 7/8 bestanden, Bestwert bleibt', async () => {
  let r = await call('POST', '/api/modules/variablen/quiz/start', {});
  let ids = r.body.questions.map((q) => q.id);
  let res = await call('POST', `/api/attempts/${r.body.attemptId}/submit`, { answers: answerAll(r.body.questions, new Set(ids.slice(0, 6))) });
  assert.equal(res.body.correct, 6);
  assert.equal(res.body.passed, false);
  assert.equal(res.body.score, 75);
  const again = await call('POST', `/api/attempts/${r.body.attemptId}/submit`, { answers: [] });
  assert.equal(again.status, 409);

  r = await call('POST', '/api/modules/variablen/quiz/start', {});
  ids = r.body.questions.map((q) => q.id);
  res = await call('POST', `/api/attempts/${r.body.attemptId}/submit`, { answers: answerAll(r.body.questions, new Set(ids.slice(0, 7))) });
  assert.equal(res.body.passed, true);
  assert.ok(res.body.results.every((x) => x.explanation));

  r = await call('POST', '/api/modules/variablen/quiz/start', {});
  await call('POST', `/api/attempts/${r.body.attemptId}/submit`, { answers: [] });
  const mod = await call('GET', '/api/modules/variablen');
  assert.equal(mod.body.quiz.passed, true);
  assert.equal(mod.body.quiz.bestScore, 87.5);
  assert.equal(mod.body.quiz.attempts, 3);
});

test('Üben: falsche Fragen erscheinen und verschwinden nach richtiger Antwort', async () => {
  let p = await call('GET', '/api/modules/variablen/practice?mode=wrong');
  assert.equal(p.body.questions.length, 8);
  const q = p.body.questions.find((x) => x.type === 'open');
  const row = db.prepare('SELECT sample_solution FROM questions WHERE id = ?').get(q.id);
  const wrong = await call('POST', '/api/practice/check', { questionId: q.id, text: 'völlig falsch' });
  assert.equal(wrong.body.correct, false);
  const ok = await call('POST', '/api/practice/check', { questionId: q.id, text: row.sample_solution });
  assert.equal(ok.body.correct, true);
  p = await call('GET', '/api/modules/variablen/practice?mode=wrong');
  assert.equal(p.body.questions.length, 7);
});

test('Lektionen: Abschluss wird gespeichert; Inhalte kommen aus der DB', async () => {
  const sec = await call('GET', '/api/modules/variablen/sections/1');
  assert.ok(sec.body.blocks.length > 3);
  await call('POST', '/api/modules/variablen/sections/1/complete', {});
  const mod = await call('GET', '/api/modules/variablen');
  assert.equal(mod.body.sections[0].completed, true);
});

test('Content-Sync ist idempotent und erhält IDs und Fortschritt', async () => {
  const before = db.prepare('SELECT id FROM questions ORDER BY id').all().length;
  const stats = syncContent(db, loadModules());
  assert.equal(stats.updated, 0);
  assert.equal(db.prepare('SELECT id FROM questions ORDER BY id').all().length, before);
  const mods = loadModules();
  mods[1].sections[0].title += ' (geändert)';
  syncContent(db, mods);
  assert.equal(db.prepare('SELECT COUNT(*) AS c FROM section_progress').get().c, 1);
  assert.match((await call('GET', '/api/modules/variablen')).body.sections[0].title, /geändert/);
});

test('Reset löscht Fortschritt', async () => {
  await call('POST', '/api/reset', {});
  const o = await call('GET', '/api/overview');
  assert.ok(o.body.modules.every((m) => m.status === 'new'));
});
