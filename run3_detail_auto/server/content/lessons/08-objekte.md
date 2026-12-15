---
slug: objekte
position: 8
title: Objekte – Daten und Verhalten bündeln
summary: Du lernst, zusammengehörige Daten und Funktionen in Objekten zu bündeln, mit Punkt- und Klammerschreibweise darauf zuzugreifen, this zu verstehen und Objekte mit Konstruktoren zu erzeugen.
minutes: 40
mdn: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Object_basics
goals:
  - Du verstehst, dass in JavaScript fast alles ein Objekt ist oder sich wie eines verhält.
  - Du kannst Objekte mit der Literal-Schreibweise anlegen, mit Eigenschaften und Methoden, und Objekte und Arrays verschachteln.
  - Du kannst Eigenschaften mit der Punkt- und der Klammerschreibweise lesen und ändern.
  - Du verstehst, was this in einer Methode bedeutet.
  - Du kannst mit einer Konstruktorfunktion und new mehrere gleichartige Objekte erzeugen.
  - Du kannst Eigenschaften mit Destrukturierung in Variablen entpacken.
---

## Alles ist ein Objekt

### Wo stehen wir?

Mit Variablen, Arrays und Funktionen kannst du schon viel. Aber eine Aufgabe unserer Aufgabenliste besteht aus mehreren zusammengehörigen Informationen: Titel, Status, Dauer. Bisher müsstest du dafür drei getrennte Variablen anlegen und bei jeder Aufgabe aufpassen, dass sie zusammenbleiben. Das wird schnell unübersichtlich. Ein **Objekt** (*object*) löst das Problem: Es bündelt zusammengehörige Daten und die passenden Funktionen unter einem Namen. Das Objekt ist die Grundlage für alles, was jetzt kommt, auch für das DOM in der nächsten Einheit.

### Eine Sammlung von Eigenschaften

Ein Objekt ist wie eine Karteikarte. Auf der Karte stehen Beschriftungen und passende Werte: „Titel: Einkaufen“, „Erledigt: nein“. Eine Beschriftung samt Wert heißt **Eigenschaft** (*property*). Die Beschriftung nennt man **Schlüssel** (*key*), den Wert *value*.

### Fast alles ist ein Objekt

Du hast schon die ganze Zeit mit Objekten gearbeitet:

- Ein **Array** ist ein Objekt: Es hat die Eigenschaft `length` und Methoden wie `push()`.
- Ein **Text** verhält sich wie ein Objekt: Er hat `length` und Methoden wie `toUpperCase()`.
- **Funktionen** sind Objekte, ebenso `Math` und `console`.
- Das **Dokument** einer Webseite, das du in der nächsten Einheit kennenlernst, ist ebenfalls ein Objekt.

Zu Zahlen, Text und Wahrheitswerten gibt es einen kleinen Sonderfall. Sie sind einfache Werte und keine echten Objekte. JavaScript behandelt sie aber bei Bedarf wie Objekte, deshalb kannst du `'abc'.toUpperCase()` aufrufen. Für dich als Einsteiger gilt: Punkt-Schreibweise wie `wert.name` funktioniert fast überall.

```js run
const titel = 'Einkaufen';
const aufgaben = ['Sport', 'Lernen'];

console.log(titel.length);
console.log(aufgaben.length);
console.log(typeof aufgaben);
console.log(typeof Math);
console.log(typeof console.log);
```

Erwartete Ausgabe:

```text
9
2
object
object
function
```

Dass ein Array für `typeof` ein `'object'` ist, bestätigt: Arrays sind Objekte. Funktionen melden `'function'`, sind technisch aber auch Objekte.

## Objekte anlegen: die Literal-Schreibweise

Am einfachsten legst du ein Objekt mit geschweiften Klammern an. Das nennt man **Objektliteral** (*object literal*). Jede Eigenschaft schreibst du als `schluessel: wert`, getrennt durch Kommas.

```js run
const aufgabe = {
  titel: 'Einkaufen gehen',
  erledigt: false,
  minuten: 30,
  tags: ['haushalt', 'dringend'],
  ort: {
    name: 'Supermarkt',
    stadt: 'Bonn',
  },
  ausgeben() {
    console.log('Aufgabe: ' + aufgabe.titel);
  },
};

aufgabe.ausgeben();
```

