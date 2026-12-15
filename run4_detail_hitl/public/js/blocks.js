import { h, inline } from './dom.js';
import { runExample, createFrame } from './runner.js';

const CALLOUTS = {
  note: { label: 'Hinweis', icon: 'ℹ' },
  tip: { label: 'Tipp', icon: '★' },
  warning: { label: 'Achtung', icon: '⚠' },
};

let uid = 0;
const nextId = (p) => `${p}-${++uid}`;

function rowsFor(text, min = 3) {
  return Math.min(22, Math.max(min, text.split('\n').length + 1));
}

export function renderOutput(target, lines, error) {
  target.replaceChildren();
  if (!lines.length && !error) {
    target.append(h('span', { class: 'out-empty', text: '(keine Ausgabe)' }));
    return;
  }
  for (const line of lines) {
    const prefix = { error: 'Fehler: ', warn: 'Warnung: ' }[line.level] || '';
    target.append(h('div', { class: `out-line out-${line.level}` }, prefix && h('span', { class: 'out-tag', text: prefix }), line.text));
  }
  if (error) {
    target.append(h('div', { class: 'out-line out-error' }, h('span', { class: 'out-tag', text: 'Fehler: ' }), error));
  }
}

function renderExample(code) {
  const id = nextId('ex');
  const area = h('textarea', {
    id, class: 'code-editor', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', rows: rowsFor(code), 'aria-label': 'Beispielcode (bearbeitbar)',
  });
  area.value = code;
  const out = h('div', { class: 'output', role: 'log', 'aria-live': 'polite', 'aria-label': 'Ausgabe' },
    h('span', { class: 'out-empty', text: 'Klicke auf „Ausführen“, um die Ausgabe zu sehen.' }));
  const run = h('button', { class: 'btn btn-primary btn-small', type: 'button' }, '▶ Ausführen');
  run.addEventListener('click', async () => {
    run.disabled = true;
    const res = await runExample(area.value);
    renderOutput(out, res.lines || [], res.error);
    run.disabled = false;
  });
  const reset = h('button', { class: 'btn btn-small', type: 'button', onclick: () => { area.value = code; } }, 'Zurücksetzen');
  return h('figure', { class: 'example' },
    h('figcaption', {}, h('label', { for: id, text: 'Beispiel – du darfst den Code ändern' })),
    area, h('div', { class: 'example-actions' }, run, reset), out);
}

