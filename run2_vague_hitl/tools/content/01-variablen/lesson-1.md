# Variablen deklarieren und zuweisen

Eine **Variable** ist ein benannter Behälter für einen Wert. Du legst etwas hinein, gibst dem Behälter einen Namen und kannst den Inhalt später wieder auslesen oder ändern. Ohne Variablen müsstest du jeden Wert immer wieder neu hinschreiben.

**Rückblick:** In der Einführung hast du den Lern-Tracker kennengelernt und mit `console.log()` deine erste Ausgabe erzeugt. Jetzt bekommt der Tracker ein „Gedächtnis“: Er muss sich merken, wie er heißt, wie viele Aufgaben es gibt und wie viele davon schon erledigt sind. Genau dafür sind Variablen da.

## Deklarieren mit let

Mit dem Schlüsselwort `let` **deklarierst** du eine Variable. Mit `=` weist du ihr einen Wert zu (**Initialisierung**).

```js
let name = 'Anna';
let alter = 29;
console.log(name);
console.log(alter);
```

**So liest du den Code:**

1. `let name = 'Anna';` – `let` meldet an, dass eine neue Variable entsteht. `name` ist ihr Name, das Gleichheitszeichen `=` legt den Wert `'Anna'` hinein. (Das `=` bedeutet hier nicht „ist gleich“, sondern „speichere rechts stehenden Wert in der Variablen links“.)
2. `let alter = 29;` – dasselbe mit einer Zahl. Zahlen schreibst du ohne Anführungszeichen.
3. `console.log(name);` – gibt den **Inhalt** der Variablen aus, nicht das Wort „name“.

**Ausgabe:** zuerst `Anna`, dann `29`.

Du kannst auch zuerst deklarieren und später zuweisen. Eine Variable ohne Wert hat den Wert `undefined`.

```js
let ergebnis;
console.log(ergebnis);
ergebnis = 42;
console.log(ergebnis);
```

## Neu zuweisen

Bei einer mit `let` angelegten Variable darfst du den Wert jederzeit ersetzen. Das Schlüsselwort `let` schreibst du dabei **nur beim ersten Mal**.

```js
let punkte = 10;
punkte = 15;
console.log(punkte);
```

## Konstanten mit const

Mit `const` legst du eine **Konstante** an. Ihr Wert muss sofort bei der Deklaration gesetzt werden und lässt sich später **nicht neu zuweisen**.

```js
const PI = 3.14159;
console.log(PI);
PI = 3;
```

Der Versuch, `PI` neu zuzuweisen, erzeugt einen Fehler: *Assignment to constant variable*.

## let oder const?

> Faustregel: Verwende standardmäßig `const`. Nimm `let` nur, wenn sich der Wert später wirklich ändern soll.

So erkennst du beim Lesen sofort, welche Werte sich nie ändern. Das macht Programme verständlicher und verhindert versehentliche Änderungen.

## Anwendung im Lern-Tracker

Der Titel des Trackers ändert sich nie, die Zahl der erledigten Aufgaben dagegen schon. Also:

```js
const trackerTitel = 'Mein Lern-Tracker';
let erledigteAufgaben = 0;

erledigteAufgaben = 1;

console.log(trackerTitel);
console.log(erledigteAufgaben);
```

**So liest du den Code:**

1. `const trackerTitel = …` – ein fester Wert, deshalb `const`.
2. `let erledigteAufgaben = 0;` – am Anfang ist noch nichts erledigt. Der Wert wird sich ändern, deshalb `let`.
3. `erledigteAufgaben = 1;` – du hakst eine Aufgabe ab. Beachte: **ohne** `let`, denn die Variable gibt es ja schon.
4. Die beiden `console.log`-Zeilen geben den Titel und den neuen Wert aus.

**Ausgabe:** `Mein Lern-Tracker` und danach `1`.

## Typische Fehler

> **Konstante ändern:** `const x = 1; x = 2;` erzeugt den Fehler *Assignment to constant variable*. Nimm `let`, wenn sich der Wert ändern soll.

> **Variable doppelt deklarieren:** `let punkte = 1; let punkte = 2;` führt zu einem Syntaxfehler, weil der Name schon vergeben ist. Beim zweiten Mal schreibst du nur `punkte = 2;`.

> **Tippfehler im Namen:** Wer `erledigteAufgabe` statt `erledigteAufgaben` schreibt, erhält einen *ReferenceError* („… is not defined“). JavaScript kennt diesen Namen nicht.

> **Anführungszeichen um den Variablennamen:** `console.log('name')` gibt das Wort „name“ aus, `console.log(name)` den Inhalt der Variablen.

## Begriffe in Kürze

- **Variable** – ein benannter Speicherplatz für einen Wert.
- **Deklaration** – das Anlegen einer Variablen mit `let` oder `const`.
- **Zuweisung** – das Speichern eines Werts mit `=`.
- **Initialisierung** – die erste Zuweisung direkt bei der Deklaration.
- **Konstante** – eine Variable, die nach der Zuweisung nicht mehr geändert werden kann (`const`).
- **`undefined`** – der Wert einer Variablen, der noch nichts zugewiesen wurde.

## Ausblick

Als Nächstes lernst du, wie du Variablen sinnvoll benennst und welche Arten von Werten es gibt: Text, Zahlen, Wahrheitswerte, Listen und Objekte.
