---
slug: json
position: 13
title: JSON – Daten als Text austauschen
summary: JSON ist das Textformat, in dem Webseiten und Server Daten austauschen. Du lernst, JSON zu lesen, mit JSON.parse() und JSON.stringify() umzuwandeln und Fehler abzufangen.
minutes: 30
mdn: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON
goals:
  - Du kannst erklären, was JSON ist und wie es mit der Objekt-Schreibweise von JavaScript zusammenhängt.
  - Du kennst die Syntaxregeln von JSON und erkennst ungültiges JSON.
  - Du kannst JSON mit response.json() vom Server laden und auf Werte mit Punkt- und Klammer-Schreibweise zugreifen.
  - Du kannst Objekte mit JSON.stringify() in Text und Text mit JSON.parse() zurück in Objekte umwandeln.
  - Du kannst Fehler beim Parsen mit try…catch abfangen.
---

## Was ist JSON?

### Wo stehen wir?

In der letzten Einheit hast du mit `fetch()` Aufgaben vom Übungsserver geladen. Dabei bist du schon auf JSON gestoßen: Du hast `response.json()` aufgerufen und dann ganz normal mit den Daten gearbeitet. Wie das funktioniert, schauen wir uns jetzt genauer an. Außerdem baust du auf deinem Wissen über **Objekte** (Einheit 8) und **Arrays** (Einheit 4) auf, denn JSON sieht fast genauso aus.

Unsere Aufgabenliste soll am Ende auch Daten speichern und wieder einlesen können. Dafür brauchen wir genau dieses Format.

### Ein Textformat für Daten

JSON steht für **JavaScript Object Notation** (auf Deutsch etwa „JavaScript-Objekt-Schreibweise“). Es ist ein **Textformat**, mit dem man Daten beschreibt. Die Schreibweise ist von JavaScript-Objekten abgeschaut, aber JSON ist unabhängig von JavaScript: Fast jede Programmiersprache kann JSON lesen und schreiben. Deshalb ist es das Standardformat, um Daten zwischen Server und Webseite auszutauschen.

So sieht eine Aufgabe als JSON aus:

```text
{
  "id": 1,
  "titel": "JSON lernen",
  "erledigt": false,
  "tags": ["lernen", "javascript"]
}
```

### JSON-Text und JavaScript-Objekt sind nicht dasselbe

Das ist der wichtigste Gedanke dieser Einheit:

- Ein **JavaScript-Objekt** ist ein Ding im Arbeitsspeicher deines Programms. Du kannst `aufgabe.titel` darauf aufrufen.
- **JSON** ist nur **Text** (ein *String*). Ein Text hat keine Eigenschaften, mit denen du arbeiten kannst. Du musst ihn zuerst in ein Objekt **umwandeln**.

Das Wort „String“ kennst du aus Einheit 3. Ein JSON-Text ist also ein String, der zufällig wie ein Objekt aussieht. Probiere es aus:

```js run
const jsonText = '{"titel": "JSON lernen", "erledigt": false}';
const aufgabe = { titel: 'JSON lernen', erledigt: false };

console.log(typeof jsonText);
console.log(typeof aufgabe);
console.log(jsonText.titel);
console.log(aufgabe.titel);
```

```text
string
object
undefined
JSON lernen
```

Der Text hat keine Eigenschaft `titel`, deshalb ergibt `jsonText.titel` den Wert `undefined`. Das Objekt hat sie dagegen. Gleich lernst du die beiden Werkzeuge kennen, die zwischen Text und Objekt übersetzen.

:::info JSON kann auch Arrays enthalten
Ein JSON-Text muss kein Objekt sein. Er kann auch ein **Array** sein, zum Beispiel `[1, 2, 3]` oder eine ganze Liste von Aufgaben: `[ { … }, { … } ]`. Genau so liefert dir der Übungsserver die Aufgabenliste.
:::

## Die Regeln der JSON-Syntax

JSON sieht aus wie ein JavaScript-Objekt, ist aber **strenger**. Das macht es für Computer leichter lesbar. Wer die Regeln nicht einhält, bekommt beim Einlesen einen Fehler.

| Regel | Richtig | Falsch |
| --- | --- | --- |
| Schlüssel stehen in **doppelten** Anführungszeichen | `{"titel": "x"}` | `{titel: "x"}` |
| Texte stehen in **doppelten** Anführungszeichen | `"hallo"` | `'hallo'` |
| Kein Komma nach dem letzten Element | `[1, 2]` | `[1, 2,]` |
| Keine Kommentare | `{"a": 1}` | `{"a": 1 // Kommentar}` |
| Keine Funktionen und kein `undefined` | `{"a": null}` | `{"a": undefined}` |

