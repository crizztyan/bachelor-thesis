import { h } from './dom.js';
import * as views from './views.js';

const main = document.getElementById('main');
const announcer = document.getElementById('announcer');
let token = 0;

const routes = [
  [/^\/?$/, views.dashboard],
  [/^\/modul\/([^/]+)$/, views.modulePage, ['slug']],
  [/^\/modul\/([^/]+)\/lektion\/(\d+)$/, views.lessonPage, ['slug', 'n']],
  [/^\/modul\/([^/]+)\/quiz-start$/, views.quizStartPage, ['slug']],
  [/^\/modul\/([^/]+)\/quiz$/, views.quizPage, ['slug']],
  [/^\/modul\/([^/]+)\/ergebnis$/, views.resultPage, ['slug']],
  [/^\/modul\/([^/]+)\/ueben$/, views.practicePage, ['slug']],
];

function errorView(err, retry) {
  return h('div', { class: 'card' },
    h('h1', { id: 'page-title', tabindex: '-1', text: 'Das hat nicht geklappt' }),
    h('p', {}, err.status === 404 ? 'Diese Seite oder Einheit gibt es nicht.' : `Es ist ein Fehler aufgetreten: ${err.message}`),
    h('div', { class: 'button-row' },
      err.status === 404 ? null : h('button', { class: 'btn btn-primary', type: 'button', onclick: retry }, 'Erneut versuchen'),
      h('a', { class: 'btn', href: '#/' }, 'Zur Übersicht')));
}

async function render() {
  const my = ++token;
  const raw = location.hash.replace(/^#/, '') || '/';
  const [path, qs] = raw.split('?');
  const query = new URLSearchParams(qs || '');
  let view = null;
  let result;
  try {
    for (const [re, fn, keys] of routes) {
      const m = re.exec(path);
      if (!m) continue;
      const params = {};
      (keys || []).forEach((k, i) => { params[k] = decodeURIComponent(m[i + 1]); });
      view = fn;
      main.setAttribute('aria-busy', 'true');
      result = await fn(params, query);
      break;
    }
    if (!view) result = { title: 'Nicht gefunden', node: errorView({ status: 404 }, render) };
  } catch (err) {
    result = { title: 'Fehler', node: errorView(err, render) };
  }
  if (my !== token) return;
  main.removeAttribute('aria-busy');
  main.replaceChildren(result.node);
  document.title = `${result.title} – JavaScript lernen`;
  announcer.textContent = `Seite geladen: ${result.title}`;
  if (!result.skipFocus) {
    window.scrollTo(0, 0);
    const heading = main.querySelector('#page-title') || main.querySelector('h1');
    if (heading) heading.focus({ preventScroll: true });
  }
}

window.addEventListener('hashchange', render);
render();

const toggle = document.getElementById('theme-toggle');
const label = document.getElementById('theme-label');
const dark = window.matchMedia('(prefers-color-scheme: dark)');

function effectiveTheme() {
  return document.documentElement.dataset.theme || (dark.matches ? 'dark' : 'light');
}
function syncToggle() {
  const isDark = effectiveTheme() === 'dark';
  toggle.setAttribute('aria-pressed', String(isDark));
  label.textContent = isDark ? 'Helles Design' : 'Dunkles Design';
}
toggle.addEventListener('click', () => {
  const next = effectiveTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('jslernkurs.theme', next); } catch { /* ignorieren */ }
  syncToggle();
});
dark.addEventListener('change', syncToggle);
syncToggle();
