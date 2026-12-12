const app = document.getElementById('app');

/* ---------- Hilfsfunktionen ---------- */

async function api(path, options = {}) {
  const res = await fetch('/api' + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Fehler ${res.status}`);
  return data;
}

// Erzeugt DOM-Elemente. Es wird nie innerHTML verwendet, Inhalte sind immer reiner Text.
function h(tag, attrs, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs ?? {})) {
    if (value === false || value == null) continue;
    if (key.startsWith('on')) el.addEventListener(key.slice(2), value);
    else if (key === 'class') el.className = value;
    else if (value === true) el.setAttribute(key, '');
    else el.setAttribute(key, value);
  }
  el.append(...children.flat().filter((c) => c != null && c !== false));
  return el;
}

// Einfache Inline-Formatierung: `code` und **fett**
function inline(text) {
  const frag = document.createDocumentFragment();
  const pattern = /`([^`]+)`|\*\*([^*]+)\*\*/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    if (match.index > last) frag.append(text.slice(last, match.index));
    frag.append(match[1] !== undefined ? h('code', null, match[1]) : h('strong', null, match[2]));
    last = match.index + match[0].length;
  }
  if (last < text.length) frag.append(text.slice(last));
  return frag;
}

const KEYWORDS =
  'const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|default|class|extends|new|this|super|static|async|await|try|catch|finally|throw|import|export|from|of|in|typeof|instanceof|delete|true|false|null|undefined';
const TOKEN = new RegExp(
  [
    '(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)',
    '(\'(?:\\\\.|[^\'\\\\\\n])*\'|"(?:\\\\.|[^"\\\\\\n])*"|`(?:\\\\.|[^`\\\\])*`)',
    '(\\b\\d+(?:\\.\\d+)?n?\\b)',
    `(\\b(?:${KEYWORDS})\\b)`,
  ].join('|'),
  'g',
);

function codeBlock(source) {
  const code = h('code');
  let last = 0;
  for (const m of source.matchAll(TOKEN)) {
    if (m.index > last) code.append(source.slice(last, m.index));
    const cls = m[1] ? 'tok-com' : m[2] ? 'tok-str' : m[3] ? 'tok-num' : 'tok-kw';
    code.append(h('span', { class: cls }, m[0]));
    last = m.index + m[0].length;
  }
  if (last < source.length) code.append(source.slice(last));
  return h('pre', null, code);
}

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const percent = (part, total) => (total ? Math.round((part / total) * 100) : 0);

function progressBar(value, total, label, ok = false) {
  const pct = percent(value, total);
  return h(
    'div',
    null,
    h('div', { class: 'progress-label' }, h('span', null, label), h('span', null, `${value} / ${total}`)),
    h(
      'div',
      { class: 'progress' + (ok ? ' ok' : ''), role: 'progressbar', 'aria-label': label, 'aria-valuenow': pct, 'aria-valuemin': 0, 'aria-valuemax': 100 },
      h('span', { style: `width:${pct}%` }),
    ),
  );
}

/* ---------- Ansichten ---------- */

async function homeView() {
  const [course, progress] = await Promise.all([api('/course'), api('/progress')]);
  const reviewCount = progress.questionsToReview;

  return [
    h('h1', null, 'JavaScript lernen'),
    h('p', { class: 'muted' }, 'Dein Selbstlernkurs in 5 Modulen. Lies die Lektion, beantworte die Fragen und verfolge deinen Fortschritt.'),
    h(
      'section',
      { class: 'card', 'aria-label': 'Gesamtfortschritt' },
      progressBar(progress.lessonsCompleted, progress.lessons, 'Lektionen abgeschlossen', true),
      h('div', { style: 'height:.75rem' }),
      progressBar(progress.questionsMastered, progress.questions, 'Fragen richtig beantwortet'),
      h(
        'div',
        { class: 'actions' },
        h('a', { class: 'btn', href: '#/quiz/random' }, 'Zufallsquiz starten'),
        h(
          'a',
          { class: 'btn secondary', href: '#/quiz/review', 'aria-disabled': reviewCount === 0 ? 'true' : null },
          reviewCount ? `Falsche Antworten wiederholen (${reviewCount})` : 'Nichts zu wiederholen',
        ),
      ),
    ),
    ...course.map((mod, i) => {
      const done = mod.lessons.filter((l) => l.completed).length;
      return h(
        'section',
        { class: 'card' },
        h('h2', null, `Modul ${i + 1}: ${mod.title}`),
        h('p', { class: 'muted' }, mod.description),
        progressBar(done, mod.lessons.length, 'Lektionen', true),
        h(
          'ul',
          { class: 'lesson-list' },
          mod.lessons.map((l) =>
            h(
              'li',
              null,
              h(
                'a',
                { href: `#/lektion/${l.slug}` },
                h('span', { class: 'lesson-status' + (l.completed ? ' done' : ''), 'aria-label': l.completed ? 'abgeschlossen' : 'offen' }, '✓'),
                h('span', null, h('span', { class: 'lesson-title' }, l.title), h('span', { class: 'lesson-summary' }, l.summary)),
                h('span', { class: 'lesson-meta' }, `${l.masteredCount}/${l.questionCount} Fragen`),
              ),
            ),
          ),
        ),
        h('div', { class: 'actions' }, h('a', { class: 'btn secondary', href: `#/quiz/module/${mod.slug}` }, 'Modul-Quiz')),
      );
    }),
  ];
}

function renderBlock({ type, content }) {
  switch (type) {
    case 'heading':
      return h('h2', null, content);
    case 'code':
      return codeBlock(content);
    case 'note':
      return h('div', { class: 'callout' }, h('strong', { class: 'label' }, 'Hinweis'), inline(content));
    case 'warning':
      return h('div', { class: 'callout warning' }, h('strong', { class: 'label' }, 'Achtung'), inline(content));
    default:
      return h('p', null, inline(content));
  }
}

async function lessonView(slug) {
  const [lesson, questions] = await Promise.all([api(`/lessons/${slug}`), api(`/lessons/${slug}/questions`)]);
  document.title = `${lesson.title} · JavaScript lernen`;

  const completeBtn = h('button', { class: 'btn secondary', type: 'button' }, '');
  const setLabel = () => {
    completeBtn.textContent = lesson.completed ? '✓ Abgeschlossen (Markierung entfernen)' : 'Als abgeschlossen markieren';
  };
  setLabel();
  completeBtn.addEventListener('click', async () => {
    completeBtn.disabled = true;
    try {
      await api(`/lessons/${slug}/complete`, { method: 'POST', body: { completed: !lesson.completed } });
      lesson.completed = !lesson.completed;
      setLabel();
    } finally {
      completeBtn.disabled = false;
    }
  });

  return h(
    'article',
    { class: 'lesson' },
    h('div', { class: 'breadcrumb' }, h('a', { href: '#/' }, 'Kurs'), ` › ${lesson.moduleTitle}`),
    h('h1', null, lesson.title),
    h('p', { class: 'muted' }, lesson.summary),
    ...lesson.blocks.map(renderBlock),
    h(
      'section',
      { class: 'card' },
      h('h2', null, 'Wissen testen'),
      h('p', null, `Zu dieser Lektion gibt es ${questions.length} Fragen.`),
      h(
        'div',
        { class: 'actions' },
        h('a', { class: 'btn', href: `#/lektion/${slug}/fragen` }, 'Fragen beantworten'),
        completeBtn,
      ),
    ),
    h(
      'nav',
      { class: 'pager', 'aria-label': 'Lektionsnavigation' },
      lesson.previous ? h('a', { class: 'btn secondary', href: `#/lektion/${lesson.previous.slug}` }, `← ${lesson.previous.title}`) : h('span'),
      lesson.next ? h('a', { class: 'btn secondary', href: `#/lektion/${lesson.next.slug}` }, `${lesson.next.title} →`) : h('span'),
    ),
  );
}

async function lessonQuizView(slug) {
  const [lesson, questions] = await Promise.all([api(`/lessons/${slug}`), api(`/lessons/${slug}/questions`)]);
  document.title = `Fragen: ${lesson.title} · JavaScript lernen`;
  return runQuiz({
    title: lesson.title,
    questions,
    backHref: `#/lektion/${slug}`,
    backLabel: 'Zurück zur Lektion',
    onPerfect: () => api(`/lessons/${slug}/complete`, { method: 'POST', body: { completed: true } }).then(() => true),
    next: lesson.next ? { href: `#/lektion/${lesson.next.slug}`, label: `Nächste Lektion: ${lesson.next.title}` } : null,
  });
}

async function quizView(mode, moduleSlug) {
  const query = new URLSearchParams({ mode, count: '10' });
  if (moduleSlug) query.set('module', moduleSlug);
  const questions = await api(`/quiz?${query}`);

  const titles = { random: 'Zufallsquiz', review: 'Wiederholung', module: 'Modul-Quiz' };
  document.title = `${titles[mode]} · JavaScript lernen`;
  if (!questions.length) {
    return [
      h('h1', null, titles[mode]),
      h('div', { class: 'card' }, h('p', null, mode === 'review' ? 'Du hast aktuell keine falsch beantworteten Fragen. Sehr gut!' : 'Keine Fragen gefunden.')),
      h('a', { class: 'btn', href: '#/' }, 'Zurück zum Kurs'),
    ];
  }
  return runQuiz({ title: titles[mode], questions, backHref: '#/', backLabel: 'Zurück zum Kurs' });
}

function runQuiz({ title, questions, backHref, backLabel, onPerfect, next }) {
  const root = h('div');
  let index = 0;
  let correctCount = 0;

  const showQuestion = () => {
    root.replaceChildren(h('h1', null, title), questionCard(questions[index], index, questions.length, (wasCorrect) => {
      if (wasCorrect) correctCount++;
      index++;
      index < questions.length ? showQuestion() : showResult();
    }));
    root.querySelector('input')?.focus();
  };

  const showResult = async () => {
    const perfect = correctCount === questions.length;
    let completed = false;
    if (perfect && onPerfect) completed = await onPerfect().catch(() => false);
    const pct = percent(correctCount, questions.length);
    root.replaceChildren(
      h('h1', null, title),
      h(
        'div',
        { class: 'card result' },
        h('div', { class: 'score' }, `${correctCount} / ${questions.length}`),
        h('p', null, perfect ? 'Perfekt! Alle Fragen richtig beantwortet. 🎉' : pct >= 60 ? 'Gut gemacht! Wiederhole die Fragen, die nicht gesessen haben.' : 'Lies die Lektion noch einmal und versuche es erneut.'),
        completed ? h('p', { class: 'muted' }, 'Die Lektion wurde als abgeschlossen markiert.') : null,
        h(
          'div',
          { class: 'actions', style: 'justify-content:center' },
          next && perfect ? h('a', { class: 'btn', href: next.href }, next.label) : null,
          h('button', { class: 'btn' + (next && perfect ? ' secondary' : ''), type: 'button', onclick: () => route() }, 'Nochmal versuchen'),
          h('a', { class: 'btn secondary', href: backHref }, backLabel),
        ),
      ),
    );
  };

  showQuestion();
  return root;
}

function questionCard(question, index, total, onDone) {
  const options = question.type === 'text' ? [] : shuffle(question.options);
  const name = `q${question.id}`;
  let answered = false;

  const body = h('div');
  const feedback = h('div', { role: 'status', 'aria-live': 'polite' });
  const submit = h('button', { class: 'btn', type: 'submit' }, 'Antwort prüfen');

  let readAnswer;
  let lockInputs;
  let markResult;

  if (question.type === 'text') {
    const input = h('input', { class: 'text-answer', type: 'text', name, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Deine Antwort', placeholder: 'Antwort eingeben …' });
    body.append(input);
    readAnswer = () => ({ text: input.value });
    lockInputs = () => (input.disabled = true);
    markResult = (result) => input.classList.add(result.correct ? 'correct' : 'wrong');
  } else {
    const inputType = question.type === 'multiple' ? 'checkbox' : 'radio';
    const labels = new Map();
    const fieldset = h('fieldset', { class: 'options' }, h('legend', { class: 'q-hint' }, question.type === 'multiple' ? 'Wähle alle richtigen Antworten aus.' : 'Wähle eine Antwort aus.'));
    for (const opt of options) {
      const input = h('input', { type: inputType, name, value: opt.id });
      input.addEventListener('change', () => {
        for (const [id, label] of labels) label.classList.toggle('selected', label.querySelector('input').checked);
      });
      const label = h('label', { class: 'option' }, input, h('span', null, inline(opt.text)));
      labels.set(opt.id, label);
      fieldset.append(label);
    }
    body.append(fieldset);
    readAnswer = () => ({ selected: [...fieldset.querySelectorAll('input:checked')].map((i) => Number(i.value)) });
    lockInputs = () => fieldset.querySelectorAll('input').forEach((i) => (i.disabled = true));
    markResult = (result) => {
      for (const [id, label] of labels) {
        const checked = label.querySelector('input').checked;
        const isCorrect = result.correctAnswerIds.includes(id);
        label.classList.toggle('correct', isCorrect);
        label.classList.toggle('wrong', checked && !isCorrect);
      }
      fieldset.classList.add('locked');
    };
  }

  const form = h(
    'form',
    { novalidate: true },
    question.code ? codeBlock(question.code) : null,
    body,
    feedback,
    h('div', { class: 'actions' }, submit),
  );

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (answered) return;
    const payload = readAnswer();
    const empty = question.type === 'text' ? !payload.text.trim() : payload.selected.length === 0;
    if (empty) {
      feedback.replaceChildren(h('p', { class: 'error' }, 'Bitte gib zuerst eine Antwort ein.'));
      return;
    }
    submit.disabled = true;
    try {
      const result = await api(`/questions/${question.id}/answer`, { method: 'POST', body: payload });
      answered = true;
      lockInputs();
      markResult(result);
      const accepted = result.acceptedAnswers.length && !result.correct ? `\nRichtige Antwort: ${result.acceptedAnswers[0]}` : '';
      feedback.replaceChildren(
        h(
          'div',
          { class: 'feedback ' + (result.correct ? 'ok' : 'bad') },
          h('strong', { class: 'verdict' }, result.correct ? '✓ Richtig!' : '✗ Leider falsch.'),
          inline(result.explanation),
          accepted,
        ),
      );
      const isLast = index + 1 === total;
      const nextBtn = h('button', { class: 'btn', type: 'button', onclick: () => onDone(result.correct) }, isLast ? 'Ergebnis anzeigen' : 'Weiter');
      submit.replaceWith(nextBtn);
      nextBtn.focus();
    } catch (err) {
      submit.disabled = false;
      feedback.replaceChildren(h('p', { class: 'error' }, err.message));
    }
  });

  return h(
    'section',
    { class: 'card question-card' },
    h('div', { class: 'q-meta' }, h('span', null, `Frage ${index + 1} von ${total}`), h('span', null, { single: 'Einfachauswahl', multiple: 'Mehrfachauswahl', text: 'Freitext' }[question.type])),
    h('div', { class: 'progress', 'aria-hidden': 'true' }, h('span', { style: `width:${percent(index, total)}%` })),
    h('p', { class: 'q-prompt' }, inline(question.prompt)),
    form,
  );
}

async function progressView() {
  const [course, progress] = await Promise.all([api('/course'), api('/progress')]);
  document.title = 'Fortschritt · JavaScript lernen';
  const accuracy = percent(progress.attemptsCorrect, progress.attempts);

  const resetBtn = h(
    'button',
    {
      class: 'btn danger',
      type: 'button',
      onclick: async () => {
        if (!confirm('Willst du deinen gesamten Lernfortschritt wirklich zurücksetzen?')) return;
        await api('/progress', { method: 'DELETE' });
        route();
      },
    },
    'Fortschritt zurücksetzen',
  );

  return [
    h('h1', null, 'Dein Fortschritt'),
    h(
      'div',
      { class: 'stats' },
      h('div', { class: 'stat' }, h('strong', null, `${progress.lessonsCompleted}/${progress.lessons}`), h('span', null, 'Lektionen abgeschlossen')),
      h('div', { class: 'stat' }, h('strong', null, `${progress.questionsMastered}/${progress.questions}`), h('span', null, 'Fragen gemeistert')),
      h('div', { class: 'stat' }, h('strong', null, String(progress.attempts)), h('span', null, 'Antworten insgesamt')),
      h('div', { class: 'stat' }, h('strong', null, progress.attempts ? `${accuracy} %` : '–'), h('span', null, 'Trefferquote')),
    ),
    h(
      'section',
      { class: 'card' },
      h('h2', null, 'Module im Überblick'),
      h(
        'table',
        null,
        h('thead', null, h('tr', null, h('th', null, 'Modul'), h('th', null, 'Lektionen'), h('th', null, 'Fragen gemeistert'))),
        h(
          'tbody',
          null,
          course.map((m) => {
            const q = m.lessons.reduce((s, l) => s + l.questionCount, 0);
            const mastered = m.lessons.reduce((s, l) => s + l.masteredCount, 0);
            return h('tr', null, h('td', null, h('a', { href: `#/quiz/module/${m.slug}` }, m.title)), h('td', null, `${m.lessons.filter((l) => l.completed).length}/${m.lessons.length}`), h('td', null, `${mastered}/${q}`));
          }),
        ),
      ),
    ),
    h('div', { class: 'actions' }, resetBtn),
  ];
}

/* ---------- Router ---------- */

const routes = [
  [/^#?\/?$/, () => { document.title = 'JavaScript lernen'; return homeView(); }, 'home'],
  [/^#\/lektion\/([\w-]+)$/, (slug) => lessonView(slug), 'home'],
  [/^#\/lektion\/([\w-]+)\/fragen$/, (slug) => lessonQuizView(slug), 'home'],
  [/^#\/quiz\/(random|review|module)(?:\/([\w-]+))?$/, (mode, mod) => quizView(mode, mod), 'quiz'],
  [/^#\/fortschritt$/, () => progressView(), 'progress'],
];

let navigationId = 0;

async function route() {
  const id = ++navigationId;
  const hash = location.hash || '#/';
  let view = null;
  let navKey = null;
  for (const [pattern, handler, key] of routes) {
    const m = hash.match(pattern);
    if (m) {
      view = () => handler(...m.slice(1));
      navKey = key;
      break;
    }
  }

  document.querySelectorAll('nav a[data-nav]').forEach((a) => a.classList.toggle('active', a.dataset.nav === navKey));

  try {
    const content = view ? await view() : [h('h1', null, 'Seite nicht gefunden'), h('a', { class: 'btn', href: '#/' }, 'Zum Kurs')];
    if (id !== navigationId) return;
    app.replaceChildren(...[content].flat());
  } catch (err) {
    if (id !== navigationId) return;
    app.replaceChildren(h('h1', null, 'Ein Fehler ist aufgetreten'), h('p', { class: 'error' }, err.message), h('a', { class: 'btn', href: '#/' }, 'Zum Kurs'));
  }
  window.scrollTo(0, 0);
  if (!app.querySelector('input')) app.focus({ preventScroll: true });
}

window.addEventListener('hashchange', route);
route();
