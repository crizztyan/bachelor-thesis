import { h } from '../dom.js';
import { STATUS, progressBar, shortTitle } from '../shared.js';


export async function homeView({ app }) {
  const { modules, summary, passPercent } = await app.loadOverview();
  const next = modules.find((m) => m.status === 'in_progress') || modules.find((m) => m.status === 'open');
  const started = summary.sectionsRead > 0 || modules.some((m) => m.quizAttempts > 0);

  const list = h('ol', { class: 'unit-list' }, modules.map((m) => {
    const s = STATUS[m.status];
    const meta = [`Lektion ${m.sectionsRead}/${m.sectionCount}`];
    meta.push(m.bestScore !== null ? `Quiz: ${m.bestScore} %` : 'Quiz: noch nicht gemacht');
    return h('li', { class: `unit unit-${m.status}` },
      h('a', { href: `#/modul/${m.slug}`, class: 'unit-link' },
        h('span', { class: 'unit-number', 'aria-hidden': 'true' }, m.position === 0 ? 'Start' : String(m.position)),
        h('span', { class: 'unit-body' },
          h('span', { class: 'unit-title' }, m.title),
          h('span', { class: 'unit-meta' }, meta.join(' · '))),
        h('span', { class: `badge badge-${m.status}` }, h('span', { 'aria-hidden': 'true' }, `${s.icon} `), s.label)));
  }));

  const el = h('section', { class: 'page' },
    h('h1', null, 'JavaScript lernen'),
    h('p', { class: 'lead' }, 'Ein Selbstlernkurs für Einsteiger – Schritt für Schritt, mit Beispielen zum Ausprobieren und einem kurzen Quiz am Ende jeder Einheit.'),
    h('div', { class: 'card progress-card' },
      h('h2', null, 'Dein Lernfortschritt'),
      h('p', { class: 'big-number' }, `${summary.passed} von ${summary.total} Einheiten bestanden`),
      progressBar(summary.percent, 'Bestandene Einheiten'),
      h('p', { class: 'muted' }, `Eine Einheit ist bestanden, sobald du im Quiz mindestens ${passPercent} % richtig hast. Lektionen gelesen: ${summary.sectionsRead} von ${summary.sectionsTotal}.`),
      next ? h('p', { class: 'actions' },
        h('a', { class: 'btn btn-primary', href: `#/modul/${next.slug}` }, `${started ? 'Weiterlernen' : 'Jetzt starten'}: ${shortTitle(next.title)}`)) :
        h('p', { class: 'success-text' }, '✓ Glückwunsch, du hast alle Einheiten bestanden!')),
    h('h2', null, 'Alle Lerneinheiten'),
    list,
    h('p', { class: 'muted small' }, 'Der Kurs folgt dem MDN-Lehrplan „6. JavaScript fundamentals“. Dein Fortschritt wird anonym in diesem Browser zugeordnet und auf dem Server gespeichert.'),
    h('p', { class: 'small' }, h('button', {
      type: 'button',
      class: 'btn btn-link',
      onclick: async () => {
        if (!confirm('Möchtest du wirklich deinen gesamten Lernfortschritt zurücksetzen?')) return;
        const { api } = await import('../api.js');
        await api.resetProgress();
        await app.loadOverview();
        location.hash = '#/';
        location.reload();
      },
    }, 'Lernfortschritt zurücksetzen')));

  return { title: 'Übersicht', el, slug: null };
}
