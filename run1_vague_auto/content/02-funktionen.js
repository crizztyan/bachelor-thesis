export default {
  slug: 'funktionen',
  title: 'Funktionen',
  description: 'Code wiederverwenden: Funktionen, Arrow-Funktionen, Gültigkeitsbereiche und Closures.',
  lessons: [
    {
      slug: 'funktionen',
      title: 'Funktionen',
      summary: 'Deklaration, Parameter, Rückgabewerte und Callbacks.',
      blocks: [
        ['heading', 'Funktionen deklarieren'],
        [
          'text',
          'Eine Funktion bündelt Code, den du mehrfach aufrufen kannst. Sie nimmt **Parameter** entgegen und gibt mit `return` einen Wert zurück.',
        ],
        [
          'code',
          `function addiere(a, b) {
  return a + b;
}

console.log(addiere(2, 3)); // 5`,
        ],
        [
          'text',
          'Ohne `return` (oder bei einem `return;` ohne Wert) liefert eine Funktion `undefined` zurück. Nach einem `return` wird die Funktion sofort verlassen.',
        ],
        ['heading', 'Funktionsausdrücke und Hoisting'],
        [
          'text',
          'Funktionen sind in JavaScript Werte wie jeder andere: Du kannst sie in Variablen speichern, übergeben und zurückgeben. Eine **Funktionsdeklaration** wird gehoistet, du kannst sie also schon vor ihrer Zeile aufrufen. Ein **Funktionsausdruck**, der einer `const`-Variable zugewiesen wird, nicht.',
        ],
        [
          'code',
          `console.log(quadrat(3)); // 9, funktioniert dank Hoisting
function quadrat(x) {
  return x * x;
}

console.log(doppelt(3)); // ReferenceError!
const doppelt = function (x) {
  return x * 2;
};`,
        ],
        ['heading', 'Standardwerte und Rest-Parameter'],
        [
          'code',
          `function gruss(name = 'Gast') {
  return 'Hallo ' + name;
}
gruss();        // 'Hallo Gast'
gruss('Ada');   // 'Hallo Ada'

function summe(...zahlen) {
  let ergebnis = 0;
  for (const z of zahlen) ergebnis += z;
  return ergebnis;
}
summe(1, 2, 3); // 6`,
        ],
        ['heading', 'Callbacks'],
        [
          'text',
          'Eine Funktion, die einer anderen Funktion als Argument übergeben wird, nennt man **Callback**. Funktionen, die andere Funktionen entgegennehmen oder zurückgeben, heißen **Funktionen höherer Ordnung**.',
        ],
        [
          'code',
          `function wiederhole(anzahl, aktion) {
  for (let i = 0; i < anzahl; i++) aktion(i);
}

wiederhole(3, function (i) {
  console.log('Durchlauf', i);
});`,
        ],
      ],
      questions: [
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `function f() {}
console.log(f());`,
          options: ['null', '0', 'undefined', 'Einen Fehler'],
          correct: 2,
          explanation: 'Eine Funktion ohne `return` liefert `undefined` zurück.',
        },
        {
          type: 'single',
          prompt: 'Was passiert bei diesem Code?',
          code: `console.log(dreifach(2));
const dreifach = function (x) {
  return x * 3;
};`,
          options: ['Es wird 6 ausgegeben', 'Es wird undefined ausgegeben', 'Ein ReferenceError wird geworfen', 'Ein SyntaxError wird geworfen'],
          correct: 2,
          explanation: 'Auf eine `const`-Variable kann erst nach ihrer Deklaration zugegriffen werden. Anders als Funktionsdeklarationen sind Funktionsausdrücke nicht von Anfang an nutzbar.',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `function gruss(name = 'Gast') {
  return 'Hallo ' + name;
}
console.log(gruss());`,
          options: ['Hallo undefined', 'Hallo Gast', 'Hallo', 'Einen Fehler'],
          correct: 1,
          explanation: 'Wird kein Argument übergeben (oder `undefined`), greift der Standardwert.',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `function summe(...zahlen) {
  return zahlen.length;
}
console.log(summe(4, 8, 15));`,
          options: ['4', '15', '3', '27'],
          correct: 2,
          explanation: 'Der Rest-Parameter `...zahlen` sammelt alle Argumente in einem Array. Hier sind es drei.',
        },
        {
          type: 'single',
          prompt: 'Wie nennt man eine Funktion, die einer anderen Funktion als Argument übergeben wird?',
          options: ['Konstruktor', 'Callback', 'Getter', 'Modul'],
          correct: 1,
          explanation: 'Das ist ein Callback: Die empfangende Funktion ruft ihn zu einem passenden Zeitpunkt auf.',
        },
        {
          type: 'text',
          prompt: 'Mit welchem Schlüsselwort gibt eine Funktion einen Wert an den Aufrufer zurück?',
          accepted: ['return'],
          explanation: 'Mit `return`. Danach wird die Funktion sofort beendet.',
        },
      ],
    },

    {
      slug: 'arrow-funktionen',
      title: 'Arrow-Funktionen',
      summary: 'Die kompakte Funktionsschreibweise mit =>.',
      blocks: [
        ['heading', 'Kurze Syntax'],
        [
          'text',
          'Arrow-Funktionen (Pfeilfunktionen) sind eine kürzere Schreibweise für Funktionsausdrücke. Sie wurden 2015 mit ES6 eingeführt und sind besonders bei Callbacks beliebt.',
        ],
        [
          'code',
          `// klassischer Funktionsausdruck
const addiere1 = function (a, b) {
  return a + b;
};

// Arrow-Funktion mit Block
const addiere2 = (a, b) => {
  return a + b;
};

// Kurzform: ein Ausdruck, implizites return
const addiere3 = (a, b) => a + b;

// genau ein Parameter: Klammern optional
const doppelt = x => x * 2;

// kein Parameter: leere Klammern nötig
const zufall = () => Math.random();`,
        ],
        ['heading', 'Objekte zurückgeben'],
        [
          'text',
          'Geschweifte Klammern nach dem Pfeil beginnen einen Funktionsrumpf. Willst du ein Objektliteral direkt zurückgeben, setze es in runde Klammern:',
        ],
        [
          'code',
          `const punkt = (x, y) => ({ x, y });
punkt(1, 2); // { x: 1, y: 2 }`,
        ],
        ['heading', 'this in Arrow-Funktionen'],
        [
          'text',
          'Arrow-Funktionen haben kein eigenes `this`. Sie übernehmen `this` aus der umgebenden Funktion. Das macht sie ideal für Callbacks innerhalb von Methoden.',
        ],
        [
          'code',
          `const timer = {
  sekunden: 0,
  start() {
    setTimeout(() => {
      this.sekunden++;       // this ist hier der timer
      console.log(this.sekunden);
    }, 1000);
  },
};
timer.start(); // nach einer Sekunde: 1`,
        ],
        [
          'warning',
          'Als **Objektmethoden** und **Konstruktoren** solltest du Arrow-Funktionen nicht verwenden: Sie haben kein eigenes `this` und können nicht mit `new` aufgerufen werden.',
        ],
      ],
      questions: [
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `const doppelt = x => x * 2;
console.log(doppelt(4));`,
          options: ['4', '8', 'undefined', 'x * 2'],
          correct: 1,
          explanation: 'Bei der Kurzform ohne geschweifte Klammern wird der Ausdruck implizit zurückgegeben: 4 * 2 = 8.',
        },
        {
          type: 'single',
          prompt: 'Wie gibst du ein Objektliteral direkt aus einer Arrow-Funktion zurück?',
          options: ['() => { a: 1 }', '() => ({ a: 1 })', '() => return { a: 1 }', '() => [a: 1]'],
          correct: 1,
          explanation: 'Geschweifte Klammern direkt nach dem Pfeil werden als Funktionsrumpf gelesen. Mit zusätzlichen runden Klammern ist es ein Objektliteral.',
        },
        {
          type: 'single',
          prompt: 'Was wird nach etwa 10 ms ausgegeben?',
          code: `const timer = {
  sekunden: 0,
  start() {
    setTimeout(() => {
      this.sekunden++;
      console.log(this.sekunden);
    }, 10);
  },
};
timer.start();`,
          options: ['1', 'NaN', 'undefined', 'Ein TypeError'],
          correct: 0,
          explanation: 'Die Arrow-Funktion übernimmt `this` von `start()`, und das ist der `timer`. Also wird `sekunden` von 0 auf 1 erhöht.',
        },
        {
          type: 'multiple',
          prompt: 'Welche Aussagen über Arrow-Funktionen sind richtig?',
          options: [
            'Sie bieten eine kürzere Syntax',
            'Sie haben ein eigenes this',
            'Sie können nicht mit new aufgerufen werden',
            'Bei einem einzelnen Ausdruck ohne geschweifte Klammern wird das Ergebnis implizit zurückgegeben',
          ],
          correct: [0, 2, 3],
          explanation: 'Arrow-Funktionen haben **kein** eigenes `this`, sondern übernehmen es aus der Umgebung.',
        },
        {
          type: 'text',
          prompt: 'Welches Zeichen(folge) trennt bei Arrow-Funktionen die Parameter vom Funktionsrumpf?',
          accepted: ['=>'],
          explanation: 'Der „Pfeil“ `=>` gibt den Funktionen ihren Namen.',
        },
      ],
    },

    {
      slug: 'scope-closures',
      title: 'Scope und Closures',
      summary: 'Wo Variablen sichtbar sind und wie sich Funktionen ihre Umgebung merken.',
      blocks: [
        ['heading', 'Gültigkeitsbereiche (Scope)'],
        [
          'text',
          'Der **Scope** legt fest, wo eine Variable sichtbar ist. `let` und `const` sind **blockgebunden**, sie gelten nur innerhalb der geschweiften Klammern, in denen sie deklariert wurden. Variablen außerhalb aller Funktionen und Blöcke sind **global**.',
        ],
        [
          'code',
          `if (true) {
  let geheim = 42;
  console.log(geheim); // 42
}
console.log(geheim);   // ReferenceError: geheim is not defined`,
        ],
        [
          'text',
          'Innere Bereiche können auf Variablen der äußeren zugreifen, aber nicht umgekehrt. Deklariert ein innerer Bereich eine Variable mit demselben Namen, **überdeckt** (shadowing) sie die äußere.',
        ],
        [
          'code',
          `const x = 'außen';
function f() {
  const x = 'innen';
  return x;
}
f();           // 'innen'
console.log(x) // 'außen'`,
        ],
        ['heading', 'Closures'],
        [
          'text',
          'Eine **Closure** entsteht, wenn eine Funktion auf Variablen ihrer äußeren Umgebung zugreift und diese auch dann noch „im Gedächtnis“ behält, wenn die äußere Funktion längst beendet ist.',
        ],
        [
          'code',
          `function erzeugeZaehler() {
  let stand = 0;
  return () => {
    stand++;
    return stand;
  };
}

const zaehler = erzeugeZaehler();
zaehler(); // 1
zaehler(); // 2
zaehler(); // 3
// 'stand' ist von außen nicht erreichbar, nur über die Funktion.`,
        ],
        ['note', 'Closures sind das Mittel, um Daten zu kapseln, Funktionen mit festen Argumenten zu erzeugen und Zustand in Callbacks zu halten.'],
        ['heading', 'Klassiker: var in Schleifen'],
        [
          'code',
          `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
// Ausgabe: 3, 3, 3 (ein einziges i für alle Durchläufe)

for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log(j), 0);
}
// Ausgabe: 0, 1, 2 (pro Durchlauf ein neues j)`,
        ],
      ],
      questions: [
        {
          type: 'single',
          prompt: 'Was passiert beim Ausführen dieses Codes?',
          code: `if (true) {
  let geheim = 42;
}
console.log(geheim);`,
          options: ['42 wird ausgegeben', 'undefined wird ausgegeben', 'Ein ReferenceError wird geworfen', 'null wird ausgegeben'],
          correct: 2,
          explanation: '`let` ist blockgebunden. Außerhalb des `if`-Blocks existiert `geheim` nicht.',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `function erzeugeZaehler() {
  let n = 0;
  return () => ++n;
}
const z = erzeugeZaehler();
z();
z();
console.log(z());`,
          options: ['1', '2', '3', '0'],
          correct: 2,
          explanation: 'Die zurückgegebene Funktion ist eine Closure über `n`. Jeder Aufruf erhöht dieselbe Variable, beim dritten Aufruf ist sie 3.',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}`,
          options: ['0, 1, 2', '3, 3, 3', '2, 2, 2', '0, 0, 0'],
          correct: 1,
          explanation: '`var` ist funktionsgebunden, es gibt nur ein `i`. Wenn die Callbacks laufen, ist die Schleife fertig und `i` ist 3. Mit `let` wäre die Ausgabe 0, 1, 2.',
        },
        {
          type: 'single',
          prompt: 'Was ist eine Closure?',
          options: [
            'Eine Funktion, die sich selbst aufruft',
            'Eine Funktion, die mit dem Schlüsselwort close beendet wird',
            'Eine Funktion, die auf Variablen ihrer äußeren Umgebung zugreifen kann, auch nachdem diese Umgebung beendet wurde',
            'Ein Block, der nur einmal ausgeführt wird',
          ],
          correct: 2,
          explanation: 'Die Funktion „schließt“ die Variablen ihrer Entstehungsumgebung ein und behält Zugriff darauf.',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `const x = 'außen';
function f() {
  const x = 'innen';
  return x;
}
f();
console.log(x);`,
          options: ["'innen'", "'außen'", 'undefined', 'Einen Fehler wegen doppelter Deklaration'],
          correct: 1,
          explanation: 'Das `x` in `f` ist eine eigene Variable, die das äußere nur innerhalb der Funktion überdeckt.',
        },
      ],
    },
  ],
};
