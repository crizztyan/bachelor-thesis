import { h } from '../dom.js';
import { api, ApiError } from '../api.js';
import { inline, renderMarkdown } from '../markdown.js';
import { testInWorker, testInFrame } from '../runner.js';
import { renderFeedback } from './feedback.js';
import { shortTitle } from '../shared.js';

const TYPE_LABEL = {
  single: 'Einfachauswahl – wähle genau eine Antwort',
  multiple: 'Mehrfachauswahl – wähle alle richtigen Antworten',
  open: 'Offene Frage – gib die Antwort als kurzen Text ein',
  code: 'Programmieraufgabe – schreibe Code und prüfe ihn mit den Tests',
};

// ---------------------------------------------------------------- Fragetypen
// Jede Funktion liefert { node, collect(), lock() }. collect() gibt die Antwort zurück
// oder null, wenn (noch) nichts beantwortet wurde.

function singleQuestion(q, saved) {
  const name = `q${q.id}`;
  const inputs = q.options.map((o) => h('input', { type: 'radio', name, value: String(o.id), checked: saved === o.id }));
  const node = h('fieldset', { class: 'options' },
    h('legend', { class: 'visually-hidden' }, TYPE_LABEL.single),
    q.options.map((o, i) => h('label', { class: 'option' }, inputs[i], h('span', null, inline(o.text)))));
  return {
    node,
    collect: () => { const c = inputs.find((i) => i.checked); return c ? Number(c.value) : null; },
    lock: () => inputs.forEach((i) => { i.disabled = true; }),
  };
}

function multipleQuestion(q, saved) {
  const inputs = q.options.map((o) => h('input', { type: 'checkbox', value: String(o.id), checked: Array.isArray(saved) && saved.includes(o.id) }));
  const node = h('fieldset', { class: 'options' },
    h('legend', { class: 'visually-hidden' }, TYPE_LABEL.multiple),
    q.options.map((o, i) => h('label', { class: 'option' }, inputs[i], h('span', null, inline(o.text)))));
  return {
    node,
    collect: () => { const c = inputs.filter((i) => i.checked).map((i) => Number(i.value)); return c.length ? c : null; },
    lock: () => inputs.forEach((i) => { i.disabled = true; }),
  };
}

