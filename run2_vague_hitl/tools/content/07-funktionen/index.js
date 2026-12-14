module.exports = {
  code: '6.7',
  title: 'Funktionen',
  summary: 'Wiederverwendbare Bausteine für den Tracker: Funktionen, Parameter, Rückgabewerte, Scope, Callbacks und Pfeilfunktionen.',
  outcomes: [
    'Den Zweck von Funktionen verstehen: wiederverwendbare Codeblöcke, die überall aufgerufen werden können.',
    'Eingebaute und selbst geschriebene Funktionen unterscheiden und den Unterschied zu Methoden kennen.',
    'Funktionen aufrufen, Argumente übergeben und Rückgabewerte nutzen.',
    'Globalen Scope sowie Funktions- und Block-Scope unterscheiden.',
    'Benannte und anonyme Funktionen sowie eigene Funktionen mit Parametern und Rückgabewert schreiben.',
    'Callback-Funktionen und Pfeilfunktionen verstehen und anwenden.',
  ],
  questions: [
    {
      q: 'Was gibt eine Funktion zurück, die **kein** `return` enthält?',
      explanation: 'Ohne `return` liefert eine Funktion automatisch den Wert `undefined`.',
      answers: [['`undefined`', true], ['`0`', false], ['`null`', false], ['Einen leeren Text', false]],
    },
    {
      q: 'Was ist der Unterschied zwischen einer Funktion und einer Methode?',
      explanation: 'Eine Methode ist eine Funktion, die zu einem Objekt (oder Wert) gehört, z. B. `text.toUpperCase()`. Sie wird mit Punktschreibweise aufgerufen.',
      answers: [['Eine Methode ist eine Funktion, die zu einem Objekt gehört.', true], ['Methoden sind schneller als Funktionen.', false], ['Methoden können keine Parameter haben.', false], ['Es gibt keinen Unterschied, die Begriffe sind verboten.', false]],
    },
    {
      q: 'Wo ist eine mit `const` **innerhalb einer Funktion** angelegte Variable sichtbar?',
      explanation: 'Variablen in einer Funktion haben Funktions-Scope: Sie sind nur innerhalb dieser Funktion sichtbar.',
      answers: [['Nur innerhalb dieser Funktion.', true], ['Im gesamten Programm.', false], ['In allen anderen Funktionen.', false], ['Nur außerhalb der Funktion.', false]],
    },
    {
      q: 'Welche Pfeilfunktion entspricht `function (x) { return x * 2; }`?',
      explanation: 'Bei einem einzelnen Ausdruck als Körper entfallen `{ }` und `return`: `(x) => x * 2`.',
      answers: [['`(x) => x * 2`', true], ['`(x) -> x * 2`', false], ['`x => { x * 2 }`', false], ['`=> (x) x * 2`', false]],
    },
    {
      q: 'Was ist ein Callback?',
      explanation: 'Ein Callback ist eine Funktion, die einer anderen Funktion als Argument übergeben wird und von dieser bei Bedarf aufgerufen wird.',
      answers: [['Eine Funktion, die als Argument an eine andere Funktion übergeben wird.', true], ['Eine Funktion, die sich selbst aufruft.', false], ['Eine Funktion ohne Parameter.', false], ['Eine Funktion, die einen Fehler meldet.', false]],
    },
    {
      q: 'Gegeben: `function f(a) { … }` und der Aufruf `f(5)`. Was ist das **Argument**?',
      explanation: 'Das Argument ist der tatsächlich übergebene Wert beim Aufruf (`5`). `a` ist der Parameter, also der Platzhalter in der Definition.',
      answers: [['Der Wert `5`', true], ['Der Name `a`', false], ['Der Name `f`', false], ['Der Funktionskörper', false]],
    },
  ],
  exercises: [
    {
      title: 'Zeile für die Aufgabenliste',
      description: [
        '**Ausgangslage:** Der Tracker zeigt jede Aufgabe als Textzeile an. Erledigte Aufgaben tragen ein `[x]`, offene ein `[ ]` vor dem Titel (mit einem Leerzeichen dazwischen).',
        '**Aufgabe:** Schreibe die Funktion `aufgabenZeile(titel, erledigt)`. Sie gibt `[x] <titel>` zurück, wenn `erledigt` den Wert `true` hat, sonst `[ ] <titel>`.',
        '**Beispiel:** `aufgabenZeile("Mathe", true)` ergibt `[x] Mathe`, `aufgabenZeile("Mathe", false)` ergibt `[ ] Mathe`.',
        '**Hinweis:** Verwende `if … else` oder den Ternäroperator, und `return`.',
      ].join('\n\n'),
      starter: 'function aufgabenZeile(titel, erledigt) {\n  // Dein Code\n}',
      solution: "function aufgabenZeile(titel, erledigt) {\n  if (erledigt) {\n    return `[x] ${titel}`;\n  }\n  return `[ ] ${titel}`;\n}",
      tests: [
        { desc: 'Erledigte Aufgabe', expr: 'aufgabenZeile("Mathe", true)', expected: '[x] Mathe' },
        { desc: 'Offene Aufgabe', expr: 'aufgabenZeile("Mathe", false)', expected: '[ ] Mathe' },
      ],
    },
    {
      title: 'Eigene Callback-Funktion',
      description: [
        '**Ausgangslage:** Der Tracker soll auf jeden Aufgabentitel eine beliebige Umformung anwenden können (z. B. Großschreibung oder Kürzen), und zwar so, dass die Umformung von außen bestimmt wird.',
        '**Aufgabe:** Schreibe die Funktion `wendeAn(liste, umformung)`. Sie gibt ein **neues** Array zurück, in dem die Funktion `umformung` auf jedes Element angewendet wurde. Verwende dafür eine Schleife, **nicht** `map()`.',
        '**Beispiel:** `wendeAn([1, 2, 3], (x) => x * 10)` ergibt `[10, 20, 30]`.',
        '**Hinweis:** Lege ein leeres Array an, gehe mit `for…of` durch `liste`, rufe `umformung(element)` auf und füge das Ergebnis mit `push()` hinzu.',
      ].join('\n\n'),
      starter: 'function wendeAn(liste, umformung) {\n  // Dein Code\n}',
      solution: 'function wendeAn(liste, umformung) {\n  const ergebnis = [];\n  for (const element of liste) {\n    ergebnis.push(umformung(element));\n  }\n  return ergebnis;\n}',
      tests: [
        { desc: 'Zahlen mal 10', expr: 'wendeAn([1, 2, 3], (x) => x * 10)', expected: [10, 20, 30] },
        { desc: 'Texte in Großbuchstaben', expr: 'wendeAn(["a", "b"], (s) => s.toUpperCase())', expected: ['A', 'B'] },
        { desc: 'Leere Liste', expr: 'wendeAn([], (x) => x)', expected: [] },
      ],
    },
    {
      title: 'Pfeilfunktionen',
      description: [
        '**Ausgangslage:** Für den Tracker brauchst du zwei kleine Hilfsfunktionen, die du als Pfeilfunktionen in Konstanten speicherst.',
        '**Aufgabe:** Lege zwei Konstanten an:',
        '- `quadrat` ist eine Pfeilfunktion, die eine Zahl mit sich selbst multipliziert.',
        '- `istGerade` ist eine Pfeilfunktion, die `true` zurückgibt, wenn eine Zahl gerade ist, sonst `false`.',
        '**Hinweis:** Gerade Zahlen erkennst du daran, dass bei der Division durch 2 kein Rest bleibt (`%`).',
      ].join('\n\n'),
      starter: '// Lege quadrat und istGerade an\n',
      solution: 'const quadrat = (x) => x * x;\nconst istGerade = (zahl) => zahl % 2 === 0;',
      tests: [
        { desc: 'quadrat(4) ergibt 16', expr: 'quadrat(4)', expected: 16 },
        { desc: 'quadrat(-3) ergibt 9', expr: 'quadrat(-3)', expected: 9 },
        { desc: 'istGerade(4) ergibt true', expr: 'istGerade(4)', expected: true },
        { desc: 'istGerade(7) ergibt false', expr: 'istGerade(7)', expected: false },
      ],
    },
  ],
};
