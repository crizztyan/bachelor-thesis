import { h, inline } from './dom.js';
import { runTests } from './runner.js';

let uid = 0;

function renderTestResults(target, res) {
  target.replaceChildren();
  if (res.error && !(res.results || []).length) {
    target.append(h('p', { class: 'test-error' }, h('strong', { text: 'Fehler: ' }), res.error));
    return;
  }
  const ok = res.results.filter((r) => r.ok).length;
  target.append(h('p', { class: `test-summary ${res.passed ? 'is-ok' : 'is-bad'}` },
    res.passed ? '✔ Alle Tests bestanden' : `✖ ${ok} von ${res.results.length} Tests bestanden`));
  target.append(h('ul', { class: 'tests' }, res.results.map((r) => h('li', { class: r.ok ? 'is-ok' : 'is-bad' },
    h('span', { class: 'test-mark', text: r.ok ? '✔ Bestanden: ' : '✖ Nicht bestanden: ' }), r.description,
    h('div', { class: 'test-detail' },
      h('code', { text: r.call }), ' → ',
      r.error ? h('span', {}, 'Fehler: ', h('code', { text: r.error }))
        : h('span', {}, 'erhalten ', h('code', { text: r.actual }), ', erwartet ', h('code', { text: JSON.stringify(r.expected) })))))));
}

/**
 * Erzeugt die Ansicht einer Frage.
 * Rückgabe: { el, getAnswer(), finalize(), lock(), showResult(result) }
 */
