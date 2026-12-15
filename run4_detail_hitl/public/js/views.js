import { h, inline, formatDate } from './dom.js';
import { api } from './api.js';
import { renderBlock } from './blocks.js';
import { questionView } from './questions.js';

const STATUS = {
  passed: { label: 'Bestanden', icon: '✔', cls: 'is-passed' },
  in_progress: { label: 'In Arbeit', icon: '◐', cls: 'is-progress' },
  new: { label: 'Nicht begonnen', icon: '○', cls: 'is-new' },
};

const unitLabel = (m) => (m.position === 0 ? 'Einführung' : `Modul ${m.position}`);
const pct = (v) => `${Math.round(v)} %`;

function badge(status) {
  const s = STATUS[status];
  return h('span', { class: `badge ${s.cls}` }, h('span', { 'aria-hidden': 'true', text: `${s.icon} ` }), s.label);
}

function progressBar(value, max, label) {
  return h('progress', { class: 'progress', value, max, 'aria-label': label }, `${value} von ${max}`);
}

function crumbs(...items) {
  return h('nav', { class: 'breadcrumbs', 'aria-label': 'Brotkrumen' },
    h('ol', {}, items.map((it, i) => h('li', {}, it.href && i < items.length - 1
      ? h('a', { href: it.href, text: it.label }) : h('span', { 'aria-current': i === items.length - 1 ? 'page' : null, text: it.label })))));
}

const link = (href, children, cls = 'btn') => h('a', { class: cls, href }, children);

function pageTitle(text, extra) {
  return h('h1', { id: 'page-title', tabindex: '-1' }, text, extra);
}

/* ---------------------------------------------------------------- Übersicht */

function nextStep(modules) {
  const m = modules.find((x) => !x.passed);
  if (!m) return null;
  if (m.sectionsDone < m.sections) {
    return { module: m, href: `#/modul/${m.slug}/lektion/${m.sectionsDone + 1}`, label: m.sectionsDone ? 'Weiterlernen' : 'Jetzt starten', hint: m.sectionsDone ? `Lektion ${m.sectionsDone + 1} in „${m.title}“` : `Beginne mit „${m.title}“` };
  }
  return { module: m, href: `#/modul/${m.slug}/quiz`, label: 'Zum Test', hint: `Teste dein Wissen zu „${m.title}“` };
}