### Erlaubte Werte

In JSON darfst du nur diese Werte verwenden:

- **Texte** in doppelten Anführungszeichen: `"Hallo"`
- **Zahlen**: `42` oder `3.14`
- **Wahrheitswerte**: `true` und `false`
- **null**: der „leere“ Wert
- **Arrays**: `[1, "zwei", true]`
- **Objekte**: `{"schluessel": "wert"}`

Arrays und Objekte dürfen ineinander verschachtelt sein, so tief du möchtest. Das ist alles. Es gibt zum Beispiel keine Funktionen, keine Datumswerte und kein `undefined`.

### Ein Fehler, den du kennen solltest

Der häufigste Fehler am Anfang: Du schreibst JSON mit einfachen Anführungszeichen oder mit einem Komma am Ende, weil es in JavaScript erlaubt ist. Das folgende Beispiel enthält **absichtlich** einen solchen Fehler. Führe es aus und lies die Fehlermeldung. Die genaue Formulierung unterscheidet sich je nach Browser, aber sie enthält immer das Wort `SyntaxError` oder `JSON`.

```js run error
// Fehler: Schlüssel und Text in einfachen Anführungszeichen
const text = "{'titel': 'JSON lernen'}";
const aufgabe = JSON.parse(text);
console.log(aufgabe.titel);
```

Probiere aus: Ändere die erste Zeile in `const text = '{"titel": "JSON lernen"}';`. Jetzt steht der JSON-Text in einfachen Anführungszeichen (das ist der JavaScript-String) und im JSON selbst stehen doppelte. Dann läuft der Code. Was `JSON.parse()` genau macht, lernst du in einem späteren Abschnitt.

:::tip Merke dir
Im Zweifel gilt: **Alles in doppelte Anführungszeichen, nichts am Ende nachschieben, keine Kommentare.**
:::

## JSON vom Server laden

Die häufigste Art, JSON zu bekommen, ist eine Anfrage an einen Server. Du kennst `fetch()` aus der letzten Einheit. Die Antwort (*Response*) enthält den JSON-Text im **Body**. Die Methode `response.json()` liest diesen Text und wandelt ihn **direkt in ein JavaScript-Objekt oder -Array** um. Weil das Lesen Zeit kostet, gibt `response.json()` ein **Promise** zurück, auf das du mit `await` wartest.

```js run
const antwort = await fetch('/api/demo/todos/2');
const aufgabe = await antwort.json();

console.log(typeof aufgabe);
console.log(aufgabe);
console.log('Titel:', aufgabe.titel);
console.log('Titel (richtig):', aufgabe.title);
```

Was passiert hier Schritt für Schritt?

1. `fetch('/api/demo/todos/2')` fragt den Übungsserver nach der Aufgabe mit der Nummer 2.
2. `await antwort.json()` liest den JSON-Text der Antwort und macht ein Objekt daraus. Erst jetzt hast du ein Objekt vor dir.
3. `aufgabe.titel` ergibt `undefined`, denn der Server nennt die Eigenschaft `title` (englisch). Die Namen der Eigenschaften bestimmt immer der, der die Daten liefert.

:::warn Stolperfalle: Eigenschaften genau so schreiben wie im JSON
Schreibweise und Groß-/Kleinschreibung müssen exakt stimmen. Wenn dein Code `undefined` liefert, schau mit `console.log(aufgabe)` nach, wie die Eigenschaft wirklich heißt.
:::

### Ein ganzes Array laden

Liefert der Server eine Liste, ist das Ergebnis von `response.json()` ein Array. Darauf kannst du alles anwenden, was du aus Einheit 4 und 6 kennst: `length`, `filter()`, `map()` und Schleifen.

```js run
const antwort = await fetch('/api/demo/todos');
const aufgaben = await antwort.json();

console.log('Anzahl:', aufgaben.length);

const offene = aufgaben.filter((aufgabe) => !aufgabe.done);
console.log('Noch offen:', offene.length);

for (const aufgabe of offene) {
  console.log('-', aufgabe.title);
}
```

Probiere aus: Ändere den Code so, dass nur die **erledigten** Aufgaben ausgegeben werden. Oder lade mit `/api/demo/todos?userId=1` nur die Aufgaben der ersten Person.

## Auf Werte in JSON-Daten zugreifen

Nach `response.json()` (oder `JSON.parse()`) hast du ganz normale JavaScript-Objekte und -Arrays. Du greifst genau so auf sie zu wie in Einheit 8 und Einheit 4:

