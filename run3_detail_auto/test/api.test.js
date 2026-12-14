import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { openDatabase } from '../server/db.js';
import { seedContent } from '../server/seed.js';
import { createApp } from '../server/app.js';

let db;
let server;
let base;
const learner = 'test-learner-0000000001';

const call = async (method, path, body, id = learner) => {
  const res = await fetch(`${base}/api${path}`, {
    method,
    headers: { 'X-Learner-Id': id, ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { status: res.status, body: await res.json() };
};

before(async () => {
  db = openDatabase(':memory:');
  await seedContent(db);
  server = createApp(db).listen(0);
  await new Promise((r) => server.once('listening', r));
  base = `http://localhost:${server.address().port}`;
});

after(() => { server.close(); db.close(); });

// Beantwortet alle Fragen eines Durchlaufs; `wrongKeys` wird absichtlich falsch beantwortet.
async function answerAll(attemptId, questions, wrongCount = 0) {
  let wrong = 0;
  for (const q of questions) {
    const row = db.prepare('SELECT * FROM questions WHERE id = ?').get(q.id);
    const options = db.prepare('SELECT * FROM answer_options WHERE question_id = ? ORDER BY position').all(q.id);
    const tests = db.prepare('SELECT * FROM code_tests WHERE question_id = ?').all(q.id);
    const accepted = db.prepare('SELECT * FROM accepted_answers WHERE question_id = ? AND is_regex = 0').all(q.id);
    const makeWrong = wrong < wrongCount;
    let answer;
    if (row.type === 'single') answer = options.find((o) => (o.is_correct === 1) !== makeWrong).id;
    else if (row.type === 'multiple') answer = makeWrong ? [options.find((o) => o.is_correct === 0).id] : options.filter((o) => o.is_correct).map((o) => o.id);
    else if (row.type === 'open') answer = makeWrong ? 'völlig falsch' : (accepted[0]?.answer ?? row.solution);
    else answer = { code: row.solution || 'x', results: tests.map(() => !makeWrong) };
    if (makeWrong) wrong++;
    const res = await call('POST', `/attempts/${attemptId}/answers`, { questionId: q.id, answer });
    assert.equal(res.status, 200);
  }
}

test('GET /api/modules liefert alle Einheiten ohne Fortschritt', async () => {
  const { status, body } = await call('GET', '/modules');
  assert.equal(status, 200);
  assert.equal(body.modules.length, 16);
  assert.equal(body.passPercent, 80);
  assert.equal(body.summary.passed, 0);
  assert.ok(body.modules.every((m) => m.status === 'open'));
});

test('GET /api/modules/:slug liefert Lektion, aber keine Lösungen', async () => {
  const { status, body } = await call('GET', '/modules/variablen');
  assert.equal(status, 200);
  assert.ok(body.sections.length >= 4);
  assert.ok(body.goals.length >= 3);
  assert.equal((await call('GET', '/modules/gibt-es-nicht')).status, 404);
});

test('Lektionsabschnitte als gelesen markieren', async () => {
  assert.equal((await call('POST', '/modules/variablen/sections/1/read')).status, 200);
  assert.equal((await call('POST', '/modules/variablen/sections/1/read')).status, 200);
  const { body } = await call('GET', '/modules/variablen');
  assert.equal(body.sectionsRead, 1);
  assert.equal(body.status, 'in_progress');
  assert.equal((await call('POST', '/modules/variablen/sections/999/read')).status, 404);
});

test('Anfragen ohne gültige Lernenden-ID werden abgelehnt', async () => {
  const res = await fetch(`${base}/api/modules/variablen/attempts`, { method: 'POST' });
  assert.equal(res.status, 400);
  assert.equal((await call('POST', '/modules/variablen/attempts', {}, 'zu kurz')).status, 400);
});

test('Quiz: Fragen enthalten keine Lösungen', async () => {
  const { status, body } = await call('POST', '/modules/einfuehrung/attempts', { mode: 'quiz' });
  assert.equal(status, 201);
  const json = JSON.stringify(body);
  assert.ok(!json.includes('is_correct'));
  assert.ok(!json.includes('"correct"'));
  assert.ok(!json.includes('explanation'));
  assert.ok(!json.includes('solution'));
});

test('Quiz bestehen (>= 80 %), Wiederholung und Üben falscher Fragen', async () => {
  // 1. Versuch: 2 von 5 falsch -> 60 % -> nicht bestanden
  let { body: start } = await call('POST', '/modules/einfuehrung/attempts', { mode: 'quiz' });
  await answerAll(start.attempt.id, start.questions, 2);
  let { body: res } = await call('POST', `/attempts/${start.attempt.id}/finish`);
  assert.equal(res.attempt.correct, 3);
  assert.equal(res.attempt.percent, 60);
  assert.equal(res.attempt.passed, false);
  assert.equal(res.review.filter((r) => !r.correct).length, 2);
  assert.ok(res.review.every((r) => r.explanation));

  let { body: overview } = await call('GET', '/modules');
  let mod = overview.modules.find((m) => m.slug === 'einfuehrung');
  assert.equal(mod.passed, false);
  assert.equal(mod.wrongCount, 2);
  assert.equal(mod.bestScore, 60);

  // Auswertung ist idempotent und danach gesperrt
  const again = await call('POST', `/attempts/${start.attempt.id}/finish`);
  assert.equal(again.body.attempt.correct, 3);
  const late = await call('POST', `/attempts/${start.attempt.id}/answers`, { questionId: start.questions[0].id, answer: 1 });
  assert.equal(late.status, 409);

  // 2. Üben: nur die 2 falschen Fragen, sofortiges Feedback
  const practice = await call('POST', '/modules/einfuehrung/attempts', { mode: 'practice' });
  assert.equal(practice.body.questions.length, 2);
  await answerAll(practice.body.attempt.id, practice.body.questions, 0);
  const pres = await call('POST', `/attempts/${practice.body.attempt.id}/finish`);
  assert.equal(pres.body.attempt.passed, null);
  assert.equal(pres.body.attempt.percent, 100);

  // Üben ändert nichts am Bestehen, aber leert die Liste der falschen Fragen
  ({ body: overview } = await call('GET', '/modules'));
  mod = overview.modules.find((m) => m.slug === 'einfuehrung');
  assert.equal(mod.passed, false);
  assert.equal(mod.wrongCount, 0);
  assert.equal((await call('POST', '/modules/einfuehrung/attempts', { mode: 'practice' })).status, 409);
  assert.equal((await call('POST', '/modules/einfuehrung/attempts', { mode: 'practice', scope: 'all' })).body.questions.length, 5);

  // 3. Wiederholung: 1 von 5 falsch -> 80 % -> bestanden
  ({ body: start } = await call('POST', '/modules/einfuehrung/attempts', { mode: 'quiz' }));
  await answerAll(start.attempt.id, start.questions, 1);
  ({ body: res } = await call('POST', `/attempts/${start.attempt.id}/finish`));
  assert.equal(res.attempt.percent, 80);
  assert.equal(res.attempt.passed, true);

  ({ body: overview } = await call('GET', '/modules'));
  mod = overview.modules.find((m) => m.slug === 'einfuehrung');
  assert.equal(mod.passed, true);
  assert.equal(mod.status, 'passed');
  assert.equal(mod.quizAttempts, 2);
  assert.equal(overview.summary.passed, 1);

  const history = await call('GET', '/modules/einfuehrung/attempts');
  assert.equal(history.body.length, 3);
});

test('Praxis-Feedback beim Üben enthält Lösung, im Quiz nicht', async () => {
  const quiz = await call('POST', '/modules/einfuehrung/attempts', { mode: 'quiz', scope: 'all' }, 'test-learner-0000000002');
  const r1 = await call('POST', `/attempts/${quiz.body.attempt.id}/answers`, { questionId: quiz.body.questions[0].id, answer: 1 }, 'test-learner-0000000002');
  assert.deepEqual(Object.keys(r1.body), ['saved']);
  const practice = await call('POST', '/modules/einfuehrung/attempts', { mode: 'practice', scope: 'all' }, 'test-learner-0000000002');
  const r2 = await call('POST', `/attempts/${practice.body.attempt.id}/answers`, { questionId: practice.body.questions[0].id, answer: 1 }, 'test-learner-0000000002');
  assert.ok(r2.body.feedback.explanation);
  assert.ok(Array.isArray(r2.body.feedback.options));
});

test('Fremde Durchläufe sind nicht zugänglich', async () => {
  const { body } = await call('POST', '/modules/einfuehrung/attempts', { mode: 'quiz' });
  const res = await call('POST', `/attempts/${body.attempt.id}/finish`, null, 'test-learner-0000000003');
  assert.equal(res.status, 404);
});

test('Fortschritt zurücksetzen', async () => {
  assert.equal((await call('DELETE', '/progress')).status, 200);
  const { body } = await call('GET', '/modules');
  assert.equal(body.summary.passed, 0);
  assert.equal(body.summary.sectionsRead, 0);
});

test('Übungsserver für fetch() liefert Daten aus der Datenbank', async () => {
  const todos = await (await fetch(`${base}/api/demo/todos`)).json();
  assert.equal(todos.length, 8);
  assert.equal((await fetch(`${base}/api/demo/todos/999`)).status, 404);
  assert.equal((await fetch(`${base}/api/demo/fehler`)).status, 500);
  const created = await fetch(`${base}/api/demo/todos`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: 'Test' }) });
  assert.equal(created.status, 201);
});

test('Sicherheits-Header und Static-Auslieferung', async () => {
  const res = await fetch(`${base}/`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-security-policy'), /script-src 'self'/);
  const runner = await fetch(`${base}/runner/frame.html`);
  assert.match(runner.headers.get('content-security-policy'), /unsafe-eval/);
});

test('Erneutes Einspielen der Inhalte behält den Fortschritt', async () => {
  await call('POST', '/modules/einfuehrung/sections/2/read');
  await seedContent(db);
  const { body } = await call('GET', '/modules/einfuehrung');
  assert.equal(body.sectionsRead, 1);
});
