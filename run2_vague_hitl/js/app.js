// Oberfläche: hash-basierter Router und Ansichten (Übersicht, Einheit, Lektion, Quiz, Übung).
(() => {
  const app = document.getElementById('app');
  const esc = Markdown.esc;
  const inline = Markdown.inline;
  const pct = (x) => `${Math.round(x * 100)} %`;

  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function show(title, html) {
    document.title = `${title} – JavaScript Selbstlernkurs`;
    app.innerHTML = html;
    const h1 = app.querySelector('h1');
    if (h1) {
      h1.tabIndex = -1;
      h1.focus({ preventScroll: true });
    }
    window.scrollTo(0, 0);
  }

  const crumbs = (items) => `<nav class="breadcrumb" aria-label="Brotkrümelnavigation"><ol>${
    items.map(([label, href]) => `<li>${href ? `<a href="${href}">${esc(label)}</a>` : `<span aria-current="page">${esc(label)}</span>`}</li>`).join('')
  }</ol></nav>`;

  const unitLabel = (c) => (c.code === '0' ? 'Einführung' : `Einheit ${c.code}`);

  function statusBadge(c) {
    const u = c.unit;
    const score = `${u.earned}/${u.total} Punkte, ${pct(u.ratio)}`;
    if (u.passed) return `<span class="badge badge-pass">✔ Bestanden (${score})</span>`;
    if (u.started) return `<span class="badge badge-fail">Noch nicht bestanden (${score})</span>`;
    return '<span class="badge">Offen</span>';
  }

  // ---------- Übersicht ----------
  function viewHome() {
    const chapters = Store.getChapters();
    const passed = chapters.filter((c) => c.unit.passed).length;
    const share = chapters.length ? passed / chapters.length : 0;
    const warn = Store.persistent ? '' :
      '<p class="notice notice-warn" role="alert">Der Browser erlaubt kein lokales Speichern – dein Fortschritt geht beim Schließen verloren. Sichere ihn unten über „Fortschritt exportieren“.</p>';

    show('Übersicht', `
      <h1>JavaScript lernen – Selbstlernkurs</h1>
      <p class="lead">Dieser Kurs folgt dem Mozilla-MDN-Kerncurriculum <em>„6. JavaScript fundamentals“</em>.
      Jede Einheit besteht aus Lektionen, Übungen im Browser und einem Quiz.
      Jede richtig beantwortete Quizfrage und jede gelöste Übung zählt einen Punkt.
      Eine Einheit gilt als <strong>bestanden</strong>, wenn du mindestens
      <strong>${pct(Store.threshold)}</strong> aller Punkte erreichst.</p>
      ${warn}
      <section aria-labelledby="overall">
        <h2 id="overall">Gesamtfortschritt</h2>
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${chapters.length}" aria-valuenow="${passed}"
             aria-label="Bestandene Einheiten"><span style="width:${share * 100}%"></span></div>
        <p>${passed} von ${chapters.length} Einheiten bestanden.</p>
      </section>
      <section aria-labelledby="units">
        <h2 id="units">Lerneinheiten</h2>
        <ol class="cards">${chapters.map((c) => `
          <li class="card ${c.unit.passed ? 'card-pass' : ''}">
            <p class="card-kicker">${esc(unitLabel(c))}</p>
            <h3><a href="#/chapter/${c.id}">${esc(c.title)}</a></h3>
            <p>${esc(c.summary)}</p>
            <p class="meta">Lektionen ${c.lessons_done}/${c.lesson_count} ·
              Übungen ${c.exercises_done}/${c.exercise_count} · Quizfragen: ${c.question_count}</p>
            <p>${statusBadge(c)}</p>
          </li>`).join('')}
        </ol>
      </section>
      <section aria-labelledby="data">
        <h2 id="data">Dein Fortschritt</h2>
        <p>Der Fortschritt wird in einer SQLite-Datenbank in deinem Browser gespeichert. Du kannst ihn sichern und auf einem anderen Gerät wieder einspielen.</p>
        <div class="actions">
          <button type="button" class="btn" id="export">Fortschritt exportieren</button>
          <label class="btn" for="import-file">Fortschritt importieren</label>
          <input type="file" id="import-file" accept=".sqlite,.db,application/octet-stream" hidden>
          <button type="button" class="btn btn-danger" id="reset">Fortschritt zurücksetzen</button>
        </div>
        <p id="data-msg" class="notice" role="status" hidden></p>
      </section>`);

    const msg = document.getElementById('data-msg');
    const say = (text, ok = true) => {
      msg.hidden = false;
      msg.className = `notice ${ok ? 'notice-ok' : 'notice-warn'}`;
      msg.textContent = text;
    };
    document.getElementById('export').addEventListener('click', () => {
      const blob = new Blob([Store.exportProgress()], { type: 'application/octet-stream' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'js-kurs-fortschritt.sqlite';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      say('Fortschritt exportiert.');
    });
    document.getElementById('import-file').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        Store.importProgress(new Uint8Array(await file.arrayBuffer()));
        viewHome();
        document.getElementById('data-msg').hidden = false;
        document.getElementById('data-msg').className = 'notice notice-ok';
        document.getElementById('data-msg').textContent = 'Fortschritt importiert.';
      } catch (err) {
        say(err.message, false);
      }
    });
    document.getElementById('reset').addEventListener('click', () => {
      if (window.confirm('Wirklich den gesamten Lernfortschritt löschen?')) {
        Store.resetProgress();
        viewHome();
      }
    });
  }

  // ---------- Einheit ----------
  function viewChapter(id) {
    const c = Store.getChapter(id);
    if (!c) return notFound();
    const all = Store.getChapters();
    const sum = all.find((x) => x.id === c.id);
    const idx = all.findIndex((x) => x.id === c.id);
    const prev = all[idx - 1];
    const next = all[idx + 1];
    const lessons = Store.getLessons(c.id);
    const exercises = Store.getExercises(c.id);
    const attempts = Store.getAttempts(c.id);

    show(c.title, `
      ${crumbs([['Übersicht', '#/'], [unitLabel(c)]])}
      <h1>${esc(c.title)}</h1>
      <p class="lead">${esc(c.summary)}</p>
      <section aria-labelledby="outcomes">
        <h2 id="outcomes">Lernziele</h2>
        <ul>${c.outcomes.map((o) => `<li>${inline(o)}</li>`).join('')}</ul>
      </section>
      <section aria-labelledby="lessons">
        <h2 id="lessons">Lektionen</h2>
        <ol class="steps">${lessons.map((l) => `
          <li><a href="#/lesson/${l.id}">${esc(l.title)}</a>${l.done ? ' <span class="badge badge-pass">✔ gelesen</span>' : ''}</li>`).join('')}
        </ol>
      </section>
      ${exercises.length ? `
      <section aria-labelledby="exercises">
        <h2 id="exercises">Übungen (Code im Browser)</h2>
        <ol class="steps">${exercises.map((e) => `
          <li><a href="#/exercise/${e.id}">${esc(e.title)}</a>${e.passed ? ' <span class="badge badge-pass">✔ gelöst</span>' : ''}</li>`).join('')}
        </ol>
      </section>` : ''}
      <section aria-labelledby="quiz">
        <h2 id="quiz">Quiz</h2>
        <p>${sum.question_count} Fragen. Für das Bestehen der Einheit zählen richtige Quizantworten (bester Versuch)
        <em>und</em> gelöste Übungen zusammen: ${sum.unit.total} Punkte möglich, mindestens ${pct(Store.threshold)} nötig.
        Aktuell: <strong>${sum.unit.earned} von ${sum.unit.total}</strong> (davon Übungen ${sum.exercises_done}/${sum.exercise_count}).</p>
        <p>${statusBadge(sum)}</p>
        <p><a class="btn btn-primary" href="#/quiz/${c.id}">${sum.quiz.attempts ? 'Quiz wiederholen' : 'Quiz starten'}</a></p>
        ${attempts.length ? `
        <details><summary>Bisherige Versuche</summary>
          <ul>${attempts.map((a) => `<li>${esc(new Date(a.taken_at).toLocaleString('de-DE'))}: ${a.correct}/${a.total} richtig (${pct(a.correct / a.total)}) – ${a.passed ? 'bestanden' : 'nicht bestanden'}</li>`).join('')}</ul>
        </details>` : ''}
      </section>
      <nav class="pager" aria-label="Einheiten">
        ${prev ? `<a href="#/chapter/${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}
        ${next ? `<a href="#/chapter/${next.id}">${esc(next.title)} →</a>` : '<span></span>'}
      </nav>`);
  }

  // ---------- Lektion ----------
  function viewLesson(id) {
    const l = Store.getLesson(id);
    if (!l) return notFound();
    const c = Store.getChapter(l.chapter_id);
    const lessons = Store.getLessons(c.id);
    const idx = lessons.findIndex((x) => x.id === l.id);
    const prev = lessons[idx - 1];
    const next = lessons[idx + 1];

    show(l.title, `
      ${crumbs([['Übersicht', '#/'], [c.title, `#/chapter/${c.id}`], [l.title]])}
      <article class="lesson">
        <p class="card-kicker">${esc(unitLabel(c))} · Lektion ${idx + 1} von ${lessons.length}</p>
        <h1>${esc(l.title)}</h1>
        ${Markdown.render(l.body)}
      </article>
      <nav class="pager" aria-label="Lektionen">
        ${prev ? `<a href="#/lesson/${prev.id}">← ${esc(prev.title)}</a>` : `<a href="#/chapter/${c.id}">← Zur Einheit</a>`}
        ${next ? `<a class="btn btn-primary" id="next" href="#/lesson/${next.id}">Weiter: ${esc(next.title)} →</a>`
               : `<a class="btn btn-primary" id="next" href="#/chapter/${c.id}">Lektion abschließen →</a>`}
      </nav>`);
    Store.markLesson(l.id, c.id); // Öffnen einer Lektion zählt als gelesen
  }

  // ---------- Quiz ----------
  function viewQuiz(chapterId) {
    const c = Store.getChapter(chapterId);
    if (!c) return notFound();
    const questions = shuffle(Store.getQuiz(c.id));
    if (!questions.length) return notFound();

    show(`Quiz: ${c.title}`, `
      ${crumbs([['Übersicht', '#/'], [c.title, `#/chapter/${c.id}`], ['Quiz']])}
      <h1>Quiz: ${esc(c.title)}</h1>
      <p class="lead">${questions.length} Fragen. Für das Bestehen der Einheit zählen Quiz und Übungen zusammen (mindestens ${pct(Store.threshold)} der Punkte).
      Bei Fragen mit mehreren Kästchen musst du <em>alle</em> richtigen Antworten (und nur diese) wählen.</p>
      <form id="quiz" novalidate>
        ${questions.map((q, n) => {
          const multi = q.correct_count > 1;
          return `<fieldset class="question">
            <legend><span class="qnum">Frage ${n + 1}</span> ${inline(q.text)}${multi ? ' <em>(Mehrfachauswahl)</em>' : ''}</legend>
            ${shuffle(q.answers).map((a) => `
              <label class="option"><input type="${multi ? 'checkbox' : 'radio'}" name="q${q.id}" value="${a.id}"> <span>${inline(a.text)}</span></label>`).join('')}
          </fieldset>`;
        }).join('')}
        <p><button type="submit" class="btn btn-primary">Antworten auswerten</button></p>
        <p id="quiz-warning" class="notice notice-warn" role="alert" hidden></p>
      </form>`);

    document.getElementById('quiz').addEventListener('submit', (e) => {
      e.preventDefault();
      const selections = {};
      let unanswered = 0;
      questions.forEach((q) => {
        const checked = [...e.target.querySelectorAll(`input[name="q${q.id}"]:checked`)].map((i) => Number(i.value));
        selections[q.id] = checked;
        if (!checked.length) unanswered++;
      });
      const warning = document.getElementById('quiz-warning');
      if (unanswered && !e.target.dataset.confirmed) {
        warning.hidden = false;
        warning.textContent = `${unanswered} Frage(n) sind noch unbeantwortet und zählen als falsch. Klicke erneut auf „Antworten auswerten“, um trotzdem fortzufahren.`;
        e.target.dataset.confirmed = '1';
        return;
      }
      viewQuizResult(c, Store.gradeQuiz(c.id, selections));
    });
  }

  function viewQuizResult(c, r) {
    const share = r.total ? r.correct / r.total : 0;
    const chapters = Store.getChapters();
    const idx = chapters.findIndex((x) => x.id === c.id);
    const next = chapters[idx + 1];

    show(`Ergebnis: ${c.title}`, `
      ${crumbs([['Übersicht', '#/'], [c.title, `#/chapter/${c.id}`], ['Quiz-Ergebnis']])}
      <h1>Quiz-Ergebnis</h1>
      <div class="result ${r.unit.passed ? 'result-pass' : 'result-fail'}" role="status">
        <p class="result-score">Quiz: ${r.correct} von ${r.total} richtig (${pct(share)})</p>
        <p>Einheit gesamt (Quiz bester Versuch + gelöste Übungen): <strong>${r.unit.earned} von ${r.unit.total} Punkten (${pct(r.unit.ratio)})</strong></p>
        <p>${r.unit.passed
          ? `✔ Bestanden! Die Einheit „${esc(c.title)}“ ist abgeschlossen.`
          : `✘ Noch nicht bestanden – nötig sind mindestens ${pct(r.threshold)} der Punkte. Löse offene Übungen oder wiederhole das Quiz. Die Erklärungen unten helfen dir dabei.`}</p>
      </div>
      <p class="actions">
        <a class="btn ${r.unit.passed ? '' : 'btn-primary'}" href="#/quiz/${c.id}" id="retry">Quiz wiederholen</a>
        <a class="btn" href="#/chapter/${c.id}">Zur Einheit${r.unit.passed ? '' : ' (Übungen)'}</a>
        ${r.unit.passed && next ? `<a class="btn btn-primary" href="#/chapter/${next.id}">Nächste Einheit →</a>` : ''}
      </p>
      <h2>Auswertung</h2>
      <ol class="review">${r.review.map((q) => `
        <li class="${q.isCorrect ? 'rev-ok' : 'rev-bad'}">
          <p><strong>${q.isCorrect ? '✔ Richtig' : '✘ Falsch'}</strong> – ${inline(q.text)}</p>
          <ul class="rev-answers">${q.answers.map((a) => {
            const chosen = q.selected.includes(a.id);
            const cls = a.is_correct ? 'is-correct' : (chosen ? 'is-wrong' : '');
            const note = a.is_correct ? (chosen ? ' (deine Antwort, richtig)' : ' (richtige Antwort)') : (chosen ? ' (deine Antwort, falsch)' : '');
            return `<li class="${cls}">${inline(a.text)}<span class="visually-hidden">${note}</span>${chosen ? '<span aria-hidden="true"> ◀</span>' : ''}</li>`;
          }).join('')}</ul>
          <p class="explanation"><strong>Erklärung:</strong> ${inline(q.explanation)}</p>
        </li>`).join('')}
      </ol>`);
    // Ein Klick auf "Wiederholen" ist derselbe Hash -> Ansicht manuell neu laden
    document.getElementById('retry').addEventListener('click', (e) => {
      e.preventDefault();
      history.replaceState(null, '', `#/quiz/${c.id}`);
      viewQuiz(c.id);
    });
  }

  // ---------- Übung ----------
  function viewExercise(id) {
    const e = Store.getExercise(id);
    if (!e) return notFound();
    const c = Store.getChapter(e.chapter_id);
    const siblings = Store.getExercises(c.id);
    const idx = siblings.findIndex((x) => x.id === e.id);
    const next = siblings[idx + 1];

    show(e.title, `
      ${crumbs([['Übersicht', '#/'], [c.title, `#/chapter/${c.id}`], [e.title]])}
      <h1>${esc(e.title)} ${e.passed ? '<span class="badge badge-pass">✔ gelöst</span>' : ''}</h1>
      <div class="exercise-desc">${Markdown.render(e.description)}</div>
      ${e.html_fixture ? `<details open><summary>Vorhandenes HTML-Dokument</summary>${Markdown.render('```html\n' + e.html_fixture.trim() + '\n```')}</details>` : ''}
      <label for="editor" class="editor-label">Dein Code</label>
      <textarea id="editor" class="editor" spellcheck="false" autocapitalize="off" autocomplete="off" rows="14"></textarea>
      <p class="hint">Tipp: Mit der Tab-Taste rückst du ein; mit <kbd>Esc</kbd> und danach <kbd>Tab</kbd> verlässt du das Eingabefeld.</p>
      <div class="actions">
        <button type="button" class="btn btn-primary" id="run">▶ Code ausführen &amp; testen</button>
        <button type="button" class="btn" id="restore">Ausgangscode wiederherstellen</button>
        <button type="button" class="btn" id="solution">Lösung anzeigen</button>
      </div>
      <section aria-live="polite" id="feedback"></section>
      <nav class="pager" aria-label="Übungen">
        <a href="#/chapter/${c.id}">← Zur Einheit</a>
        ${next ? `<a href="#/exercise/${next.id}">Nächste Übung: ${esc(next.title)} →</a>` : `<a href="#/quiz/${c.id}">Weiter zum Quiz →</a>`}
      </nav>`);

    const editor = document.getElementById('editor');
    const feedback = document.getElementById('feedback');
    editor.value = e.savedCode != null ? e.savedCode : e.starter_code;

    let trapTab = true;
    editor.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') { trapTab = false; return; }
      if (ev.key === 'Tab' && trapTab && !ev.shiftKey) {
        ev.preventDefault();
        const { selectionStart: s, selectionEnd: en } = editor;
        editor.setRangeText('  ', s, en, 'end');
      }
    });
    editor.addEventListener('input', () => { trapTab = true; });
    editor.addEventListener('blur', () => {
      Store.saveExercise(e.id, c.id, editor.value, false);
    });

    document.getElementById('restore').addEventListener('click', () => {
      editor.value = e.starter_code;
      feedback.innerHTML = '';
    });
    document.getElementById('solution').addEventListener('click', () => {
      if (window.confirm('Möchtest du die Musterlösung wirklich ansehen? Versuche es zuerst selbst!')) {
        feedback.innerHTML = `<h2>Musterlösung</h2>${Markdown.render('```text\n' + e.solution.trim() + '\n```')}`;
      }
    });
    document.getElementById('run').addEventListener('click', async (ev) => {
      const btn = ev.currentTarget;
      btn.disabled = true;
      feedback.innerHTML = '<p>Wird ausgeführt …</p>';
      const result = await Runner.run({
        code: editor.value,
        html: e.html_fixture || '',
        tests: e.tests.map((t) => ({ description: t.description, expression: t.expression, expected: t.expected })),
      });
      btn.disabled = false;
      const allPassed = !result.error && result.results.length > 0 && result.results.every((r) => r.passed);
      Store.saveExercise(e.id, c.id, editor.value, allPassed);
      feedback.innerHTML = renderTestResult(result, allPassed, next, c);
    });
  }

  function renderLogs(logs) {
    if (!logs || !logs.length) return '';
    return `<h3>Konsolenausgabe</h3><pre class="output">${logs.map((l) => `<span class="log-${l.type}">${esc(l.text)}</span>`).join('\n')}</pre>`;
  }

  function renderTestResult(result, allPassed, next, c) {
    if (result.error) {
      return `<div class="result result-fail"><p class="result-score">Fehler beim Ausführen</p><pre class="output">${esc(result.error)}</pre></div>${renderLogs(result.logs)}`;
    }
    const done = result.results.filter((r) => r.passed).length;
    return `
      <div class="result ${allPassed ? 'result-pass' : 'result-fail'}">
        <p class="result-score">${allPassed ? '✔ Alle Tests bestanden!' : `✘ ${done} von ${result.results.length} Tests bestanden`}</p>
        ${allPassed ? `<p>Sehr gut! ${next ? `<a href="#/exercise/${next.id}">Weiter zur nächsten Übung →</a>` : `<a href="#/quiz/${c.id}">Weiter zum Quiz →</a>`}</p>` : ''}
      </div>
      <h3>Testergebnisse</h3>
      <ul class="tests">${result.results.map((r) => `
        <li class="${r.passed ? 'rev-ok' : 'rev-bad'}"><strong>${r.passed ? '✔' : '✘'}</strong> ${esc(r.description)}
        ${r.passed ? '' : `<br><span class="detail">${r.message ? `Fehler: ${esc(r.message)}` : `Erwartet: <code>${esc(r.expectedText)}</code> · erhalten: <code>${esc(r.actual)}</code>`}</span>`}</li>`).join('')}
      </ul>${renderLogs(result.logs)}`;
  }

  // ---------- Codebeispiele in Lektionen ausführen ----------
  app.addEventListener('click', async (ev) => {
    const btn = ev.target.closest('[data-run-snippet]');
    if (!btn) return;
    const block = btn.closest('.codeblock');
    const out = block.querySelector('[data-output]');
    btn.disabled = true;
    out.hidden = false;
    out.textContent = 'Wird ausgeführt …';
    const result = await Runner.run({ code: block.querySelector('code').textContent, tests: [] });
    btn.disabled = false;
    const lines = (result.logs || []).map((l) => `<span class="log-${l.type}">${esc(l.text)}</span>`);
    if (result.error) lines.push(`<span class="log-error">${esc(result.error)}</span>`);
    out.innerHTML = lines.length ? lines.join('\n') : '<span class="log-muted">(keine Ausgabe – nutze console.log(), um Werte anzuzeigen)</span>';
  });

  function notFound() {
    show('Nicht gefunden', `<h1>Seite nicht gefunden</h1><p><a href="#/">Zurück zur Übersicht</a></p>`);
  }

  function route() {
    const [, kind, id] = (location.hash || '#/').split('/');
    const n = Number(id);
    try {
      if (kind === 'chapter') viewChapter(n);
      else if (kind === 'lesson') viewLesson(n);
      else if (kind === 'quiz') viewQuiz(n);
      else if (kind === 'exercise') viewExercise(n);
      else viewHome();
    } catch (err) {
      console.error(err);
      show('Fehler', `<h1>Ein Fehler ist aufgetreten</h1><pre class="output">${esc(err.message)}</pre><p><a href="#/">Zurück zur Übersicht</a></p>`);
    }
  }

  window.addEventListener('hashchange', route);
  Store.init().then(route, (err) => {
    app.innerHTML = `<h1>Der Kurs konnte nicht geladen werden</h1><p class="notice notice-warn">${esc(err.message)}</p>`;
  });
})();
