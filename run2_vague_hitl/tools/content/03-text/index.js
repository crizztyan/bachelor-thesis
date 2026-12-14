module.exports = {
  code: '6.3',
  title: 'Text',
  summary: 'Aus Zahlen werden Sätze: Strings erstellen, verketten, maskieren, Template Literals und String-Methoden.',
  outcomes: [
    'String-Literale erstellen und auf zusammenpassende Anführungszeichen achten.',
    'Strings verketten und Zeichen maskieren.',
    'Template Literals mit Variablen und über mehrere Zeilen verwenden.',
    'Strings mit `length`, `toString()`, `includes()`, `indexOf()`, `slice()`, `toLowerCase()`, `toUpperCase()` und `replace()` bearbeiten.',
  ],
  questions: [
    {
      q: 'Welcher Code erzeugt **ohne Fehler** den Text `Lerne \'let\'`?',
      explanation: 'In doppelten Anführungszeichen dürfen einfache Anführungszeichen direkt vorkommen. Alternativ maskierst du sie mit einem Backslash: `\'Lerne \\\'let\\\'\'`.',
      answers: [
        ['`"Lerne \'let\'"`', true],
        ['`\'Lerne \'let\'\'`', false],
        ['`"Lerne \'let\'`', false],
        ['`Lerne \'let\'`', false],
      ],
    },
    {
      q: 'Was gibt `\'Hallo\' + \' \' + \'Welt\'` zurück?',
      explanation: 'Der `+`-Operator verkettet Strings. Das Ergebnis ist `"Hallo Welt"`.',
      answers: [['`"Hallo Welt"`', true], ['`"HalloWelt"`', false], ['`NaN`', false], ['`"Hallo + Welt"`', false]],
    },
    {
      q: 'Wie bettest du die Variable `erledigt` in ein Template Literal ein?',
      explanation: 'Template Literals stehen in Backticks, Variablen und Ausdrücke werden mit `${...}` eingefügt.',
      answers: [['`` `Erledigt: ${erledigt}` ``', true], ['`"Erledigt: ${erledigt}"`', false], ['`` `Erledigt: {erledigt}` ``', false], ['`` `Erledigt: $(erledigt)` ``', false]],
    },
    {
      q: 'Was ergibt `\'JavaScript\'.slice(0, 4)`?',
      explanation: '`slice(0, 4)` liefert die Zeichen von Index 0 bis vor Index 4, also `"Java"`.',
      answers: [['`"Java"`', true], ['`"JavaS"`', false], ['`"Script"`', false], ['`"avaS"`', false]],
    },
    {
      q: 'Was liefert `\'abc\'.indexOf(\'z\')`?',
      explanation: 'Wird der gesuchte Text nicht gefunden, gibt `indexOf()` den Wert `-1` zurück.',
      answers: [['`-1`', true], ['`0`', false], ['`undefined`', false], ['`false`', false]],
    },
    {
      q: 'Was ergibt `\'Hallo\'.replace(\'l\', \'L\')`?',
      explanation: '`replace()` ersetzt nur den ersten Treffer. Das Ergebnis ist `"HaLlo"`.',
      answers: [['`"HaLlo"`', true], ['`"HaLLo"`', false], ['`"Hallo"`', false], ['`"HALLO"`', false]],
    },
  ],
  exercises: [
    {
      title: 'Statusmeldung des Trackers',
      description: [
        '**Ausgangslage:** Der Tracker soll den Fortschritt als Satz anzeigen. Du hast dafür die Zahlen `erledigt` und `gesamt`.',
        '**Aufgabe:** Schreibe die Funktion `statusText(erledigt, gesamt)`. Sie soll mit einem **Template Literal** den Satz `Du hast <erledigt> von <gesamt> Aufgaben erledigt.` zurückgeben.',
        '**Beispiel:** `statusText(3, 5)` ergibt `Du hast 3 von 5 Aufgaben erledigt.`',
      ].join('\n\n'),
      starter: 'function statusText(erledigt, gesamt) {\n  // Dein Code\n}',
      solution: 'function statusText(erledigt, gesamt) {\n  return `Du hast ${erledigt} von ${gesamt} Aufgaben erledigt.`;\n}',
      tests: [
        { desc: 'statusText(3, 5)', expr: 'statusText(3, 5)', expected: 'Du hast 3 von 5 Aufgaben erledigt.' },
        { desc: 'statusText(0, 4)', expr: 'statusText(0, 4)', expected: 'Du hast 0 von 4 Aufgaben erledigt.' },
      ],
    },
    {
      title: 'Aufgabentitel vereinheitlichen',
      description: [
        '**Ausgangslage:** Die Nutzer tippen Titel mal GROSS, mal klein. Damit die Liste einheitlich aussieht, soll jeder Titel mit einem Großbuchstaben beginnen und sonst nur Kleinbuchstaben enthalten.',
        '**Aufgabe:** Schreibe die Funktion `titelNormalisieren(titel)`: Der **erste Buchstabe** wird groß, alle anderen werden klein. Aus `"jAVAscript"` wird `"Javascript"`.',
        '**Hinweis:** Verwende `slice()`, `toUpperCase()` und `toLowerCase()`. Das erste Zeichen erhältst du mit `slice(0, 1)`, den Rest mit `slice(1)`. Das Ergebnis setzt du mit `+` zusammen.',
      ].join('\n\n'),
      starter: 'function titelNormalisieren(titel) {\n  // Dein Code\n}',
      solution: 'function titelNormalisieren(titel) {\n  return titel.slice(0, 1).toUpperCase() + titel.slice(1).toLowerCase();\n}',
      tests: [
        { desc: 'titelNormalisieren("jAVAscript") ergibt "Javascript"', expr: 'titelNormalisieren("jAVAscript")', expected: 'Javascript' },
        { desc: 'titelNormalisieren("a") ergibt "A"', expr: 'titelNormalisieren("a")', expected: 'A' },
        { desc: 'titelNormalisieren("SCHLEIFEN ÜBEN") ergibt "Schleifen üben"', expr: 'titelNormalisieren("SCHLEIFEN ÜBEN")', expected: 'Schleifen üben' },
      ],
    },
    {
      title: 'Aufgaben durchsuchen',
      description: [
        '**Ausgangslage:** Über ein Suchfeld soll der Tracker Aufgaben finden. Dabei soll es egal sein, ob der Nutzer groß oder klein schreibt.',
        '**Aufgabe:** Schreibe die Funktion `passtZurSuche(titel, suche)`, die `true` zurückgibt, wenn der Suchbegriff im Titel vorkommt, **ohne** auf Groß-/Kleinschreibung zu achten, sonst `false`.',
        '**Beispiel:** `passtZurSuche("Schleifen üben", "SCHLEIFEN")` ergibt `true`.',
        '**Hinweis:** Schreibe beide Texte klein und verwende `includes()`.',
      ].join('\n\n'),
      starter: 'function passtZurSuche(titel, suche) {\n  // Dein Code\n}',
      solution: 'function passtZurSuche(titel, suche) {\n  return titel.toLowerCase().includes(suche.toLowerCase());\n}',
      tests: [
        { desc: 'Treffer trotz anderer Schreibweise', expr: 'passtZurSuche("Schleifen üben", "SCHLEIFEN")', expected: true },
        { desc: 'Teilwort wird gefunden', expr: 'passtZurSuche("Variablen verstehen", "stehen")', expected: true },
        { desc: 'Kein Treffer ergibt false', expr: 'passtZurSuche("Mathe üben", "Text")', expected: false },
      ],
    },
  ],
};
