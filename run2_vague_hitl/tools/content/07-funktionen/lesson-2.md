# Gültigkeitsbereiche und Funktionsarten

**Rückblick:** Du kannst Funktionen schreiben und aufrufen. Jetzt klären wir zwei Fragen, die in jedem größeren Programm wichtig werden: Wo ist eine Variable überhaupt sichtbar? Und welche Schreibweisen für Funktionen gibt es?

## Scope: Wo ist eine Variable sichtbar?

Der **Gültigkeitsbereich** (englisch *scope*) einer Variablen bestimmt, wo im Code du sie verwenden darfst.

- **Globaler Scope:** Variablen, die **außerhalb** von Funktionen und Blöcken angelegt werden, sind überall sichtbar.
- **Funktions-Scope:** Variablen, die **innerhalb einer Funktion** angelegt werden, existieren nur dort.
- **Block-Scope:** Mit `let` und `const` angelegte Variablen gelten nur innerhalb des Blocks `{ … }`, in dem sie stehen (z. B. in einer `if`-Anweisung oder Schleife).

```js
const trackerTitel = 'Lern-Tracker';

function zeigeTitel() {
  const zusatz = ' (Version 1)';
  console.log(trackerTitel + zusatz);
}

zeigeTitel();
console.log(typeof zusatz);
```

**So liest du den Code:**

1. `trackerTitel` ist global. Die Funktion kann es lesen.
2. `zusatz` entsteht nur innerhalb der Funktion.
3. Außerhalb der Funktion kennt JavaScript `zusatz` nicht. `typeof` liefert für unbekannte Namen den Text `'undefined'`, ohne einen Fehler auszulösen. Würdest du `zusatz` direkt ausgeben, gäbe es einen *ReferenceError*.

**Ausgabe:** `Lern-Tracker (Version 1)` und `undefined`.

Auch Block-Scope gilt:

```js
if (true) {
  const innen = 'nur im Block';
  console.log(innen);
}
console.log(typeof innen);
```

**Ausgabe:** `nur im Block` und `undefined`.

> **Warum ist das gut?** Variablen mit kleinem Gültigkeitsbereich können sich nicht gegenseitig stören. Zwei Funktionen dürfen jeweils eine eigene Variable `summe` haben, ohne dass sie durcheinandergeraten. Lege Variablen deshalb immer so lokal wie möglich an.

## Benannte und anonyme Funktionen

Bisher hatten alle Funktionen einen Namen. Man kann eine Funktion auch **ohne eigenen Namen** schreiben (eine **anonyme Funktion**) und in einer Variablen speichern:

```js
function verdopple(x) {
  return x * 2;
}

const verdreifache = function (x) {
  return x * 3;
};

console.log(verdopple(4));
console.log(verdreifache(4));
```

**So liest du den Code:** `verdopple` ist eine **benannte** Funktion. Die Funktion rechts von `verdreifache =` hat keinen eigenen Namen. Sie wird aber in der Variablen `verdreifache` gespeichert und lässt sich darüber aufrufen. Beide verhalten sich beim Aufruf gleich.

**Ausgabe:** `8` und `12`.

Dass Funktionen in Variablen gespeichert werden können, ist der Schlüssel zu **Callbacks**, die du in der nächsten Lektion kennenlernst.

## Typische Fehler

> **Variable außerhalb ihres Scopes verwenden:** „… is not defined“. Die Variable wurde in einer Funktion oder einem Block angelegt und ist außerhalb unbekannt.

> **Globale Variablen überall ändern:** Das macht Programme schwer nachvollziehbar. Gib Werte lieber als Argument hinein und als `return` heraus.

> **Gleichen Namen in verschiedenen Scopes verwechseln:** Eine innere Variable mit gleichem Namen **verdeckt** die äußere. Verwende eindeutige Namen.

## Begriffe in Kürze

- **Scope (Gültigkeitsbereich)** – der Bereich, in dem eine Variable sichtbar ist.
- **Globaler Scope** – überall sichtbar.
- **Funktions-/Block-Scope** – nur in der Funktion bzw. im `{ }`-Block sichtbar.
- **Anonyme Funktion** – Funktion ohne eigenen Namen.
