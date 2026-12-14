import { h } from '../dom.js';
import { api } from '../api.js';
import { renderMarkdown } from '../markdown.js';
import { renderFeedback } from './feedback.js';
import { shortTitle } from '../shared.js';

export async function resultView({ match, app }) {
  const { attempt, review } = await api.result(match[1]);
  const slug = attempt.module.slug;
  await app.loadOverview();
  const mod = app.overview.modules.find((m) => m.slug === slug);
  const wrong = review.filter((r) => !r.correct);
  const isQuiz = attempt.mode === 'quiz';

  let headline;
  let tone;
  if (isQuiz) {
    tone = attempt.passed ? 'pass' : 'fail';
    headline = attempt.passed ? '✓ Bestanden – gut gemacht!' : 'Noch nicht bestanden';
  } else {
    tone = wrong.length ? 'info' : 'pass';
    headline = wrong.length ? 'Übung abgeschlossen' : '✓ Alles richtig!';
  }

  const nextModule = mod && app.overview.modules.find((m) => m.position === mod.position + 1);

  const summary = h('div', { class: `card result-card result-${tone}` },
    h('h1', null, headline),
    h('p', { class: 'big-number' }, `${attempt.correct} von ${attempt.total} richtig (${attempt.percent} %)`),
    isQuiz
      ? h('p', null, attempt.passed
        ? `Du hast die Einheit „${shortTitle(attempt.module.title)}“ bestanden (mindestens ${attempt.passPercent} % nötig).`
        : `Für das Bestehen sind mindestens ${attempt.passPercent} % richtige Antworten nötig. Schau dir die Erklärungen unten an, übe die falschen Fragen und versuche es dann erneut.`)
      : h('p', null, 'Übungsdurchläufe zählen nicht für das Bestehen. Dafür wiederholst du das Quiz.'),
    h('p', { class: 'actions' },
      wrong.length ? h('a', { class: 'btn btn-primary', href: `#/modul/${slug}/ueben` }, `Falsche Fragen üben (${wrong.length})`) : null,
      h('a', { class: `btn ${wrong.length ? 'btn-secondary' : 'btn-primary'}`, href: `#/modul/${slug}/quiz` }, 'Quiz wiederholen'),
      isQuiz && attempt.passed && nextModule ? h('a', { class: 'btn btn-secondary', href: `#/modul/${nextModule.slug}` }, `Weiter: ${shortTitle(nextModule.title)}`) : null,
      h('a', { class: 'btn btn-secondary', href: `#/modul/${slug}` }, 'Zur Einheit'),
      h('a', { class: 'btn btn-secondary', href: '#/' }, 'Übersicht')));

  const list = h('ol', { class: 'review-list' }, review.map((r) =>
    h('li', null,
      h('details', { class: `review-item ${r.correct ? 'ok' : 'bad'}`, open: !r.correct },
        h('summary', null,
          h('span', { class: 'review-mark', 'aria-hidden': 'true' }, r.correct ? '✓' : '✗'),
          h('span', { class: 'visually-hidden' }, r.correct ? 'Richtig: ' : 'Falsch: '),
          h('span', { class: 'review-q' }, `Frage ${r.number}`)),
        h('div', { class: 'prose' }, renderMarkdown(r.prompt)),
        renderFeedback(r)))));

  const el = h('section', { class: 'page' },
    h('nav', { class: 'breadcrumb', 'aria-label': 'Brotkrumen' }, h('a', { href: '#/' }, 'Übersicht'), ' › ',
      h('a', { href: `#/modul/${slug}` }, shortTitle(attempt.module.title)), ' › ', isQuiz ? 'Quiz-Ergebnis' : 'Übungs-Ergebnis'),
    summary,
    h('h2', null, 'Deine Antworten'),
    list);
  return { title: `${isQuiz ? 'Quiz' : 'Übung'}: ${attempt.percent} % – ${shortTitle(attempt.module.title)}`, el, slug };
}
