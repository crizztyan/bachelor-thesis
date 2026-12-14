# Objekte: Dinge mit mehreren Eigenschaften beschreiben

**Rückblick:** Im Tracker besteht eine Aufgabe bisher nur aus einem Titel (einem Text) in einer Liste. Eine echte Aufgabe hat aber mehr: einen Titel, einen Status (erledigt oder offen), eine Priorität und vielleicht die gelernten Minuten. Diese Werte gehören zusammen. Dafür gibt es **Objekte**.

## Was ist ein Objekt?

Ein **Objekt** fasst mehrere zusammengehörige Werte unter einem Namen zusammen. Jeder Wert hat einen eigenen **Namen** (den Schlüssel). Schlüssel und Wert zusammen heißen **Eigenschaft** (*property*). Objekte schreibst du in geschweiften Klammern (das nennt man **Objektliteral**).

```js
const aufgabe = {
  titel: 'Variablen verstehen',
  erledigt: false,
  prioritaet: 'hoch',
  minuten: 25,
};

console.log(aufgabe);
```

**So liest du den Code:**

1. Die Eigenschaften stehen zwischen `{` und `}`, durch Kommas getrennt.
2. Jede Eigenschaft hat die Form `schlüssel: wert`. Hier sind die Werte ein Text, ein Wahrheitswert, ein Text und eine Zahl. Du darfst also verschiedene Typen mischen.

**Ausgabe:** `{ titel: 'Variablen verstehen', erledigt: false, prioritaet: 'hoch', minuten: 25 }`.

Du siehst: Eine Aufgabe ist jetzt **ein** Ding, das du wie eine einzelne Variable herumreichen kannst.

> In JavaScript sind fast alle Dinge Objekte: auch Listen, Funktionen und sogar Texte verhalten sich wie Objekte (denk an `text.length` und `text.toUpperCase()`). Du hast also schon die ganze Zeit mit Objekten gearbeitet.

## Auf Eigenschaften zugreifen und sie ändern

Es gibt zwei Schreibweisen: die **Punktschreibweise** und die **Klammerschreibweise**.

```js
const aufgabe = { titel: 'Variablen verstehen', erledigt: false, minuten: 25 };

console.log(aufgabe.titel);
console.log(aufgabe['minuten']);

aufgabe.erledigt = true;
aufgabe.notiz = 'Gut gelaufen';

const eigenschaft = 'titel';
console.log(aufgabe[eigenschaft]);
console.log(aufgabe);
```

**So liest du den Code:**

1. `aufgabe.titel` – Punkt plus Name. Das ist die übliche, kürzere Variante.
2. `aufgabe['minuten']` – der Name steht als **Text** in eckigen Klammern. Das Ergebnis ist dasselbe.
3. `aufgabe.erledigt = true;` – ändert den Wert einer bestehenden Eigenschaft.
4. `aufgabe.notiz = '…'` – gibt es die Eigenschaft noch nicht, wird sie **neu angelegt**.
5. `aufgabe[eigenschaft]` – mit eckigen Klammern kannst du eine **Variable** als Name verwenden. Hier steht in `eigenschaft` der Text `'titel'`, also wird `aufgabe.titel` gelesen. Das geht mit dem Punkt nicht: `aufgabe.eigenschaft` würde nach einer Eigenschaft namens „eigenschaft“ suchen.

**Ausgabe:** `Variablen verstehen`, `25`, `Variablen verstehen` und das Objekt mit `erledigt: true` und der neuen `notiz`.

Wie bei Arrays gilt: Ein mit `const` angelegtes Objekt darf seine Eigenschaften ändern. Es lässt sich nur nicht durch ein anderes Objekt **ersetzen**.

## Verschachtelte Objekte und Arrays

Objekte können andere Objekte und Arrays enthalten. So bauen wir den **gesamten Tracker** als ein Objekt:

```js
const tracker = {
  titel: 'Mein Lern-Tracker',
  aufgaben: [
    { titel: 'Variablen verstehen', erledigt: true },
    { titel: 'Schleifen üben', erledigt: false },
    { titel: 'Funktionen schreiben', erledigt: false },
  ],
};

console.log(tracker.aufgaben.length);
console.log(tracker.aufgaben[1].titel);

const offene = tracker.aufgaben.filter((a) => !a.erledigt);
console.log(offene.length);
```

**So liest du den Code:**

1. `tracker.aufgaben` ist ein **Array**, dessen Elemente selbst **Objekte** sind.
2. `tracker.aufgaben[1].titel` liest man von links nach rechts: im Tracker die Aufgaben, davon das Element mit Index 1 (die zweite), davon der Titel.
3. Mit `filter` aus Einheit 6.4 wählst du alle Aufgaben aus, bei denen `erledigt` nicht (`!`) `true` ist.

**Ausgabe:** `3`, `Schleifen üben`, `2`.

## Typische Fehler

> **Punkt statt Klammern bei Variablen:** `aufgabe.eigenschaft` sucht nach einer Eigenschaft mit dem Namen „eigenschaft“. Willst du den Inhalt einer Variablen als Namen verwenden, schreibe `aufgabe[eigenschaft]`.

> **Tippfehler im Namen:** `aufgabe.Titel` (großes T) ist `undefined`, denn es gibt nur `titel`.

> **Auf Eigenschaft von `undefined` zugreifen:** `tracker.aufgaben[5].titel` bricht mit „Cannot read properties of undefined“ ab, weil es Aufgabe 5 nicht gibt.

> **Komma vergessen:** Zwischen den Eigenschaften muss ein Komma stehen. Ein fehlendes Komma führt zu einem Syntaxfehler.

## Begriffe in Kürze

- **Objekt** – Sammlung benannter Werte.
- **Eigenschaft (Property)** – ein Paar aus Schlüssel und Wert.
- **Objektliteral** – Objekt, das direkt mit `{ … }` im Code geschrieben wird.
- **Punktschreibweise** – `objekt.eigenschaft`.
- **Klammerschreibweise** – `objekt['eigenschaft']` bzw. `objekt[variable]`.
- **Verschachtelung** – Objekte oder Arrays innerhalb von Objekten.
