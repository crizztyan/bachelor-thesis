import { h } from '../dom.js';
import { api } from '../api.js';
import { STATUS, progressBar, shortTitle } from '../shared.js';

export async function moduleView({ match, app }) {
  const slug = match[1];
  const [mod, history] = await Promise.all([api.module(slug), api.history(slug)]);
  const s = STATUS[mod.status];
  const nextSection = mod.sections.find((x) => !x.read) || mod.sections[0];
  const allRead = mod.sections.every((x) => x.read);

  const sectionList = h('ol', { class: 'section-list' }, mod.sections.map((sec) =>
    h('li', null,
      h('a', { href: `#/modul/${slug}/lektion/${sec.position}` },
        h('span', { class: `status-icon ${sec.read ? 'status-passed' : 'status-open'}`, 'aria-hidden': 'true' }, sec.read ? '✓' : '○'),
        h('span', null, sec.title),
        h('span', { class: 'visually-hidden' }, sec.read ? ' (gelesen)' : ' (noch nicht gelesen)')))));

  const quizCard = h('div', { class: 'card' },
    h('h2', null, 'Quiz'),
    h('p', null, `${mod.questionCount} Fragen mit Einfach- und Mehrfachauswahl, offenen Fragen und Programmieraufgaben. Bestanden ab ${mod.passPercent} % richtig.`),
    mod.quizAttempts
      ? h('p', null, h('strong', null, `Bestes Ergebnis: ${mod.bestScore} %`), ` · ${mod.quizAttempts} ${mod.quizAttempts === 1 ? 'Versuch' : 'Versuche'}`)
      : h('p', { class: 'muted' }, 'Du hast dieses Quiz noch nicht gemacht.'),
    h('p', { class: 'actions' },
      h('a', { class: `btn ${allRead || mod.quizAttempts ? 'btn-primary' : 'btn-secondary'}`, href: `#/modul/${slug}/quiz` }, mod.quizAttempts ? 'Quiz wiederholen' : 'Quiz starten'),
      mod.wrongCount > 0
        ? h('a', { class: 'btn btn-secondary', href: `#/modul/${slug}/ueben` }, `Falsche Fragen üben (${mod.wrongCount})`)
        : null,
      mod.quizAttempts && mod.wrongCount === 0
        ? h('a', { class: 'btn btn-secondary', href: `#/modul/${slug}/ueben?alle=1` }, 'Alle Fragen üben')
        : null),
    !allRead && !mod.quizAttempts ? h('p', { class: 'muted small' }, 'Tipp: Lies zuerst die Lektion, bevor du das Quiz startest.') : null);

  const historyEl = history.length
    ? h('details', { class: 'history' },
      h('summary', null, `Bisherige Durchläufe (${history.length})`),
      h('ul', null, history.map((a) => h('li', null,
        h('a', { href: `#/ergebnis/${a.id}` },
          `${a.mode === 'quiz' ? 'Quiz' : 'Üben'}: ${a.correct} von ${a.total} richtig (${a.percent} %)`,
          a.passed === true ? ' – bestanden' : a.passed === false ? ' – nicht bestanden' : ''),
        h('span', { class: 'muted' }, ` · ${a.finishedAt.slice(0, 16).replace('T', ' ').replace(' ', ', ')} UTC`)))))
    : null;

  const el = h('section', { class: 'page' },
    h('nav', { class: 'breadcrumb', 'aria-label': 'Brotkrumen' }, h('a', { href: '#/' }, 'Übersicht'), ' › ', shortTitle(mod.title)),
    h('h1', null, mod.title),
    h('p', { class: 'lead' }, mod.summary),
    h('p', { class: 'meta-line' },
      h('span', { class: `badge badge-${mod.status}` }, h('span', { 'aria-hidden': 'true' }, `${s.icon} `), s.label),
      ` ca. ${mod.minutes} Minuten`,
      mod.mdnUrl ? [' · ', h('a', { href: mod.mdnUrl, target: '_blank', rel: 'noopener noreferrer' }, 'Original bei MDN (Englisch)', h('span', { class: 'visually-hidden' }, ' (öffnet in neuem Tab)'))] : null),
    h('div', { class: 'card' },
      h('h2', null, 'Das lernst du'),
      h('ul', null, mod.goals.map((g) => h('li', null, g)))),
    h('div', { class: 'card' },
      h('h2', null, 'Lektion'),
      progressBar(Math.round((mod.sectionsRead * 100) / mod.sectionCount), 'Gelesene Abschnitte'),
      h('p', { class: 'muted' }, `${mod.sectionsRead} von ${mod.sectionCount} Abschnitten gelesen`),
      sectionList,
      h('p', { class: 'actions' },
        h('a', { class: `btn ${allRead ? 'btn-secondary' : 'btn-primary'}`, href: `#/modul/${slug}/lektion/${nextSection.position}` },
          allRead ? 'Lektion noch einmal lesen' : mod.sectionsRead ? 'Lektion fortsetzen' : 'Lektion starten'))),
    quizCard,
    historyEl,
    h('nav', { class: 'pager', 'aria-label': 'Weitere Einheiten' },
      mod.previous ? h('a', { href: `#/modul/${mod.previous.slug}` }, `← ${shortTitle(mod.previous.title)}`) : h('span'),
      mod.next ? h('a', { href: `#/modul/${mod.next.slug}` }, `${shortTitle(mod.next.title)} →`) : h('span')));

  return { title: mod.title, el, slug };
}