export async function dashboard() {
  const { modules, threshold } = await api.overview();
  const passed = modules.filter((m) => m.passed).length;
  const sections = modules.reduce((a, m) => a + m.sections, 0);
  const sectionsDone = modules.reduce((a, m) => a + m.sectionsDone, 0);
  const attempted = modules.filter((m) => m.bestScore != null);
  const avg = attempted.length ? attempted.reduce((a, m) => a + m.bestScore, 0) / attempted.length : null;
  const wrong = modules.reduce((a, m) => a + m.wrong, 0);
  const step = nextStep(modules);

  const summary = h('section', { class: 'card summary', 'aria-labelledby': 'summary-title' },
    h('h2', { id: 'summary-title', text: 'Dein Fortschritt' }),
    h('p', { class: 'big-number' }, h('strong', { text: String(passed) }), ` von ${modules.length} Einheiten bestanden`),
    progressBar(passed, modules.length, 'Bestandene Einheiten'),
    h('dl', { class: 'stats' },
      h('div', {}, h('dt', { text: 'Lektionen gelesen' }), h('dd', { text: `${sectionsDone} / ${sections}` })),
      h('div', {}, h('dt', { text: 'Ø beste Testergebnisse' }), h('dd', { text: avg == null ? '–' : pct(avg) })),
      h('div', {}, h('dt', { text: 'Fragen zum Üben' }), h('dd', { text: String(wrong) }))),
    step
      ? h('div', { class: 'next-step' }, h('p', { class: 'muted', text: step.hint }), link(step.href, `${step.label} →`, 'btn btn-primary btn-large'))
      : h('p', { class: 'verdict is-ok', text: '🎉 Glückwunsch – du hast alle Einheiten bestanden!' }));

  const cards = modules.map((m) => h('li', {},
    h('article', { class: `card unit ${STATUS[m.status].cls}` },
      h('p', { class: 'unit-kicker', text: unitLabel(m) }),
      h('h3', {}, h('a', { href: `#/modul/${m.slug}`, text: m.title })),
      h('p', { class: 'unit-summary', text: m.summary }),
      h('div', { class: 'unit-meta' },
        badge(m.status),
        h('span', { text: `Lektionen: ${m.sectionsDone}/${m.sections}` }),
        m.bestScore != null ? h('span', { text: `Bestes Ergebnis: ${pct(m.bestScore)}` }) : null,
        m.wrong ? h('span', { class: 'wrong-count', text: `${m.wrong} zum Üben` }) : null),
      progressBar(m.sectionsDone, m.sections, `Gelesene Lektionen in ${m.title}`))));

  const resetBtn = h('button', { class: 'btn btn-link', type: 'button' }, 'Fortschritt zurücksetzen');
  resetBtn.addEventListener('click', async () => {
    if (!window.confirm('Möchtest du deinen gesamten Lernfortschritt wirklich löschen? Das kann nicht rückgängig gemacht werden.')) return;
    await api.reset();
    location.reload();
  });

  return {
    title: 'Übersicht',
    node: h('div', {},
      pageTitle('JavaScript lernen – Schritt für Schritt'),
      h('p', { class: 'lead', text: `Selbstlernkurs nach dem MDN-Lehrplan „JavaScript fundamentals“. Jede Einheit endet mit einem Test; ab ${threshold} % richtigen Antworten gilt sie als bestanden.` }),
      summary,
      h('h2', { class: 'section-title', text: 'Alle Einheiten' }),
      h('ol', { class: 'unit-grid' }, cards),
      h('div', { class: 'page-footer' }, resetBtn)),
  };
}

/* --------------------------------------------------------------- Modulseite */