Erwartete Ausgabe:

```text
Aufgabe: Einkaufen gehen
```

### Was steckt im Objekt?

- `titel`, `erledigt` und `minuten` sind Eigenschaften mit einfachen Werten: Text, Wahrheitswert, Zahl.
- `tags` enthält ein **Array**. Objekte können Arrays enthalten.
- `ort` enthält ein weiteres **Objekt**. Man spricht von **Verschachtelung** (*nesting*). Beliebig tief ist möglich.
- `ausgeben()` ist eine **Methode** (*method*). Das ist eine Funktion, die als Eigenschaft in einem Objekt steht. Die Kurzschreibweise `name() { … }` ist die übliche Form.

Wir verwenden `const` für das Objekt. Das Objekt als Ganzes kann dann nicht durch ein anderes ersetzt werden. Seine Eigenschaften darfst du trotzdem ändern, wie du im nächsten Abschnitt siehst.

:::info Schlüssel
Die Schlüssel sind normale Namen ohne Anführungszeichen, solange sie nur aus Buchstaben, Ziffern und `_` bestehen und nicht mit einer Ziffer beginnen. Wir benutzen weiter camelCase.
:::

## Auf Eigenschaften zugreifen

Um einen Wert zu lesen oder zu ändern, brauchst du den Namen des Objekts und den Schlüssel. Es gibt zwei Schreibweisen.

### Punktschreibweise (*dot notation*)

`objekt.schluessel` ist die einfachste und häufigste Form. Bei verschachtelten Objekten hängst du Punkte aneinander: `aufgabe.ort.stadt`.

### Klammerschreibweise (*bracket notation*)

`objekt['schluessel']` verwendet einen Text in eckigen Klammern. Das brauchst du, wenn der Schlüssel in einer **Variablen** steckt oder wenn er Sonderzeichen enthält, etwa ein Leerzeichen.

```js run
const aufgabe = {
  titel: 'Einkaufen gehen',
  erledigt: false,
  minuten: 30,
  tags: ['haushalt', 'dringend'],
  ort: { name: 'Supermarkt', stadt: 'Bonn' },
};

console.log(aufgabe.titel);
console.log(aufgabe['titel']);

const eigenschaft = 'minuten';
console.log(aufgabe[eigenschaft]);

console.log(aufgabe.ort.stadt);
console.log(aufgabe.tags[0]);

aufgabe.erledigt = true;
aufgabe.prioritaet = 'hoch';
console.log(aufgabe.erledigt, aufgabe.prioritaet);
console.log(aufgabe.beschreibung);

delete aufgabe.prioritaet;
console.log(aufgabe.prioritaet);
```

Erwartete Ausgabe:

```text
Einkaufen gehen
Einkaufen gehen
30
Bonn
haushalt
true hoch
undefined
undefined
```

Schritt für Schritt:

1. `aufgabe.titel` und `aufgabe['titel']` liefern dasselbe.
2. Bei `aufgabe[eigenschaft]` setzt JavaScript zuerst den Inhalt der Variablen ein (`'minuten'`). Das geht mit dem Punkt **nicht**: `aufgabe.eigenschaft` würde nach einer Eigenschaft namens „eigenschaft“ suchen.
3. `aufgabe.tags[0]` greift erst auf das Array und dann auf dessen erstes Element zu.
4. Mit `=` änderst du eine vorhandene Eigenschaft oder legst eine neue an (`prioritaet`).
5. Eine Eigenschaft, die es nicht gibt, ergibt `undefined`, keinen Fehler.
6. `delete` entfernt eine Eigenschaft wieder.

:::warn Zugriff auf Verschachteltes
Gibt es das Zwischenobjekt nicht, ist der Zugriff ein Fehler. `aufgabe.team.name` führt zu einem `TypeError`, wenn `aufgabe.team` den Wert `undefined` hat, denn von `undefined` kann man keine Eigenschaft lesen.
:::

Probiere aus: Gib mit `console.log(aufgabe)` das ganze Objekt aus. Füge eine eigene Eigenschaft hinzu.

## Methoden und this