function openQuestion(q, saved) {
  const id = `open-${q.id}`;
  const input = h('input', { type: 'text', id, class: 'text-input', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', maxlength: '300' });
  if (typeof saved === 'string') input.value = saved;
  return {
    node: h('div', { class: 'open-answer' }, h('label', { for: id }, 'Deine Antwort'), input),
    collect: () => (input.value.trim() ? input.value.trim() : null),
    lock: () => { input.disabled = true; },
  };
}

function codeQuestion(q, saved) {
  const textarea = h('textarea', {
    class: 'code-input', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', 'aria-label': 'Dein Code',
    rows: Math.min(Math.max((q.starter || '').split('\n').length + 3, 7), 20),
  });
  textarea.value = saved?.code ?? q.starter ?? '';
  const testHost = h('div', { class: 'hidden-host' });
  const status = h('p', { class: 'test-status', role: 'status' });
  const listEl = h('ul', { class: 'test-list' });
  let results = saved?.results ?? null;
  let testedCode = saved?.code ?? null;
  let busy = null;

  const paint = (messages = []) => {
    listEl.replaceChildren(...q.tests.map((t, i) => {
      const r = results ? results[i] : null;
      const cls = r === true ? 'test-pass' : r === false ? 'test-fail' : '';
      return h('li', { class: cls },
        h('span', { 'aria-hidden': 'true' }, r === true ? '✓ ' : r === false ? '✗ ' : '○ '),
        h('span', { class: 'visually-hidden' }, r === true ? 'Bestanden: ' : r === false ? 'Nicht bestanden: ' : 'Noch nicht geprüft: '),
        t.description,
        messages[i] ? h('span', { class: 'test-message' }, ` – ${messages[i]}`) : null);
    }));
  };
  paint();

  async function runTests() {
    if (busy) return busy;
    const code = textarea.value;
    runBtn.disabled = true;
    status.textContent = 'Tests laufen …';
    busy = (async () => {
      const out = q.html != null
        ? await testInFrame(testHost, q.html, code, q.tests)
        : await testInWorker(code, q.tests);
      results = out.results.map((r) => r.pass === true);
      testedCode = code;
      paint(out.results.map((r) => (r.pass ? '' : r.message || '')));
      const passed = results.filter(Boolean).length;
      status.textContent = passed === results.length
        ? `✓ Alle ${results.length} Tests bestanden.`
        : `${passed} von ${results.length} Tests bestanden.${out.error ? ` Hinweis: ${out.error}` : ''}`;
      status.className = `test-status ${passed === results.length ? 'ok' : 'fail'}`;
      runBtn.disabled = false;
      busy = null;
    })();
    return busy;
  }

  const runBtn = h('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: runTests }, '▶ Code testen');
  const resetBtn = h('button', {
    type: 'button', class: 'btn btn-secondary btn-small',
    onclick: () => { textarea.value = q.starter ?? ''; results = null; testedCode = null; status.textContent = ''; paint(); },
  }, 'Zurücksetzen');

  const node = h('div', { class: 'code-question' },
    q.html != null ? h('details', { class: 'fixture' }, h('summary', null, 'HTML-Ausgangslage anzeigen'), h('pre', { tabindex: '0' }, h('code', null, q.html))) : null,
    textarea,
    h('div', { class: 'runner-actions' }, runBtn, resetBtn),
    status,
    h('p', { class: 'runner-label' }, 'Tests'),
    listEl,
    testHost);

  return {
    node,
    async collect() {
      const code = textarea.value;
      if (!code.trim() || code.trim() === (q.starter ?? '').trim()) return null;
      if (busy) await busy;
      if (testedCode !== code) await runTests();
      return { code, results };
    },
    lock: () => { textarea.readOnly = true; runBtn.disabled = true; resetBtn.disabled = true; },
  };
}

const BUILDERS = { single: singleQuestion, multiple: multipleQuestion, open: openQuestion, code: codeQuestion };

// ---------------------------------------------------------------- Ansicht
export async function quizView({ match, query, app }) {
  const slug = match[1];
  const mode = match[2] === 'quiz' ? 'quiz' : 'practice';
  const scope = query.alle ? 'all' : 'wrong';
  const modInfo = app.overview.modules.find((m) => m.slug === slug);
  if (!modInfo) throw new ApiError(404, 'NOT_FOUND', 'Lerneinheit nicht gefunden.');
  const title = shortTitle(modInfo.title);

  let started;
  try {
    started = await api.startAttempt(slug, mode, scope);
  } catch (err) {
    if (err.code === 'NOTHING_TO_PRACTICE') {
      return {
        title: 'Nichts zu üben', slug,
        el: h('section', { class: 'page' },
          h('h1', null, 'Nichts zu üben 🎉'),
          h('p', null, 'Du hast aktuell keine falsch beantworteten Fragen in dieser Einheit.'),
          h('p', { class: 'actions' },
            h('a', { class: 'btn btn-primary', href: `#/modul/${slug}/ueben?alle=1` }, 'Alle Fragen üben'),
            h('a', { class: 'btn btn-secondary', href: `#/modul/${slug}/quiz` }, 'Quiz starten'),
            h('a', { class: 'btn btn-secondary', href: `#/modul/${slug}` }, 'Zur Einheit'))),
      };
    }
    throw err;
  }

  const { attempt, questions } = started;
  const isQuiz = mode === 'quiz';
  const answers = new Map();      // questionId -> zuletzt gespeicherte Antwort
  const feedback = new Map();     // questionId -> Rückmeldung (nur Üben)
  const savedJson = new Map();
  let index = 0;
  let current = null;
  let finishing = false;

  const questionHost = h('div', { class: 'question-host' });
  const controls = h('div', { class: 'quiz-controls' });
  const chips = h('ol', { class: 'chips', 'aria-label': 'Fragenübersicht' });
  const message = h('p', { class: 'form-message', role: 'alert' });
  const counter = h('p', { class: 'eyebrow', 'aria-live': 'polite' });
  const bar = h('div', { class: 'bar-fill' });
  const barEl = h('div', { class: 'bar bar-thin', 'aria-hidden': 'true' }, bar);

  const say = (text) => { message.textContent = text; };

  async function persist() {
    if (!current) return;
    const q = questions[index];
    if (feedback.has(q.id)) return;
    const answer = await current.collect();
    if (answer === null) return;
    answers.set(q.id, answer);
    const json = JSON.stringify(answer);
    if (savedJson.get(q.id) === json) return;
    await api.saveAnswer(attempt.id, q.id, answer);
    savedJson.set(q.id, json);
  }

  function paintChips() {
    chips.replaceChildren(...questions.map((q, i) => h('li', null, h('button', {
      type: 'button',
      class: `chip ${i === index ? 'current' : ''} ${answers.has(q.id) ? 'answered' : ''}`,
      'aria-current': i === index ? 'step' : null,
      'aria-label': `Frage ${i + 1}${answers.has(q.id) ? ', beantwortet' : ', offen'}${feedback.has(q.id) ? (feedback.get(q.id).correct ? ', richtig' : ', falsch') : ''}`,
      onclick: () => go(i),
    }, String(i + 1)))));
  }

  async function go(i) {
    if (finishing || i === index && current) return;
    try { await persist(); } catch (err) { say(err.message); return; }
    say('');
    index = i;
    renderQuestion();
  }

  function renderQuestion() {
    const q = questions[index];
    const fb = feedback.get(q.id);
    current = BUILDERS[q.type](q, answers.get(q.id));
    const promptId = `prompt-${q.id}`;
    counter.textContent = `Frage ${index + 1} von ${questions.length}`;
    bar.style.width = `${Math.round(((index + 1) * 100) / questions.length)}%`;

    questionHost.replaceChildren(
      h('div', { class: 'card question' },
        h('p', { class: 'q-type' }, TYPE_LABEL[q.type]),
        h('div', { class: 'prose q-prompt', id: promptId }, renderMarkdown(q.prompt)),
        current.node,
        fb ? renderFeedback(fb) : null));
    if (fb) current.lock();
    paintControls();
    paintChips();
  }

  function paintControls() {
    const q = questions[index];
    const last = index === questions.length - 1;
    const checked = feedback.get(q.id);
    const buttons = [];

    if (isQuiz) {
      buttons.push(h('button', { type: 'button', class: 'btn btn-secondary', disabled: index === 0, onclick: () => go(index - 1) }, '← Zurück'));
      buttons.push(last
        ? h('button', { type: 'button', class: 'btn btn-primary', onclick: () => finish(false) }, 'Quiz abgeben')
        : h('button', { type: 'button', class: 'btn btn-primary', onclick: () => go(index + 1) }, 'Weiter →'));
    } else if (!checked) {
      buttons.push(h('button', { type: 'button', class: 'btn btn-primary', onclick: check }, 'Antwort prüfen'));
    } else {
      if (!checked.correct) buttons.push(h('button', { type: 'button', class: 'btn btn-secondary', onclick: retry }, 'Nochmal versuchen'));
      buttons.push(last
        ? h('button', { type: 'button', class: 'btn btn-primary', onclick: () => finish(true) }, 'Übung beenden')
        : h('button', { type: 'button', class: 'btn btn-primary', onclick: () => go(index + 1) }, 'Nächste Frage →'));
    }
    controls.replaceChildren(...buttons);
  }

  async function check() {
    const q = questions[index];
    say('');
    const answer = await current.collect();
    if (answer === null) { say('Bitte beantworte die Frage zuerst.'); return; }
    try {
      const res = await api.saveAnswer(attempt.id, q.id, answer);
      answers.set(q.id, answer);
      feedback.set(q.id, { ...res.feedback, given: answer, answered: true });
      renderQuestion();
      app.announce(res.feedback.correct ? 'Richtig' : 'Nicht richtig');
    } catch (err) { say(err.message); }
  }

  function retry() {
    const q = questions[index];
    feedback.delete(q.id);
    answers.delete(q.id);
    savedJson.delete(q.id);
    renderQuestion();
  }

  async function finish(skipCheck) {
    if (finishing) return;
    try { await persist(); } catch (err) { say(err.message); return; }
    const open = questions.filter((q) => !answers.has(q.id));
    if (!skipCheck && open.length) {
      say('');
      questionHost.append(h('div', { class: 'card warn-card', role: 'alert' },
        h('p', null, `Du hast ${open.length} ${open.length === 1 ? 'Frage' : 'Fragen'} noch nicht beantwortet (${open.map((q) => q.number).join(', ')}). Nicht beantwortete Fragen zählen als falsch.`),
        h('p', { class: 'actions' },
          h('button', { type: 'button', class: 'btn btn-secondary', onclick: () => { const to = questions.indexOf(open[0]); if (to === index) renderQuestion(); else go(to); } }, 'Zur ersten offenen Frage'),
          h('button', { type: 'button', class: 'btn btn-primary', onclick: () => finish(true) }, 'Trotzdem abgeben'))));
      return;
    }
    finishing = true;
    controls.querySelectorAll('button').forEach((b) => { b.disabled = true; });
    try {
      await api.finish(attempt.id);
      await app.loadOverview();
      location.replace(`#/ergebnis/${attempt.id}`);
    } catch (err) {
      finishing = false;
      paintControls();
      say(err.message);
    }
  }

  const el = h('section', { class: 'page quiz' },
    h('nav', { class: 'breadcrumb', 'aria-label': 'Brotkrumen' }, h('a', { href: '#/' }, 'Übersicht'), ' › ', h('a', { href: `#/modul/${slug}` }, title), ' › ', isQuiz ? 'Quiz' : 'Üben'),
    h('h1', null, isQuiz ? `Quiz: ${title}` : `Üben: ${title}`),
    isQuiz
      ? h('p', { class: 'muted' }, `Beantworte alle Fragen. Das Ergebnis siehst du am Ende. Bestanden ab ${attempt.passPercent} % richtig.`)
      : h('p', { class: 'muted' }, 'Hier bekommst du nach jeder Frage sofort eine Rückmeldung. Übungen zählen nicht für das Bestehen.'),
    counter, barEl, chips, questionHost, message, controls);

  renderQuestion();
  return { title: `${isQuiz ? 'Quiz' : 'Üben'}: ${title}`, el, slug };
}