export async function modulePage({ slug }) {
  const [m, overview] = await Promise.all([api.module(slug), api.overview()]);
  const qz = m.quiz;
  const lessonList = h('ol', { class: 'lesson-list' }, m.sections.map((s) => h('li', { class: s.completed ? 'is-done' : '' },
    h('a', { href: `#/modul/${slug}/lektion/${s.position}` },
      h('span', { class: 'lesson-mark', 'aria-hidden': 'true', text: s.completed ? '✔' : '○' }),
      h('span', { text: s.title }),
      h('span', { class: 'visually-hidden', text: s.completed ? ' (gelesen)' : ' (noch nicht gelesen)' })))));

  const done = m.sections.filter((s) => s.completed).length;
  const first = m.sections.find((s) => !s.completed);
  const startHref = first ? `#/modul/${slug}/lektion/${first.position}` : `#/modul/${slug}/lektion/1`;

  const history = m.history.length
    ? h('details', { class: 'history' }, h('summary', { text: `Bisherige Versuche (${m.history.length})` }),
      h('ul', {}, m.history.map((x) => h('li', {},
        `${formatDate(x.finishedAt)} – ${x.correct} von ${x.total} richtig (${pct(x.score)}) – `, h('strong', { text: x.passed ? '✔ bestanden' : '✖ nicht bestanden' })))))
    : null;

  const quizCard = h('section', { class: 'card quiz-card', 'aria-labelledby': 'quiz-title' },
    h('h2', { id: 'quiz-title', text: 'Test zu dieser Einheit' }),
    h('p', {}, `${qz.questions} Fragen · bestanden ab ${m.threshold} % richtigen Antworten · beliebig oft wiederholbar.`),
    qz.attempts
      ? h('p', {}, qz.passed ? h('strong', { text: '✔ Bestanden' }) : h('strong', { text: '✖ Noch nicht bestanden' }), ` – bestes Ergebnis: ${pct(qz.bestScore)} (${qz.attempts} ${qz.attempts === 1 ? 'Versuch' : 'Versuche'})`)
      : h('p', { class: 'muted', text: 'Du hast den Test noch nicht abgelegt.' }),
    h('div', { class: 'button-row' },
      link(`#/modul/${slug}/quiz`, qz.attempts ? 'Test wiederholen' : 'Test starten', 'btn btn-primary'),
      qz.wrong ? link(`#/modul/${slug}/ueben?mode=wrong`, `Falsche Fragen üben (${qz.wrong})`) : null,
      link(`#/modul/${slug}/ueben?mode=all`, 'Alle Fragen üben')),
    history);

  const idx = overview.modules.findIndex((x) => x.slug === slug);
  const next = overview.modules[idx + 1];
  const prev = overview.modules[idx - 1];

  return {
    title: m.title,
    node: h('div', {},
      crumbs({ label: 'Übersicht', href: '#/' }, { label: m.title }),
      h('p', { class: 'unit-kicker', text: m.position === 0 ? 'Einführung' : `Modul ${m.position} von ${overview.modules.length - 1}` }),
      pageTitle(m.title),
      h('p', { class: 'lead', text: m.summary }),
      h('div', { class: 'two-col' },
        h('section', { class: 'card', 'aria-labelledby': 'lessons-title' },
          h('h2', { id: 'lessons-title', text: 'Lektionen' }),
          progressBar(done, m.sections.length, 'Gelesene Lektionen'),
          h('p', { class: 'muted', text: `${done} von ${m.sections.length} Lektionen gelesen` }),
          lessonList,
          h('div', { class: 'button-row' }, link(startHref, done ? 'Weiterlesen →' : 'Mit Lektion 1 beginnen →', 'btn btn-primary'))),
        quizCard),
      h('p', { class: 'muted source' }, 'Lehrplan: ', h('a', { href: m.mdnUrl, target: '_blank', rel: 'noopener noreferrer' }, 'MDN Web Docs',
        h('span', { class: 'visually-hidden', text: ' (öffnet in neuem Tab)' })), ' – dort findest du weiterführende Informationen.'),
      h('nav', { class: 'pager', 'aria-label': 'Einheiten' },
        prev ? link(`#/modul/${prev.slug}`, `← ${prev.title}`) : h('span'),
        next ? link(`#/modul/${next.slug}`, `${next.title} →`) : h('span'))),
  };
}

/* ------------------------------------------------------------------ Lektion */

export async function lessonPage({ slug, n }) {
  const pos = Number(n);
  const [m, sec] = await Promise.all([api.module(slug), api.section(slug, pos)]);
  const total = m.sections.length;
  const steps = h('ol', { class: 'steps', 'aria-label': 'Lektionen dieser Einheit' }, m.sections.map((s) => h('li', {},
    h('a', { href: `#/modul/${slug}/lektion/${s.position}`, 'aria-current': s.position === pos ? 'step' : null, title: s.title,
      class: `${s.completed ? 'is-done' : ''} ${s.position === pos ? 'is-current' : ''}` },
    h('span', { text: String(s.position) }),
    h('span', { class: 'visually-hidden', text: ` ${s.title}${s.completed ? ' (gelesen)' : ''}` })))));

  const isLast = pos === total;
  const nextBtn = h('button', { class: 'btn btn-primary', type: 'button' }, isLast ? 'Lektion abschließen – zum Test →' : 'Lektion abschließen – weiter →');
  nextBtn.addEventListener('click', async () => {
    nextBtn.disabled = true;
    await api.completeSection(slug, pos);
    location.hash = isLast ? `#/modul/${slug}/quiz-start` : `#/modul/${slug}/lektion/${pos + 1}`;
  });
  const prevLink = pos > 1 ? link(`#/modul/${slug}/lektion/${pos - 1}`, '← Zurück') : link(`#/modul/${slug}`, '← Zur Einheit');

  return {
    title: `${sec.title} – ${m.title}`,
    node: h('div', { class: 'lesson' },
      crumbs({ label: 'Übersicht', href: '#/' }, { label: m.title, href: `#/modul/${slug}` }, { label: `Lektion ${pos}` }),
      h('p', { class: 'unit-kicker', text: `${m.title} · Lektion ${pos} von ${total}` }),
      steps,
      pageTitle(sec.title),
      h('div', { class: 'prose' }, sec.blocks.map(renderBlock)),
      h('nav', { class: 'pager', 'aria-label': 'Lektionsnavigation' }, prevLink, nextBtn)),
  };
}

