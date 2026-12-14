module.exports = {
  code: '6.11',
  title: 'Grundlagen von asynchronem JavaScript',
  summary: 'Der Tracker wartet, ohne einzufrieren: synchron und asynchron, Callbacks, Promises sowie async und await.',
  outcomes: [
    'Das Konzept von asynchronem JavaScript verstehen und vom synchronen Ablauf unterscheiden.',
    'Wissen, dass Callbacks und Events historisch die Mittel für asynchrone Programmierung waren.',
    'Mit Promises arbeiten: verketten und Fehler mit `catch()` abfangen.',
    'Moderne asynchrone Programmierung mit `async`-Funktionen und `await` anwenden, inklusive Rückgabewerten und Fehlerbehandlung mit `try … catch`.',
  ],
  questions: [
    {
      q: 'Was bedeutet „asynchron“?',
      explanation: 'Ein asynchroner Vorgang wird gestartet, und das Programm läuft sofort weiter. Das Ergebnis wird später verarbeitet, sobald der Vorgang fertig ist.',
      answers: [['Ein Vorgang wird gestartet und das Programm läuft weiter, ohne zu warten.', true], ['Alle Anweisungen laufen genau gleichzeitig.', false], ['Das Programm hält an, bis der Vorgang fertig ist.', false], ['Der Code wird nur einmal ausgeführt.', false]],
    },
    {
      q: 'Welche Ausgabereihenfolge erzeugt `console.log(\'A\'); setTimeout(() => console.log(\'B\'), 0); console.log(\'C\');`?',
      explanation: 'Auch bei einer Wartezeit von 0 wird die Funktion in `setTimeout` erst ausgeführt, nachdem der aktuelle Code durchgelaufen ist. Die Ausgabe lautet A, C, B.',
      answers: [['A, C, B', true], ['A, B, C', false], ['B, A, C', false], ['C, B, A', false]],
    },
    {
      q: 'Wo darf das Schlüsselwort `await` verwendet werden?',
      explanation: '`await` darf nur innerhalb einer `async`-Funktion stehen (oder in Modulen auf oberster Ebene).',
      answers: [['Innerhalb einer `async`-Funktion.', true], ['Überall im Code.', false], ['Nur in Schleifen.', false], ['Nur in Pfeilfunktionen.', false]],
    },
    {
      q: 'Was liefert eine `async`-Funktion, wenn sie mit `return 42;` endet, beim Aufruf zurück?',
      explanation: 'Eine `async`-Funktion liefert immer ein Promise. Der Rückgabewert `42` wird zum Ergebnis dieses Promise.',
      answers: [['Ein Promise, das mit `42` erfüllt wird.', true], ['Direkt die Zahl `42`.', false], ['`undefined`.', false], ['Einen Fehler.', false]],
    },
    {
      q: 'Wie fängst du Fehler eines `await`-Aufrufs ab?',
      explanation: 'Der `await`-Aufruf steht in einem `try`-Block. Wird das Promise abgelehnt, springt JavaScript in den `catch`-Block.',
      answers: [['Mit `try … catch`.', true], ['Mit `if (await)`.', false], ['Gar nicht, `await` fängt Fehler selbst ab.', false], ['Mit `break`.', false]],
    },
    {
      q: 'Was passiert in `a().then((x) => b(x)).then((y) => c(y))`?',
      explanation: 'Beim Verketten erhält jeder `then`-Schritt das Ergebnis des vorherigen. Der zweite Schritt läuft erst, wenn der erste fertig ist.',
      answers: [['Jeder Schritt läuft erst, wenn der vorherige fertig ist, und bekommt dessen Ergebnis.', true], ['Alle drei Funktionen laufen gleichzeitig.', false], ['Nur `a` wird ausgeführt.', false], ['Das ergibt immer einen Fehler.', false]],
    },
  ],
  exercises: [
    {
      title: 'Ein eigenes Promise erzeugen',
      description: [
        '**Ausgangslage:** Zum Testen soll der Tracker eine Wartezeit simulieren, etwa als würde er Daten speichern.',
        '**Aufgabe:** Schreibe die Funktion `warte(ms)`. Sie gibt ein **Promise** zurück, das nach `ms` Millisekunden mit dem Text `fertig` erfüllt wird.',
        '**Hinweis:** `new Promise((resolve) => { setTimeout(…, ms); })`. Rufe `resolve("fertig")` in der Timer-Funktion auf.',
      ].join('\n\n'),
      starter: 'function warte(ms) {\n  // Dein Code\n}',
      solution: "function warte(ms) {\n  return new Promise((resolve) => {\n    setTimeout(() => resolve('fertig'), ms);\n  });\n}",
      tests: [
        { desc: 'warte(20) liefert nach kurzer Zeit "fertig"', expr: 'warte(20)', expected: 'fertig' },
        { desc: 'Das Ergebnis ist ein Promise', expr: '(() => { const p = warte(5); return p instanceof Promise; })()', expected: true },
      ],
    },
    {
      title: 'Fehler sicher abfangen',
      description: [
        '**Ausgangslage:** Das Laden der Aufgaben kann fehlschlagen. Der Tracker soll in diesem Fall eine Fehlermeldung statt eines Absturzes zeigen.',
        '**Aufgabe:** Schreibe die **asynchrone** Funktion `ladeSicher(laden)`. Der Parameter `laden` ist eine Funktion, die ein Promise liefert. Deine Funktion soll auf das Ergebnis warten und es zurückgeben. Wird das Promise abgelehnt, gibt sie stattdessen den Text `Fehler: <Meldung>` zurück (die Meldung steht in `fehler.message`).',
        '**Hinweis:** `async function`, `await` und `try … catch`.',
      ].join('\n\n'),
      starter: 'async function ladeSicher(laden) {\n  // Dein Code\n}',
      solution: "async function ladeSicher(laden) {\n  try {\n    return await laden();\n  } catch (fehler) {\n    return `Fehler: ${fehler.message}`;\n  }\n}",
      tests: [
        { desc: 'Erfolgreiches Laden liefert das Ergebnis', expr: 'ladeSicher(() => Promise.resolve(5))', expected: 5 },
        { desc: 'Ein Fehler wird als Text zurückgegeben', expr: 'ladeSicher(() => Promise.reject(new Error("kaputt")))', expected: 'Fehler: kaputt' },
      ],
    },
    {
      title: 'Promises verketten',
      description: [
        '**Ausgangslage:** Aus einem Ergebnis sollen mehrere Schritte nacheinander berechnet werden.',
        '**Aufgabe:** Schreibe die Funktion `rechneAsync(zahl)`. Sie soll ein Promise zurückgeben, das **zuerst** die Zahl verdoppelt und **danach** 1 addiert. Aus `5` wird also `11`. Verwende dafür `Promise.resolve(zahl)` und zwei verkettete `.then()`-Aufrufe.',
        '**Hinweis:** `Promise.resolve(wert)` erzeugt ein bereits erfülltes Promise.',
      ].join('\n\n'),
      starter: 'function rechneAsync(zahl) {\n  // Dein Code\n}',
      solution: 'function rechneAsync(zahl) {\n  return Promise.resolve(zahl)\n    .then((x) => x * 2)\n    .then((x) => x + 1);\n}',
      tests: [
        { desc: 'rechneAsync(5) ergibt 11', expr: 'rechneAsync(5)', expected: 11 },
        { desc: 'rechneAsync(0) ergibt 1', expr: 'rechneAsync(0)', expected: 1 },
      ],
    },
  ],
};
