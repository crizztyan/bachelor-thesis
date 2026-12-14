module.exports = {
  code: '6.15',
  title: 'JavaScript debuggen',
  summary: 'Fehler finden und behandeln: Fehlerarten, Fehlermeldungen, Entwicklerwerkzeuge, try…catch, throw und der Debugger. Dazu der fertige Lern-Tracker.',
  outcomes: [
    'Die verschiedenen Arten von JavaScript-Fehlern unterscheiden, etwa Syntaxfehler und Logikfehler.',
    'Typische Fehlermeldungen kennen und verstehen.',
    'Die Entwicklerwerkzeuge des Browsers nutzen, um Fehler zu finden.',
    '`console.log()` und `console.error()` zur einfachen Fehlersuche einsetzen.',
    'Fehler behandeln: mit Bedingungen vermeiden, mit `try … catch` abfangen, mit `throw` auslösen.',
    'Erweiterte Debugging-Methoden mit Haltepunkten und Watch-Ausdrücken anwenden.',
  ],
  questions: [
    {
      q: 'Was ist ein Syntaxfehler?',
      explanation: 'Ein Syntaxfehler liegt vor, wenn der Code formal falsch geschrieben ist (z. B. fehlende Klammer oder fehlendes Anführungszeichen). Der Code kann dann gar nicht ausgeführt werden.',
      answers: [['Der Code ist formal falsch geschrieben und kann nicht ausgeführt werden.', true], ['Der Code läuft, liefert aber ein falsches Ergebnis.', false], ['Der Server ist nicht erreichbar.', false], ['Eine Variable hat den Wert `undefined`.', false]],
    },
    {
      q: 'Was ist ein Logikfehler?',
      explanation: 'Bei einem Logikfehler läuft das Programm ohne Fehlermeldung, liefert aber ein falsches Ergebnis, zum Beispiel weil eine Rechnung nicht stimmt.',
      answers: [['Das Programm läuft ohne Meldung, liefert aber ein falsches Ergebnis.', true], ['Der Browser zeigt sofort einen Syntaxfehler.', false], ['Eine Klammer fehlt.', false], ['Das Skript wurde nicht geladen.', false]],
    },
    {
      q: 'Was bedeutet `ReferenceError: titel is not defined`?',
      explanation: 'Der Code verwendet den Namen `titel`, den es an dieser Stelle nicht gibt, oft wegen eines Tippfehlers oder weil die Variable in einem anderen Scope liegt.',
      answers: [['Es wird ein Name verwendet, der nicht deklariert ist.', true], ['Die Variable hat den Wert `0`.', false], ['Der Text ist zu lang.', false], ['Ein JSON-Text ist ungültig.', false]],
    },
    {
      q: 'In welcher Situation tritt „Cannot read properties of undefined“ (ein `TypeError`) typischerweise auf?',
      explanation: 'Der Fehler entsteht, wenn du auf eine Eigenschaft eines Werts zugreifst, der `undefined` (oder `null`) ist, etwa `aufgabe.titel`, obwohl `aufgabe` `undefined` ist.',
      answers: [['Beim Zugriff auf eine Eigenschaft eines Werts, der `undefined` oder `null` ist.', true], ['Beim Aufruf einer Funktion mit zu vielen Argumenten.', false], ['Beim Addieren zweier Zahlen.', false], ['Beim Schreiben eines Kommentars.', false]],
    },
    {
      q: 'Was bewirkt `throw new Error(\'Titel fehlt\')`?',
      explanation: '`throw` löst einen Fehler aus. Die normale Ausführung wird abgebrochen, bis ein `catch` den Fehler abfängt oder das Programm endet.',
      answers: [['Es löst einen Fehler aus und unterbricht den normalen Ablauf.', true], ['Es gibt „Titel fehlt“ in der Konsole aus und läuft normal weiter.', false], ['Es löscht den Titel.', false], ['Es erzeugt einen Syntaxfehler beim Laden der Seite.', false]],
    },
    {
      q: 'Was ist ein Breakpoint (Haltepunkt) im Debugger?',
      explanation: 'An einem Breakpoint hält das Programm an, und du kannst Variablen und Aufrufliste in Ruhe untersuchen und von dort aus schrittweise weitergehen.',
      answers: [['Eine Stelle im Code, an der die Ausführung angehalten wird.', true], ['Ein Fehler, der das Programm beendet.', false], ['Eine Kommentarzeile.', false], ['Ein Knopf, der die Seite neu lädt.', false]],
    },
  ],
  exercises: [
    {
      title: 'Fehler gezielt auslösen',
      description: [
        '**Ausgangslage:** Beim Berechnen von Durchschnitten oder Verhältnissen soll der Tracker eine **ungültige Division durch null** melden, statt stillschweigend `Infinity` zu liefern.',
        '**Aufgabe:** Schreibe die Funktion `teile(a, b)`. Sie gibt `a / b` zurück. Ist `b` gleich `0`, soll sie stattdessen mit `throw new Error("Division durch null")` einen Fehler auslösen.',
        '**Hinweis:** Prüfe `b` mit `if` **vor** der Division.',
      ].join('\n\n'),
      starter: 'function teile(a, b) {\n  // Dein Code\n}',
      solution: "function teile(a, b) {\n  if (b === 0) {\n    throw new Error('Division durch null');\n  }\n  return a / b;\n}",
      tests: [
        { desc: 'teile(6, 3) ergibt 2', expr: 'teile(6, 3)', expected: 2 },
        { desc: 'teile(1, 4) ergibt 0.25', expr: 'teile(1, 4)', expected: 0.25 },
        { desc: 'teile(1, 0) wirft den Fehler "Division durch null"', expr: '(() => { try { teile(1, 0); return "kein Fehler"; } catch (e) { return e.message; } })()', expected: 'Division durch null' },
      ],
    },
    {
      title: 'Fehler sicher abfangen',
      description: [
        '**Ausgangslage:** Der Tracker führt Code aus, der fehlschlagen könnte (z. B. Daten lesen). Ein Fehler soll nicht das ganze Programm beenden, sondern als Ergebnis gemeldet werden.',
        '**Aufgabe:** Schreibe die Funktion `sichereAusfuehrung(aktion)`. Der Parameter `aktion` ist eine Funktion ohne Parameter. Rufe sie auf:',
        '- Läuft sie ohne Fehler, gib das Objekt `{ ok: true, wert: <Rückgabewert> }` zurück.',
        '- Wirft sie einen Fehler, gib `{ ok: false, fehler: <fehler.message> }` zurück.',
        '**Hinweis:** `try … catch`.',
      ].join('\n\n'),
      starter: 'function sichereAusfuehrung(aktion) {\n  // Dein Code\n}',
      solution: 'function sichereAusfuehrung(aktion) {\n  try {\n    return { ok: true, wert: aktion() };\n  } catch (fehler) {\n    return { ok: false, fehler: fehler.message };\n  }\n}',
      tests: [
        { desc: 'Erfolgreiche Aktion', expr: 'sichereAusfuehrung(() => 7)', expected: { ok: true, wert: 7 } },
        { desc: 'Aktion mit Fehler', expr: 'sichereAusfuehrung(() => { throw new Error("boom"); })', expected: { ok: false, fehler: 'boom' } },
        { desc: 'JSON-Fehler wird abgefangen', expr: 'sichereAusfuehrung(() => JSON.parse("{kaputt")).ok', expected: false },
      ],
    },
    {
      title: 'Den Fehler finden (Debugging)',
      description: [
        '**Ausgangslage:** Der Tracker soll die **durchschnittliche Lernzeit** aus einer Liste von Minuten berechnen. Die Funktion `durchschnitt` unten liefert aber `NaN`. Irgendwo steckt ein Fehler.',
        '**Aufgabe:** Finde und behebe den Fehler, sodass `durchschnitt([2, 4, 6])` den Wert `4` ergibt.',
        '**Tipps zum Debuggen:** Füge `console.log(i, zahlen[i])` in die Schleife ein und führe den Code aus. Die Konsolenausgabe erscheint unter dem Testergebnis. Achte auf den **letzten** Durchlauf der Schleife. Welcher Wert steht dort in `zahlen[i]`?',
      ].join('\n\n'),
      starter: 'function durchschnitt(zahlen) {\n  let summe = 0;\n  for (let i = 0; i <= zahlen.length; i++) {\n    summe += zahlen[i];\n  }\n  return summe / zahlen.length;\n}',
      solution: 'function durchschnitt(zahlen) {\n  let summe = 0;\n  for (let i = 0; i < zahlen.length; i++) {\n    summe += zahlen[i];\n  }\n  return summe / zahlen.length;\n}',
      tests: [
        { desc: 'durchschnitt([2, 4, 6]) ergibt 4', expr: 'durchschnitt([2, 4, 6])', expected: 4 },
        { desc: 'durchschnitt([10]) ergibt 10', expr: 'durchschnitt([10])', expected: 10 },
        { desc: 'durchschnitt([1, 2]) ergibt 1.5', expr: 'durchschnitt([1, 2])', expected: 1.5 },
      ],
    },
  ],
};