/* ------------------------------------------------------------------- Quiz */

const sessions = new Map();

export async function quizStartPage({ slug }) {
  location.replace(`#/modul/${slug}/quiz`);
  return { title: 'Test', node: h('p', { text: 'Test wird geladen …' }) };
}

export async function quizPage({ slug }) {
  const [m, quiz] = await Promise.all([api.module(slug), api.startQuiz(slug)]);
  const views = quiz.questions.map((q, i) => questionView(q, { number: i + 1, total: quiz.questions.length }));
  const session = { slug, attemptId: quiz.attemptId, questions: quiz.questions, views, result: null, module: m };
  sessions.set(slug, session);

  const total = views.length;
  let index = 0;
  const stage = h('div', { class: 'quiz-stage' });
  const dots = h('ol', { class: 'quiz-dots', 'aria-label': 'Fragenübersicht' });
  const nav = h('nav', { class: 'pager', 'aria-label': 'Fragennavigation' });

  function renderDots() {
    dots.replaceChildren(...views.map((v, i) => h('li', {}, h('button', {
      type: 'button', class: `dot ${v.isAnswered() ? 'is-answered' : ''} ${i === index ? 'is-current' : ''}`,
      'aria-current': i === index ? 'step' : null,
      'aria-label': `Frage ${i + 1}, ${v.isAnswered() ? 'beantwortet' : 'offen'}`, onclick: () => go(i),
    }, String(i + 1))), h('li', {}, h('button', {
      type: 'button', class: `dot dot-review ${index === total ? 'is-current' : ''}`, 'aria-label': 'Übersicht und Abgabe', onclick: () => go(total),
    }, '✓'))));
  }

  function go(i, focus = true) {
    index = i;
    stage.replaceChildren();
    nav.replaceChildren();
    if (i < total) {
      stage.append(views[i].el);
      nav.append(
        i > 0 ? h('button', { class: 'btn', type: 'button', onclick: () => go(i - 1) }, '← Zurück') : h('span'),
        h('button', { class: 'btn btn-primary', type: 'button', onclick: () => go(i + 1) }, i === total - 1 ? 'Überprüfen & abgeben →' : 'Weiter →'));
    } else {
      stage.append(reviewPanel());
      nav.append(h('button', { class: 'btn', type: 'button', onclick: () => go(total - 1) }, '← Zurück zu den Fragen'), h('span'));
    }
    renderDots();
    if (focus) {
      const t = i < total ? views[i].focusTarget : stage.querySelector('h2');
      if (t) { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: false }); }
    }
  }

  function reviewPanel() {
    const open = views.filter((v) => !v.isAnswered()).length;
    const submit = h('button', { class: 'btn btn-primary btn-large', type: 'button' }, 'Test abgeben');
    submit.addEventListener('click', async () => {
      submit.disabled = true;
      submit.textContent = 'Wird ausgewertet …';
      try {
        const answers = [];
        for (let i = 0; i < total; i++) {
          const a = await views[i].finalize();
          answers.push({ questionId: quiz.questions[i].id, ...a });
        }
        session.result = await api.submitQuiz(quiz.attemptId, answers);
        location.hash = `#/modul/${slug}/ergebnis`;
      } catch (err) {
        submit.disabled = false;
        submit.textContent = 'Test abgeben';
        alert(`Die Abgabe ist fehlgeschlagen: ${err.message}`);
      }
    });
    return h('section', { class: 'card review', 'aria-labelledby': 'review-title' },
      h('h2', { id: 'review-title', tabindex: '-1', text: 'Überprüfen und abgeben' }),
      open ? h('p', { class: 'verdict is-bad' }, `${open} ${open === 1 ? 'Frage ist' : 'Fragen sind'} noch offen. Offene Fragen zählen als falsch.`)
        : h('p', { class: 'verdict is-ok', text: 'Alle Fragen sind beantwortet.' }),
      h('ul', { class: 'review-list' }, views.map((v, i) => h('li', {},
        h('button', { class: 'btn-link', type: 'button', onclick: () => go(i) }, `Frage ${i + 1}`),
        ` – ${v.isAnswered() ? 'beantwortet' : 'offen'}`))),
      h('p', { class: 'muted', text: 'Programmieraufgaben werden beim Abgeben automatisch mit deinem aktuellen Code geprüft.' }),
      submit);
  }

  const node = h('div', { class: 'quiz' },
    crumbs({ label: 'Übersicht', href: '#/' }, { label: m.title, href: `#/modul/${slug}` }, { label: 'Test' }),
    pageTitle(`Test: ${m.title}`),
    h('p', { class: 'muted', text: `${total} Fragen · bestanden ab ${quiz.threshold} % · Du kannst jederzeit zwischen den Fragen wechseln.` }),
    dots, stage, nav);
  go(0, false);
  return { title: `Test: ${m.title}`, node };
}

