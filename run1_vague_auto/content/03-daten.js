export default {
  slug: 'daten',
  title: 'Objekte und Arrays',
  description: 'Daten strukturieren: Objekte, Arrays, ihre Methoden sowie Destructuring und Spread.',
  lessons: [
    {
      slug: 'objekte',
      title: 'Objekte',
      summary: 'Eigenschaften, Methoden, this und Referenzen.',
      blocks: [
        ['heading', 'Objekte erstellen und lesen'],
        ['text', 'Ein Objekt ist eine Sammlung von **Schlüssel-Wert-Paaren** (Eigenschaften). Du schreibst es als Objektliteral mit geschweiften Klammern.'],
        [
          'code',
          `const person = {
  name: 'Ada',
  alter: 36,
  sprachen: ['Englisch', 'Französisch'],
};

person.name;        // 'Ada' (Punktnotation)
person['alter'];    // 36   (Klammernotation)

const schluessel = 'name';
person[schluessel]; // 'Ada' (Schlüssel aus einer Variable)
person.schluessel;  // undefined, sucht den Schlüssel "schluessel"`,
        ],
        ['heading', 'Ändern, hinzufügen, löschen'],
        [
          'code',
          `person.alter = 37;            // ändern
person.beruf = 'Mathematikerin'; // hinzufügen
delete person.sprachen;        // löschen

'name' in person;  // true, prüft, ob die Eigenschaft existiert`,
        ],
        ['heading', 'Methoden und this'],
        [
          'text',
          'Eine Funktion als Eigenschaft heißt **Methode**. Innerhalb einer Methode verweist `this` auf das Objekt, auf dem sie aufgerufen wurde.',
        ],
        [
          'code',
          `const hund = {
  name: 'Rex',
  belle() {
    return this.name + ' sagt Wuff!';
  },
};
hund.belle(); // 'Rex sagt Wuff!'`,
        ],
        ['heading', 'Kurzschreibweisen und Hilfsfunktionen'],
        [
          'code',
          `const name = 'Ada';
const alter = 36;
const person2 = { name, alter }; // { name: 'Ada', alter: 36 }

Object.keys(person2);    // ['name', 'alter']
Object.values(person2);  // ['Ada', 36]
Object.entries(person2); // [['name', 'Ada'], ['alter', 36]]`,
        ],
        ['heading', 'Objekte sind Referenzen'],
        [
          'text',
          'Variablen enthalten bei Objekten nur einen **Verweis** auf das Objekt. Eine Zuweisung kopiert den Verweis, nicht das Objekt. Zwei Objekte sind nur dann gleich (`===`), wenn sie dasselbe Objekt im Speicher sind.',
        ],
        [
          'code',
          `const a = { x: 1 };
const b = a;
b.x = 99;
console.log(a.x);   // 99, a und b zeigen auf dasselbe Objekt

console.log({} === {}); // false, zwei verschiedene Objekte`,
        ],
      ],
      questions: [
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `const p = { name: 'Ada', alter: 36 };
const schluessel = 'alter';
console.log(p.schluessel, p[schluessel]);`,
          options: ['36 36', 'undefined 36', "'alter' 36", 'undefined undefined'],
          correct: 1,
          explanation: '`p.schluessel` sucht eine Eigenschaft mit dem Namen „schluessel“, die es nicht gibt. In `p[schluessel]` wird der Inhalt der Variablen als Schlüssel verwendet.',
        },
        {
          type: 'single',
          prompt: 'Was liefert dieser Ausdruck?',
          code: `Object.keys({ a: 1, b: 2 })`,
          options: ['[1, 2]', "['a', 'b']", "[['a', 1], ['b', 2]]", '2'],
          correct: 1,
          explanation: '`Object.keys` gibt ein Array der Schlüssel zurück. Die Werte liefert `Object.values`, beides zusammen `Object.entries`.',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `const a = { x: 1 };
const b = a;
b.x = 99;
console.log(a.x);`,
          options: ['1', '99', 'undefined', 'Einen Fehler'],
          correct: 1,
          explanation: '`b` enthält denselben Verweis wie `a`. Die Änderung über `b` ist daher auch über `a` sichtbar.',
        },
        {
          type: 'single',
          prompt: 'Was ergibt `{} === {}`?',
          options: ['true', 'false', 'undefined', 'Einen SyntaxError'],
          correct: 1,
          explanation: 'Objekte werden per Referenz verglichen. Zwei separat erzeugte Objekte sind nie identisch.',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `const name = 'Ada';
const o = { name };
console.log(o);`,
          options: ["{ name: 'name' }", "{ name: 'Ada' }", "['Ada']", 'undefined'],
          correct: 1,
          explanation: 'Die Kurzschreibweise `{ name }` ist gleichbedeutend mit `{ name: name }`.',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `const person = {
  name: 'Ada',
  hallo() {
    return 'Hallo ' + this.name;
  },
};
console.log(person.hallo());`,
          options: ["'Hallo Ada'", "'Hallo undefined'", "'Hallo this.name'", 'Einen TypeError'],
          correct: 0,
          explanation: 'In einer Methode zeigt `this` auf das Objekt, an dem sie aufgerufen wurde, also auf `person`.',
        },
        {
          type: 'text',
          prompt: 'Mit welchem Operator entfernst du eine Eigenschaft aus einem Objekt?',
          accepted: ['delete'],
          explanation: 'Mit `delete`, zum Beispiel `delete person.alter`.',
        },
      ],
    },

    {
      slug: 'arrays',
      title: 'Arrays',
      summary: 'Geordnete Listen anlegen, lesen und verändern.',
      blocks: [
        ['heading', 'Grundlagen'],
        ['text', 'Ein Array ist eine geordnete Liste. Die Zählung der Positionen (Indizes) beginnt bei **0**.'],
        [
          'code',
          `const farben = ['rot', 'grün', 'blau'];

farben[0];                    // 'rot'
farben[farben.length - 1];    // 'blau'
farben.at(-1);                // 'blau', negative Indizes zählen von hinten
farben.length;                // 3
farben[5];                    // undefined`,
        ],
        ['heading', 'Elemente hinzufügen und entfernen'],
        [
          'code',
          `const a = [1, 2, 3];
a.push(4);     // [1, 2, 3, 4], hängt hinten an
a.pop();       // 4, entfernt hinten und gibt das Element zurück
a.unshift(0);  // [0, 1, 2, 3], fügt vorne ein
a.shift();     // 0, entfernt vorne`,
        ],
        ['heading', 'slice und splice'],
        [
          'text',
          '`slice(start, ende)` liefert eine **Kopie** eines Ausschnitts (ohne das Element am Index `ende`) und verändert das Original nicht. `splice(start, anzahl)` **verändert** das Array, indem es Elemente entfernt (und optional andere einfügt).',
        ],
        [
          'code',
          `const zahlen = [1, 2, 3, 4];
zahlen.slice(1, 3);   // [2, 3], zahlen bleibt [1, 2, 3, 4]

zahlen.splice(1, 2);  // entfernt [2, 3]
console.log(zahlen);  // [1, 4]`,
        ],
        ['heading', 'Suchen und prüfen'],
        [
          'code',
          `const tiere = ['Hund', 'Katze'];
tiere.includes('Katze');   // true
tiere.indexOf('Hund');     // 0
tiere.indexOf('Maus');     // -1 (nicht gefunden)
tiere.join(', ');          // 'Hund, Katze'

typeof tiere;              // 'object', also nicht zur Typprüfung geeignet
Array.isArray(tiere);      // true`,
        ],
        ['heading', 'Durchlaufen'],
        [
          'code',
          `for (const tier of tiere) {
  console.log(tier);
}

for (const [index, tier] of tiere.entries()) {
  console.log(index, tier);
}`,
        ],
      ],
      questions: [
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `const a = [10, 20, 30];
console.log(a[a.length - 1]);`,
          options: ['10', '20', '30', 'undefined'],
          correct: 2,
          explanation: 'Die Länge ist 3, der letzte Index also 2. `a[2]` ist 30.',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `const a = [1, 2, 3];
const b = a.pop();
console.log(b, a.length);`,
          options: ['1 2', '3 2', '3 3', '[3] 2'],
          correct: 1,
          explanation: '`pop()` entfernt das letzte Element, gibt es zurück (3) und verkürzt das Array auf die Länge 2.',
        },
        {
          type: 'single',
          prompt: 'Was liefert dieser Ausdruck?',
          code: `[1, 2, 3, 4].slice(1, 3)`,
          options: ['[1, 2, 3]', '[2, 3]', '[2, 3, 4]', '[2]'],
          correct: 1,
          explanation: '`slice(1, 3)` liefert die Elemente von Index 1 bis ausschließlich Index 3, also [2, 3].',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `const a = [1, 2, 3, 4];
a.splice(1, 2);
console.log(a);`,
          options: ['[2, 3]', '[1, 4]', '[1, 2, 3, 4]', '[1, 2]'],
          correct: 1,
          explanation: '`splice(1, 2)` entfernt ab Index 1 zwei Elemente (2 und 3) direkt aus dem Array. Übrig bleibt [1, 4].',
        },
        {
          type: 'single',
          prompt: 'Wie prüfst du zuverlässig, ob ein Wert ein Array ist?',
          options: ["typeof wert === 'array'", 'Array.isArray(wert)', 'wert instanceof Object', 'wert.length > 0'],
          correct: 1,
          explanation: '`typeof` liefert für Arrays nur `\'object\'`. Verwende `Array.isArray()`.',
        },
        {
          type: 'text',
          prompt: 'Wie heißt die Array-Methode, die ein Element am Ende des Arrays anfügt? (Nur der Name)',
          accepted: ['push', 'push()'],
          explanation: 'Mit `push()` hängst du Elemente hinten an, mit `unshift()` fügst du sie vorne ein.',
        },
      ],
    },

    {
      slug: 'array-methoden',
      title: 'Array-Methoden höherer Ordnung',
      summary: 'map, filter, reduce und Co. für deklarativen Code.',
      blocks: [
        ['heading', 'Schleifen ersetzen'],
        [
          'text',
          'Statt Schleifen von Hand zu schreiben, übergibst du Arrays eine **Callback-Funktion**, die für jedes Element aufgerufen wird. Der Code wird kürzer und beschreibt, *was* passieren soll.',
        ],
        [
          'code',
          `const zahlen = [1, 2, 3, 4, 5];

zahlen.forEach(z => console.log(z));          // führt etwas für jedes Element aus

zahlen.map(z => z * 2);                       // [2, 4, 6, 8, 10], transformiert
zahlen.filter(z => z % 2 === 1);              // [1, 3, 5], behält passende
zahlen.reduce((summe, z) => summe + z, 0);    // 15, fasst zu einem Wert zusammen`,
        ],
        ['heading', 'Suchen und prüfen'],
        [
          'code',
          `zahlen.find(z => z > 3);        // 4, erstes passendes Element (oder undefined)
zahlen.findIndex(z => z > 3);   // 3, dessen Index (oder -1)
zahlen.some(z => z > 4);        // true,  trifft mindestens eines zu?
zahlen.every(z => z > 0);       // true,  treffen alle zu?`,
        ],
        ['heading', 'Sortieren'],
        [
          'text',
          '`sort()` sortiert **in-place** (verändert das Original) und vergleicht Elemente standardmäßig als **Text**. Für Zahlen brauchst du daher eine Vergleichsfunktion.',
        ],
        [
          'code',
          `[10, 9, 1].sort();                 // [1, 10, 9], Textvergleich!
[10, 9, 1].sort((a, b) => a - b);  // [1, 9, 10]`,
        ],
        ['heading', 'Methoden verketten'],
        [
          'code',
          `const preise = [5, 20, 12, 8];
const summe = preise
  .filter(p => p >= 10)
  .map(p => p * 1.19)
  .reduce((s, p) => s + p, 0);`,
        ],
        ['note', '`map`, `filter` und `slice` erzeugen ein **neues** Array. `push`, `pop`, `splice` und `sort` verändern das ursprüngliche Array.'],
      ],
      questions: [
        {
          type: 'single',
          prompt: 'Was liefert dieser Ausdruck?',
          code: `[1, 2, 3].map(x => x * 2)`,
          options: ['[1, 2, 3]', '[2, 4, 6]', '12', '[2, 4]'],
          correct: 1,
          explanation: '`map` wendet die Funktion auf jedes Element an und gibt ein neues Array mit den Ergebnissen zurück.',
        },
        {
          type: 'single',
          prompt: 'Was liefert dieser Ausdruck?',
          code: `[1, 2, 3, 4, 5].filter(x => x % 2 === 1)`,
          options: ['[2, 4]', '[1, 3, 5]', '[1, 2, 3, 4, 5]', '3'],
          correct: 1,
          explanation: '`filter` behält nur die Elemente, für die der Callback `true` liefert: die ungeraden Zahlen.',
        },
        {
          type: 'single',
          prompt: 'Was liefert dieser Ausdruck?',
          code: `[1, 2, 3, 4].reduce((summe, x) => summe + x, 0)`,
          options: ['[1, 2, 3, 4]', '4', '10', '0'],
          correct: 2,
          explanation: '`reduce` beginnt mit dem Startwert 0 und addiert nacheinander alle Elemente: 0+1+2+3+4 = 10.',
        },
        {
          type: 'single',
          prompt: 'Was liefert dieser Ausdruck?',
          code: `[10, 9, 1].sort()`,
          options: ['[1, 9, 10]', '[10, 9, 1]', '[1, 10, 9]', '[9, 10, 1]'],
          correct: 2,
          explanation: 'Ohne Vergleichsfunktion sortiert `sort()` die Elemente als Text: „1“ < „10“ < „9“. Für Zahlen nutze `sort((a, b) => a - b)`.',
        },
        {
          type: 'single',
          prompt: 'Was liefert dieser Ausdruck?',
          code: `[5, 12, 8].find(x => x > 6)`,
          options: ['12', '[12, 8]', '1', 'true'],
          correct: 0,
          explanation: '`find` gibt das **erste** passende Element zurück, nicht alle. Gibt es keines, ist das Ergebnis `undefined`.',
        },
        {
          type: 'single',
          prompt: 'Was liefern diese beiden Ausdrücke (in dieser Reihenfolge)?',
          code: `[1, 2, 3].some(x => x > 2)
[1, 2, 3].every(x => x > 2)`,
          options: ['true und true', 'false und false', 'true und false', 'false und true'],
          correct: 2,
          explanation: '`some` ist wahr, weil die 3 passt. `every` ist falsch, weil 1 und 2 nicht passen.',
        },
        {
          type: 'multiple',
          prompt: 'Welche dieser Methoden verändern das ursprüngliche Array **nicht**?',
          options: ['map', 'filter', 'push', 'sort', 'slice'],
          correct: [0, 1, 4],
          explanation: '`map`, `filter` und `slice` liefern ein neues Array. `push` und `sort` verändern das Original.',
        },
      ],
    },

    {
      slug: 'destructuring-spread',
      title: 'Destructuring, Spread und Rest',
      summary: 'Werte elegant auspacken, kopieren und zusammenführen.',
      blocks: [
        ['heading', 'Array-Destructuring'],
        [
          'code',
          `const [a, b] = [1, 2];          // a = 1, b = 2
const [erstes, , drittes] = [1, 2, 3]; // das zweite wird übersprungen
const [x, y = 10] = [5];        // y bekommt den Standardwert 10

// Werte tauschen
let m = 1, n = 2;
[m, n] = [n, m];                // m = 2, n = 1`,
        ],
        ['heading', 'Objekt-Destructuring'],
        [
          'code',
          `const person = { name: 'Ada', alter: 36, ort: { stadt: 'London' } };

const { name, alter } = person;            // gleichnamige Variablen
const { name: titel } = person;            // umbenennen: titel = 'Ada'
const { beruf = 'unbekannt' } = person;    // Standardwert
const { ort: { stadt } } = person;         // verschachtelt: stadt = 'London'

// auch in Parametern
function zeige({ name, alter }) {
  return name + ' (' + alter + ')';
}`,
        ],
        ['heading', 'Spread: ...'],
        ['text', 'Der Spread-Operator „verteilt“ die Elemente eines Arrays oder die Eigenschaften eines Objekts. So kopierst und kombinierst du Daten, ohne das Original zu verändern.'],
        [
          'code',
          `const a1 = [1, 2];
const a2 = [...a1, 3, 4];        // [1, 2, 3, 4]

const o1 = { a: 1, b: 2 };
const o2 = { ...o1, b: 3, c: 4 }; // { a: 1, b: 3, c: 4 }, spätere Werte gewinnen

Math.max(...[3, 7, 5]);          // 7`,
        ],
        ['heading', 'Rest: ... beim Sammeln'],
        [
          'code',
          `const [kopf, ...rest] = [1, 2, 3, 4];
// kopf = 1, rest = [2, 3, 4]

const { name: n2, ...uebrige } = { name: 'Ada', alter: 36, ort: 'London' };
// uebrige = { alter: 36, ort: 'London' }`,
        ],
        ['warning', 'Spread erstellt nur eine **flache Kopie**. Verschachtelte Objekte und Arrays werden nicht kopiert, sondern weiterhin per Referenz geteilt.'],
      ],
      questions: [
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `const [a, , c] = [1, 2, 3];
console.log(a, c);`,
          options: ['1 2', '1 3', '2 3', '1 undefined'],
          correct: 1,
          explanation: 'Die Lücke zwischen den Kommas überspringt das zweite Element. `a` ist 1 und `c` ist 3.',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `const { name: titel } = { name: 'JS' };
console.log(titel);`,
          options: ["'JS'", "'name'", 'undefined', 'Einen ReferenceError'],
          correct: 0,
          explanation: 'Mit `name: titel` wird der Wert der Eigenschaft `name` in die neue Variable `titel` geschrieben.',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `const o1 = { a: 1, b: 2 };
const o2 = { ...o1, b: 3, c: 4 };
console.log(o2);`,
          options: ['{ a: 1, b: 2, c: 4 }', '{ a: 1, b: 3, c: 4 }', '{ b: 3, c: 4 }', '{ a: 1, b: 2, b: 3, c: 4 }'],
          correct: 1,
          explanation: 'Spätere Eigenschaften überschreiben frühere. Das `b: 3` ersetzt das `b: 2` aus `o1`.',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `const [erstes, ...rest] = [1, 2, 3, 4];
console.log(rest);`,
          options: ['1', '[1, 2, 3]', '[2, 3, 4]', '[4]'],
          correct: 2,
          explanation: 'Der Rest-Operator sammelt alle verbleibenden Elemente in einem neuen Array.',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `let x = 1, y = 2;
[x, y] = [y, x];
console.log(x, y);`,
          options: ['1 2', '2 1', '2 2', '1 1'],
          correct: 1,
          explanation: 'Mit Destructuring kannst du zwei Variablen ohne Hilfsvariable tauschen.',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `const a = { tief: { n: 1 } };
const b = { ...a };
b.tief.n = 2;
console.log(a.tief.n);`,
          options: ['1', '2', 'undefined', 'Einen Fehler'],
          correct: 1,
          explanation: 'Spread kopiert nur die oberste Ebene. `a.tief` und `b.tief` verweisen weiterhin auf dasselbe Objekt.',
        },
      ],
    },
  ],
};
