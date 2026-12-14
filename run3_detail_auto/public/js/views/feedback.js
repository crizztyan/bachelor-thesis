import { h } from '../dom.js';
import { inline, renderMarkdown } from '../markdown.js';
import { highlightJs } from '../highlight.js';

export function verdict(correct, answered = true) {
  if (!answered) return h('p', { class: 'verdict verdict-wrong' }, h('span', { 'aria-hidden': 'true' }, '✗ '), 'Nicht beantwortet');
  return correct
    ? h('p', { class: 'verdict verdict-right' }, h('span', { 'aria-hidden': 'true' }, '✓ '), 'Richtig')
    : h('p', { class: 'verdict verdict-wrong' }, h('span', { 'aria-hidden': 'true' }, '✗ '), 'Nicht richtig');
}

const codePre = (code) => h('pre', { class: 'plain-code', tabindex: '0' }, h('code', null, highlightJs(code)));

// Rückmeldung zu einer Frage: Auswertung, richtige Lösung und Erklärung.
export function renderFeedback(fb) {
  const parts = [verdict(fb.correct, fb.answered)];

  if (fb.type === 'single' || fb.type === 'multiple') {
    const chosen = new Set(fb.type === 'single' ? [fb.given] : fb.given || []);
    parts.push(h('ul', { class: 'answer-review' }, fb.options.map((o) => {
      const picked = chosen.has(o.id);
      const tags = [];
      if (picked) tags.push('deine Wahl');
      if (o.correct) tags.push('richtig');
      const cls = o.correct ? 'ar-correct' : picked ? 'ar-wrong' : '';
      return h('li', { class: cls },
        h('span', { class: 'ar-mark', 'aria-hidden': 'true' }, o.correct ? '✓' : picked ? '✗' : '·'),
        h('span', null, inline(o.text)),
        tags.length ? h('span', { class: 'ar-tags' }, ` (${tags.join(', ')})`) : null);
    })));
  } else if (fb.type === 'open') {
    parts.push(h('p', null, h('strong', null, 'Deine Antwort: '), fb.given ? h('code', null, String(fb.given)) : '–'));
    if (!fb.correct) parts.push(h('p', null, h('strong', null, 'Musterantwort: '), h('code', null, fb.solution)));
  } else if (fb.type === 'code') {
    const results = fb.given?.results || [];
    if (fb.given?.code) parts.push(h('p', null, h('strong', null, 'Dein Code:')), codePre(fb.given.code));
    if (fb.tests?.length) {
      parts.push(h('ul', { class: 'test-list' }, fb.tests.map((t, i) => h('li', { class: results[i] === true ? 'test-pass' : 'test-fail' },
        h('span', { 'aria-hidden': 'true' }, results[i] === true ? '✓ ' : '✗ '),
        h('span', { class: 'visually-hidden' }, results[i] === true ? 'Bestanden: ' : 'Nicht bestanden: '),
        t.description))));
    }
    if (!fb.correct) parts.push(h('p', null, h('strong', null, 'Musterlösung:')), codePre(fb.solution));
  }

  parts.push(h('div', { class: 'explanation' }, h('p', { class: 'explanation-title' }, 'Erklärung'), renderMarkdown(fb.explanation)));
  return h('div', { class: `feedback ${fb.correct ? 'feedback-right' : 'feedback-wrong'}` }, parts);
}