- **Punkt-Schreibweise** (*dot notation*): `aufgabe.titel`. Der Name der Eigenschaft steht fest im Code.
- **Klammer-Schreibweise** (*bracket notation*): `aufgabe['titel']`. Zwischen den Klammern steht ein Text. Das kann auch eine Variable sein.
- **Index** bei Arrays: `aufgaben[0]` ist das erste Element. Gezählt wird ab 0.

Bei verschachtelten Daten hängst du die Zugriffe einfach aneinander. Hier ein Beispiel mit einer Aufgabenliste, die in einem Objekt steckt:

```js run
const daten = {
  liste: 'Lernen',
  besitzer: { name: 'Anna', stadt: 'Berlin' },
  aufgaben: [
    { titel: 'JSON lesen', erledigt: true },
    { titel: 'JSON schreiben', erledigt: false },
  ],
};

console.log(daten.liste);
console.log(daten.besitzer.name);
console.log(daten.aufgaben[1].titel);
console.log(daten['aufgaben'][0]['erledigt']);

const eigenschaft = 'stadt';
console.log(daten.besitzer[eigenschaft]);
```

```text
Lernen
Anna
JSON schreiben
true
Berlin
```

Lies `daten.aufgaben[1].titel` von links nach rechts: „In `daten` die Eigenschaft `aufgaben` (ein Array), davon das Element mit Index 1 (das zweite), und davon die Eigenschaft `titel`.“

Die Klammer-Schreibweise brauchst du immer dann, wenn der Name der Eigenschaft erst zur Laufzeit feststeht (wie `eigenschaft` oben) oder wenn er Zeichen enthält, die in einem Variablennamen nicht erlaubt sind, zum Beispiel `daten['erledigt am']`.

Probiere aus: Greife auf den Namen des Besitzers per Klammer-Schreibweise zu und gib die Titel aller Aufgaben mit einer `for…of`-Schleife aus.

## JSON.stringify(): vom Objekt zum Text

Jetzt der umgekehrte Weg. Wenn du Daten **speichern oder an einen Server schicken** willst, musst du aus deinem Objekt einen Text machen. Das erledigt `JSON.stringify()` (*to stringify* = „in einen String umwandeln“). Du brauchst sie zum Beispiel, wenn du mit `fetch()` per `POST` neue Daten an einen Server schickst.

```js run
const aufgabe = { id: 3, titel: 'JSON lernen', erledigt: false, tags: ['lernen', 'js'] };

const text = JSON.stringify(aufgabe);

console.log(text);
console.log(typeof text);
console.log(text.length);
```

```text
{"id":3,"titel":"JSON lernen","erledigt":false,"tags":["lernen","js"]}
string
70
```

Der Text ist ein ganz normaler String. Das Original-Objekt `aufgabe` bleibt dabei unverändert.

### Schön formatiert ausgeben

Der Text oben ist kompakt, aber schwer zu lesen. Mit zwei zusätzlichen Argumenten bekommst du eine übersichtliche Ausgabe mit Einrückungen. Das zweite Argument brauchst du nicht (hier `null`), das dritte gibt die Anzahl der Leerzeichen für die Einrückung an:

```js run
const aufgabe = { id: 3, titel: 'JSON lernen', erledigt: false, tags: ['lernen', 'js'] };

console.log(JSON.stringify(aufgabe, null, 2));
```

Das ist beim Entwickeln sehr praktisch, wenn du ein Objekt in der Ausgabe genau ansehen willst.

### Was nicht in JSON passt, geht verloren

Da JSON nur Texte, Zahlen, Wahrheitswerte, `null`, Arrays und Objekte kennt, werden andere Werte beim Umwandeln **weggelassen**:

```js run
const aufgabe = {
  titel: 'JSON lernen',
  notiz: undefined,
  zeigeTitel() {
    return this.titel;
  },
  erledigt: false,
};

console.log(JSON.stringify(aufgabe));
console.log(JSON.stringify([1, undefined, 3]));
```

```text
{"titel":"JSON lernen","erledigt":false}
[1,null,3]
```

Eigenschaften mit einer Funktion oder `undefined` fehlen im Ergebnis. In einem Array wird `undefined` zu `null`, damit die Positionen erhalten bleiben. Merke dir: Beim Speichern als JSON gehen **Methoden verloren**, nur die reinen Daten bleiben übrig.

## JSON.parse(): vom Text zum Objekt