export async function resultPage({ slug }) {
  const session = sessions.get(slug);
  if (!session || !session.result) {
    location.replace(`#/modul/${slug}`);
    return { title: 'Ergebnis', node: h('p', { text: 'Weiterleitung …' }) };
  }
  const { result, views, module: m } = session;
  const wrongIdx = result.results.map((r, i) => (r.correct ? null : i + 1)).filter(Boolean);
  const idToResult = new Map(result.results.map((r) => [r.questionId, r]));
  session.questions.forEach((q, i) => views[i].showResult(idToResult.get(q.id)));

  const all = await api.overview().catch(() => null);
  const idx = all ? all.modules.findIndex((x) => x.slug === slug) : -1;
  const next = all && idx >= 0 ? all.modules[idx + 1] : null;

  return {
    title: `Ergebnis: ${m.title}`,
    node: h('div', { class: 'result' },
      crumbs({ label: 'Übersicht', href: '#/' }, { label: m.title, href: `#/modul/${slug}` }, { label: 'Ergebnis' }),
      pageTitle(`Ergebnis: ${m.title}`),
      h('section', { class: `card result-card ${result.passed ? 'is-passed' : 'is-failed'}`, role: 'status' },
        h('p', { class: 'result-verdict' }, result.passed ? '✔ Bestanden' : '✖ Noch nicht bestanden'),
        h('p', { class: 'big-number' }, h('strong', { text: `${result.correct} von ${result.total}` }), ` richtig (${pct(result.score)})`),
        progressBar(result.correct, result.total, 'Richtige Antworten'),
        h('p', {}, result.passed
          ? `Super! Du hast die erforderlichen ${result.threshold} % erreicht.`
          : `Für „bestanden“ brauchst du mindestens ${result.threshold} % richtige Antworten. Wiederhole den Stoff oder übe die falschen Fragen – du schaffst das!`),
        wrongIdx.length ? h('p', {}, `Falsch beantwortet: ${wrongIdx.map((n) => `Frage ${n}`).join(', ')}`) : null,
        h('div', { class: 'button-row' },
          link(`#/modul/${slug}/quiz-start`, 'Test wiederholen', result.passed ? 'btn' : 'btn btn-primary'),
          wrongIdx.length ? link(`#/modul/${slug}/ueben?mode=wrong`, `Falsche Fragen üben (${wrongIdx.length})`, 'btn btn-primary') : null,
          result.passed && next ? link(`#/modul/${next.slug}`, `Weiter: ${next.title} →`, 'btn btn-primary') : null,
          link(`#/modul/${slug}/lektion/1`, 'Lektionen wiederholen'),
          link('#/', 'Zur Übersicht'))),
      h('h2', { class: 'section-title', text: 'Auswertung der Fragen' }),
      h('ol', { class: 'review-questions' }, views.map((v) => h('li', {}, h('div', { class: 'card' }, v.el))))),
  };
}