Eine Methode soll meistens mit den Daten **ihres eigenen Objekts** arbeiten. In unserem ersten Beispiel stand in der Methode `aufgabe.titel`. Das funktioniert, hat aber einen Nachteil: Die Methode kennt den Namen der Variablen fest. Benennst du das Objekt um oder kopierst du die Methode in ein anderes Objekt, stimmt der Name nicht mehr.

Dafür gibt es das Schlüsselwort **`this`**. Innerhalb einer Methode bedeutet `this`: „das Objekt, über das die Methode aufgerufen wurde“.

```js run
const aufgabe = {
  titel: 'Lernen',
  erledigt: false,
  abhaken() {
    this.erledigt = true;
  },
  beschreibung() {
    return this.titel + ': ' + (this.erledigt ? 'erledigt' : 'offen');
  },
};

console.log(aufgabe.beschreibung());
aufgabe.abhaken();
console.log(aufgabe.beschreibung());

const andere = {
  titel: 'Sport',
  erledigt: false,
  beschreibung: aufgabe.beschreibung,
};
console.log(andere.beschreibung());
```

Erwartete Ausgabe:

```text
Lernen: offen
Lernen: erledigt
Sport: offen
```

Was passiert hier?

- Bei `aufgabe.abhaken()` steht links vom Punkt `aufgabe`. Deshalb ist `this` in dieser Methode das Objekt `aufgabe`. `this.erledigt = true` ändert also `aufgabe.erledigt`.
- Dieselbe Funktion `beschreibung` wird in `andere` wiederverwendet. Bei `andere.beschreibung()` ist `this` das Objekt `andere`. Deshalb erscheint „Sport“.

Die Faustregel: **`this` ist das, was vor dem Punkt beim Aufruf steht.** Der Wert von `this` wird erst beim Aufruf festgelegt, nicht beim Schreiben.

:::warn Pfeilfunktionen als Methoden
Pfeilfunktionen haben kein eigenes `this`. Schreibe Methoden in Objekten deshalb mit der normalen Schreibweise `name() { … }`, nicht als Pfeilfunktion. Auch wenn du eine Methode aus dem Objekt herausnimmst und ohne Punkt aufrufst, weiß sie nicht mehr, zu welchem Objekt sie gehört.
:::

## Konstruktoren: viele gleichartige Objekte

Ein Objektliteral beschreibt genau **ein** Objekt. Eine Aufgabenliste braucht aber viele Aufgaben, alle mit denselben Eigenschaften. Dafür schreibst du eine **Konstruktorfunktion** (*constructor function*). Sie dient als Bauplan. Mit dem Schlüsselwort **`new`** erzeugst du daraus ein neues Objekt.

```js run
function Aufgabe(titel, minuten) {
  this.titel = titel;
  this.minuten = minuten;
  this.erledigt = false;
  this.abhaken = function () {
    this.erledigt = true;
  };
}

const aufgabe1 = new Aufgabe('Einkaufen', 30);
const aufgabe2 = new Aufgabe('Sport', 45);

aufgabe1.abhaken();
console.log(aufgabe1.erledigt, aufgabe2.erledigt);
console.log(aufgabe2.titel);
```

Erwartete Ausgabe:

```text
true false
Sport
```

Schritt für Schritt:

1. Der Name der Konstruktorfunktion beginnt per Konvention mit einem **Großbuchstaben** (`Aufgabe`).
2. `new Aufgabe('Einkaufen', 30)` erzeugt ein leeres Objekt, setzt `this` auf dieses Objekt und führt die Funktion aus. Die Zeilen `this.titel = …` füllen das Objekt. Am Ende wird es automatisch zurückgegeben.
3. Jeder Aufruf mit `new` erzeugt ein **eigenes** Objekt. `aufgabe1.abhaken()` verändert nur `aufgabe1`, nicht `aufgabe2`.

:::warn Das new nicht vergessen
Ohne `new` ist `this` nicht das neue Objekt, und der Aufruf geht schief. Der Großbuchstabe am Anfang erinnert dich daran, dass eine Funktion mit `new` aufgerufen werden muss.
:::

### Kurz: die class-Schreibweise

Modernes JavaScript kennt für denselben Zweck das Schlüsselwort `class`. Es ist eine bequemere Schreibweise und nutzt dasselbe Prinzip:

```js run
class Aufgabe {
  constructor(titel, minuten) {
    this.titel = titel;
    this.minuten = minuten;
    this.erledigt = false;
  }

  abhaken() {
    this.erledigt = true;
  }
}

const aufgabe = new Aufgabe('Lesen', 20);
aufgabe.abhaken();
console.log(aufgabe.titel, aufgabe.erledigt);
```

Erwartete Ausgabe:

```text
Lesen true
```

Du erzeugst Objekte auch hier mit `new`. In diesem Kurs reicht es, wenn du die Idee verstehst. Bei Konstruktorfunktionen und Klassen siehst du dasselbe Muster: `this` verweist auf das neue Objekt.

## Destrukturierung: Eigenschaften auspacken

Oft brauchst du nur einzelne Werte eines Objekts. Statt `const titel = aufgabe.titel;` für jede Eigenschaft zu schreiben, nimmst du die **Destrukturierung** (*destructuring*). Sie packt mehrere Eigenschaften in einem Schritt in Variablen aus.

```js run
const aufgabe = { titel: 'Einkaufen', erledigt: false, minuten: 30 };

const { titel, erledigt } = aufgabe;
console.log(titel);
console.log(erledigt);

const { minuten: dauer, prioritaet = 'normal' } = aufgabe;
console.log(dauer, prioritaet);

function zeige({ titel, minuten }) {
  console.log(titel + ' (' + minuten + ' Min.)');
}
zeige(aufgabe);
```

Erwartete Ausgabe:

```text
Einkaufen
false
30 normal
Einkaufen (30 Min.)
```

Was passiert hier?

- `const { titel, erledigt } = aufgabe;` legt die Variablen `titel` und `erledigt` an. Die Namen in den geschweiften Klammern müssen mit den **Schlüsseln** übereinstimmen.
- `minuten: dauer` bedeutet: Nimm die Eigenschaft `minuten` und speichere sie in einer Variablen `dauer`.
- `prioritaet = 'normal'` setzt einen Standardwert, falls die Eigenschaft fehlt.
- Du kannst auch einen **Parameter** destrukturieren, wie bei `zeige({ titel, minuten })`. Die Funktion bekommt dann ein ganzes Objekt, nutzt aber nur zwei Werte.

Das ist besonders praktisch bei Listen von Objekten:

```js run
const aufgaben = [
  { titel: 'Einkaufen', erledigt: true },
  { titel: 'Sport', erledigt: false },
];

aufgaben.forEach(({ titel, erledigt }) => {
  console.log((erledigt ? '[x] ' : '[ ] ') + titel);
});
```

Probiere aus: Füge eine dritte Aufgabe hinzu und ergänze eine Eigenschaft `minuten`, die du ebenfalls ausgibst.

## Zusammenfassung

- Ein **Objekt** bündelt zusammengehörige Daten (**Eigenschaften**) und Funktionen (**Methoden**). In JavaScript sind fast alle Werte Objekte oder verhalten sich so (Arrays, Funktionen, Text).
- Ein **Objektliteral** schreibst du mit `{ schluessel: wert, … }`. Objekte dürfen Arrays und weitere Objekte enthalten.
- Zugriff: **Punktschreibweise** `objekt.schluessel` und **Klammerschreibweise** `objekt['schluessel']`. Die zweite brauchst du, wenn der Schlüsselname in einer Variablen steht.
- Nicht vorhandene Eigenschaften ergeben `undefined`. Mit `=` änderst oder erstellst du Eigenschaften.
- **`this`** in einer Methode ist das Objekt vor dem Punkt beim Aufruf.
- **Konstruktorfunktionen** (und `class`) sind Bauplan für viele gleichartige Objekte. Du erzeugst sie mit `new`.
- **Destrukturierung** (`const { titel } = aufgabe;`) packt Eigenschaften in Variablen aus.

### Ausblick

Die nächste Einheit führt dich ins **DOM**. Der Browser stellt jede Webseite als Baum von Objekten dar. Dein Wissen über Objekte, Eigenschaften, Methoden und Punktschreibweise brauchst du dort ständig. Damit zeigst du die Aufgabenliste auf einer echten Webseite an.
