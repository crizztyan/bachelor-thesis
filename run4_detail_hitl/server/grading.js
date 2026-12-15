'use strict';

const MAX_TEXT = 500;

function normalize(s) {
  return String(s ?? '')
    .normalize('NFKC')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[.;]+$/, '')
    .toLowerCase();
}

function collapse(s) {
  return String(s ?? '').normalize('NFKC').trim().replace(/\s+/g, ' ');
}

function gradeOpen(accepted, text) {
  const given = String(text ?? '').slice(0, MAX_TEXT);
  if (!collapse(given)) return false;
  const norm = normalize(given);
  const plain = collapse(given);
  return accepted.some((a) => {
    if (a.match_type === 'exact') return normalize(a.value) === norm;
    try { return new RegExp(a.value, 'i').test(plain); } catch { return false; }
  });
}

function gradeChoice(options, selected, multiple) {
  const sel = new Set((Array.isArray(selected) ? selected : []).map(Number));
  const correct = new Set(options.filter((o) => o.is_correct).map((o) => o.id));
  if (sel.size === 0) return false;
  if (!multiple && sel.size !== 1) return false;
  if (sel.size !== correct.size) return false;
  for (const id of sel) if (!correct.has(id)) return false;
  return true;
}

/**
 * Bewertet eine Antwort. `q` enthält Frage + (je nach Typ) options / accepted.
 * Programmieraufgaben werden im Browser gegen die Tests ausgeführt; das Ergebnis
 * wird als `answer.passed` gemeldet.
 */
function grade(q, answer) {
  const a = answer || {};
  switch (q.type) {
    case 'single': return gradeChoice(q.options, a.selected, false);
    case 'multiple': return gradeChoice(q.options, a.selected, true);
    case 'open': return gradeOpen(q.accepted, a.text);
    case 'code': return a.passed === true;
    default: return false;
  }
}

function sanitizeResponse(q, answer) {
  const a = answer || {};
  if (q.type === 'single' || q.type === 'multiple') return { selected: (a.selected || []).map(Number) };
  if (q.type === 'open') return { text: String(a.text ?? '').slice(0, MAX_TEXT) };
  if (q.type === 'code') return { code: String(a.code ?? '').slice(0, 20000), passed: a.passed === true };
  return {};
}

module.exports = { grade, sanitizeResponse, normalize };