function renderDemo(spec) {
  const tabs = [['html', 'HTML'], ['css', 'CSS'], ['js', 'JavaScript']];
  const values = { html: spec.html || '', css: spec.css || '', js: spec.js || '' };
  const initial = { ...values };
  const areas = {};
  const idBase = nextId('demo');
  const tabList = h('div', { class: 'tabs', role: 'tablist', 'aria-label': 'Code-Bereiche' });
  const panels = h('div', { class: 'tab-panels' });
  const buttons = [];

  tabs.forEach(([key, label], i) => {
    const area = h('textarea', {
      class: 'code-editor', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off',
      rows: rowsFor(values[key], 4), 'aria-label': `${label}-Code (bearbeitbar)`,
    });
    area.value = values[key];
    areas[key] = area;
    const panel = h('div', { id: `${idBase}-p-${key}`, role: 'tabpanel', 'aria-labelledby': `${idBase}-t-${key}`, hidden: i !== 0 }, area);
    const btn = h('button', {
      id: `${idBase}-t-${key}`, class: 'tab', type: 'button', role: 'tab',
      'aria-selected': i === 0 ? 'true' : 'false', 'aria-controls': panel.id, tabindex: i === 0 ? '0' : '-1',
    }, label);
    btn.addEventListener('click', () => select(i));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { select((i + 1) % 3); buttons[(i + 1) % 3].focus(); }
      if (e.key === 'ArrowLeft') { select((i + 2) % 3); buttons[(i + 2) % 3].focus(); }
    });
    buttons.push(btn);
    tabList.append(btn);
    panels.append(panel);
  });
  function select(index) {
    buttons.forEach((b, i) => {
      b.setAttribute('aria-selected', String(i === index));
      b.tabIndex = i === index ? 0 : -1;
      panels.children[i].hidden = i !== index;
    });
  }

  const previewBox = h('div', { class: 'preview' });
  const out = h('div', { class: 'output', role: 'log', 'aria-live': 'polite', 'aria-label': 'Konsole der Vorschau' });
  let consoleLines = [];
  let current = null;

  function run() {
    if (current) current.frame.dispatchEvent(new Event('remove-listener'));
    consoleLines = [];
    renderOutput(out, [], null);
    const made = createFrame((msg) => {
      if (msg && msg.type === 'console') {
        consoleLines.push(msg.line);
        renderOutput(out, consoleLines, null);
      }
    });
    current = made;
    previewBox.replaceChildren(made.frame);
    made.ready.then(() => made.frame.contentWindow.postMessage({
      type: 'demo', id: 1, html: areas.html.value, css: areas.css.value, js: areas.js.value,
    }, '*'));
  }

  const runBtn = h('button', { class: 'btn btn-primary btn-small', type: 'button', onclick: run }, '▶ Ausführen');
  const resetBtn = h('button', {
    class: 'btn btn-small', type: 'button',
    onclick: () => { for (const k of Object.keys(areas)) areas[k].value = initial[k]; run(); },
  }, 'Zurücksetzen');

  const box = h('figure', { class: 'demo' },
    h('figcaption', { text: 'Live-Beispiel – ändere den Code und klicke auf „Ausführen“' }),
    h('div', { class: 'demo-grid' },
      h('div', { class: 'demo-code' }, tabList, panels, h('div', { class: 'example-actions' }, runBtn, resetBtn)),
      h('div', { class: 'demo-result' }, h('div', { class: 'demo-label', text: 'Vorschau' }), previewBox,
        h('div', { class: 'demo-label', text: 'Konsole' }), out)));
  // Vorschau erst starten, wenn sie sichtbar wird
  const start = () => run();
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { io.disconnect(); start(); }
    });
    io.observe(box);
  } else start();
  return box;
}

function renderTable(spec) {
  return h('div', { class: 'table-wrap', tabindex: '0', role: 'region', 'aria-label': 'Tabelle' },
    h('table', {},
      h('thead', {}, h('tr', {}, spec.head.map((c) => h('th', { scope: 'col' }, inline(c))))),
      h('tbody', {}, spec.rows.map((r) => h('tr', {}, r.map((c, i) => (i === 0 ? h('th', { scope: 'row' }, inline(c)) : h('td', {}, inline(c)))))))));
}

export function renderBlock(block) {
  const { type, body, lang } = block;
  switch (type) {
    case 'text': return h('p', {}, inline(body));
    case 'heading': return h('h2', {}, inline(body));
    case 'list': return h('ul', {}, body.split('\n').map((i) => h('li', {}, inline(i))));
    case 'olist': return h('ol', {}, body.split('\n').map((i) => h('li', {}, inline(i))));
    case 'code': {
      const language = { html: 'HTML', css: 'CSS' }[lang] || 'JavaScript';
      return h('figure', { class: 'codeblock' },
        h('figcaption', { text: language }),
        h('pre', { tabindex: '0' }, h('code', { text: body })));
    }
    case 'example': return renderExample(body);
    case 'demo': return renderDemo(body);
    case 'table': return renderTable(body);
    case 'note':
    case 'tip':
    case 'warning': {
      const c = CALLOUTS[type];
      return h('aside', { class: `callout callout-${type}` },
        h('p', { class: 'callout-title' }, h('span', { 'aria-hidden': 'true', text: c.icon + ' ' }), c.label),
        h('p', {}, inline(body)));
    }
    default: return h('p', { text: body });
  }
}
