export default {
  slug: 'fortgeschritten',
  title: 'Fortgeschrittene Konzepte',
  description: 'Klassen, Fehlerbehandlung, asynchrone Programmierung und Module.',
  lessons: [
    {
      slug: 'klassen',
      title: 'Klassen und Vererbung',
      summary: 'Objekt-Vorlagen mit class, extends und super.',
      blocks: [
        ['heading', 'Eine Klasse definieren'],
        [
          'text',
          'Klassen sind Vorlagen zum Erzeugen gleichartiger Objekte (Instanzen). Der `constructor` initialisiert eine neue Instanz, Methoden definierst du direkt im Klassenrumpf.',
        ],
        [
          'code',
          `class Tier {
  constructor(name) {
    this.name = name;
  }

  laut() {
    return this.name + ' macht ein Geräusch';
  }
}

const t = new Tier('Fiffi');
t.laut(); // 'Fiffi macht ein Geräusch'`,
        ],
        ['text', 'Instanzen erzeugst du mit `new`. Ruft man eine Klasse ohne `new` auf, wirft JavaScript einen `TypeError`.'],
        ['heading', 'Vererbung'],
        [
          'text',
          'Mit `extends` erbt eine Klasse alle Eigenschaften und Methoden einer anderen. In einer abgeleiteten Klasse musst du im Konstruktor zuerst `super(...)` aufrufen, bevor du `this` benutzen darfst. Methoden lassen sich überschreiben, mit `super.methode()` erreichst du die Version der Elternklasse.',
        ],
        [
          'code',
          `class Hund extends Tier {
  constructor(name, rasse) {
    super(name);
    this.rasse = rasse;
  }

  laut() {
    return this.name + ' bellt';
  }
}

new Hund('Rex', 'Schäferhund').laut(); // 'Rex bellt'`,
        ],
        ['heading', 'static, Getter, Setter und private Felder'],
        [
          'code',
          `class Konto {
  #stand = 0;               // privates Feld, nur innerhalb der Klasse

  static waehrung = 'EUR';  // gehört zur Klasse, nicht zur Instanz

  einzahlen(betrag) {
    if (betrag <= 0) throw new RangeError('Betrag muss positiv sein');
    this.#stand += betrag;
  }

  get stand() {             // wird wie eine Eigenschaft gelesen: konto.stand
    return this.#stand;
  }
}

const k = new Konto();
k.einzahlen(50);
console.log(k.stand, Konto.waehrung); // 50 'EUR'
// k.#stand  ->  SyntaxError außerhalb der Klasse`,
        ],
        ['note', 'Hinter `class` steckt weiterhin das Prototypen-System von JavaScript. Klassen sind eine übersichtlichere Schreibweise dafür.'],
      ],
      questions: [
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `class Tier {
  constructor(name) { this.name = name; }
  laut() { return this.name + ' macht ein Geräusch'; }
}
class Hund extends Tier {
  laut() { return this.name + ' bellt'; }
}
console.log(new Hund('Rex').laut());`,
          options: ["'Rex macht ein Geräusch'", "'Rex bellt'", "'undefined bellt'", 'Einen Fehler'],
          correct: 1,
          explanation: '`Hund` erbt den Konstruktor von `Tier` und überschreibt die Methode `laut`.',
        },
        {
          type: 'single',
          prompt: 'Wozu dient `super(...)` im Konstruktor einer abgeleiteten Klasse?',
          options: [
            'Es erzeugt eine Kopie der Klasse',
            'Es ruft den Konstruktor der Elternklasse auf',
            'Es macht die Klasse privat',
            'Es verhindert, dass die Klasse weitervererbt wird',
          ],
          correct: 1,
          explanation: '`super(...)` ruft den Konstruktor der Elternklasse auf und muss vor dem ersten Zugriff auf `this` erfolgen.',
        },
        {
          type: 'single',
          prompt: 'Was bedeutet das `#` vor einem Feldnamen wie `#stand`?',
          options: [
            'Das Feld ist ein Kommentar',
            'Das Feld ist privat und nur innerhalb der Klasse zugänglich',
            'Das Feld ist statisch',
            'Das Feld ist eine Konstante',
          ],
          correct: 1,
          explanation: 'Mit `#` deklarierte Felder sind privat. Der Zugriff von außen ist ein SyntaxError.',
        },
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `class Mathe {
  static quadrat(x) {
    return x * x;
  }
}
console.log(Mathe.quadrat(4));`,
          options: ['16', 'undefined', 'Einen TypeError', '8'],
          correct: 0,
          explanation: 'Statische Methoden werden direkt auf der Klasse aufgerufen. Sie sind nicht über Instanzen erreichbar.',
        },
        {
          type: 'single',
          prompt: 'Was passiert, wenn du eine Klasse ohne `new` aufrufst, etwa `Tier(\'x\')`?',
          options: ['Es wird ein Tier erzeugt', 'undefined wird zurückgegeben', 'Ein TypeError wird geworfen', 'Es passiert nichts'],
          correct: 2,
          explanation: 'Klassen können nur mit `new` aufgerufen werden, sonst wird ein TypeError geworfen.',
        },
        {
          type: 'text',
          prompt: 'Mit welchem Schlüsselwort erzeugst du eine Instanz einer Klasse?',
          accepted: ['new'],
          explanation: 'Mit `new`, zum Beispiel `new Tier(\'Fiffi\')`.',
        },
      ],
    },

    {
      slug: 'fehlerbehandlung',
      title: 'Fehlerbehandlung',
      summary: 'Fehler abfangen und auslösen mit try, catch, finally und throw.',
      blocks: [
        ['heading', 'try, catch und finally'],
        [
          'text',
          'Wenn ein Fehler auftritt, bricht JavaScript die Ausführung ab, außer du fängst ihn ab. Mit `try` umschließt du Code, der fehlschlagen kann, und mit `catch` reagierst du darauf. Der `finally`-Block läuft **immer**, egal ob ein Fehler aufgetreten ist oder nicht.',
        ],
        [
          'code',
          `try {
  const daten = JSON.parse('{kaputt');
  console.log(daten);
} catch (fehler) {
  console.log('Ungültiges JSON:', fehler.message);
} finally {
  console.log('Aufräumen');
}`,
        ],
        ['heading', 'Fehler selbst auslösen'],
        ['text', 'Mit `throw` löst du einen Fehler aus. Verwende dafür **Error-Objekte** statt einfacher Texte, denn nur sie enthalten `name`, `message` und einen Stack-Trace zur Fehlersuche.'],
        [
          'code',
          `function teile(a, b) {
  if (b === 0) {
    throw new RangeError('Division durch null');
  }
  return a / b;
}

try {
  teile(1, 0);
} catch (e) {
  console.log(e.name);    // 'RangeError'
  console.log(e.message); // 'Division durch null'
}`,
        ],
        ['heading', 'Häufige Fehlertypen'],
        [
          'text',
          '• `ReferenceError`: Zugriff auf eine nicht existierende Variable\n• `TypeError`: Operation auf einem Wert vom falschen Typ, zum Beispiel `null.name`\n• `SyntaxError`: ungültiger Code oder ungültiges JSON beim Parsen\n• `RangeError`: Wert außerhalb des erlaubten Bereichs',
        ],
        ['heading', 'Eigene Fehlerklassen'],
        [
          'code',
          `class ValidierungsFehler extends Error {
  constructor(feld, nachricht) {
    super(nachricht);
    this.name = 'ValidierungsFehler';
    this.feld = feld;
  }
}

try {
  throw new ValidierungsFehler('email', 'Ungültige E-Mail-Adresse');
} catch (e) {
  if (e instanceof ValidierungsFehler) {
    console.log(e.feld, e.message);
  } else {
    throw e; // unbekannte Fehler nicht verschlucken
  }
}`,
        ],
      ],
      questions: [
        {
          type: 'single',
          prompt: 'Was gibt dieser Code aus?',
          code: `try {
  console.log('A');
  throw new Error('Oje');
  console.log('B');
} catch (e) {
  console.log(e.message);
} finally {
  console.log('C');
}`,
          options: ['A, B, C', 'A, Oje', 'A, Oje, C', 'A, Oje, B, C'],
          correct: 2,
          explanation: 'Nach dem `throw` wird `B` übersprungen. Der `catch`-Block gibt die Meldung aus, danach läuft immer der `finally`-Block.',
        },
        {
          type: 'single',
          prompt: 'Wann wird der `finally`-Block ausgeführt?',
          options: [
            'Nur wenn ein Fehler aufgetreten ist',
            'Nur wenn kein Fehler aufgetreten ist',
            'Immer, mit oder ohne Fehler',
            'Nur wenn ein catch-Block existiert',
          ],
          correct: 2,
          explanation: '`finally` ist für Aufräumarbeiten gedacht und wird in jedem Fall ausgeführt.',
        },
        {
          type: 'single',
          prompt: 'Welchen Fehlertyp wirft dieser Code?',
          code: `const x = null;
x.name;`,
          options: ['ReferenceError', 'SyntaxError', 'TypeError', 'RangeError'],
          correct: 2,
          explanation: 'Der Zugriff auf eine Eigenschaft von `null` oder `undefined` ist ein TypeError.',
        },
        {
          type: 'single',
          prompt: 'Welchen Fehlertyp wirft `JSON.parse(\'{kaputt\')`?',
          options: ['TypeError', 'SyntaxError', 'ReferenceError', 'Gar keinen, es wird null zurückgegeben'],
          correct: 1,
          explanation: 'Ungültiges JSON führt beim Parsen zu einem SyntaxError.',
        },
        {
          type: 'single',
          prompt: 'Warum ist `throw new Error(\'Text\')` besser als `throw \'Text\'`?',
          options: [
            'Weil nur Error-Objekte geworfen werden dürfen',
            'Weil Error-Objekte name, message und einen Stack-Trace enthalten',
            'Weil der Code dadurch schneller läuft',
            'Es gibt keinen Unterschied',
          ],
          correct: 1,
          explanation: 'Technisch kannst du alles werfen, aber Error-Objekte liefern den Stack-Trace, der bei der Fehlersuche hilft.',
        },
        {
          type: 'text',
          prompt: 'Mit welchem Schlüsselwort löst du selbst einen Fehler aus?',
          accepted: ['throw'],
          explanation: 'Mit `throw`, zum Beispiel `throw new Error(\'Meldung\')`.',
        },
      ],
    },

    {
      slug: 'asynchron',
      title: 'Asynchrone Programmierung',
      summary: 'Event Loop, Promises und async/await.',
      blocks: [
        ['heading', 'Warum asynchron?'],
        [
          'text',
          'JavaScript führt Code in einem einzigen Thread aus. Aufgaben, die lange dauern, etwa Netzwerkanfragen oder Timer, dürfen ihn nicht blockieren. Deshalb werden sie **asynchron** erledigt: Man startet die Aufgabe und bekommt später Bescheid, wenn sie fertig ist.',
        ],
        [
          'code',
          `console.log('Start');
setTimeout(() => console.log('Nach 1 Sekunde'), 1000);
console.log('Ende');
// Ausgabe: Start, Ende, Nach 1 Sekunde`,
        ],
        ['heading', 'Promises'],
        [
          'text',
          'Ein **Promise** steht für ein Ergebnis, das erst in der Zukunft vorliegt. Es hat drei Zustände: *pending* (läuft noch), *fulfilled* (erfolgreich) oder *rejected* (fehlgeschlagen).',
        ],
        [
          'code',
          `const warte = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

warte(500)
  .then(() => console.log('Fertig'))
  .catch((fehler) => console.error(fehler))
  .finally(() => console.log('Immer'));`,
        ],
        ['heading', 'async und await'],
        [
          'text',
          '`async`-Funktionen geben immer ein Promise zurück. Innerhalb davon pausiert `await` die Funktion, bis das Promise abgeschlossen ist, ohne den Rest des Programms zu blockieren. Der Code liest sich wie synchroner Code. Fehler fängst du mit `try`/`catch` ab.',
        ],
        [
          'code',
          `async function ladeNutzer(id) {
  try {
    const antwort = await fetch('/api/nutzer/' + id);
    if (!antwort.ok) {
      throw new Error('HTTP ' + antwort.status);
    }
    return await antwort.json();
  } catch (fehler) {
    console.error('Laden fehlgeschlagen:', fehler.message);
  }
}`,
        ],
        ['warning', '`fetch` lehnt das Promise nur bei Netzwerkfehlern ab. Antworten wie 404 oder 500 sind „erfolgreich“, du musst `antwort.ok` selbst prüfen.'],
        ['heading', 'Mehrere Promises kombinieren'],
        [
          'code',
          `const [a, b] = await Promise.all([ladeNutzer(1), ladeNutzer(2)]);
// läuft parallel. Wird eines abgelehnt, wird das gesamte Ergebnis abgelehnt.

await Promise.allSettled([...]); // wartet auf alle, egal ob Erfolg oder Fehler
await Promise.race([...]);       // das erste abgeschlossene Promise gewinnt`,
        ],
        ['heading', 'Reihenfolge der Ausführung'],
        [
          'text',
          'Zuerst läuft der gesamte synchrone Code. Danach kommen die **Microtasks** (Promise-Callbacks) an die Reihe, erst dann die **Tasks** (zum Beispiel `setTimeout`).',
        ],
        [
          'code',
          `console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');
// Ausgabe: 1, 4, 3, 2`,
        ],
      ],
      questions: [
        {
          type: 'single',
          prompt: 'In welcher Reihenfolge erscheinen die Ausgaben?',
          code: `console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');`,
          options: ['1, 2, 3, 4', '1, 4, 2, 3', '1, 4, 3, 2', '1, 3, 4, 2'],
          correct: 2,
          explanation: 'Erst der synchrone Code (1, 4), dann die Microtask des Promise (3), zuletzt der Timer (2).',
        },
        {
          type: 'single',
          prompt: 'Welche Zustände kann ein Promise haben?',
          options: [
            'open, closed, error',
            'pending, fulfilled, rejected',
            'start, running, done',
            'waiting, success, failure, timeout',
          ],
          correct: 1,
          explanation: 'Ein Promise ist zunächst *pending* und wechselt dann einmalig zu *fulfilled* oder *rejected*.',
        },
        {
          type: 'single',
          prompt: 'Was gibt eine `async`-Funktion immer zurück?',
          options: ['Den Wert ihres return-Statements', 'undefined', 'Ein Promise', 'Ein Array'],
          correct: 2,
          explanation: 'Eine `async`-Funktion liefert immer ein Promise. Ein `return`-Wert wird darin verpackt.',
        },
        {
          type: 'single',
          prompt: 'Wie fängst du Fehler eines `await`-Ausdrucks in einer `async`-Funktion ab?',
          options: ['Mit try/catch', 'Mit if/else', 'Gar nicht, async-Funktionen werfen nie Fehler', 'Mit dem Schlüsselwort rescue'],
          correct: 0,
          explanation: 'Ein abgelehntes Promise wird bei `await` als Ausnahme geworfen und lässt sich mit `try`/`catch` behandeln.',
        },
        {
          type: 'single',
          prompt: 'Was passiert, wenn eines der Promises in `Promise.all([...])` abgelehnt wird?',
          options: [
            'Die anderen Ergebnisse werden trotzdem zurückgegeben',
            'Das gesamte Promise.all wird sofort abgelehnt',
            'Der Fehler wird ignoriert',
            'Das Programm beendet sich',
          ],
          correct: 1,
          explanation: '`Promise.all` schlägt fehl, sobald ein Promise fehlschlägt. Wenn du alle Ergebnisse brauchst, nutze `Promise.allSettled`.',
        },
        {
          type: 'single',
          prompt: 'Was liefert `fetch`, wenn der Server mit dem Status 404 antwortet?',
          options: [
            'Ein abgelehntes Promise',
            'Ein erfolgreiches Promise, bei dem antwort.ok false ist',
            'null',
            'Einen SyntaxError',
          ],
          correct: 1,
          explanation: '`fetch` lehnt nur bei Netzwerkfehlern ab. HTTP-Fehlerstatus musst du über `antwort.ok` oder `antwort.status` selbst prüfen.',
        },
        {
          type: 'text',
          prompt: 'Mit welcher Promise-Methode fängst du Fehler in einer then-Kette ab? (Nur der Name)',
          accepted: ['catch', 'catch()', '.catch', '.catch()'],
          explanation: 'Mit `.catch()`. Es wird aufgerufen, sobald ein Promise der Kette abgelehnt wird.',
        },
      ],
    },

    {
      slug: 'es-module',
      title: 'ES-Module',
      summary: 'Code auf Dateien aufteilen mit import und export.',
      blocks: [
        ['heading', 'Warum Module?'],
        [
          'text',
          'Mit Modulen teilst du dein Programm auf mehrere Dateien auf. Jedes Modul hat seinen **eigenen Scope**: Was nicht exportiert wird, bleibt privat. Dadurch vermeidest du Namenskonflikte und hältst den Code übersichtlich.',
        ],
        ['heading', 'Exportieren'],
        [
          'code',
          `// mathe.js
export const PI = 3.14159;

export function quadrat(x) {
  return x * x;
}

// genau ein Standardexport pro Modul
export default function kreisflaeche(r) {
  return PI * quadrat(r);
}`,
        ],
        ['heading', 'Importieren'],
        [
          'code',
          `// app.js
import kreisflaeche, { PI, quadrat } from './mathe.js';
import { quadrat as hoch2 } from './mathe.js';   // umbenennen
import * as mathe from './mathe.js';             // alles als Objekt

console.log(kreisflaeche(2));
console.log(mathe.PI);`,
        ],
        [
          'text',
          '**Benannte Exporte** importierst du mit geschweiften Klammern und exakt dem exportierten Namen. Den **Standardexport** importierst du ohne Klammern, und du darfst ihn beliebig benennen.',
        ],
        ['heading', 'Module verwenden'],
        [
          'code',
          `<!-- Im Browser -->
<script type="module" src="app.js"></script>`,
        ],
        [
          'text',
          'In Node.js aktivierst du ES-Module mit der Dateiendung `.mjs` oder mit `"type": "module"` in der `package.json`. Dort musst du bei relativen Importen die Dateiendung angeben. Mit `import()` kannst du Module auch zur Laufzeit nachladen, das Ergebnis ist ein Promise.',
        ],
        ['code', `const modul = await import('./mathe.js');`],
      ],
      questions: [
        {
          type: 'single',
          prompt: 'Wie importierst du den benannten Export `PI` aus der Datei `./mathe.js`?',
          options: [
            "import PI from './mathe.js';",
            "import { PI } from './mathe.js';",
            "require('./mathe.js').PI",
            "include { PI } from './mathe.js';",
          ],
          correct: 1,
          explanation: 'Benannte Exporte werden mit geschweiften Klammern importiert. Ohne Klammern würdest du den Standardexport erhalten.',
        },
        {
          type: 'single',
          prompt: 'Wie bindest du ein ES-Modul im Browser in eine HTML-Seite ein?',
          options: [
            '<script src="app.js" module></script>',
            '<script type="module" src="app.js"></script>',
            '<module src="app.js"></module>',
            '<script import="app.js"></script>',
          ],
          correct: 1,
          explanation: 'Mit `type="module"` behandelt der Browser die Datei als ES-Modul.',
        },
        {
          type: 'single',
          prompt: 'Eine Variable wird in einem Modul deklariert, aber nicht exportiert. Wo ist sie sichtbar?',
          options: [
            'Überall im Programm',
            'Nur innerhalb dieses Moduls',
            'In allen Modulen, die das Modul importieren',
            'Nur im globalen Objekt window',
          ],
          correct: 1,
          explanation: 'Jedes Modul hat seinen eigenen Scope. Nur exportierte Werte sind von außen zugänglich.',
        },
        {
          type: 'multiple',
          prompt: 'Welche Aussagen über Standardexporte (`export default`) sind richtig?',
          options: [
            'Pro Modul darf es höchstens einen geben',
            'Beim Import wird er ohne geschweifte Klammern geschrieben',
            'Beim Import muss er genauso heißen wie im Modul',
            'Er kann zusätzlich zu benannten Exporten vorkommen',
          ],
          correct: [0, 1, 3],
          explanation: 'Den Namen eines Standardexports kannst du beim Import frei wählen.',
        },
        {
          type: 'text',
          prompt: 'Mit welchem Schlüsselwort machst du eine Funktion für andere Module verfügbar?',
          accepted: ['export'],
          explanation: 'Mit `export`. Gegenstück zum Einlesen ist `import`.',
        },
      ],
    },
  ],
};
