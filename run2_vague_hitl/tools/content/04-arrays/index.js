module.exports = {
  code: '6.4',
  title: 'Arrays',
  summary: 'Der Tracker bekommt eine Aufgabenliste: Arrays anlegen, ändern, durchsuchen sowie forEach, map und filter.',
  outcomes: [
    'Verstehen, was ein Array ist: eine Struktur, die eine Liste von Werten enthält.',
    'Die Syntax `[a, b, c]` und den Zugriff `meinArray[x]` anwenden.',
    'Array-Werte mit `meinArray[x] = y` verändern.',
    'Arrays mit `length`, `indexOf()`, `push()`, `pop()`, `shift()`, `unshift()`, `join()` und `split()` bearbeiten.',
    'Fortgeschrittene Methoden wie `forEach()`, `map()` und `filter()` anwenden.',
  ],
  questions: [
    {
      q: 'Was ergibt `[10, 20, 30][1]`?',
      explanation: 'Der Index beginnt bei 0. Index 1 ist deshalb das **zweite** Element, also `20`.',
      answers: [['`20`', true], ['`10`', false], ['`30`', false], ['`undefined`', false]],
    },
    {
      q: 'Welche Methode entfernt das **erste** Element eines Arrays und gibt es zurück?',
      explanation: '`shift()` entfernt das erste Element, `pop()` das letzte. `push()` und `unshift()` fügen Elemente hinzu.',
      answers: [['`shift()`', true], ['`pop()`', false], ['`unshift()`', false], ['`push()`', false]],
    },
    {
      q: 'Was liefert `\'js,html,css\'.split(\',\')`?',
      explanation: '`split(\',\')` teilt den Text an jedem Komma und liefert ein Array: `[\'js\', \'html\', \'css\']`.',
      answers: [['Ein Array mit den drei Texten `\'js\'`, `\'html\'` und `\'css\'`', true], ['Den Text `\'js html css\'`', false], ['Die Zahl `3`', false], ['Ein Array mit einem einzigen Element `\'js,html,css\'`', false]],
    },
    {
      q: 'Was macht `map()` mit einem Array?',
      explanation: '`map()` wendet eine Funktion auf jedes Element an und liefert ein **neues** Array mit den Ergebnissen. Das ursprüngliche Array bleibt unverändert.',
      answers: [['Es erzeugt ein neues Array mit den umgewandelten Elementen.', true], ['Es verändert das ursprüngliche Array und gibt nichts zurück.', false], ['Es entfernt alle Elemente, die `false` ergeben.', false], ['Es zählt die Elemente.', false]],
    },
    {
      q: 'Was ergibt `[1, 2, 3, 4].filter((n) => n % 2 === 0)`?',
      explanation: '`filter()` behält nur die Elemente, für die die Funktion `true` liefert. Hier sind das die geraden Zahlen: `[2, 4]`.',
      answers: [['`[2, 4]`', true], ['`[1, 3]`', false], ['`[1, 2, 3, 4]`', false], ['`2`', false]],
    },
    {
      q: 'Was passiert bei `const liste = [\'a\']; liste.push(\'b\');`?',
      explanation: '`const` verhindert nur, dass der Variablen ein neuer Wert zugewiesen wird. Der Inhalt eines Arrays darf verändert werden, `liste` ist danach `[\'a\', \'b\']`.',
      answers: [['`liste` enthält danach `[\'a\', \'b\']`.', true], ['Es gibt einen Fehler, weil `liste` mit `const` angelegt wurde.', false], ['`liste` bleibt `[\'a\']`.', false], ['`liste` enthält danach die Zahl `2`.', false]],
    },
  ],
  exercises: [
    {
      title: 'Aufgabenliste erweitern',
      description: [
        '**Ausgangslage:** Der Tracker hat eine Liste mit Aufgaben. Ein neuer Kursabschnitt kommt dazu: „Arrays“ gehört an das **Ende** der Liste, „Einführung“ an den **Anfang**.',
        '**Aufgabe:** Schreibe die Funktion `listeErweitern(aufgaben)`. Sie soll `"Arrays"` hinten anfügen, `"Einführung"` vorne einfügen und danach die Liste zurückgeben.',
        '**Beispiel:** Aus `["Variablen", "Mathe"]` wird `["Einführung", "Variablen", "Mathe", "Arrays"]`.',
        '**Hinweis:** Verwende `push()` und `unshift()`.',
      ].join('\n\n'),
      starter: 'function listeErweitern(aufgaben) {\n  // Dein Code\n  return aufgaben;\n}',
      solution: "function listeErweitern(aufgaben) {\n  aufgaben.push('Arrays');\n  aufgaben.unshift('Einführung');\n  return aufgaben;\n}",
      tests: [
        { desc: 'Liste mit zwei Aufgaben', expr: 'listeErweitern(["Variablen", "Mathe"])', expected: ['Einführung', 'Variablen', 'Mathe', 'Arrays'] },
        { desc: 'Leere Liste', expr: 'listeErweitern([])', expected: ['Einführung', 'Arrays'] },
      ],
    },
    {
      title: 'Übungsaufgaben hervorheben',
      description: [
        '**Ausgangslage:** Der Tracker soll alle Aufgaben, die „üben“ im Titel enthalten, in einer eigenen Liste in Großbuchstaben zeigen.',
        '**Aufgabe:** Schreibe die Funktion `uebungsTitel(aufgaben)`. Sie bekommt ein Array mit Titeln und gibt ein **neues** Array zurück, das nur die Titel enthält, in denen `"üben"` vorkommt, und zwar in Großbuchstaben.',
        '**Beispiel:** Aus `["Mathe üben", "Text", "Schleifen üben"]` wird `["MATHE ÜBEN", "SCHLEIFEN ÜBEN"]`.',
        '**Hinweis:** Verbinde `filter()` mit `includes()` und anschließend `map()` mit `toUpperCase()`.',
      ].join('\n\n'),
      starter: 'function uebungsTitel(aufgaben) {\n  // Dein Code\n}',
      solution: "function uebungsTitel(aufgaben) {\n  return aufgaben\n    .filter((titel) => titel.includes('üben'))\n    .map((titel) => titel.toUpperCase());\n}",
      tests: [
        { desc: 'Nur Titel mit "üben", groß geschrieben', expr: 'uebungsTitel(["Mathe üben", "Text", "Schleifen üben"])', expected: ['MATHE ÜBEN', 'SCHLEIFEN ÜBEN'] },
        { desc: 'Kein Treffer ergibt leere Liste', expr: 'uebungsTitel(["Variablen", "Text"])', expected: [] },
        { desc: 'Das ursprüngliche Array bleibt unverändert', expr: '(() => { const a = ["Mathe üben", "Text"]; uebungsTitel(a); return a; })()', expected: ['Mathe üben', 'Text'] },
      ],
    },
    {
      title: 'Schlagwörter umwandeln',
      description: [
        '**Ausgangslage:** Jede Aufgabe im Tracker kann Schlagwörter (Tags) haben. Im Eingabefeld stehen sie als **ein Text**, durch Komma getrennt. Im Programm brauchst du sie als **Liste**, für die Anzeige wieder als Text.',
        '**Aufgabe:** Schreibe zwei Funktionen:',
        '- `textZuTags(text)` wandelt `"js,tracker"` in `["js", "tracker"]` um.',
        '- `tagsZuText(tags)` wandelt `["js", "tracker"]` in `"js, tracker"` um (Komma **und Leerzeichen** als Trenner).',
        '**Hinweis:** `split()` und `join()`.',
      ].join('\n\n'),
      starter: 'function textZuTags(text) {\n  // Dein Code\n}\n\nfunction tagsZuText(tags) {\n  // Dein Code\n}',
      solution: "function textZuTags(text) {\n  return text.split(',');\n}\n\nfunction tagsZuText(tags) {\n  return tags.join(', ');\n}",
      tests: [
        { desc: 'textZuTags("js,tracker")', expr: 'textZuTags("js,tracker")', expected: ['js', 'tracker'] },
        { desc: 'textZuTags("a")', expr: 'textZuTags("a")', expected: ['a'] },
        { desc: 'tagsZuText(["js", "tracker"])', expr: 'tagsZuText(["js", "tracker"])', expected: 'js, tracker' },
      ],
    },
  ],
};
