import { test, before, after, describe } from 'node:test';
import assert from 'node:assert/strict';
import { openDatabase } from '../src/db.js';
import { createApp } from '../src/app.js';
import { seedDatabase, validateContent } from '../src/seed.js';
import { modules } from '../content/index.js';

let db;
let server;
let base;

const get = async (path) => {
  const res = await fetch(base + path);
  return { status: res.status, body: await res.json().catch(() => null), res };
};
const send = async (method, path, body) => {
  const res = await fetch(base + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body),
  });
  return { status: res.status, body: await res.json().catch(() => null) };
};

before(async () => {
  db = openDatabase(':memory:');
  seedDatabase(db);
  server = createApp(db);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
  db.close();
});

describe('Kursinhalt', () => {
  test('ist formal gültig', () => {
    assert.deepEqual(validateContent(modules), []);
  });

  test('erkennt fehlerhafte Fragen', () => {
    const broken = [
      {
        slug: 'm', title: 'M', description: 'd',
        lessons: [{
          slug: 'l', title: 'L', summary: 's', blocks: [['text', 'x']],
          questions: [
            { type: 'single', prompt: 'p', explanation: 'e', options: ['a', 'b'], correct: [0, 1] },
            { type: 'text', prompt: 'p', explanation: 'e', accepted: [] },
          ],
        }],
      },
    ];
    assert.equal(validateContent(broken).length, 2);
  });

  test('Seeding ist idempotent und --force ersetzt Inhalte', () => {
    assert.equal(seedDatabase(db), null);
    const before = db.prepare('SELECT COUNT(*) AS n FROM questions').get().n;
    const counts = seedDatabase(db, { force: true });
    assert.equal(counts.questions, before);
    assert.equal(db.prepare('SELECT COUNT(*) AS n FROM questions').get().n, before);
  });

  test('alle Inhalte stehen in der Datenbank', () => {
    const lessons = modules.flatMap((m) => m.lessons);
    assert.equal(db.prepare('SELECT COUNT(*) AS n FROM lessons').get().n, lessons.length);
    assert.equal(
      db.prepare('SELECT COUNT(*) AS n FROM questions').get().n,
      lessons.reduce((s, l) => s + l.questions.length, 0),
    );
  });
});

describe('API: Kurs und Lektionen', () => {
  test('GET /api/course liefert Module mit Lektionen', async () => {
    const { status, body } = await get('/api/course');
    assert.equal(status, 200);
    assert.equal(body.length, modules.length);
    assert.equal(body[0].slug, 'grundlagen');
    assert.ok(body[0].lessons.length > 0);
    assert.equal(body[0].lessons[0].completed, false);
  });

  test('GET /api/lessons/:slug liefert Inhalt und Navigation', async () => {
    const { status, body } = await get('/api/lessons/variablen');
    assert.equal(status, 200);
    assert.equal(body.title, 'Variablen und Konstanten');
    assert.ok(body.blocks.some((b) => b.type === 'code'));
    assert.equal(body.previous.slug, 'einfuehrung');
    assert.equal(body.next.slug, 'datentypen');
  });

  test('erste Lektion hat keinen Vorgänger, letzte keinen Nachfolger', async () => {
    assert.equal((await get('/api/lessons/einfuehrung')).body.previous, null);
    assert.equal((await get('/api/lessons/events')).body.next, null);
  });

  test('unbekannte Lektion ergibt 404', async () => {
    assert.equal((await get('/api/lessons/gibt-es-nicht')).status, 404);
    assert.equal((await get('/api/lessons/gibt-es-nicht/questions')).status, 404);
  });
});

