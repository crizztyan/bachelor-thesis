export default {
  slug: 'grundlagen',
  title: 'Grundlagen',
  description: 'Erste Schritte: Was JavaScript ist, wie du Daten speicherst und wie dein Programm Entscheidungen trifft.',
  lessons: [
    {
      slug: 'einfuehrung',
      title: 'Einführung in JavaScript',
      summary: 'Was JavaScript ist, wo es läuft und dein erstes Programm.',
      blocks: [
        ['heading', 'Was ist JavaScript?'],
        [
          'text',
          'JavaScript ist eine Programmiersprache, die 1995 für Webbrowser entwickelt wurde. Zusammen mit **HTML** (Struktur) und **CSS** (Aussehen) bildet sie die Grundlage des modernen Webs: JavaScript sorgt für **Verhalten und Interaktivität**.',
        ],
        [
          'text',
          'Heute läuft JavaScript nicht mehr nur im Browser. Mit **Node.js** kannst du JavaScript auch auf Servern und in der Kommandozeile ausführen.',
        ],
        ['note', 'JavaScript und Java haben außer dem Namen nichts miteinander zu tun. Es sind zwei völlig verschiedene Sprachen.'],
        ['heading', 'Dein erstes Programm'],
        ['text', 'Mit `console.log()` gibst du Werte in der Konsole aus. Das ist dein wichtigstes Werkzeug zum Ausprobieren und Fehlersuchen.'],
        ['code', `console.log('Hallo Welt!');
console.log(2 + 3); // 5`],
        [
          'text',
          'Im Browser öffnest du die Konsole mit **F12** (Reiter „Konsole“). In Node.js speicherst du den Code in einer Datei, zum Beispiel `hallo.js`, und startest sie mit `node hallo.js`.',
        ],
        ['heading', 'Kommentare und Semikolons'],
        [
          'code',
          `// Ein einzeiliger Kommentar

/* Ein Kommentar,
   der über mehrere Zeilen geht */

const name = 'Ada'; // Anweisungen enden üblicherweise mit einem Semikolon`,
        ],
        [
          'note',
          'Semikolons sind in vielen Fällen optional, weil JavaScript sie automatisch einfügt. Es ist trotzdem empfehlenswert, dich für einen Stil zu entscheiden und ihn konsequent einzuhalten.',
        ],
      ],
      questions: [
        {
          type: 'single',
          prompt: 'Wofür wird JavaScript im Web hauptsächlich eingesetzt?',
          options: [
            'Um die Struktur einer Seite festzulegen',
            'Um das Aussehen einer Seite zu gestalten',
            'Um Verhalten und Interaktivität zu programmieren',
            'Um Bilder zu komprimieren',
          ],
          correct: 2,
          explanation: 'HTML beschreibt die Struktur, CSS das Aussehen und JavaScript das Verhalten einer Webseite.',
        },
        {
          type: 'single',
          prompt: 'Welche Aussage über JavaScript und Java ist richtig?',
          options: [
            'JavaScript ist eine vereinfachte Version von Java',
            'JavaScript wird zu Java-Bytecode kompiliert',
            'Es sind zwei unterschiedliche Programmiersprachen',
            'Java läuft im Browser, JavaScript nur auf dem Server',
          ],
          correct: 2,
          explanation: 'Die Namensähnlichkeit war ein Marketing-Entscheid. Die Sprachen sind technisch nicht verwandt.',
        },
        {
          type: 'multiple',
          prompt: 'Wo kann JavaScript ausgeführt werden? (Mehrere Antworten möglich)',
          options: [
            'Im Webbrowser',
            'Mit Node.js außerhalb des Browsers',
            'Ausschließlich in der Java Virtual Machine',
            'Nur nach der Kompilierung mit einem C-Compiler',
          ],
          correct: [0, 1],
          explanation: 'JavaScript läuft in Browsern und mit Laufzeitumgebungen wie Node.js. Eine JVM oder ein C-Compiler sind nicht nötig.',
        },
        {
          type: 'text',
          prompt: 'Schreibe die Anweisung, die die Zahl 42 in der Konsole ausgibt.',
          accepted: ['console.log(42)', 'console.log( 42 )'],
          explanation: 'Mit `console.log(42)` wird 42 in der Konsole ausgegeben. Das Semikolon am Ende ist optional.',
        },
      ],
    },

    {
      slug: 'variablen',
      title: 'Variablen und Konstanten',
      summary: 'Werte benennen und speichern mit let, const und var.',
      blocks: [
        ['heading', 'Werte speichern'],
        ['text', 'Eine Variable ist ein benannter Speicherplatz für einen Wert. In modernem JavaScript gibt es dafür zwei Schlüsselwörter:'],
        ['text', '• `let` deklariert eine Variable, deren Wert du später ändern darfst.\n• `const` deklariert eine Konstante. Ihr kann nach der Initialisierung kein neuer Wert zugewiesen werden.'],
        [
          'code',
          `let punkte = 0;
punkte = punkte + 10; // erlaubt

const pi = 3.14159;
pi = 3; // TypeError: Assignment to constant variable.`,
        ],
        ['heading', 'const schützt nicht den Inhalt'],
        [
          'text',
          '`const` verhindert nur die **erneute Zuweisung**. Ist der Wert ein Objekt oder Array, darf dessen Inhalt weiterhin verändert werden.',
        ],
        [
          'code',
          `const liste = [1, 2];
liste.push(3);     // erlaubt, die Liste ist jetzt [1, 2, 3]
liste = [4, 5];    // TypeError`,
        ],
        ['note', 'Faustregel: Verwende standardmäßig `const`. Nimm `let` nur, wenn sich der Wert wirklich ändern muss.'],
        ['heading', 'Und was ist mit var?'],
        [
          'text',
          '`var` ist die alte Variante aus der Zeit vor 2015. Sie ist an Funktionen statt an Blöcke gebunden, wird „gehoistet“ (mit dem Startwert `undefined`) und führt dadurch oft zu schwer auffindbaren Fehlern. In neuem Code solltest du `var` vermeiden.',
        ],
        ['heading', 'Regeln für Namen'],
        [
          'text',
          '• Namen dürfen Buchstaben, Ziffern, `_` und `$` enthalten, aber nicht mit einer Ziffer beginnen.\n• Groß- und Kleinschreibung wird unterschieden: `name` und `Name` sind verschiedene Variablen.\n• Reservierte Wörter wie `class` oder `let` sind als Namen verboten.\n• Üblich ist **camelCase**, zum Beispiel `meinErsterWert`.',
        ],
      ],
      questions: [
        {
          type: 'single',
          prompt: 'Was passiert beim Ausführen dieses Codes?',
          code: `const alter = 30;
alter = 31;`,
          options: [
            'alter hat danach den Wert 31',
            'Es wird ein TypeError geworfen',
            'alter wird zu undefined',
            'Die Zuweisung wird stillschweigend ignoriert',
          ],
          correct: 1,
          explanation: 'Einer `const`-Variable kann nicht neu zugewiesen werden. JavaScript wirft einen TypeError.',
        },
        {
          type: 'single',
          prompt: 'Welcher dieser Variablennamen ist gültig?',
          options: ['2spieler', 'mein-name', '_zaehler', 'class'],
          correct: 2,
          explanation: 'Namen dürfen nicht mit einer Ziffer beginnen, keine Bindestriche enthalten und keine reservierten Wörter sein. `_zaehler` ist gültig.',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `const liste = [];
liste.push(1);
console.log(liste.length);`,
          options: ['Einen Fehler', '0', '1', 'undefined'],
          correct: 2,
          explanation: '`const` verbietet nur die neue Zuweisung der Variable. Das Array selbst darf verändert werden, daher ist die Länge 1.',
        },
        {
          type: 'text',
          prompt: 'Mit welchem Schlüsselwort deklarierst du eine blockgebundene Variable, deren Wert sich später ändern darf?',
          accepted: ['let'],
          explanation: 'Mit `let`. Für Werte, die sich nicht ändern, verwendest du `const`.',
        },
        {
          type: 'multiple',
          prompt: 'Welche Aussagen über `var` stimmen?',
          options: [
            'var ist an die Funktion gebunden, nicht an den Block',
            'var-Deklarationen werden gehoistet und mit undefined initialisiert',
            'var respektiert die Blockgrenzen von if und for',
            'var ist in modernem Code die empfohlene Wahl',
          ],
          correct: [0, 1],
          explanation: '`var` ignoriert Blockgrenzen, wird gehoistet und gilt in modernem Code als veraltet. Bevorzuge `const` und `let`.',
        },
      ],
    },

    {
      slug: 'datentypen',
      title: 'Datentypen',
      summary: 'Primitive Typen, Objekte, typeof und Typumwandlung.',
      blocks: [
        ['heading', 'Primitive Datentypen'],
        ['text', 'JavaScript kennt sieben primitive Datentypen. Primitive Werte sind unveränderlich.'],
        [
          'text',
          '• `string`: Text, zum Beispiel `\'Hallo\'`\n• `number`: Zahlen (Ganz- und Kommazahlen), inklusive `NaN` und `Infinity`\n• `bigint`: beliebig große ganze Zahlen, zum Beispiel `123n`\n• `boolean`: `true` oder `false`\n• `undefined`: „kein Wert zugewiesen“\n• `null`: „bewusst kein Wert“\n• `symbol`: eindeutige Bezeichner',
        ],
        ['text', 'Alles andere sind **Objekte**: dazu zählen Arrays, Funktionen, Datumswerte und natürlich normale Objekte.'],
        ['heading', 'Den Typ prüfen'],
        [
          'code',
          `typeof 'Hallo';     // 'string'
typeof 42;          // 'number'
typeof true;        // 'boolean'
typeof undefined;   // 'undefined'
typeof {};          // 'object'
typeof [];          // 'object'
typeof null;        // 'object' (ein historischer Fehler der Sprache!)
typeof function () {}; // 'function'`,
        ],
        ['heading', 'Zahlen und ihre Tücken'],
        [
          'text',
          'Alle Zahlen sind Fließkommazahlen mit doppelter Genauigkeit. Das führt bei Dezimalbrüchen zu Rundungsfehlern:',
        ],
        [
          'code',
          `console.log(0.1 + 0.2);         // 0.30000000000000004
console.log(0.1 + 0.2 === 0.3); // false
console.log(Number('abc'));     // NaN (Not a Number)`,
        ],
        ['heading', 'Template-Literale'],
        ['text', 'Mit Backticks kannst du Ausdrücke direkt in Text einbetten und Texte über mehrere Zeilen schreiben.'],
        [
          'code',
          `const name = 'Ada';
const alter = 36;
console.log(\`\${name} ist \${alter} Jahre alt.\`);
// Ada ist 36 Jahre alt.`,
        ],
        ['heading', 'Typumwandlung'],
        [
          'code',
          `Number('42');     // 42
String(42);       // '42'
Boolean(0);       // false
Boolean('Text');  // true
parseInt('12px'); // 12`,
        ],
      ],
      questions: [
        {
          type: 'single',
          prompt: 'Was ergibt `typeof null`?',
          options: ["'null'", "'object'", "'undefined'", "'number'"],
          correct: 1,
          explanation: 'Das ist ein bekannter historischer Fehler: `typeof null` liefert `\'object\'`, obwohl `null` ein primitiver Wert ist.',
        },
        {
          type: 'single',
          prompt: 'Was ergibt dieser Ausdruck?',
          code: `0.1 + 0.2 === 0.3`,
          options: ['true', 'false', 'NaN', 'Es wird ein Fehler geworfen'],
          correct: 1,
          explanation: 'Wegen der binären Fließkommadarstellung ist `0.1 + 0.2` genau `0.30000000000000004`.',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `console.log(Number('abc'));`,
          options: ['0', 'undefined', 'NaN', 'null'],
          correct: 2,
          explanation: '`Number()` kann `\'abc\'` nicht in eine Zahl umwandeln und liefert `NaN` („Not a Number“).',
        },
        {
          type: 'multiple',
          prompt: 'Welche der folgenden sind primitive Datentypen?',
          options: ['string', 'undefined', 'Array', 'bigint'],
          correct: [0, 1, 3],
          explanation: 'Arrays sind Objekte. `string`, `undefined` und `bigint` sind primitive Typen.',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `const name = 'Ada';
console.log(\`Hallo \${name}!\`);`,
          options: ['Hallo ${name}!', 'Hallo Ada!', 'Hallo name!', 'Einen SyntaxError'],
          correct: 1,
          explanation: 'In Template-Literalen (Backticks) wird `${...}` ausgewertet und durch den Wert ersetzt.',
        },
      ],
    },

    {
      slug: 'operatoren',
      title: 'Operatoren',
      summary: 'Rechnen, vergleichen und logische Verknüpfungen.',
      blocks: [
        ['heading', 'Arithmetik'],
        [
          'code',
          `5 + 2;   // 7
5 - 2;   // 3
5 * 2;   // 10
5 / 2;   // 2.5
5 % 2;   // 1 (Rest der Division)
2 ** 3;  // 8 (Potenz)

let n = 1;
n += 4;  // n ist jetzt 5
n++;     // n ist jetzt 6`,
        ],
        ['heading', 'Vorsicht bei +'],
        [
          'text',
          'Der Operator `+` addiert Zahlen, verkettet aber Texte. Sobald ein Operand ein String ist, wird der andere in Text umgewandelt. Bei `-`, `*` und `/` wird dagegen immer in Zahlen umgewandelt.',
        ],
        [
          'code',
          `'5' + 2;  // '52'
'5' - 2;  // 3
'5' * '2' // 10`,
        ],
        ['heading', 'Vergleiche: === statt =='],
        [
          'text',
          '`===` (strikte Gleichheit) vergleicht Wert **und** Typ. `==` wandelt vor dem Vergleich den Typ um und liefert überraschende Ergebnisse. Verwende im Alltag immer `===` und `!==`.',
        ],
        [
          'code',
          `1 === 1;        // true
1 === '1';      // false
1 == '1';       // true  (Typumwandlung)
0 == false;     // true
0 === false;    // false
null == undefined;  // true
null === undefined; // false`,
        ],
        ['heading', 'Logische Operatoren'],
        [
          'code',
          `true && false;  // false (UND)
true || false;  // true  (ODER)
!true;          // false (NICHT)

// && und || liefern einen der beiden Operanden zurück:
'' || 'Standard';   // 'Standard'
'Hallo' && 42;      // 42`,
        ],
        ['heading', 'Nullish Coalescing und Optional Chaining'],
        [
          'text',
          '`??` liefert den rechten Wert nur, wenn der linke `null` oder `undefined` ist. `||` greift dagegen bei **jedem** falsy-Wert ein, auch bei `0` und `\'\'`. Mit `?.` greifst du sicher auf Eigenschaften zu, auch wenn ein Zwischenwert fehlt.',
        ],
        [
          'code',
          `const anzahl = 0;
anzahl || 10;  // 10
anzahl ?? 10;  // 0

const nutzer = null;
nutzer?.name;  // undefined statt TypeError`,
        ],
        ['heading', 'Der ternäre Operator'],
        [
          'code',
          `const alter = 20;
const status = alter >= 18 ? 'volljährig' : 'minderjährig';`,
        ],
      ],
      questions: [
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `console.log(5 + '5');`,
          options: ['10', '55 (als Text)', 'NaN', 'Einen Fehler'],
          correct: 1,
          explanation: 'Ist ein Operand von `+` ein String, wird verkettet: aus `5 + \'5\'` wird der Text `\'55\'`.',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `console.log('5' - 2);`,
          options: ['3', '\'52\'', 'NaN', '\'3\''],
          correct: 0,
          explanation: 'Der Operator `-` gibt es nur für Zahlen. `\'5\'` wird in die Zahl 5 umgewandelt, das Ergebnis ist 3.',
        },
        {
          type: 'single',
          prompt: 'Was ergibt `0 === false`?',
          options: ['true', 'false', 'undefined', 'Einen TypeError'],
          correct: 1,
          explanation: 'Die strikte Gleichheit vergleicht auch den Typ: `0` ist eine Zahl, `false` ein Boolean. Mit `==` wäre das Ergebnis dagegen `true`.',
        },
        {
          type: 'single',
          prompt: 'Was geben die beiden Zeilen aus?',
          code: `const anzahl = 0;
console.log(anzahl ?? 10);
console.log(anzahl || 10);`,
          options: ['0 und 0', '10 und 10', '0 und 10', '10 und 0'],
          correct: 2,
          explanation: '`??` reagiert nur auf `null` und `undefined`, daher bleibt 0 erhalten. `||` ersetzt jeden falsy-Wert, auch die 0.',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `const nutzer = null;
console.log(nutzer?.name);`,
          options: ['null', 'undefined', 'Einen TypeError', "''"],
          correct: 1,
          explanation: 'Optional Chaining (`?.`) bricht ab, wenn der linke Wert `null` oder `undefined` ist, und liefert `undefined`.',
        },
        {
          type: 'single',
          prompt: 'Welchen Wert hat dieser Ausdruck?',
          code: `2 ** 3 + 7 % 3`,
          options: ['9', '8', '11', '6'],
          correct: 0,
          explanation: '`2 ** 3` ist 8 und `7 % 3` ist 1 (Rest). Zusammen ergibt das 9.',
        },
        {
          type: 'text',
          prompt: 'Welcher Operator prüft auf strikte Gleichheit (Wert und Typ)?',
          accepted: ['==='],
          explanation: 'Der Operator `===` vergleicht Wert und Typ. Das Gegenstück ist `!==`.',
        },
      ],
    },

    {
      slug: 'kontrollstrukturen',
      title: 'Kontrollstrukturen',
      summary: 'Bedingungen und Schleifen: Den Programmfluss steuern.',
      blocks: [
        ['heading', 'Bedingungen mit if'],
        [
          'code',
          `const temperatur = 25;

if (temperatur > 30) {
  console.log('Heiß');
} else if (temperatur > 20) {
  console.log('Warm');
} else {
  console.log('Kühl');
}`,
        ],
        ['heading', 'Truthy und falsy'],
        [
          'text',
          'In Bedingungen wandelt JavaScript jeden Wert in einen Boolean um. Genau diese Werte sind **falsy**: `false`, `0`, `-0`, `0n`, `\'\'` (leerer Text), `null`, `undefined` und `NaN`. **Alles andere ist truthy**, auch `\'0\'`, `\'false\'`, `[]` und `{}`.',
        ],
        ['heading', 'switch'],
        [
          'code',
          `const tag = 'Sa';

switch (tag) {
  case 'Sa':
  case 'So':
    console.log('Wochenende');
    break;
  default:
    console.log('Werktag');
}`,
        ],
        ['warning', 'Ohne `break` läuft die Ausführung in den nächsten `case` weiter („Fall-through“). Das ist eine häufige Fehlerquelle.'],
        ['heading', 'Schleifen'],
        [
          'code',
          `// for: wenn du die Anzahl der Durchläufe kennst
for (let i = 0; i < 3; i++) {
  console.log(i); // 0, 1, 2
}

// while: solange eine Bedingung gilt
let n = 3;
while (n > 0) {
  n--;
}

// for...of: über die Werte eines Arrays (oder Strings)
for (const farbe of ['rot', 'grün']) {
  console.log(farbe);
}

// for...in: über die Schlüssel eines Objekts
for (const schluessel in { a: 1, b: 2 }) {
  console.log(schluessel); // 'a', 'b'
}`,
        ],
        [
          'text',
          '`break` beendet eine Schleife sofort, `continue` springt zum nächsten Durchlauf. Verwende `for...in` nicht für Arrays: Es liefert die Indizes als Text, nicht die Werte.',
        ],
      ],
      questions: [
        {
          type: 'multiple',
          prompt: 'Welche der folgenden Werte sind falsy?',
          options: ['0', "'' (leerer Text)", "'false'", '[] (leeres Array)', 'null'],
          correct: [0, 1, 4],
          explanation: '`0`, `\'\'` und `null` sind falsy. Der Text `\'false\'` und ein leeres Array sind truthy.',
        },
        {
          type: 'single',
          prompt: 'Was gibt diese Schleife aus?',
          code: `for (let i = 0; i < 3; i++) {
  console.log(i);
}`,
          options: ['1, 2, 3', '0, 1, 2', '0, 1, 2, 3', '0, 1'],
          correct: 1,
          explanation: 'Die Schleife startet bei 0 und läuft, solange `i < 3` gilt, also für 0, 1 und 2.',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `const x = 1;
switch (x) {
  case 1:
    console.log('eins');
  case 2:
    console.log('zwei');
    break;
  case 3:
    console.log('drei');
}`,
          options: ["'eins'", "'eins' und 'zwei'", "'zwei'", "'eins', 'zwei' und 'drei'"],
          correct: 1,
          explanation: 'Nach `case 1` fehlt ein `break`, daher läuft die Ausführung in `case 2` weiter und stoppt erst beim `break` dort.',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `for (let i = 1; i <= 5; i++) {
  if (i % 2 === 0) continue;
  console.log(i);
}`,
          options: ['2, 4', '1, 3, 5', '1, 2, 3, 4, 5', '1'],
          correct: 1,
          explanation: 'Bei geraden Zahlen springt `continue` zum nächsten Durchlauf, es werden nur die ungeraden Zahlen ausgegeben.',
        },
        {
          type: 'single',
          prompt: 'Was gibt diese Schleife aus?',
          code: `for (const i in ['a', 'b']) {
  console.log(i);
}`,
          options: ["'a' und 'b'", "0 und 1 (als Zahlen)", "'0' und '1' (als Text)", 'Nichts'],
          correct: 2,
          explanation: '`for...in` liefert die Schlüssel, bei Arrays also die Indizes als Texte. Für die Werte verwendest du `for...of`.',
        },
        {
          type: 'text',
          prompt: 'Welches Schlüsselwort beendet eine Schleife sofort?',
          accepted: ['break'],
          explanation: '`break` verlässt die Schleife (oder einen `switch`-Block) sofort.',
        },
      ],
    },
  ],
};
