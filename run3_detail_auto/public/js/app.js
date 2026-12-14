import { h, clear } from './dom.js';
import { api, ApiError } from './api.js';
import { homeView } from './views/home.js';
import { moduleView } from './views/module.js';
import { lessonView } from './views/lesson.js';
import { quizView } from './views/quiz.js';
import { resultView } from './views/result.js';
import { STATUS, shortTitle } from './shared.js';

const main = document.getElementById('main');
const nav = document.getElementById('unit-nav');
const announcer = document.getElementById('announcer');
const menuToggle = document.getElementById('menu-toggle');
const themeToggle = document.getElementById('theme-toggle');


const app = {
  overview: null,
  async loadOverview() {
    this.overview = await api.modules();
    renderNav(this.currentSlug);
    return this.overview;
  },
  announce(text) {
    announcer.textContent = '';
    setTimeout(() => { announcer.textContent = text; }, 50);
  },
  currentSlug: null,
};

// ------------------------------------------------------------------ Navigation
function renderNav(activeSlug) {
  clear(nav);
  if (!app.overview) return;
  const { modules, summary } = app.overview;
  nav.append(
    h('p', { class: 'nav-heading' }, 'Lerneinheiten'),
    h('p', { class: 'nav-summary' }, `${summary.passed} von ${summary.total} bestanden`),
    h('ul', { class: 'nav-list' }, modules.map((m) => {
      const s = STATUS[m.status];
      return h('li', null,
        h('a', {
          href: `#/modul/${m.slug}`,
          'aria-current': m.slug === activeSlug ? 'page' : null,
          class: m.slug === activeSlug ? 'active' : null,
        },
        h('span', { class: `status-icon status-${m.status}`, 'aria-hidden': 'true' }, s.icon),
        h('span', { class: 'nav-title' }, `${m.position === 0 ? '' : `${m.position}. `}${shortTitle(m.title)}`),
        h('span', { class: 'visually-hidden' }, ` (${s.label})`)));
    })));
}

menuToggle.addEventListener('click', () => {
  const open = document.body.classList.toggle('nav-open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

// ------------------------------------------------------------------ Darstellung
const THEMES = [['system', 'System'], ['light', 'Hell'], ['dark', 'Dunkel']];
function currentTheme() {
  return document.documentElement.dataset.theme || 'system';
}
function updateThemeButton() {
  const label = THEMES.find(([k]) => k === currentTheme())[1];
  themeToggle.textContent = `Darstellung: ${label}`;
}
themeToggle.addEventListener('click', () => {
  const next = THEMES[(THEMES.findIndex(([k]) => k === currentTheme()) + 1) % THEMES.length][0];
  if (next === 'system') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = next;
  try { localStorage.setItem('lernkurs.theme', next); } catch { /* ignorieren */ }
  updateThemeButton();
});
updateThemeButton();

// ------------------------------------------------------------------ Routing
const routes = [
  [/^\/$/, () => homeView],
  [/^\/modul\/([\w-]+)$/, () => moduleView],
  [/^\/modul\/([\w-]+)\/lektion\/(\d+)$/, () => lessonView],
  [/^\/modul\/([\w-]+)\/(quiz|ueben)$/, () => quizView],
  [/^\/ergebnis\/(\d+)$/, () => resultView],
];

function parseRoute() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [path, queryString = ''] = raw.split('?');
  const query = Object.fromEntries(new URLSearchParams(queryString));
  for (const [pattern, pick] of routes) {
    const m = path.match(pattern);
    if (m) return { view: pick(m), match: m, query, path };
  }
  return { view: null, match: null, query, path };
}

let renderToken = 0;
async function render() {
  const token = ++renderToken;
  const route = parseRoute();
  document.body.classList.remove('nav-open');
  menuToggle.setAttribute('aria-expanded', 'false');

  main.replaceChildren(h('p', { class: 'loading' }, 'Lade …'));
  main.setAttribute('aria-busy', 'true');

  try {
    if (!app.overview) await app.loadOverview();
    app.currentSlug = route.match && /^\/modul\//.test(route.path) ? route.match[1] : null;
    if (!route.view) throw new ApiError(404, 'NOT_FOUND', 'Diese Seite gibt es nicht.');
    const page = await route.view({ match: route.match, query: route.query, app });
    if (token !== renderToken) return;
    if (page.slug !== undefined) app.currentSlug = page.slug;
    renderNav(app.currentSlug);
    main.replaceChildren(page.el);
    document.title = `${page.title} – JavaScript lernen`;
    app.announce(page.title);
    const heading = main.querySelector('h1');
    if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus({ preventScroll: true }); }
    window.scrollTo(0, 0);
  } catch (err) {
    if (token !== renderToken) return;
    const message = err instanceof ApiError ? err.message : 'Beim Laden ist ein Fehler aufgetreten.';
    if (!(err instanceof ApiError)) console.error(err);
    main.replaceChildren(h('section', { class: 'page' },
      h('h1', { tabindex: '-1' }, 'Das hat nicht geklappt'),
      h('p', null, message),
      h('p', { class: 'actions' },
        h('button', { type: 'button', class: 'btn btn-primary', onclick: () => { app.overview = null; render(); } }, 'Erneut versuchen'),
        h('a', { class: 'btn btn-secondary', href: '#/' }, 'Zur Übersicht'))));
    document.title = 'Fehler – JavaScript lernen';
  } finally {
    if (token === renderToken) main.removeAttribute('aria-busy');
  }
}

window.addEventListener('hashchange', render);
render();
