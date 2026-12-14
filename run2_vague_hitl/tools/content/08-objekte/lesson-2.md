# Methoden, this, Konstruktoren und Destrukturierung

**Rückblick:** Ein Objekt kann jetzt Daten enthalten: Titel, Status, Minuten. Eine Aufgabe soll aber auch **etwas tun** können, zum Beispiel sich selbst abschließen. Dafür legst du **Funktionen als Eigenschaften** ins Objekt. Außerdem lernst du, wie du viele gleichartige Objekte bequem erzeugst und wie du Werte schnell aus Objekten herausziehst.

## Methoden und `this`

Eine Funktion, die als Eigenschaft in einem Objekt steht, heißt **Methode** (das kennst du aus Einheit 6.7).

```js
const aufgabe = {
  titel: 'Mathe üben',
  erledigt: false,
  abschliessen() {
    this.erledigt = true;
  },
  beschreibung() {
    return `${this.titel} (${this.erledigt ? 'erledigt' : 'offen'})`;
  },
};

console.log(aufgabe.beschreibung());
aufgabe.abschliessen();
console.log(aufgabe.beschreibung());
```

**So liest du den Code:**

1. `abschliessen() { … }` ist die Kurzschreibweise für eine Methode.
2. **`this`** ist ein besonderes Wort. Es bedeutet: „das Objekt, **auf dem die Methode gerade aufgerufen wird**“. Bei `aufgabe.abschliessen()` steht `this` also für `aufgabe`.
3. `this.erledigt = true;` ändert deshalb die Eigenschaft `erledigt` genau dieses Objekts.
4. `this.titel` liest den Titel dieses Objekts. Dank `this` funktioniert dieselbe Methode für **jede** Aufgabe.

**Ausgabe:** `Mathe üben (offen)` und danach `Mathe üben (erledigt)`.

## Viele Objekte erzeugen: Konstruktoren

Für zehn Aufgaben möchtest du nicht zehnmal ein ganzes Objektliteral schreiben. Ein **Konstruktor** ist eine Funktion, die als **Bauplan** neue Objekte herstellt. Üblicherweise beginnt ihr Name mit einem **Großbuchstaben**. Aufgerufen wird sie mit dem Schlüsselwort **`new`**.

```js
function Aufgabe(titel, prioritaet) {
  this.titel = titel;
  this.prioritaet = prioritaet;
  this.erledigt = false;
  this.abschliessen = function () {
    this.erledigt = true;
  };
}

const a1 = new Aufgabe('Mathe üben', 'hoch');
const a2 = new Aufgabe('Text bearbeiten', 'niedrig');

a1.abschliessen();
console.log(a1.erledigt);
console.log(a2.erledigt);
console.log(a2.titel);
```

**So liest du den Code:**

1. `new Aufgabe('Mathe üben', 'hoch')` erzeugt ein **neues, leeres Objekt** und führt die Funktion `Aufgabe` damit aus. Dabei steht `this` für dieses neue Objekt.
2. Jede Zeile mit `this.xyz = …` legt eine Eigenschaft im neuen Objekt an.
3. Das fertige Objekt wird automatisch zurückgegeben. Du brauchst kein `return`.
4. `a1` und `a2` sind **voneinander unabhängig**: Nur `a1` wird abgeschlossen.

**Ausgabe:** `true`, `false` und `Text bearbeiten`.

Du kennst Konstruktoren auch schon von eingebauten Objekten, etwa `new Date()` für das aktuelle Datum.

## Destrukturierung

Oft brauchst du aus einem Objekt nur ein paar Werte. Die **Destrukturierung** (*destructuring*) holt sie mit einer einzigen Zeile heraus und legt dafür Variablen an:

```js
const aufgabe = { titel: 'Mathe üben', erledigt: false, prioritaet: 'hoch' };

const { titel, prioritaet } = aufgabe;
console.log(titel);
console.log(prioritaet);

function zeigeAufgabe({ titel, erledigt }) {
  return `${titel}: ${erledigt ? 'erledigt' : 'offen'}`;
}

console.log(zeigeAufgabe(aufgabe));
```

**So liest du den Code:**

1. `const { titel, prioritaet } = aufgabe;` legt zwei Variablen an. Die Namen in den geschweiften Klammern müssen mit den **Eigenschaftsnamen** übereinstimmen. Es ist die Kurzform für `const titel = aufgabe.titel; const prioritaet = aufgabe.prioritaet;`.
2. Du kannst das auch direkt in der **Parameterliste** einer Funktion tun: `zeigeAufgabe({ titel, erledigt })` entpackt das übergebene Objekt gleich beim Aufruf.

**Ausgabe:** `Mathe üben`, `hoch` und `Mathe üben: offen`.

## Typische Fehler

> **`this` in einer losgelösten Funktion:** Rufst du eine Methode nicht als `objekt.methode()` auf, sondern speicherst sie in einer Variablen, geht der Bezug zum Objekt verloren, und `this` zeigt nicht mehr auf das Objekt.

> **`new` vergessen:** `Aufgabe('x', 'hoch')` ohne `new` erzeugt kein Objekt und läuft nicht wie gewünscht. Konstruktoren schreibt man deshalb groß, als Erinnerung an `new`.

> **Falsche Namen bei der Destrukturierung:** `const { name } = aufgabe;` ergibt `undefined`, wenn es die Eigenschaft `name` nicht gibt.

> **Kommas in Methoden:** Zwischen Methoden und Eigenschaften im Objektliteral steht ein Komma. Nach der Methode `abschliessen() { … }` also `,`.

## Begriffe in Kürze

- **Methode** – Funktion als Eigenschaft eines Objekts.
- **`this`** – das Objekt, zu dem die gerade ausgeführte Methode gehört.
- **Konstruktor** – Funktion, die mit `new` neue Objekte erzeugt.
- **Destrukturierung** – mehrere Eigenschaften in einem Schritt in Variablen übernehmen.

## Ausblick

Mit Objekten kann der Tracker seine Daten sauber beschreiben. Als Nächstes zeigst du diese Daten auf einer echten **Webseite** an. Dafür musst du das **DOM** kennenlernen.
