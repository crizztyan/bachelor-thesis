import test from 'node:test';
import assert from 'node:assert/strict';
import { gradeAnswer, isPassed, normalizeText, percent } from '../server/grading.js';

const choice = {
  type: 'multiple',
  options: [
    { id: 1, is_correct: 1 },
    { id: 2, is_correct: 0 },
    { id: 3, is_correct: 1 },
  ],
};

test('Einfachauswahl', () => {
  const q = { type: 'single', options: [{ id: 5, is_correct: 0 }, { id: 6, is_correct: 1 }] };
  assert.equal(gradeAnswer(q, 6), true);
  assert.equal(gradeAnswer(q, '6'), true);
  assert.equal(gradeAnswer(q, 5), false);
  assert.equal(gradeAnswer(q, null), false);
});

test('Mehrfachauswahl verlangt exakt die richtige Menge', () => {
  assert.equal(gradeAnswer(choice, [3, 1]), true);
  assert.equal(gradeAnswer(choice, [1]), false);
  assert.equal(gradeAnswer(choice, [1, 2, 3]), false);
  assert.equal(gradeAnswer(choice, 1), false);
});

test('Offene Fragen: Normalisierung, Alternativen und Regex', () => {
  const q = { type: 'open', accepted: [{ answer: 'const', is_regex: 0 }, { answer: '^let\\s+x$', is_regex: 1 }] };
  assert.equal(gradeAnswer(q, '  CONST; '), true);
  assert.equal(gradeAnswer(q, 'let   x'), true);
  assert.equal(gradeAnswer(q, 'var'), false);
  assert.equal(gradeAnswer(q, ''), false);
  assert.equal(gradeAnswer(q, 42), false);
  assert.equal(normalizeText('„Hallo“  Welt;'), '"hallo" welt');
});

test('Programmieraufgaben: alle Tests müssen bestanden sein', () => {
  const q = { type: 'code', tests: [{}, {}] };
  assert.equal(gradeAnswer(q, { code: 'x', results: [true, true] }), true);
  assert.equal(gradeAnswer(q, { code: 'x', results: [true, false] }), false);
  assert.equal(gradeAnswer(q, { code: 'x', results: [true] }), false);
  assert.equal(gradeAnswer(q, { code: '  ', results: [true, true] }), false);
  assert.equal(gradeAnswer(q, { code: 'x', results: ['true', 'true'] }), false);
});

test('Bestehensgrenze: 80 % ohne Rundung', () => {
  assert.equal(isPassed(4, 5, 80), true);
  assert.equal(isPassed(3, 5, 80), false);
  assert.equal(isPassed(7, 8, 80), true);
  assert.equal(isPassed(6, 8, 80), false);
  assert.equal(isPassed(8, 10, 80), true);
  assert.equal(isPassed(0, 0, 80), false);
  assert.equal(percent(7, 8), 88);
});
