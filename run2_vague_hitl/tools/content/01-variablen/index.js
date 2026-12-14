module.exports = {
  code: '6.1',
  title: 'Variablen',
  summary: 'Werte speichern und wiederverwenden: let, const, Zuweisung, Datentypen und gute Namen.',
  outcomes: [
    'Verstehen, was Variablen sind und warum sie in der Programmierung so wichtig sind.',
    'Variablen mit `let` deklarieren und mit Werten initialisieren.',
    'Variablen neu zuweisen und Konstanten mit `const` anlegen.',
    'Den Unterschied zwischen Variablen und Konstanten kennen und wissen, wann man was nutzt.',
    'Gute Variablennamen wählen.',
    'Die Werttypen String, Number, Boolean, Array und Objekt unterscheiden.'
  ],
  questions: [
    {
      q: 'Welches Schlüsselwort legt eine Variable an, deren Wert später neu zugewiesen werden darf?',
      explanation: 'Mit `let` deklarierte Variablen dürfen neu zugewiesen werden. `const` erlaubt das nicht.',
      answers: [ [ '`let`', true ], [ '`const`', false ], [ '`fixed`', false ], [ '`value`', false ] ]
    },
    {
      q: 'Was passiert bei diesem Code? `const x = 1; x = 2;`',
      explanation: 'Konstanten können nicht neu zugewiesen werden. JavaScript wirft einen `TypeError` (Assignment to constant variable).',
      answers: [
        [ 'Es wird ein Fehler ausgelöst.', true ],
        [ '`x` hat danach den Wert 2.', false ],
        [ '`x` bleibt 1, es gibt aber keinen Fehler.', false ],
        [ '`x` wird zu `undefined`.', false ]
      ]
    },
    {
      q: 'Welcher Variablenname ist in JavaScript **ungültig**?',
      explanation: 'Namen dürfen nicht mit einer Ziffer beginnen. `1punkt` ist deshalb ungültig, die anderen Namen sind erlaubt.',
      answers: [ [ '`1punkt`', true ], [ '`punkt1`', false ], [ '`_punkt`', false ], [ '`$punkt`', false ] ]
    },
    {
      q: 'Welchen Wert hat `let a;` direkt nach der Deklaration?',
      explanation: 'Eine deklarierte, aber nicht initialisierte Variable hat den Wert `undefined`.',
      answers: [
        [ '`undefined`', true ],
        [ '`0`', false ],
        [ '`null`', false ],
        [ 'Die Variable existiert noch nicht.', false ]
      ]
    },
    {
      q: 'Welche Schreibweise entspricht der empfohlenen Konvention für Variablennamen aus mehreren Wörtern?',
      explanation: 'In JavaScript verwendet man üblicherweise camelCase, zum Beispiel `anzahlArtikel`.',
      answers: [
        [ '`anzahlArtikel`', true ],
        [ '`anzahl-artikel`', false ],
        [ '`Anzahl Artikel`', false ],
        [ '`ANZAHLARTIKEL` für jede Variable', false ]
      ]
    },
    {
      q: 'Welchen Typ haben die Werte `true` und `false`?',
      explanation: '`true` und `false` sind Werte vom Typ Boolean. `typeof true` liefert `"boolean"`.',
      answers: [ [ 'Boolean', true ], [ 'String', false ], [ 'Number', false ], [ 'Array', false ] ]
    },
    {
      q: 'Wann solltest du bevorzugt `const` statt `let` verwenden?',
      explanation: 'Wenn sich der Wert nicht ändern soll, ist `const` die bessere Wahl: Der Code wird verständlicher und versehentliche Änderungen werden verhindert.',
      answers: [
        [ 'Wenn der Variablen später kein neuer Wert zugewiesen werden soll.', true ],
        [ 'Wenn die Variable eine Zahl enthält.', false ],
        [ 'Wenn die Variable sehr oft gelesen wird.', false ],
        [ 'Nie – `let` ist immer besser.', false ]
      ]
    }
  ],
  exercises: [
    {
      title: 'Variablen anlegen',
      description: '**Ausgangslage:** Jeder Lern-Tracker gehört einer Person. Du legst jetzt die ersten Variablen dafür an: einen Namen, der sich nicht ändert, und ein Alter, das sich ändern kann. Daran übst du `const`, `let` und die Neuzuweisung.\n' +
        '\n' +
        'Lege folgende Variablen an:\n' +
        '\n' +
        "- eine Konstante `vorname` mit dem Wert `'Mia'`\n" +
        '- eine Variable `alter` mit dem Wert `20`\n' +
        '- danach soll `alter` auf `21` erhöht werden (Neuzuweisung)\n',
      starter: '\n// Dein Code\n',
      solution: "\nconst vorname = 'Mia';\nlet alter = 20;\nalter = 21;\n",
      tests: [
        { desc: 'vorname ist "Mia"', expr: 'vorname', expected: 'Mia' },
        { desc: 'alter ist 21', expr: 'alter', expected: 21 }
      ]
    },
    {
      title: 'Werttypen bestimmen',
      description: '**Ausgangslage:** Der Tracker verarbeitet Texte, Zahlen, Wahrheitswerte, Listen und Objekte. Um solche Werte zu unterscheiden, brauchst du eine kleine Hilfsfunktion. Eine Funktion nimmt einen Wert entgegen (hier `wert`) und gibt mit `return` ein Ergebnis zurück.\n' +
        '\n' +
        "Schreibe die Funktion `typVon(wert)`, die den Typ des Werts als Text zurückgibt. Für Arrays soll `'array'` zurückgegeben werden, für alle anderen Werte das Ergebnis von `typeof`.\n",
      starter: '\nfunction typVon(wert) {\n  // Dein Code\n}\n',
      solution: '\n' +
        'function typVon(wert) {\n' +
        '  if (Array.isArray(wert)) {\n' +
        "    return 'array';\n" +
        '  }\n' +
        '  return typeof wert;\n' +
        '}\n',
      tests: [
        { desc: 'typVon("a") ist "string"', expr: 'typVon("a")', expected: 'string' },
        { desc: 'typVon(5) ist "number"', expr: 'typVon(5)', expected: 'number' },
        { desc: 'typVon(true) ist "boolean"', expr: 'typVon(true)', expected: 'boolean' },
        { desc: 'typVon([1, 2]) ist "array"', expr: 'typVon([1, 2])', expected: 'array' },
        { desc: 'typVon({}) ist "object"', expr: 'typVon({})', expected: 'object' }
      ]
    }
  ]
};
