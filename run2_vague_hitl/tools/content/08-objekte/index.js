module.exports = {
  code: '6.8',
  title: 'JavaScript-Objekte',
  summary: 'Eine Aufgabe als Ganzes beschreiben: Objektliterale, Eigenschaften, Methoden, this, Konstruktoren und Destrukturierung.',
  outcomes: [
    'Verstehen, dass in JavaScript die meisten Dinge Objekte sind.',
    'Objektliterale schreiben, Eigenschaften und Methoden verwenden und Objekte und Arrays verschachteln.',
    'Mit Konstruktoren neue Objekte erzeugen.',
    '`this` im Objekt verstehen.',
    'Auf Eigenschaften mit Punkt- und Klammerschreibweise zugreifen.',
    'Objekte destrukturieren.',
  ],
  questions: [
    {
      q: 'Welcher Ausdruck liefert dasselbe wie `aufgabe.titel`?',
      explanation: 'Bei der Klammerschreibweise steht der Eigenschaftsname als Text in eckigen Klammern: `aufgabe[\'titel\']`. `aufgabe[titel]` würde dagegen den Inhalt einer Variablen `titel` als Namen verwenden.',
      answers: [['`aufgabe[\'titel\']`', true], ['`aufgabe[titel]`', false], ['`aufgabe(titel)`', false], ['`aufgabe.\'titel\'`', false]],
    },
    {
      q: 'Worauf bezieht sich `this` innerhalb einer Methode, die mit `aufgabe.abschliessen()` aufgerufen wird?',
      explanation: '`this` steht für das Objekt, auf dem die Methode aufgerufen wird. Hier also für `aufgabe`.',
      answers: [['Auf das Objekt `aufgabe`.', true], ['Auf das Fenster des Browsers.', false], ['Auf die Funktion `abschliessen` selbst.', false], ['Auf den Wert `undefined`.', false]],
    },
    {
      q: 'Wann musst du die Klammerschreibweise `objekt[name]` statt `objekt.name` verwenden?',
      explanation: 'Wenn der Eigenschaftsname erst zur Laufzeit feststeht, etwa in einer Variablen gespeichert ist, brauchst du die Klammerschreibweise.',
      answers: [['Wenn der Eigenschaftsname in einer Variablen steht.', true], ['Wenn die Eigenschaft eine Zahl enthält.', false], ['Wenn das Objekt mit `const` angelegt wurde.', false], ['Nie, beide Schreibweisen sind immer austauschbar.', false]],
    },
    {
      q: 'Was bewirkt `const { titel, erledigt } = aufgabe;`?',
      explanation: 'Die Destrukturierung legt die Variablen `titel` und `erledigt` an und füllt sie mit den gleichnamigen Eigenschaften von `aufgabe`.',
      answers: [['Es legt zwei Variablen an, die die Werte der gleichnamigen Eigenschaften enthalten.', true], ['Es erzeugt ein neues Objekt mit zwei Eigenschaften.', false], ['Es löscht die Eigenschaften aus `aufgabe`.', false], ['Es vergleicht `aufgabe` mit einem anderen Objekt.', false]],
    },
    {
      q: 'Was macht das Schlüsselwort `new` in `new Aufgabe(\'Mathe\', \'hoch\')`?',
      explanation: '`new` führt die Konstruktorfunktion `Aufgabe` mit einem frischen, leeren Objekt aus. Das fertige Objekt wird zurückgegeben.',
      answers: [['Es erzeugt mit dem Konstruktor ein neues Objekt.', true], ['Es kopiert ein vorhandenes Objekt.', false], ['Es deklariert eine neue Variable.', false], ['Es löscht ein Objekt.', false]],
    },
    {
      q: 'Was liefert `tracker.aufgaben[1].titel`, wenn `tracker = { aufgaben: [{ titel: \'A\' }, { titel: \'B\' }] }`?',
      explanation: '`tracker.aufgaben` ist das Array, `[1]` das zweite Element (Index beginnt bei 0), `.titel` dessen Titel: `\'B\'`.',
      answers: [['`\'B\'`', true], ['`\'A\'`', false], ['`undefined`', false], ['`{ titel: \'B\' }`', false]],
    },
  ],
  exercises: [
    {
      title: 'Konstruktor für Aufgaben',
      description: [
        '**Ausgangslage:** Der Tracker soll viele Aufgabenobjekte nach demselben Bauplan erzeugen.',
        '**Aufgabe:** Schreibe den Konstruktor `Aufgabe(titel, prioritaet)`. Ein neues Objekt soll die Eigenschaften `titel` und `prioritaet` (aus den Argumenten) sowie `erledigt` (zu Beginn `false`) haben. Außerdem braucht es eine Methode `abschliessen()`, die `erledigt` auf `true` setzt.',
        '**Hinweis:** Verwende `this`. Die Methode legst du mit `this.abschliessen = function () { … };` im Konstruktor an. Aufgerufen wird mit `new Aufgabe("Mathe", "hoch")`.',
      ].join('\n\n'),
      starter: 'function Aufgabe(titel, prioritaet) {\n  // Dein Code\n}',
      solution: 'function Aufgabe(titel, prioritaet) {\n  this.titel = titel;\n  this.prioritaet = prioritaet;\n  this.erledigt = false;\n  this.abschliessen = function () {\n    this.erledigt = true;\n  };\n}',
      tests: [
        { desc: 'Eigenschaften und Startwerte', expr: '(() => { const a = new Aufgabe("Mathe", "hoch"); return [a.titel, a.prioritaet, a.erledigt]; })()', expected: ['Mathe', 'hoch', false] },
        { desc: 'abschliessen() setzt erledigt auf true', expr: '(() => { const a = new Aufgabe("Mathe", "hoch"); a.abschliessen(); return a.erledigt; })()', expected: true },
        { desc: 'Objekte sind voneinander unabhängig', expr: '(() => { const a = new Aufgabe("A", "hoch"); const b = new Aufgabe("B", "niedrig"); a.abschliessen(); return [a.erledigt, b.erledigt]; })()', expected: [true, false] },
      ],
    },
    {
      title: 'Aufgabe beschreiben (Destrukturierung)',
      description: [
        '**Ausgangslage:** Der Tracker soll jede Aufgabe als einzeiligen Text darstellen.',
        '**Aufgabe:** Schreibe die Funktion `beschreibe(aufgabe)`. Sie bekommt ein Objekt mit `titel`, `prioritaet` und `erledigt` und gibt `<titel> (<prioritaet>): erledigt` bzw. `<titel> (<prioritaet>): offen` zurück.',
        '**Beispiel:** `beschreibe({ titel: "Mathe", prioritaet: "hoch", erledigt: false })` ergibt `Mathe (hoch): offen`.',
        '**Hinweis:** Verwende Destrukturierung in der Parameterliste: `function beschreibe({ titel, prioritaet, erledigt }) { … }`.',
      ].join('\n\n'),
      starter: 'function beschreibe(aufgabe) {\n  // Dein Code\n}',
      solution: "function beschreibe({ titel, prioritaet, erledigt }) {\n  return `${titel} (${prioritaet}): ${erledigt ? 'erledigt' : 'offen'}`;\n}",
      tests: [
        { desc: 'Offene Aufgabe', expr: 'beschreibe({ titel: "Mathe", prioritaet: "hoch", erledigt: false })', expected: 'Mathe (hoch): offen' },
        { desc: 'Erledigte Aufgabe', expr: 'beschreibe({ titel: "Text", prioritaet: "niedrig", erledigt: true })', expected: 'Text (niedrig): erledigt' },
      ],
    },
    {
      title: 'Offene Aufgaben im Tracker',
      description: [
        '**Ausgangslage:** Der gesamte Tracker ist ein Objekt mit einem Array `aufgaben`, dessen Elemente Objekte sind: `{ titel: "…", erledigt: true/false }`.',
        '**Aufgabe:** Schreibe die Funktion `offeneTitel(tracker)`. Sie gibt ein Array mit den **Titeln** aller Aufgaben zurück, die **noch nicht erledigt** sind.',
        '**Beispiel:** Für `{ aufgaben: [{ titel: "A", erledigt: true }, { titel: "B", erledigt: false }] }` ist das Ergebnis `["B"]`.',
        '**Hinweis:** `tracker.aufgaben` ist ein Array. Kombiniere `filter()` und `map()`.',
      ].join('\n\n'),
      starter: 'function offeneTitel(tracker) {\n  // Dein Code\n}',
      solution: 'function offeneTitel(tracker) {\n  return tracker.aufgaben\n    .filter((aufgabe) => !aufgabe.erledigt)\n    .map((aufgabe) => aufgabe.titel);\n}',
      tests: [
        { desc: 'Eine offene Aufgabe', expr: 'offeneTitel({ aufgaben: [{ titel: "A", erledigt: true }, { titel: "B", erledigt: false }] })', expected: ['B'] },
        { desc: 'Alle erledigt ergibt leere Liste', expr: 'offeneTitel({ aufgaben: [{ titel: "A", erledigt: true }] })', expected: [] },
        { desc: 'Mehrere offene Aufgaben in Reihenfolge', expr: 'offeneTitel({ aufgaben: [{ titel: "X", erledigt: false }, { titel: "Y", erledigt: true }, { titel: "Z", erledigt: false }] })', expected: ['X', 'Z'] },
      ],
    },
  ],
};
