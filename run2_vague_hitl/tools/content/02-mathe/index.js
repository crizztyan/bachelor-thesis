module.exports = {
  code: '6.2',
  title: 'Mathe',
  summary: 'Der Tracker rechnet: Operatoren, Rangfolge, Umwandlung von Text in Zahlen, Vergleiche und das Math-Objekt.',
  outcomes: [
    'Grundrechenarten (Addition, Subtraktion, Multiplikation, Division) anwenden.',
    'Verstehen, warum Zahlen als Strings Rechenfehler verursachen, und `Number()` zur Umwandlung nutzen.',
    'Die Operatorrangfolge kennen.',
    'Inkrement/Dekrement sowie Zuweisungsoperatoren wie `+=` und `-=` einsetzen.',
    'Vergleichsoperatoren verwenden.',
    'Grundlegende `Math`-Methoden wie `Math.random()`, `Math.floor()` und `Math.ceil()` anwenden.',
  ],
  questions: [
    {
      q: 'Was ergibt `\'5\' + 3` in JavaScript?',
      explanation: 'Ist ein Operand von `+` ein String, werden die Werte als Text aneinandergehängt. Das Ergebnis ist der String `"53"`.',
      answers: [['`"53"` (ein Text)', true], ['`8`', false], ['`NaN`', false], ['Ein Fehler', false]],
    },
    {
      q: 'Was ergibt `2 + 3 * 4`?',
      explanation: 'Punkt vor Strich: Zuerst wird `3 * 4 = 12` berechnet, dann `2 + 12 = 14`.',
      answers: [['`14`', true], ['`20`', false], ['`24`', false], ['`9`', false]],
    },
    {
      q: 'Was liefert `Number("42")`?',
      explanation: '`Number()` wandelt den String in die Zahl `42` um (Typ number).',
      answers: [['Die Zahl `42`', true], ['Den String `"42"`', false], ['`NaN`', false], ['`undefined`', false]],
    },
    {
      q: 'Welche Anweisung ist gleichbedeutend mit `erledigt += 1;`?',
      explanation: '`+=` addiert den Wert zur Variablen und weist das Ergebnis wieder zu: `erledigt = erledigt + 1`.',
      answers: [['`erledigt = erledigt + 1;`', true], ['`erledigt = 1;`', false], ['`erledigt + 1;`', false], ['`erledigt == erledigt + 1;`', false]],
    },
    {
      q: 'Was ergibt `Math.floor(4.9)`?',
      explanation: '`Math.floor()` rundet immer ab, also auf `4`. `Math.ceil(4.1)` würde dagegen auf `5` aufrunden.',
      answers: [['`4`', true], ['`5`', false], ['`4.9`', false], ['`0`', false]],
    },
    {
      q: 'Welchen Wertebereich hat `Math.random()`?',
      explanation: '`Math.random()` liefert eine Kommazahl von 0 (inklusive) bis kleiner als 1 (exklusive).',
      answers: [['0 bis kleiner als 1', true], ['1 bis 10', false], ['0 bis 100', false], ['Immer ganze Zahlen von 0 bis 1', false]],
    },
  ],
  exercises: [
    {
      title: 'Aufgaben aus Eingabefeldern addieren',
      description: [
        '**Ausgangslage:** Der Tracker hat zwei Eingabefelder: „bisherige Aufgaben“ und „neue Aufgaben“. Werte aus Eingabefeldern sind immer **Texte** (zum Beispiel `"12"` und `"30"`). Addierst du sie direkt, werden sie nur aneinandergehängt (`"1230"`).',
        '**Aufgabe:** Schreibe die Funktion `summeAusTexten(a, b)`, die zwei Zahlen **als Text** erhält und deren **numerische Summe** zurückgibt.',
        '**Hinweis:** Wandle beide Werte mit `Number()` um.',
      ].join('\n\n'),
      starter: 'function summeAusTexten(a, b) {\n  // Dein Code\n}',
      solution: 'function summeAusTexten(a, b) {\n  return Number(a) + Number(b);\n}',
      tests: [
        { desc: 'summeAusTexten("12", "30") ergibt 42', expr: 'summeAusTexten("12", "30")', expected: 42 },
        { desc: 'summeAusTexten("1", "1") ergibt 2 (nicht "11")', expr: 'summeAusTexten("1", "1")', expected: 2 },
        { desc: 'summeAusTexten("0.5", "0.25") ergibt 0.75', expr: 'summeAusTexten("0.5", "0.25")', expected: 0.75 },
      ],
    },
    {
      title: 'Fortschritt in Prozent',
      description: [
        '**Ausgangslage:** Der Tracker soll den Fortschritt als ganze Prozentzahl anzeigen, zum Beispiel `60` für „3 von 5 Aufgaben erledigt“.',
        '**Aufgabe:** Schreibe die Funktion `fortschrittInProzent(erledigt, gesamt)`. Sie soll den Anteil der erledigten Aufgaben in Prozent berechnen und auf eine **ganze Zahl runden**.',
        '**Beispiel:** `fortschrittInProzent(3, 5)` ergibt `60`, `fortschrittInProzent(1, 3)` ergibt `33`.',
        '**Hinweis:** Teile erledigt durch gesamt, multipliziere mit 100 und runde mit `Math.round()`.',
      ].join('\n\n'),
      starter: 'function fortschrittInProzent(erledigt, gesamt) {\n  // Dein Code\n}',
      solution: 'function fortschrittInProzent(erledigt, gesamt) {\n  return Math.round(erledigt / gesamt * 100);\n}',
      tests: [
        { desc: 'fortschrittInProzent(3, 5) ergibt 60', expr: 'fortschrittInProzent(3, 5)', expected: 60 },
        { desc: 'fortschrittInProzent(1, 3) ergibt 33', expr: 'fortschrittInProzent(1, 3)', expected: 33 },
        { desc: 'fortschrittInProzent(2, 3) ergibt 67', expr: 'fortschrittInProzent(2, 3)', expected: 67 },
        { desc: 'fortschrittInProzent(7, 7) ergibt 100', expr: 'fortschrittInProzent(7, 7)', expected: 100 },
      ],
    },
    {
      title: 'Tipp des Tages: Zufallszahl',
      description: [
        '**Ausgangslage:** Der Tracker soll jeden Tag einen zufälligen Lerntipp anzeigen. Dazu brauchst du eine zufällige ganze Zahl, die du später als Position in einer Liste verwendest.',
        '**Aufgabe:** Schreibe die Funktion `zufallszahl(min, max)`, die eine zufällige **ganze** Zahl zwischen `min` und `max` zurückgibt. Beide Grenzen sind **inklusive**.',
        '**Hinweis:** `Math.random()` liefert eine Zahl von 0 bis unter 1. Multipliziere sie mit der Anzahl der möglichen Werte (`max - min + 1`), runde mit `Math.floor()` ab und addiere `min`.',
      ].join('\n\n'),
      starter: 'function zufallszahl(min, max) {\n  // Dein Code\n}',
      solution: 'function zufallszahl(min, max) {\n  return Math.floor(Math.random() * (max - min + 1)) + min;\n}',
      tests: [
        {
          desc: 'Ergebnis ist immer eine ganze Zahl zwischen 3 und 6',
          expr: '(() => { for (let i = 0; i < 300; i++) { const n = zufallszahl(3, 6); if (!Number.isInteger(n) || n < 3 || n > 6) return false; } return true; })()',
          expected: true,
        },
        {
          desc: 'Alle Werte von 1 bis 3 kommen vor (beide Grenzen inklusive)',
          expr: '(() => { const s = new Set(); for (let i = 0; i < 3000; i++) s.add(zufallszahl(1, 3)); return [...s].sort(); })()',
          expected: [1, 2, 3],
        },
      ],
    },
  ],
};