describe('API: Fragen und Antworten', () => {
  test('Fragen verraten weder richtige Antworten noch Erklärungen', async () => {
    const { body } = await get('/api/lessons/variablen/questions');
    assert.ok(body.length > 0);
    const json = JSON.stringify(body);
    assert.ok(!json.includes('isCorrect') && !json.includes('is_correct'));
    assert.ok(!json.includes('explanation'));
    for (const q of body) {
      if (q.type === 'text') assert.deepEqual(q.options, []);
      else assert.ok(q.options.length >= 2);
    }
  });

  test('jede Frage lässt sich mit den Lösungen aus der Datenbank richtig beantworten', async () => {
    const questions = db.prepare('SELECT id, type FROM questions').all();
    for (const q of questions) {
      const answers = db.prepare('SELECT id, text FROM answers WHERE question_id = ? AND is_correct = 1').all(q.id);
      const payload = q.type === 'text' ? { text: answers[0].text } : { selected: answers.map((a) => a.id) };
      const { status, body } = await send('POST', `/api/questions/${q.id}/answer`, payload);
      assert.equal(status, 200);
      assert.equal(body.correct, true, `Frage ${q.id} wurde nicht als richtig erkannt`);
    }
    await send('DELETE', '/api/progress');
  });

  test('falsche Antwort wird erkannt und liefert die Lösung', async () => {
    const q = db.prepare("SELECT id FROM questions WHERE type = 'single' LIMIT 1").get();
    const wrong = db.prepare('SELECT id FROM answers WHERE question_id = ? AND is_correct = 0 LIMIT 1').get(q.id);
    const { body } = await send('POST', `/api/questions/${q.id}/answer`, { selected: [wrong.id] });
    assert.equal(body.correct, false);
    assert.equal(body.correctAnswerIds.length, 1);
    assert.ok(body.explanation.length > 0);
  });

  test('Mehrfachauswahl verlangt exakt die richtige Menge', async () => {
    const q = db.prepare("SELECT id FROM questions WHERE type = 'multiple' LIMIT 1").get();
    const correct = db.prepare('SELECT id FROM answers WHERE question_id = ? AND is_correct = 1').all(q.id).map((a) => a.id);
    const partial = await send('POST', `/api/questions/${q.id}/answer`, { selected: correct.slice(1) });
    assert.equal(partial.body.correct, false);
    const all = db.prepare('SELECT id FROM answers WHERE question_id = ?').all(q.id).map((a) => a.id);
    const tooMany = await send('POST', `/api/questions/${q.id}/answer`, { selected: all });
    assert.equal(tooMany.body.correct, false);
    const exact = await send('POST', `/api/questions/${q.id}/answer`, { selected: [...correct].reverse() });
    assert.equal(exact.body.correct, true);
  });

  test('Freitext ignoriert Leerraum und abschließendes Semikolon', async () => {
    const q = db.prepare("SELECT id FROM questions WHERE prompt LIKE '%Zahl 42%'").get();
    for (const given of ['  console.log(42);  ', 'console.log(42)']) {
      assert.equal((await send('POST', `/api/questions/${q.id}/answer`, { text: given })).body.correct, true);
    }
    assert.equal((await send('POST', `/api/questions/${q.id}/answer`, { text: 'console.log(43)' })).body.correct, false);
    assert.equal((await send('POST', `/api/questions/${q.id}/answer`, { text: '' })).body.correct, false);
  });

  test('Fehlerfälle', async () => {
    assert.equal((await send('POST', '/api/questions/999999/answer', {})).status, 404);
    assert.equal((await send('POST', '/api/questions/1/answer', '{kaputt')).status, 400);
    assert.equal((await send('POST', '/api/questions/1/answer', { selected: 'x' })).status, 200);
  });
});

describe('API: Fortschritt und Quiz', () => {
  test('Fortschritt, Wiederholungsquiz, Abschluss und Zurücksetzen', async () => {
    await send('DELETE', '/api/progress');
    assert.equal((await get('/api/progress')).body.attempts, 0);
    assert.equal((await get('/api/quiz?mode=review')).body.length, 0);

    const q = db.prepare("SELECT id FROM questions WHERE type = 'single' LIMIT 1").get();
    const wrong = db.prepare('SELECT id FROM answers WHERE question_id = ? AND is_correct = 0 LIMIT 1').get(q.id);
    await send('POST', `/api/questions/${q.id}/answer`, { selected: [wrong.id] });

    let progress = (await get('/api/progress')).body;
    assert.equal(progress.attempts, 1);
    assert.equal(progress.questionsToReview, 1);
    const review = (await get('/api/quiz?mode=review')).body;
    assert.deepEqual(review.map((r) => r.id), [q.id]);

    const right = db.prepare('SELECT id FROM answers WHERE question_id = ? AND is_correct = 1').get(q.id);
    await send('POST', `/api/questions/${q.id}/answer`, { selected: [right.id] });
    progress = (await get('/api/progress')).body;
    assert.equal(progress.questionsToReview, 0);
    assert.equal(progress.questionsMastered, 1);

    assert.equal((await send('POST', '/api/lessons/variablen/complete', {})).body.completed, true);
    assert.equal((await get('/api/progress')).body.lessonsCompleted, 1);
    assert.equal((await get('/api/course')).body[0].lessons[1].completed, true);
    assert.equal((await send('POST', '/api/lessons/variablen/complete', { completed: false })).body.completed, false);
    assert.equal((await send('POST', '/api/lessons/nope/complete', {})).status, 404);

    await send('DELETE', '/api/progress');
    progress = (await get('/api/progress')).body;
    assert.equal(progress.attempts, 0);
    assert.equal(progress.questionsMastered, 0);
  });

  test('Quiz-Modi liefern passende Fragen', async () => {
    const random = (await get('/api/quiz?mode=random&count=5')).body;
    assert.equal(random.length, 5);
    const mod = (await get('/api/quiz?mode=module&module=browser-dom&count=50')).body;
    const expected = modules.find((m) => m.slug === 'browser-dom').lessons.reduce((s, l) => s + l.questions.length, 0);
    assert.equal(mod.length, expected);
    assert.equal((await get('/api/quiz?mode=unsinn')).status, 400);
    assert.equal((await get('/api/quiz?mode=random&count=9999')).body.length, 50);
  });
});

describe('Statische Dateien', () => {
  test('liefert die Startseite', async () => {
    const res = await fetch(base + '/');
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type'), /text\/html/);
    assert.match(await res.text(), /lang="de"/);
  });

  test('verhindert Path Traversal', async () => {
    const res = await fetch(base + '/..%2f..%2fpackage.json');
    assert.ok([403, 404].includes(res.status));
    const res2 = await fetch(base + '/%2e%2e/package.json');
    assert.ok([403, 404].includes(res2.status));
  });

  test('unbekannte Pfade und API-Routen ergeben 404', async () => {
    assert.equal((await fetch(base + '/nicht-da.js')).status, 404);
    assert.equal((await get('/api/unbekannt')).status, 404);
  });
});
