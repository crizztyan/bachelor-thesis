'use strict';

module.exports = {
  slug: 'json',
  title: 'Arbeiten mit JSON',
  summary: 'Das Datenformat des Webs: JSON-Syntax, JSON.parse(), JSON.stringify() und response.json().',
  mdnUrl: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON',

  sections: [
    {
      title: 'Was ist JSON?',
      blocks: [
        ['text', 'Im letzten Modul hast du mit `fetch()` Daten von einem (simulierten) Server geholt und dabei `antwort.json()` benutzt, ohne genau zu wissen, was dahintersteckt. Jetzt lernst du das Format kennen, in dem fast jede Web-Schnittstelle ihre Daten verschickt: **JSON**.'],
        ['text', 'Wofür brauchst du das im Buchladen? Der Server schickt dir die Bücherliste als Text, und dein Warenkorb soll umgekehrt als Text zum Server wandern. Beide Seiten müssen sich einigen, **wie** dieser Text aufgebaut ist – genau das legt JSON fest.'],
        ['heading', 'JavaScript Object Notation'],
        ['text', '**JSON** steht für *JavaScript Object Notation* („JavaScript-Objekt-Schreibweise“). Es ist ein **textbasiertes Datenformat**: Die Daten werden als reiner Text aufgeschrieben, der sich leicht lesen, speichern und über das Netzwerk verschicken lässt. Obwohl „JavaScript“ im Namen steckt, wird JSON von praktisch **allen** Programmiersprachen verstanden – deshalb ist es so beliebt.'],
        ['text', 'JSON sieht fast aus wie ein JavaScript-Objektliteral, ist aber etwas anderes: Ein Objekt lebt im Speicher deines Programms, JSON dagegen ist nur ein **String** – eine Zeichenkette, die ein Objekt beschreibt. Du kannst also nicht direkt mit `.titel` darauf zugreifen, bevor du den Text in echte Daten umgewandelt hast.'],
        ['code', `{
  "titel": "Momo",
  "preis": 12.9,
  "lieferbar": true,
  "autoren": ["Michael Ende"],
  "verlag": null
}`],
        ['heading', 'Welche Werte kennt JSON?'],
        ['table', {
          head: ['JSON-Typ', 'Beispiel', 'Hinweis'],
          rows: [
            ['String', '`"Momo"`', 'Immer in **doppelten** Anführungszeichen'],
            ['Zahl', '`12.9`', 'Ohne Anführungszeichen, Dezimalpunkt'],
            ['Boolean', '`true`, `false`', 'Kleingeschrieben'],
            ['null', '`null`', 'Bewusst leerer Wert'],
            ['Array', '`["a", "b"]`', 'Liste in eckigen Klammern'],
            ['Objekt', '`{"titel": "Momo"}`', 'Schlüssel-Wert-Paare in geschweiften Klammern'],
          ],
        }],
        ['text', 'Das ist alles! Es gibt in JSON weder Funktionen noch `undefined` noch Datumswerte – dafür nur diese sechs Bausteine, die sich beliebig verschachteln lassen.'],
        ['example', `const buchObjekt = { titel: 'Momo', preis: 12.9, lieferbar: true };
const buchJson = '{"titel":"Momo","preis":12.9,"lieferbar":true}';

console.log(typeof buchObjekt); // ein Objekt im Speicher
console.log(typeof buchJson);   // nur ein Text!

console.log(buchObjekt.titel);
console.log(buchJson.titel);    // Text hat keine Eigenschaft "titel"`],
        ['note', 'JSON-Dateien erkennst du an der Endung `.json`. Sie enthalten immer **genau einen** JSON-Wert, meist ein Objekt oder ein Array.'],
      ],
    },
    {
      title: 'Die Syntaxregeln von JSON',
      blocks: [
        ['text', 'JSON ist streng. Ein JavaScript-Objektliteral verzeiht vieles, ein JSON-Text nicht: Schon ein kleiner Fehler, und das Einlesen schlägt fehl. Hier sind die wichtigsten Regeln, die du dir einprägen solltest:'],
        ['olist', 'Alle **Schlüssel** stehen in **doppelten Anführungszeichen**: `{"titel": "Momo"}`, nicht `{titel: "Momo"}`.\nAlle **Strings** benutzen **doppelte** Anführungszeichen. Einfache (`\'Momo\'`) sind verboten.\nEs gibt **keine Kommentare** – weder `//` noch `/* … */`.\nNach dem letzten Eintrag steht **kein Komma** (kein *trailing comma*).\nEs sind nur die sechs Werttypen erlaubt: kein `undefined`, keine Funktionen.'],
        ['table', {
          head: ['Als JavaScript-Objekt gültig', 'Als JSON gültig?', 'Problem'],
          rows: [
            ['`{ titel: "Momo" }`', 'Nein', 'Schlüssel ohne Anführungszeichen'],
            ['`{ "titel": \'Momo\' }`', 'Nein', 'Einfache Anführungszeichen beim String'],
            ['`{ "titel": "Momo", }`', 'Nein', 'Komma am Ende'],
            ['`{ "titel": "Momo" } // Buch`', 'Nein', 'Kommentar'],
            ['`{ "titel": "Momo" }`', 'Ja', 'Alle Regeln erfüllt'],
          ],
        }],
        ['heading', 'Gültig oder ungültig? Ausprobieren mit JSON.parse()'],
        ['text', 'Ob ein Text gültiges JSON ist, merkst du, wenn du ihn mit `JSON.parse()` einlesen willst (dazu gleich mehr): Bei ungültigem JSON löst `JSON.parse()` einen **Fehler** (`SyntaxError`) aus. Mit `try…catch`, das du schon kennst, fängst du ihn ab:'],
        ['example', `function pruefe(text) {
  try {
    JSON.parse(text);
    return 'gültig';
  } catch (fehler) {
    return 'ungültig (' + fehler.name + ')';
  }
}

console.log(pruefe('{"titel": "Momo"}'));
console.log(pruefe('{titel: "Momo"}'));
console.log(pruefe("{'titel': 'Momo'}"));
console.log(pruefe('{"titel": "Momo",}'));
console.log(pruefe('[1, 2, 3]'));`],
        ['text', 'Beachte: Auch `[1, 2, 3]` ist gültiges JSON – ein JSON-Text muss nicht mit einem Objekt beginnen. Selbst eine einzelne Zahl oder ein String wie `"Momo"` (mit den Anführungszeichen) ist ein gültiger JSON-Text.'],
        ['warning', 'Der häufigste Anfängerfehler: JSON von Hand aus einem JavaScript-Objekt abschreiben und dabei die Anführungszeichen um die Schlüssel vergessen oder am Ende ein Komma stehen lassen. Besser: JSON nie von Hand zusammenbauen, sondern mit `JSON.stringify()` erzeugen (siehe Lektion 5).'],
      ],
    },
    {
      title: 'JSON einlesen mit JSON.parse()',
      blocks: [
        ['text', 'Der Server schickt dir JSON als Text. Um damit zu arbeiten, brauchst du daraus wieder echte JavaScript-Daten. Das erledigt `JSON.parse()`. *Parsen* heißt „einen Text anhand seiner Regeln zerlegen und verstehen“. `JSON` ist dabei ein in JavaScript eingebautes Objekt, und `parse` ist eine seiner Methoden.'],
        ['code', `const text = '{"titel": "Momo", "preis": 12.9}';
const buch = JSON.parse(text);

console.log(buch.titel); // "Momo"`],
        ['heading', 'Zugriff auf die Daten'],
        ['text', 'Nach dem Parsen ist alles ein ganz normales Objekt bzw. Array, auf das du wie im Objekte-Modul zugreifst:'],
        ['list', '**Punkt-Notation** für Eigenschaften: `buch.titel`.\n**Klammer-Notation** mit Text in Anführungszeichen: `buch["titel"]`. Sie ist nötig, wenn der Schlüssel Sonderzeichen enthält (z. B. `daten["e-mail"]`) oder in einer Variablen steht.\n**Index in eckigen Klammern** für Arrays: `buecher[0]` ist das erste Element.\nBei verschachtelten Daten hängst du die Zugriffe aneinander: `daten.buecher[1].titel`.'],
        ['example', `const text = '{"shop": "Bücherwurm", "adresse": {"stadt": "Hamburg"}, "buecher": [{"titel": "Momo", "preis": 12.9}, {"titel": "Krabat", "preis": 9.5}], "e-mail": "info@buecherwurm.example"}';

const daten = JSON.parse(text);

console.log(daten.shop);                 // Punkt-Notation
console.log(daten["shop"]);              // Klammer-Notation
console.log(daten.adresse.stadt);        // verschachteltes Objekt
console.log(daten.buecher[1].titel);     // Array-Element, dann Eigenschaft
console.log(daten["e-mail"]);            // Schlüssel mit Bindestrich

const feld = "preis";
console.log(daten.buecher[0][feld]);     // Schlüsselname aus einer Variablen`],
        ['text', 'Bei `daten.buecher[1].titel` liest du von links nach rechts: Von `daten` die Eigenschaft `buecher` (ein Array), davon das Element mit Index `1` (das zweite Buch, denn Arrays beginnen bei 0), davon die Eigenschaft `titel`.'],
        ['warning', 'Gibt es einen Schlüssel nicht, bekommst du `undefined`. Greifst du aber **darauf** weiter zu (z. B. `daten.verlag.name`, obwohl `verlag` fehlt), entsteht ein `TypeError`. Prüfe bei unsicheren Daten, ob die Zwischenstufe existiert. Und vergiss das Parsen nicht: Auf dem rohen Text funktioniert `text.titel` nicht!'],
      ],
    },
    {
      title: 'Arrays und verschachtelte Daten durchlaufen',
      blocks: [
        ['text', 'Die meisten Server-Antworten sind **Arrays von Objekten**: eine Liste, in der jeder Eintrag ein Buch, eine Bestellung oder ein Kunde ist. In JSON sieht das so aus: eckige Klammern außen, Objekte in geschweiften Klammern innen, getrennt durch Kommas.'],
        ['code', `[
  { "id": 1, "titel": "Momo", "preis": 12.9, "tags": ["Kinder", "Fantasy"] },
  { "id": 2, "titel": "Krabat", "preis": 9.5, "tags": ["Fantasy"] }
]`],
        ['text', 'Nach `JSON.parse()` bekommst du ein echtes JavaScript-Array. Damit stehen dir **alle** Array-Werkzeuge aus den früheren Modulen zur Verfügung: `length`, `for…of`, `map()`, `filter()` und so weiter. Genauso sind Objekte in JSON zu normalen Objekten geworden, die du mit `Object.keys()` oder `for…in` durchlaufen kannst.'],
        ['example', `const text = '[{"id":1,"titel":"Momo","preis":12.9,"tags":["Kinder","Fantasy"]},{"id":2,"titel":"Krabat","preis":9.5,"tags":["Fantasy"]},{"id":3,"titel":"Pippi Langstrumpf","preis":8,"tags":["Kinder"]}]';

const buecher = JSON.parse(text);
console.log(Array.isArray(buecher), buecher.length);

// Alle Bücher durchgehen
for (const buch of buecher) {
  console.log(buch.titel + ': ' + buch.tags.join(', '));
}

// Mit map() und filter() weiterarbeiten
const titel = buecher.map((b) => b.titel);
const guenstig = buecher.filter((b) => b.preis < 10).map((b) => b.titel);
console.log(titel);
console.log(guenstig);`],
        ['heading', 'Eine Summe über geparste Daten'],
        ['text', 'Ein typischer Alltagsfall: Du willst wissen, was alle Bücher zusammen kosten. Du parst den Text und addierst in einer Schleife.'],
        ['example', `const text = '[{"titel":"Momo","preis":12},{"titel":"Krabat","preis":8},{"titel":"Pippi","preis":5}]';

let summe = 0;
for (const buch of JSON.parse(text)) {
  summe += buch.preis;
}
console.log('Summe:', summe);`],
        ['tip', 'Nutze zum Lesen und Prüfen deiner Daten `console.log()` mit dem geparsten Ergebnis. So siehst du die Struktur und kannst Schritt für Schritt herausfinden, welchen Pfad du für einen Wert brauchst, z. B. `daten.buecher[0].tags[1]`.'],
        ['warning', 'Ein Klassiker: `buecher.length` ist die **Anzahl**, der letzte Index ist aber `buecher.length - 1`. Wer `buecher[buecher.length]` liest, bekommt `undefined`, weil es dieses Element nicht gibt.'],
      ],
    },
    {
      title: 'JSON erzeugen mit JSON.stringify()',
      blocks: [
        ['text', 'Jetzt der umgekehrte Weg: Dein Programm hat Daten (z. B. den Warenkorb) und will sie als Text speichern oder an einen Server schicken. Dafür gibt es `JSON.stringify()`: Es wandelt einen JavaScript-Wert in einen **JSON-Text** um. Du hast die Methode im Fetch-Modul schon für den `body` einer `POST`-Anfrage gesehen.'],
        ['table', {
          head: ['Methode', 'Richtung', 'Beispiel'],
          rows: [
            ['`JSON.parse(text)`', 'JSON-Text → JavaScript-Wert', '`JSON.parse(\'{"a":1}\')` ergibt `{ a: 1 }`'],
            ['`JSON.stringify(wert)`', 'JavaScript-Wert → JSON-Text', '`JSON.stringify({ a: 1 })` ergibt `\'{"a":1}\'`'],
          ],
        }],
        ['example', `const buch = {
  titel: 'Momo',
  preis: 12.9,
  lieferbar: true,
  rabatt: undefined,           // wird weggelassen
  verlag: null,
  tags: ['Kinder', 'Fantasy'],
};

console.log(JSON.stringify(buch));

// Schön eingerückt: Zwischenwert null, dann 2 Leerzeichen pro Ebene
console.log(JSON.stringify(buch, null, 2));`],
        ['text', 'Das zweite und dritte Argument von `JSON.stringify()` sind optional: Mit `null, 2` bekommst du einen übersichtlich eingerückten Text – praktisch zum Lesen. Für das Senden übers Netz reicht der kompakte Text.'],
        ['heading', 'Was passiert mit nicht erlaubten Werten?'],
        ['list', 'Eigenschaften mit dem Wert `undefined` oder mit **Funktionen** als Wert werden einfach **weggelassen**.\nIn Arrays werden `undefined` und Funktionen zu `null`.\nDas Ergebnis ist immer ein **String**.'],
        ['heading', 'Hin und zurück'],
        ['text', 'Kombinierst du beide Methoden, entsteht eine unabhängige Kopie deiner Daten: Erst in Text umwandeln, dann wieder parsen. Änderungen an der Kopie wirken sich dann nicht auf das Original aus.'],
        ['example', `const original = { titel: 'Momo', tags: ['Kinder'] };

const kopie = JSON.parse(JSON.stringify(original));
kopie.tags.push('Fantasy');

console.log(original.tags.length); // unverändert
console.log(kopie.tags.length);`],
        ['warning', 'Dieser Kopier-Trick funktioniert nur für Daten, die JSON kennt. Funktionen und `undefined` gehen dabei verloren. Und: `JSON.stringify()` **ändert das Original nicht** – es liefert einen neuen Text, den du speichern oder senden musst.'],
      ],
    },
    {
      title: 'JSON und fetch() zusammen einsetzen',
      blocks: [
        ['text', 'Jetzt kannst du verstehen, was bei `fetch()` passiert. Der Server schickt den Body der Antwort als **JSON-Text**. Die Methode `antwort.json()` liest diesen Text und wendet darauf `JSON.parse()` an. Das Ergebnis ist ein **Promise** mit den fertigen JavaScript-Daten, deshalb brauchst du `await`.'],
        ['code', `async function ladeBuecher() {
  const antwort = await fetch('https://api.buecherwurm.example/buecher');
  const buecher = await antwort.json();   // JSON-Text -> Array
  console.log(buecher[0].titel);
}`],
        ['text', 'Beim Senden gehst du den umgekehrten Weg: `JSON.stringify()` macht aus deinem Objekt den Text für den `body`, und der Header `Content-Type: application/json` verrät dem Server, wie er den Text lesen soll.'],
        ['code', `await fetch('https://api.buecherwurm.example/bestellungen', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ buchId: 1, anzahl: 2 }),
});`],
        ['heading', 'Wenn die Antwort kein gültiges JSON ist'],
        ['text', 'Was, wenn der Server statt JSON eine HTML-Fehlerseite schickt? Dann scheitert das Parsen: Das Promise von `antwort.json()` wird mit einem `SyntaxError` **abgelehnt**. Dafür brauchst du `try…catch` um deinen `await`-Aufruf – genau wie bei Netzwerkfehlern im Fetch-Modul. Das folgende Beispiel simuliert beide Fälle mit einer Attrappe:'],
        ['example', `// Attrappe: liefert einmal JSON-Text, einmal eine HTML-Seite
function mockFetch(url) {
  const texte = {
    '/api/buch': '{"titel": "Momo", "preis": 12.9}',
    '/api/kaputt': '<html>Serverfehler</html>',
  };
  const text = texte[url];
  return Promise.resolve({
    ok: true,
    status: 200,
    json: async () => JSON.parse(text),
  });
}

async function lade(url) {
  try {
    const antwort = await mockFetch(url);
    const daten = await antwort.json();
    console.log(url, '->', daten.titel, daten.preis);
  } catch (fehler) {
    console.log(url, '-> Fehler:', fehler.name);
  }
}

async function alle() {
  await lade('/api/buch');
  await lade('/api/kaputt');
}

alle();`],
        ['warning', 'Auch bei `antwort.ok === false` (z. B. 404) ist der Body oft **kein** JSON im erwarteten Format. Prüfe deshalb zuerst `antwort.ok`, bevor du `antwort.json()` aufrufst, und rechne damit, dass das Parsen fehlschlagen kann.'],
      ],
    },
    {
      title: 'Zusammenfassung und Ausblick',
      blocks: [
        ['text', 'Du verstehst jetzt, in welcher Form Daten im Web unterwegs sind und wie du sie in beide Richtungen umwandelst.'],
        ['heading', 'Das hast du gelernt'],
        ['list', '**JSON** (*JavaScript Object Notation*) ist ein textbasiertes Datenformat – ein String, der Daten beschreibt.\nJSON kennt Strings, Zahlen, Booleans, `null`, **Arrays** und **Objekte** (und sonst nichts).\nSyntaxregeln: **doppelte Anführungszeichen** für Schlüssel und Strings, **keine Kommentare**, **kein Komma am Ende**.\n`JSON.parse(text)` wandelt Text in Daten um; ungültiger Text löst einen `SyntaxError` aus.\nZugriff mit **Punkt-Notation** (`daten.titel`), **Klammer-Notation** (`daten["e-mail"]`) und Indizes (`buecher[0]`).\n`JSON.stringify(wert)` wandelt Daten in JSON-Text um (optional eingerückt mit `null, 2`).\n`antwort.json()` bei `fetch()` ist ein Promise, das den Body parst.'],
        ['heading', 'Unser Buchladen-Projekt'],
        ['text', 'Der Warenkorb wandert als JSON zum Server und kommt wieder zurück. Mit den geparsten Daten berechnest du die Summe:'],
        ['example', `const warenkorb = [
  { titel: 'Momo', preis: 12.9, anzahl: 1 },
  { titel: 'Krabat', preis: 9.5, anzahl: 2 },
];

// Zum Senden: Objekt -> Text
const text = JSON.stringify(warenkorb);
console.log('Gesendeter Text:', text);

// Beim Empfangen: Text -> Objekt
const empfangen = JSON.parse(text);
let summe = 0;
for (const position of empfangen) {
  summe += position.preis * position.anzahl;
}
console.log('Summe:', summe.toFixed(2), '€');`],
        ['text', 'Im nächsten Modul **„Bibliotheken und Frameworks“** erfährst du, wie fertiger Fremdcode dir viel Arbeit abnehmen kann – und wann du lieber darauf verzichtest. Vorher noch der Test zu JSON!'],
      ],
    },
  ],

  questions: [
    {
      type: 'single',
      prompt: 'Was macht `JSON.parse(text)`?',
      options: [
        ['Es wandelt einen JSON-Text in einen JavaScript-Wert (Objekt, Array …) um.', true],
        ['Es wandelt ein JavaScript-Objekt in einen JSON-Text um.', false],
        ['Es prüft nur, ob der Text lang genug ist.', false],
        ['Es schickt den Text an einen Server.', false],
      ],
      explanation: '`JSON.parse()` liest einen Text und erzeugt daraus echte JavaScript-Daten. Die Gegenrichtung (Objekt → Text) übernimmt `JSON.stringify()`. Mit dem Netzwerk hat `parse` nichts zu tun.',
      hint: 'Parsen bedeutet: einen Text verstehen und zerlegen.',
    },
    {
      type: 'single',
      prompt: 'Welcher dieser Texte ist **gültiges JSON**?',
      options: [
        ['`{titel: "Momo"}`', false],
        ['`{\'titel\': \'Momo\'}`', false],
        ['`{"titel": "Momo",}`', false],
        ['`{"titel": "Momo"}`', true],
      ],
      explanation: 'In JSON müssen Schlüssel und Strings in **doppelten** Anführungszeichen stehen, und nach dem letzten Eintrag darf kein Komma folgen. Nur die letzte Option erfüllt alle Regeln.',
    },
    {
      type: 'single',
      prompt: 'Gegeben: `const daten = JSON.parse(\'{"buecher":[{"titel":"Momo"},{"titel":"Krabat"}]}\');` Was ergibt `daten.buecher[1].titel`?',
      options: [['"Momo"', false], ['"Krabat"', true], ['undefined', false], ['Einen Fehler', false]],
      explanation: '`daten.buecher` ist ein Array mit zwei Objekten. Der Index `1` meint das **zweite** Element (Zählung beginnt bei 0), also `{"titel":"Krabat"}`. Davon ist `titel` gleich `"Krabat"`.',
      hint: 'Arrays zählen ab 0.',
    },
    {
      type: 'multiple',
      prompt: 'Was ist in JSON **nicht erlaubt**? (Mehrere Antworten möglich)',
      options: [
        ['Kommentare mit `//`', true],
        ['Ein Komma nach dem letzten Eintrag', true],
        ['Zahlen als Werte', false],
        ['Schlüssel in doppelten Anführungszeichen', false],
      ],
      explanation: 'JSON kennt keine Kommentare und erlaubt kein abschließendes Komma. Zahlen sind erlaubte Werte, und die doppelten Anführungszeichen um Schlüssel sind sogar **vorgeschrieben**.',
    },
    {
      type: 'multiple',
      prompt: 'Welche der folgenden Werte kann JSON darstellen? (Mehrere Antworten möglich)',
      options: [
        ['Arrays', true],
        ['Verschachtelte Objekte', true],
        ['Funktionen', false],
        ['`undefined`', false],
      ],
      explanation: 'JSON kennt nur Strings, Zahlen, Booleans, `null`, Arrays und Objekte (die sich verschachteln lassen). Funktionen und `undefined` gibt es in JSON nicht; `JSON.stringify()` lässt sie in Objekten deshalb weg.',
    },
    {
      type: 'open',
      prompt: 'Welche Methode wandelt ein JavaScript-Objekt in einen JSON-Text um? Gib nur den Methodennamen an.',
      accepted: [['regex', '^(json\\.)?stringify(\\(\\))?$']],
      sample: 'JSON.stringify',
      explanation: '`JSON.stringify(objekt)` erzeugt aus einem JavaScript-Wert einen JSON-String, z. B. für den `body` einer `POST`-Anfrage.',
      hint: 'Sie steckt in dem eingebauten Objekt `JSON` und bedeutet sinngemäß „in einen String verwandeln“.',
    },
    {
      type: 'open',
      prompt: 'Wofür steht die Abkürzung JSON? Gib den englischen Namen an (drei Wörter).',
      accepted: [['regex', '^javascript[- ]object[- ]notation$']],
      sample: 'JavaScript Object Notation',
      explanation: 'JSON ist die „JavaScript Object Notation“, eine Schreibweise für Daten, die an JavaScript-Objektliterale angelehnt ist, aber unabhängig von der Programmiersprache funktioniert.',
    },
    {
      type: 'code',
      prompt: 'Schreibe die Funktion `gesamtpreis(jsonText)`. Der Parameter ist ein JSON-Text mit einem Array von Büchern, z. B. `\'[{"titel":"Momo","preis":12},{"titel":"Krabat","preis":8}]\'`. Die Funktion gibt die Summe aller `preis`-Werte zurück (bei einem leeren Array `0`).',
      starter: 'function gesamtpreis(jsonText) {\n  // Dein Code hier\n\n  return 0;\n}',
      solution: 'function gesamtpreis(jsonText) {\n  const buecher = JSON.parse(jsonText);\n  let summe = 0;\n  for (const buch of buecher) {\n    summe += buch.preis;\n  }\n  return summe;\n}',
      tests: [
        { description: 'Zwei Bücher werden addiert', call: 'gesamtpreis(\'[{"titel":"Momo","preis":12},{"titel":"Krabat","preis":8}]\')', expected: 20 },
        { description: 'Ein einzelnes Buch mit Dezimalpreis', call: 'gesamtpreis(\'[{"titel":"Momo","preis":9.5}]\')', expected: 9.5 },
        { description: 'Leeres Array ergibt 0', call: 'gesamtpreis(\'[]\')', expected: 0 },
        { description: 'Drei Bücher', call: 'gesamtpreis(\'[{"preis":1},{"preis":2},{"preis":3}]\')', expected: 6 },
      ],
      explanation: 'Der Parameter ist nur ein **Text**. Erst `JSON.parse(jsonText)` macht daraus ein Array, über das du mit `for…of` laufen und die `preis`-Werte aufsummieren kannst. Startwert der Summe ist `0`, damit ein leeres Array `0` ergibt.',
      hint: 'Beginne mit `const buecher = JSON.parse(jsonText);` und addiere in einer Schleife `buch.preis`.',
    },
    {
      type: 'code',
      prompt: 'Schreibe die Funktion `istGueltigesJson(text)`. Sie gibt `true` zurück, wenn `JSON.parse(text)` den Text ohne Fehler einlesen kann, und sonst `false`. Benutze dafür `try…catch`.',
      starter: 'function istGueltigesJson(text) {\n  // Dein Code hier\n\n  return false;\n}',
      solution: 'function istGueltigesJson(text) {\n  try {\n    JSON.parse(text);\n    return true;\n  } catch (fehler) {\n    return false;\n  }\n}',
      tests: [
        { description: 'Gültiges Objekt', call: 'istGueltigesJson(\'{"titel":"Momo"}\')', expected: true },
        { description: 'Einfache Anführungszeichen sind ungültig', call: 'istGueltigesJson("{\'titel\':\'Momo\'}")', expected: false },
        { description: 'Komma am Ende ist ungültig', call: 'istGueltigesJson(\'{"titel":"Momo",}\')', expected: false },
        { description: 'Gültiges Array', call: 'istGueltigesJson(\'[1, 2, 3]\')', expected: true },
      ],
      explanation: '`JSON.parse()` wirft bei ungültigem Text einen `SyntaxError`. Im `try`-Block parst du; gelingt das, gibst du `true` zurück. Im `catch`-Block (Fehler aufgetreten) gibst du `false` zurück.',
      hint: 'Rufe `JSON.parse(text)` im `try`-Block auf und gib danach `true` zurück; im `catch`-Block `false`.',
    },
  ],
};
