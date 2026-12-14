import { h } from '../dom.js';
import { api } from '../api.js';
import { renderMarkdown } from '../markdown.js';

export async function lessonView({ match, app }) {
  const slug = match[1];
  const position = Number(match[2]);
  const mod = await api.module(slug);
  const section = mod.sections.find((s) => s.position === position);
  if (!section) { location.replace(`#/modul/${slug}`); return { title: 'Weiterleitung', el: h('p', null, 'Weiterleitung …'), slug }; }

  const total = mod.sections.length;
  const isLast = position === total;
  const prev = mod.sections.find((s) => s.position === position - 1);
  const next = mod.sections.find((s) => s.position === position + 1);

  const advance = async (target) => {
    try { await api.markRead(slug, position); await app.loadOverview(); } catch (err) { console.error(err); }
    location.hash = target;
  };

  const steps = h('ol', { class: 'steps', 'aria-label': 'Abschnitte dieser Lektion' }, mod.sections.map((s) =>
    h('li', null, h('a', {
      href: `#/modul/${slug}/lektion/${s.position}`,
      'aria-current': s.position === position ? 'step' : null,
      class: `${s.position === position ? 'current' : ''} ${s.read ? 'done' : ''}`.trim(),
      title: s.title,
    }, h('span', { 'aria-hidden': 'true' }, s.read && s.position !== position ? '✓' : String(s.position)),
    h('span', { class: 'visually-hidden' }, `Abschnitt ${s.position}: ${s.title}${s.read ? ' (gelesen)' : ''}`)))));

  const el = h('article', { class: 'page lesson' },
    h('nav', { class: 'breadcrumb', 'aria-label': 'Brotkrumen' },
      h('a', { href: '#/' }, 'Übersicht'), ' › ', h('a', { href: `#/modul/${slug}` }, mod.title.replace(/ – .*/, '')), ' › Lektion'),
    h('p', { class: 'eyebrow' }, `Abschnitt ${position} von ${total}`),
    steps,
    h('h1', null, section.title),
    h('div', { class: 'prose' }, renderMarkdown(section.body)),
    h('nav', { class: 'pager lesson-pager', 'aria-label': 'Abschnittsnavigation' },
      prev ? h('a', { class: 'btn btn-secondary', href: `#/modul/${slug}/lektion/${prev.position}` }, '← Zurück') : h('a', { class: 'btn btn-secondary', href: `#/modul/${slug}` }, '← Einheit'),
      isLast
        ? h('button', { type: 'button', class: 'btn btn-primary', onclick: () => advance(`#/modul/${slug}/quiz`) }, 'Lektion abschließen und zum Quiz →')
        : h('button', { type: 'button', class: 'btn btn-primary', onclick: () => advance(`#/modul/${slug}/lektion/${next.position}`) }, `Weiter: ${next.title} →`)));

  return { title: `${section.title} – ${mod.title.replace(/ – .*/, '')}`, el, slug };
}
