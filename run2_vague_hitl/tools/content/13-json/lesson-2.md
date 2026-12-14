# JSON.parse() und JSON.stringify() anwenden

**Rückblick:** JSON ist ein Text, JavaScript-Objekte sind Datenstrukturen. Zum Umwandeln gibt es zwei Funktionen. Mit ihnen speichert der Tracker seine Aufgaben und stellt sie später wieder her.

## JSON-Text in Daten umwandeln: `JSON.parse()`

```js
const jsonText = '{"titel":"Mein Lern-Tracker","aufgaben":[{"titel":"Variablen","erledigt":true},{"titel":"Mathe","erledigt":false}]}';

const daten = JSON.parse(jsonText);

console.log(typeof jsonText);
console.log(typeof daten);
console.log(daten.titel);
console.log(daten.aufgaben[1].titel);
console.log(daten['aufgaben'].length);
```

**So liest du den Code:**

1. `jsonText` ist ein **String**, der JSON enthält. Er sieht aus wie ein Objekt, ist aber nur Text.
2. `JSON.parse(jsonText)` liest den Text und erzeugt daraus ein echtes **JavaScript-Objekt** (hier mit einem Array darin).
3. Jetzt kannst du auf die Werte zugreifen, wie du es aus Einheit 6.8 kennst: mit der **Punkt-** und **Klammerschreibweise**: `daten.titel`, `daten.aufgaben[1].titel`, `daten['aufgaben']`.

**Ausgabe:** `string`, `object`, `Mein Lern-Tracker`, `Mathe`, `2`.

Genau das macht `antwort.json()` bei `fetch()`: Es liest den Body der Antwort und ruft intern `JSON.parse` auf.

## Daten in JSON-Text umwandeln: `JSON.stringify()`

```js
const aufgaben = [
  { titel: 'Variablen', erledigt: true },
  { titel: 'Mathe', erledigt: false },
];

const text = JSON.stringify(aufgaben);
console.log(text);
console.log(typeof text);

console.log(JSON.stringify({ a: 1, b: [1, 2] }, null, 2));
```

**So liest du den Code:**

1. `JSON.stringify(aufgaben)` wandelt das Array in einen kompakten JSON-Text um.
2. Mit zwei zusätzlichen Argumenten `null, 2` erzeugst du **schön eingerückten** Text: Die `2` ist die Anzahl der Leerzeichen pro Ebene. Das ist praktisch zum Lesen, die `null` in der Mitte lassen wir hier unbeachtet.

**Ausgabe:** `[{"titel":"Variablen","erledigt":true},{"titel":"Mathe","erledigt":false}]`, `string` und danach das eingerückte Objekt in mehreren Zeilen.

Beim Umwandeln gehen Werte verloren, die JSON nicht kennt:

```js
const objekt = { a: undefined, b: function () {}, c: 5, d: new Date(0) };
console.log(JSON.stringify(objekt));
```

**Ausgabe:** `{"c":5,"d":"1970-01-01T00:00:00.000Z"}`. Eigenschaften mit `undefined` oder Funktionen verschwinden, ein Datum wird zu einem Text.

## Fehler beim Einlesen abfangen

Ist der Text kein gültiges JSON, wirft `JSON.parse()` einen Fehler. Das passiert auch bei einem einfachen Tippfehler. Fange ihn deshalb mit `try … catch` ab:

```js
try {
  JSON.parse("{'titel': 'Mathe'}");
} catch (fehler) {
  console.log(fehler.name);
}
```

**Ausgabe:** `SyntaxError`. Der Text hat einfache Anführungszeichen und ist deshalb ungültig.

## Anwendung im Lern-Tracker: speichern und laden

Der Browser bietet mit **`localStorage`** einen kleinen Speicher, der Daten auch nach dem Schließen der Seite behält. Er speichert **nur Texte**, daher brauchst du JSON:

```javascript
function speichere(aufgaben) {
  localStorage.setItem('tracker', JSON.stringify(aufgaben));
}

function lade() {
  const text = localStorage.getItem('tracker');
  return JSON.parse(text) || [];
}
```

**So liest du den Code:**

1. `speichere` wandelt die Aufgaben in Text um und legt ihn unter dem Schlüssel `'tracker'` ab.
2. `lade` holt den Text. Gab es noch nichts, liefert `getItem` den Wert `null`. `JSON.parse(null)` ergibt ebenfalls `null`.
3. `|| []` (aus Einheit 6.5) sorgt dafür, dass in diesem Fall eine leere Liste herauskommt.

Damit behält der Tracker seine Aufgaben auch nach einem Neuladen der Seite. Die Lern-App, in der du gerade arbeitest, macht übrigens dasselbe mit deinem Fortschritt.

## Typische Fehler

> **`JSON.parse` auf ein Objekt anwenden:** `JSON.parse(objekt)` macht daraus den Text `[object Object]` und scheitert. Es erwartet **Text**.

> **Vergessen, `parse` beim Laden aufzurufen:** `localStorage.getItem(…)` liefert Text. Ohne `JSON.parse` bleibt es ein String.

> **Parsing nicht abgesichert:** Wenn die Daten von außen kommen, kann der Text beschädigt sein. Verwende `try … catch`.

> **Annahme, dass alles erhalten bleibt:** Funktionen, `undefined` und andere Spezialwerte gehen bei `JSON.stringify` verloren.

## Begriffe in Kürze

- **`JSON.parse()`** – Text → Objekt/Array.
- **`JSON.stringify()`** – Objekt/Array → Text.
- **`localStorage`** – Speicher im Browser für Texte, der auch nach dem Schließen erhalten bleibt.
- **`SyntaxError`** – Fehler bei ungültigem JSON-Text.

## Ausblick

Dein Tracker kann nun Daten speichern, laden und mit Servern austauschen. In der nächsten Einheit betrachten wir, wann man fertigen Code von anderen verwendet: **Bibliotheken und Frameworks**.