export function questionView(q, { number, total } = {}) {
  const uidq = `q${q.id}-${++uid}`;
  const heading = h('h2', { class: 'question-title', id: `${uidq}-title`, tabindex: '-1' },
    number ? h('span', { class: 'question-number', text: `Frage ${number} von ${total}` }) : null);
  const typeLabel = {
    single: 'Einfachauswahl – genau eine Antwort ist richtig',
    multiple: 'Mehrfachauswahl – eine oder mehrere Antworten sind richtig',
    open: 'Offene Frage – gib eine kurze Antwort ein',
    code: 'Programmieraufgabe – schreibe Code, der alle Tests besteht',
  }[q.type];

  const root = h('section', { class: `question question-${q.type}`, 'aria-labelledby': `${uidq}-title` });
  const prompt = h('p', { class: 'question-prompt' }, inline(q.prompt));
  heading.append(h('span', { class: 'question-type', text: typeLabel }));
  root.append(heading, prompt);

  if (q.hint) {
    root.append(h('details', { class: 'hint' }, h('summary', { text: 'Hinweis anzeigen' }), h('p', {}, inline(q.hint))));
  }

  let getAnswer;
  let finalize = async () => getAnswer();
  const inputs = [];
  const optionEls = new Map();
  let codeState = null;

  if (q.type === 'single' || q.type === 'multiple') {
    const multi = q.type === 'multiple';
    const group = h('div', { class: 'options', role: multi ? 'group' : 'radiogroup', 'aria-labelledby': `${uidq}-title` });
    for (const opt of q.options) {
      const input = h('input', { type: multi ? 'checkbox' : 'radio', name: uidq, value: opt.id });
      const label = h('label', { class: 'option' }, input, h('span', { class: 'option-text' }, inline(opt.text)));
      inputs.push(input);
      optionEls.set(opt.id, { label, input });
      group.append(label);
    }
    root.append(group);
    getAnswer = () => ({ selected: inputs.filter((i) => i.checked).map((i) => Number(i.value)) });
  } else if (q.type === 'open') {
    const input = h('input', { type: 'text', class: 'text-input', id: `${uidq}-text`, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', maxlength: '500' });
    root.append(h('label', { class: 'visually-hidden', for: input.id, text: 'Deine Antwort' }), input);
    inputs.push(input);
    getAnswer = () => ({ text: input.value });
  } else {
    const ex = q.exercise;
    const area = h('textarea', {
      class: 'code-editor', id: `${uidq}-code`, spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off',
      rows: Math.min(24, Math.max(8, ex.starter.split('\n').length + 3)),
    });
    area.value = ex.starter;
    inputs.push(area);
    const results = h('div', { class: 'test-results', role: 'status', 'aria-live': 'polite' });
    codeState = { passed: false, ran: false, stale: true };
    area.addEventListener('input', () => { codeState.stale = true; });
    const runBtn = h('button', { class: 'btn btn-primary btn-small', type: 'button' }, '▶ Tests ausführen');
    const doRun = async () => {
      runBtn.disabled = true;
      results.replaceChildren(h('p', { class: 'muted', text: 'Tests laufen …' }));
      const res = await runTests(area.value, ex);
      codeState = { passed: !!res.passed, ran: true, stale: false };
      renderTestResults(results, res);
      runBtn.disabled = false;
      return res;
    };
    runBtn.addEventListener('click', doRun);
    const resetBtn = h('button', { class: 'btn btn-small', type: 'button', onclick: () => { area.value = ex.starter; codeState.stale = true; } }, 'Zurücksetzen');
    if (ex.environment === 'dom' && ex.setupHtml) {
      root.append(h('p', { class: 'muted', text: 'Der Code läuft auf einer Seite mit diesem HTML:' }),
        h('figure', { class: 'codeblock' }, h('figcaption', { text: 'HTML' }), h('pre', { tabindex: '0' }, h('code', { text: ex.setupHtml }))));
    }
    root.append(h('label', { class: 'visually-hidden', for: area.id, text: 'Dein Code' }), area,
      h('div', { class: 'example-actions' }, runBtn, resetBtn), results);
    getAnswer = () => ({ code: area.value, passed: codeState.ran && !codeState.stale && codeState.passed });
    finalize = async () => {
      if (codeState.stale || !codeState.ran) await doRun();
      return getAnswer();
    };
  }

  const feedback = h('div', { class: 'feedback', role: 'status', 'aria-live': 'polite' });
  root.append(feedback);

  return {
    el: root,
    focusTarget: heading,
    getAnswer,
    finalize,
    isAnswered() {
      const a = getAnswer();
      if (q.type === 'single' || q.type === 'multiple') return a.selected.length > 0;
      if (q.type === 'open') return a.text.trim().length > 0;
      return codeState.ran || a.code.trim() !== q.exercise.starter.trim();
    },
    setAnswer(a) {
      if (!a) return;
      if (a.selected) inputs.forEach((i) => { i.checked = a.selected.includes(Number(i.value)); });
      if (typeof a.text === 'string') inputs[0].value = a.text;
    },
    lock() { inputs.forEach((i) => { i.disabled = true; }); root.querySelectorAll('.example-actions button').forEach((b) => { b.disabled = true; }); },
    showResult(result) {
      this.lock();
      feedback.replaceChildren();
      feedback.append(h('p', { class: `verdict ${result.correct ? 'is-ok' : 'is-bad'}`, text: result.correct ? '✔ Richtig' : '✖ Nicht richtig' }));
      if (result.correctOptionIds) {
        for (const [id, { label, input }] of optionEls) {
          const isCorrect = result.correctOptionIds.includes(id);
          const chosen = input.checked;
          label.classList.toggle('is-correct', isCorrect);
          label.classList.toggle('is-wrong', chosen && !isCorrect);
          const tag = isCorrect ? (chosen ? 'Richtig – deine Wahl' : 'Richtig – hättest du wählen sollen')
            : (chosen ? 'Falsch – deine Wahl' : '');
          if (tag) label.append(h('span', { class: 'option-tag', text: tag }));
        }
      }
      if (q.type === 'open' && result.sample != null) {
        feedback.append(h('p', {}, h('strong', { text: 'Musterantwort: ' }), h('code', { text: result.sample })));
      }
      if (q.type === 'code' && result.solution) {
        feedback.append(h('details', { class: 'solution', open: !result.correct }, h('summary', { text: 'Musterlösung anzeigen' }),
          h('figure', { class: 'codeblock' }, h('figcaption', { text: 'JavaScript' }), h('pre', { tabindex: '0' }, h('code', { text: result.solution })))));
      }
      feedback.append(h('div', { class: 'explanation' }, h('strong', { text: 'Erklärung: ' }), inline(result.explanation)));
    },
  };
}
