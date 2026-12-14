import { h, clear } from './dom.js';
import { runInWorker, runInFrame } from './runner.js';

const LEVEL_LABEL = { error: 'Fehler: ', warn: 'Warnung: ' };

export function createOutput() {
  const pre = h('pre', { class: 'output', 'aria-live': 'polite', tabindex: '0' });
  const empty = () => pre.replaceChildren(h('span', { class: 'output-empty' }, 'Noch keine Ausgabe. Klicke auf „Ausführen“.'));
  empty();
  let first = true;
  return {
    el: pre,
    reset() { clear(pre); first = true; },
    add({ level = 'log', text }) {
      if (first) { clear(pre); first = false; }
      pre.append(h('span', { class: `out-${level}` }, (LEVEL_LABEL[level] || '') + text, '\n'));
    },
    finish() {
      if (first) pre.replaceChildren(h('span', { class: 'output-empty' }, '(Das Programm hat nichts ausgegeben.)'));
    },
  };
}

// Editierbares, ausführbares Beispiel in einer Lektion.
export function createRunnableBlock({ lang, code, expectError }) {
  const isHtml = lang === 'html';
  const textarea = h('textarea', {
    class: 'code-input',
    spellcheck: 'false',
    autocapitalize: 'off',
    autocomplete: 'off',
    'aria-label': isHtml ? 'Beispielcode in HTML, CSS und JavaScript (bearbeitbar)' : 'Beispielcode (bearbeitbar)',
    rows: Math.min(Math.max(code.split('\n').length + 1, 4), 22),
  });
  textarea.value = code;
  const output = createOutput();
  const previewBox = h('div', { class: 'preview-box' });
  let running = false;

  const runBtn = h('button', { type: 'button', class: 'btn btn-primary btn-small' }, '▶ Ausführen');
  const resetBtn = h('button', { type: 'button', class: 'btn btn-secondary btn-small' }, 'Zurücksetzen');

  runBtn.addEventListener('click', async () => {
    if (running) return;
    running = true;
    runBtn.disabled = true;
    output.reset();
    const onLog = (m) => output.add(m);
    if (isHtml) await runInFrame(previewBox, { html: textarea.value, onLog });
    else await runInWorker(textarea.value, { onLog });
    output.finish();
    runBtn.disabled = false;
    running = false;
  });
  resetBtn.addEventListener('click', () => {
    textarea.value = code;
    clear(previewBox);
    output.reset();
    output.el.replaceChildren(h('span', { class: 'output-empty' }, 'Noch keine Ausgabe. Klicke auf „Ausführen“.'));
  });

  const label = isHtml ? 'HTML · CSS · JavaScript' : 'JavaScript';
  return h('figure', { class: 'code-block runnable' },
    h('figcaption', null, `${label} – zum Ausprobieren`),
    textarea,
    h('div', { class: 'runner-actions' }, runBtn, resetBtn,
      expectError ? h('span', { class: 'hint' }, 'Dieses Beispiel enthält absichtlich einen Fehler.') : null),
    isHtml ? h('div', null, h('p', { class: 'runner-label' }, 'Vorschau'), previewBox) : null,
    h('p', { class: 'runner-label' }, 'Ausgabe der Konsole'),
    output.el);
}
