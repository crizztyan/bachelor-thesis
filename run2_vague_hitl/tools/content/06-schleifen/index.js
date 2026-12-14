module.exports = {
  code: '6.6',
  title: 'Schleifen',
  summary: 'Der Tracker geht alle Aufgaben durch: for-Schleifen, for…of sowie break und continue.',
  outcomes: [
    'Den Zweck von Schleifen verstehen: Code, der etwas sehr Ähnliches viele Male ausführt, ohne dass man ihn jedes Mal wiederholen muss.',
    'Einfache `for`-Schleifen schreiben.',
    'Mit `for … of` durch Sammlungen laufen.',
    '`break` und `continue` einsetzen.',
  ],
  questions: [
    {
      q: 'Wie oft läuft die Schleife `for (let i = 0; i < 3; i++) { … }`?',
      explanation: '`i` nimmt nacheinander die Werte 0, 1 und 2 an. Bei 3 ist die Bedingung `i < 3` falsch. Die Schleife läuft also dreimal.',
      answers: [['3-mal', true], ['2-mal', false], ['4-mal', false], ['Endlos', false]],
    },
    {
      q: 'Welche Werte nimmt `x` in `for (const x of [4, 5]) { … }` nacheinander an?',
      explanation: '`for…of` liefert die **Elemente** der Liste, nicht ihre Positionen: zuerst `4`, dann `5`.',
      answers: [['`4` und `5`', true], ['`0` und `1`', false], ['`1` und `2`', false], ['`[4, 5]`', false]],
    },
    {
      q: 'Was bewirkt `break` innerhalb einer Schleife?',
      explanation: '`break` beendet die gesamte Schleife sofort. Das Programm macht hinter der Schleife weiter.',
      answers: [['Die gesamte Schleife wird sofort beendet.', true], ['Nur der aktuelle Durchgang wird übersprungen.', false], ['Das Programm wird beendet.', false], ['Die Schleife beginnt von vorn.', false]],
    },
    {
      q: 'Was bewirkt `continue` innerhalb einer Schleife?',
      explanation: '`continue` überspringt den Rest des aktuellen Durchgangs und macht mit dem nächsten Durchgang weiter.',
      answers: [['Der Rest des aktuellen Durchgangs wird übersprungen, die Schleife läuft weiter.', true], ['Die Schleife wird beendet.', false], ['Der aktuelle Durchgang wird wiederholt.', false], ['Der Zähler wird auf 0 gesetzt.', false]],
    },
    {
      q: 'Was ist an `for (let i = 0; i < 5; i--) { … }` problematisch?',
      explanation: '`i` wird immer kleiner, die Bedingung `i < 5` bleibt dadurch immer wahr. Die Schleife läuft endlos.',
      answers: [['Es ist eine Endlosschleife.', true], ['Die Schleife läuft keinen einzigen Durchgang.', false], ['`let` ist in Schleifen verboten.', false], ['Es fehlt ein Semikolon.', false]],
    },
    {
      q: 'Welche Bedingung durchläuft alle Elemente von `aufgaben` mit `aufgaben[i]`, **ohne** über das Ende hinauszulaufen?',
      explanation: 'Der letzte gültige Index ist `length - 1`. Deshalb muss die Schleife mit `i < aufgaben.length` laufen. Mit `<=` würde `aufgaben[i]` am Ende `undefined` liefern.',
      answers: [['`i < aufgaben.length`', true], ['`i <= aufgaben.length`', false], ['`i < aufgaben.length - 2`', false], ['`i > aufgaben.length`', false]],
    },
  ],
  exercises: [
    {
      title: 'Gesamtlernzeit berechnen',
      description: [
        '**Ausgangslage:** Der Tracker speichert zu jeder Aufgabe die gelernten Minuten und soll die Gesamtzeit anzeigen.',
        '**Aufgabe:** Schreibe die Funktion `lernzeitSumme(minuten)`. Sie bekommt ein Array mit Zahlen und gibt deren **Summe** zurück. Bei einem leeren Array soll `0` herauskommen.',
        '**Beispiel:** `lernzeitSumme([20, 35, 15])` ergibt `70`.',
        '**Hinweis:** Lege vor der Schleife eine Variable `summe` mit 0 an, addiere in einer `for…of`-Schleife jeden Wert dazu und gib `summe` zurück.',
      ].join('\n\n'),
      starter: 'function lernzeitSumme(minuten) {\n  // Dein Code\n}',
      solution: 'function lernzeitSumme(minuten) {\n  let summe = 0;\n  for (const m of minuten) {\n    summe += m;\n  }\n  return summe;\n}',
      tests: [
        { desc: 'lernzeitSumme([20, 35, 15]) ergibt 70', expr: 'lernzeitSumme([20, 35, 15])', expected: 70 },
        { desc: 'Leeres Array ergibt 0', expr: 'lernzeitSumme([])', expected: 0 },
        { desc: 'Ein Element', expr: 'lernzeitSumme([45])', expected: 45 },
      ],
    },
    {
      title: 'Aufgabe suchen',
      description: [
        '**Ausgangslage:** Der Tracker soll herausfinden, an welcher Position eine Aufgabe in der Liste steht.',
        '**Aufgabe:** Schreibe die Funktion `ersterIndex(liste, gesucht)`. Sie gibt den Index des **ersten** Elements zurück, das `gesucht` entspricht (`===`), oder `-1`, wenn es nicht vorkommt. Verwende dafür eine Schleife, **nicht** `indexOf()`.',
        '**Hinweis:** In einer `for`-Schleife kannst du beim Treffer mit `return i;` die Funktion sofort beenden. Nach der Schleife gibst du `-1` zurück.',
      ].join('\n\n'),
      starter: 'function ersterIndex(liste, gesucht) {\n  // Dein Code\n}',
      solution: 'function ersterIndex(liste, gesucht) {\n  for (let i = 0; i < liste.length; i++) {\n    if (liste[i] === gesucht) {\n      return i;\n    }\n  }\n  return -1;\n}',
      tests: [
        { desc: 'Treffer an Position 1', expr: 'ersterIndex(["Variablen", "Mathe", "Text"], "Mathe")', expected: 1 },
        { desc: 'Erster Treffer bei Doppelten', expr: 'ersterIndex(["a", "b", "a"], "a")', expected: 0 },
        { desc: 'Kein Treffer ergibt -1', expr: 'ersterIndex(["a", "b"], "z")', expected: -1 },
        { desc: 'Leere Liste ergibt -1', expr: 'ersterIndex([], "a")', expected: -1 },
      ],
    },
    {
      title: 'Leere Einträge überspringen',
      description: [
        '**Ausgangslage:** Manche Aufgaben im Tracker haben keinen Titel (leerer Text). Sie sollen aus der Anzeige-Liste verschwinden.',
        '**Aufgabe:** Schreibe die Funktion `ohneLeere(aufgaben)`. Sie gibt ein **neues** Array zurück, das nur die nicht leeren Titel enthält, in derselben Reihenfolge.',
        '**Beispiel:** `ohneLeere(["A", "", "B", ""])` ergibt `["A", "B"]`.',
        '**Hinweis:** Lege ein leeres Array an, gehe mit `for…of` durch die Titel, überspringe leere mit `continue` und füge die übrigen mit `push()` hinzu.',
      ].join('\n\n'),
      starter: 'function ohneLeere(aufgaben) {\n  // Dein Code\n}',
      solution: "function ohneLeere(aufgaben) {\n  const ergebnis = [];\n  for (const aufgabe of aufgaben) {\n    if (aufgabe === '') {\n      continue;\n    }\n    ergebnis.push(aufgabe);\n  }\n  return ergebnis;\n}",
      tests: [
        { desc: 'Leere Titel werden entfernt', expr: 'ohneLeere(["A", "", "B", ""])', expected: ['A', 'B'] },
        { desc: 'Ohne leere Titel bleibt die Liste gleich', expr: 'ohneLeere(["A", "B"])', expected: ['A', 'B'] },
        { desc: 'Nur leere Titel ergeben eine leere Liste', expr: 'ohneLeere(["", ""])', expected: [] },
      ],
    },
  ],
};