/* ----------------------------------------------------------------- Üben */

export async function practicePage({ slug }, query) {
  const mode = query.get('mode') === 'all' ? 'all' : 'wrong';
  const [m, data] = await Promise.all([api.module(slug), api.practice(slug, mode)]);
  const title = mode === 'all' ? 'Alle Fragen üben' : 'Falsche Fragen üben';
  const header = [
    crumbs({ label: 'Übersicht', href: '#/' }, { label: m.title, href: `#/modul/${slug}` }, { label: title }),
    pageTitle(`${title}: ${m.title}`),
  ];
  if (!data.questions.length) {
    return {
      title,
      node: h('div', {}, header,
        h('div', { class: 'card' },
          h('p', { class: 'verdict is-ok', text: '✔ Aktuell gibt es keine falsch beantworteten Fragen in dieser Einheit.' }),
          h('div', { class: 'button-row' },
            link(`#/modul/${slug}/ueben?mode=all`, 'Alle Fragen üben', 'btn btn-primary'), link(`#/modul/${slug}`, 'Zur Einheit')))),
    };
  }

  const total = data.questions.length;
  let i = 0;
  let correct = 0;
  const stage = h('div', { class: 'practice-stage' });
  const node = h('div', { class: 'practice' }, header,
    h('p', { class: 'muted', text: 'Hier bekommst du nach jeder Frage sofort eine Erklärung. Das Ergebnis zählt nicht für „bestanden“, hilft dir aber beim Lernen.' }), stage);

  function show() {
    stage.replaceChildren();
    const q = data.questions[i];
    const view = questionView(q, { number: i + 1, total });
    const check = h('button', { class: 'btn btn-primary', type: 'button' }, 'Antwort prüfen');
    const actions = h('div', { class: 'pager' }, h('span'), check);
    check.addEventListener('click', async () => {
      check.disabled = true;
      try {
        const answer = await view.finalize();
        const res = await api.checkPractice({ questionId: q.id, ...answer });
        if (res.correct) correct++;
        view.showResult(res);
        const last = i === total - 1;
        const nextBtn = h('button', { class: 'btn btn-primary', type: 'button', onclick: () => { i++; last ? finish() : show(); } }, last ? 'Fertig – Ergebnis ansehen' : 'Nächste Frage →');
        actions.replaceChildren(h('span'), nextBtn);
        nextBtn.focus();
      } catch (err) {
        check.disabled = false;
        alert(`Fehler: ${err.message}`);
      }
    });
    stage.append(view.el, actions);
    view.focusTarget.focus();
  }

  function finish() {
    stage.replaceChildren(h('section', { class: 'card', 'aria-labelledby': 'practice-done' },
      h('h2', { id: 'practice-done', tabindex: '-1', text: 'Geschafft!' }),
      h('p', { class: 'big-number' }, h('strong', { text: `${correct} von ${total}` }), ' richtig geübt'),
      correct < total ? h('p', { text: 'Fragen, die du falsch beantwortet hast, bleiben in deiner Übungsliste.' }) : h('p', { class: 'verdict is-ok', text: '✔ Alle Fragen richtig – starke Leistung!' }),
      h('div', { class: 'button-row' },
        link(`#/modul/${slug}/quiz-start`, 'Test wiederholen', 'btn btn-primary'),
        correct < total ? link(`#/modul/${slug}/ueben?mode=wrong`, 'Falsche Fragen erneut üben') : link(`#/modul/${slug}/ueben?mode=all`, 'Alle Fragen üben'),
        link(`#/modul/${slug}`, 'Zur Einheit'))));
    stage.querySelector('h2').focus();
  }

  show();
  return { title, node, skipFocus: true };
}