`JSON.parse()` (*to parse* = „zerlegen und auswerten“) macht aus einem JSON-Text wieder ein JavaScript-Objekt oder -Array. Es ist das Gegenstück zu `JSON.stringify()`. Intern verwendet `response.json()` dasselbe Prinzip.

```js run
const text = '{"id": 3, "titel": "JSON lernen", "erledigt": false}';

const aufgabe = JSON.parse(text);

console.log(aufgabe.titel);
console.log(aufgabe.erledigt === false);
console.log(typeof aufgabe);

const zahlen = JSON.parse('[10, 20, 30]');
console.log(zahlen[1]);
```

```text
JSON lernen
true
object
20
```

### Hin und zurück

Beide Methoden zusammen ermöglichen es, Daten zu speichern und später wieder zu laden. Der Browser kann kleine Textmengen dauerhaft ablegen (mit `localStorage`, das dort nur Text speichert). Das funktioniert in den Beispielen dieses Kurses nicht, deshalb tun wir hier so, als wäre die Variable `gespeichert` der Speicher:

```js run
const aufgaben = [
  { titel: 'JSON lesen', erledigt: true },
  { titel: 'JSON schreiben', erledigt: false },
];

// Speichern: Array → Text
const gespeichert = JSON.stringify(aufgaben);
console.log('Gespeichert:', gespeichert);

// Später laden: Text → Array
const geladen = JSON.parse(gespeichert);
geladen.push({ titel: 'Quiz machen', erledigt: false });

console.log('Geladen:', geladen.length, 'Aufgaben');
console.log('Original:', aufgaben.length, 'Aufgaben');
```

Beachte: `geladen` ist eine **unabhängige Kopie**. Änderungen daran verändern `aufgaben` nicht.

### Fehler beim Parsen abfangen

Der Text, den du bekommst, ist nicht immer gültiges JSON: Eine Datei kann kaputt sein, eine Serverantwort kann etwas anderes enthalten, oder ein Mensch hat Text eingegeben. In diesem Fall wirft `JSON.parse()` einen Fehler (`SyntaxError`). Mit `try…catch`, das du aus Einheit 11 kennst, verhinderst du, dass dein Programm abbricht:

```js run
function aufgabeLesen(text) {
  try {
    return JSON.parse(text);
  } catch (fehler) {
    console.log('Ungültiges JSON:', fehler.name);
    return null;
  }
}

console.log(aufgabeLesen('{"titel": "Quiz"}'));
console.log(aufgabeLesen('{titel: Quiz}'));
console.log(aufgabeLesen('{"titel": "Quiz",}'));
```

```text
{ titel: 'Quiz' }
Ungültiges JSON: SyntaxError
null
Ungültiges JSON: SyntaxError
null
```

Die Funktion gibt bei einem Fehler `null` zurück. Der aufrufende Code kann dann prüfen, ob er Daten bekommen hat oder nicht.

:::tip Probiere aus
Füge einen weiteren Aufruf mit einem leeren Text `''` hinzu. Auch ein leerer Text ist kein gültiges JSON. Was ergibt `aufgabeLesen('null')`? Warum ist das gültiges JSON?
:::

## Zusammenfassung

- **JSON** ist ein **Textformat** für Daten. Es sieht aus wie ein JavaScript-Objekt, ist aber nur ein String.
- JSON kann **Objekte** und **Arrays** enthalten, außerdem Texte, Zahlen, `true`, `false` und `null`.
- Regeln: Schlüssel und Texte in **doppelten** Anführungszeichen, **kein** Komma am Ende, **keine** Kommentare, **keine** Funktionen und kein `undefined`.
- `response.json()` liest die Antwort eines Servers und gibt ein Promise zurück, das ein Objekt oder Array liefert.
- Auf Werte greifst du mit der **Punkt-Schreibweise** (`aufgabe.titel`), der **Klammer-Schreibweise** (`aufgabe['titel']`) und mit Indizes (`liste[0]`) zu.
- `JSON.stringify(objekt)` macht aus einem Objekt Text, `JSON.parse(text)` macht aus Text ein Objekt. Mit `JSON.stringify(objekt, null, 2)` wird die Ausgabe eingerückt.
- Ungültiger Text führt bei `JSON.parse()` zu einem `SyntaxError`. Fange ihn mit `try…catch` ab.

### Ausblick

In der nächsten Einheit geht es um **Bibliotheken und Frameworks**: fertigen Code, den andere geschrieben haben und den du in deine Projekte einbinden kannst. Du erfährst, wann sich das lohnt, worin sich Bibliotheken und Frameworks unterscheiden und warum du nicht immer eines brauchst.
