# Arrays: Listen von Werten

**Rückblick:** Der Tracker kann rechnen (6.2) und Meldungen formulieren (6.3). Aber er kennt immer nur einen einzelnen Aufgabentitel. Ein echter Tracker verwaltet viele Aufgaben. Mit Variablen allein würde das so aussehen:

```js
const aufgabe1 = 'Variablen verstehen';
const aufgabe2 = 'Mathe üben';
const aufgabe3 = 'Text bearbeiten';
```

Das wird schnell lästig: Für 50 Aufgaben bräuchtest du 50 Variablen. Außerdem ließe sich nicht „einfach alle Aufgaben durchgehen“. Die Lösung ist ein **Array**.

## Was ist ein Array?

Ein Array ist eine **geordnete Liste von Werten** in einer einzigen Variablen. Du schreibst die Werte in eckigen Klammern, durch Kommas getrennt. Jeder Wert in der Liste heißt **Element**.

```js
const aufgaben = ['Variablen verstehen', 'Mathe üben', 'Text bearbeiten'];
console.log(aufgaben);
```

**Ausgabe:** die Liste mit ihren drei Texten.

## Auf Elemente zugreifen

Jedes Element hat eine Nummer, den **Index**. Der Index beginnt bei **0**, nicht bei 1. Das erste Element hat also den Index 0, das zweite den Index 1 und so weiter. Mit eckigen Klammern greifst du darauf zu.

```js
const aufgaben = ['Variablen verstehen', 'Mathe üben', 'Text bearbeiten'];
console.log(aufgaben[0]);
console.log(aufgaben[2]);
console.log(aufgaben.length);
console.log(aufgaben[aufgaben.length - 1]);
console.log(aufgaben[10]);
```

**So liest du den Code:**

1. `aufgaben[0]` ist das erste Element.
2. `aufgaben[2]` ist das dritte Element.
3. `aufgaben.length` ist die **Anzahl** der Elemente (3). Die Eigenschaft `length` kennst du schon von Strings.
4. Das letzte Element hat immer den Index `length - 1`. Das funktioniert bei jeder Listenlänge.
5. `aufgaben[10]` gibt es nicht. JavaScript meldet dafür keinen Fehler, sondern den Wert `undefined`.

**Ausgabe:** `Variablen verstehen`, `Text bearbeiten`, `3`, `Text bearbeiten`, `undefined`.

## Elemente ändern und suchen

Du ersetzt ein Element, indem du ihm einen neuen Wert zuweist:

```js
const aufgaben = ['Variablen verstehen', 'Mathe üben', 'Text bearbeiten'];
aufgaben[1] = 'Mathe wiederholen';
console.log(aufgaben);
console.log(aufgaben.indexOf('Text bearbeiten'));
console.log(aufgaben.indexOf('Kochen'));
```

**So liest du den Code:** Das zweite Element (Index 1) wird ersetzt. `indexOf()` kennst du von Strings: Es liefert den Index des gesuchten Elements oder `-1`, falls es nicht in der Liste steht.

**Ausgabe:** die Liste mit „Mathe wiederholen“, dann `2` und `-1`.

## Moment: Das war `const`?

Das hat dich vielleicht überrascht: Die Variable `aufgaben` ist mit `const` angelegt, und trotzdem konnten wir ein Element ändern. Das ist kein Widerspruch. `const` verbietet nur, **der Variablen eine neue Liste zuzuweisen** (`aufgaben = [...]`). Der **Inhalt** der Liste darf sich ändern. Für Listen, die im Tracker wachsen und schrumpfen, ist `const` deshalb genau richtig.

## Typische Fehler

> **Bei 1 anfangen zu zählen:** `aufgaben[1]` ist das **zweite** Element. Das erste ist `aufgaben[0]`.

> **Letztes Element falsch bestimmen:** `aufgaben[aufgaben.length]` ist `undefined`. Der letzte Index ist `length - 1`.

> **Runde statt eckige Klammern:** `aufgaben(0)` ist falsch. Es heißt `aufgaben[0]`.

> **`undefined` übersehen:** Greifst du auf einen nicht vorhandenen Index zu, kommt kein Fehler. Ein späterer Fehler wie „Cannot read properties of undefined“ zeigt dann das eigentliche Problem.

## Begriffe in Kürze

- **Array** – geordnete Liste von Werten.
- **Element** – ein einzelner Wert in einem Array.
- **Index** – Position eines Elements, beginnend bei 0.
- **`length`** – Anzahl der Elemente.
- **`indexOf()`** – liefert die Position eines Werts oder `-1`.
