# Mit Strings arbeiten: Eigenschaften und Methoden

**Rückblick:** Du kannst Texte jetzt erstellen und aus Werten zusammensetzen. Nun lernst du, bestehende Texte zu untersuchen und zu verändern. Im Tracker brauchst du das zum Beispiel, um Aufgaben zu durchsuchen oder lange Titel zu kürzen.

## Eigenschaften und Methoden

Jeder String bringt eigene „Fähigkeiten“ mit:

- Eine **Eigenschaft** ist eine Information über den Wert, zum Beispiel die Länge. Du schreibst sie ohne Klammern.
- Eine **Methode** ist eine Funktion, die zu einem Wert gehört. Du schreibst sie mit Klammern und rufst sie mit einem Punkt auf: `text.methode()`.

```js
const titel = 'Schleifen üben';
console.log(titel.length);
console.log(titel.toUpperCase());
console.log(titel.toLowerCase());
```

**So liest du den Code:** `titel.length` ist die Anzahl der Zeichen, Leerzeichen eingeschlossen (14). `toUpperCase()` liefert den Text in Großbuchstaben, `toLowerCase()` in Kleinbuchstaben.

**Ausgabe:** `14`, `SCHLEIFEN ÜBEN`, `schleifen üben`.

## Suchen

```js
const titel = 'Schleifen üben';
console.log(titel.includes('üben'));
console.log(titel.includes('Funktionen'));
console.log(titel.indexOf('üben'));
console.log(titel.indexOf('Funktionen'));
```

**So liest du den Code:**

1. `includes(…)` beantwortet die Frage „Kommt dieser Text vor?“ mit `true` oder `false`.
2. `indexOf(…)` nennt die **Position** des ersten Treffers. Gezählt wird ab **0**: Das erste Zeichen hat die Position 0. „üben“ beginnt beim Zeichen mit der Nummer 10.
3. Wird nichts gefunden, liefert `indexOf()` den Wert `-1`.

**Ausgabe:** `true`, `false`, `10`, `-1`.

Damit lässt sich eine **Suche** bauen, die Groß- und Kleinschreibung ignoriert, indem du beide Texte zuerst kleinschreibst:

```js
const titel = 'Schleifen üben';
const suche = 'SCHLEIFEN';
console.log(titel.toLowerCase().includes(suche.toLowerCase()));
```

Hier werden zwei Methoden hintereinander aufgerufen („Methodenverkettung“): Erst wird der Titel kleingeschrieben, auf dem Ergebnis wird dann `includes` aufgerufen. **Ausgabe:** `true`.

## Teile herausschneiden und ersetzen

```js
const titel = 'Schleifen üben';
console.log(titel.slice(0, 9));
console.log(titel.slice(10));
console.log(titel.replace('üben', 'wiederholen'));
console.log((42).toString() + '!');
```

**So liest du den Code:**

1. `slice(0, 9)` schneidet von Position 0 bis **vor** Position 9 aus, das Ende ist nicht enthalten. Ergebnis: `Schleifen`.
2. `slice(10)` schneidet ab Position 10 bis zum Ende. Ergebnis: `üben`.
3. `replace('üben', 'wiederholen')` ersetzt den **ersten** Treffer durch den neuen Text.
4. `toString()` wandelt einen Wert in Text um. Hier wird aus der Zahl 42 der Text `'42'`, an den `'!'` angehängt wird.

**Ausgabe:** `Schleifen`, `üben`, `Schleifen wiederholen`, `42!`.

## Strings sind unveränderlich

Eine Methode verändert den ursprünglichen Text **nie**. Sie liefert immer einen **neuen** Text zurück. Willst du ihn behalten, musst du ihn speichern:

```js
let wort = 'tracker';
wort.toUpperCase();
console.log(wort);
wort = wort.toUpperCase();
console.log(wort);
```

**Ausgabe:** erst `tracker` (die erste Zeile hat das Ergebnis nirgends gespeichert), dann `TRACKER`.

## Typische Fehler

> **Klammern bei Methoden vergessen:** `titel.toUpperCase` (ohne `()`) ruft die Methode nicht auf, sondern liefert die Funktion selbst.

> **Klammern bei `length` setzen:** `titel.length()` führt zu einem Fehler, denn `length` ist eine Eigenschaft, keine Methode.

> **Ergebnis nicht speichern:** `wort.toUpperCase();` allein ändert nichts. Weise das Ergebnis einer Variablen zu oder gib es aus.

> **Position mit 1 beginnen:** Die Zählung startet bei 0. `slice(1)` überspringt deshalb das erste Zeichen.

> **`replace` ersetzt nur einmal:** `'aaa'.replace('a', 'b')` ergibt `'baa'`.

## Begriffe in Kürze

- **Eigenschaft** – Information über einen Wert, z. B. `length`.
- **Methode** – Funktion, die zu einem Wert gehört, z. B. `toUpperCase()`.
- **Index / Position** – Nummer eines Zeichens, beginnend bei 0.
- **unveränderlich (immutable)** – ein Wert ändert sich nicht, Methoden liefern Kopien.

## Ausblick

Der Tracker kann jetzt Meldungen bauen und Titel durchsuchen. Aber er kennt immer nur **eine** Aufgabe. In der nächsten Einheit, **Arrays**, lernst du, eine ganze Liste von Aufgaben zu speichern.
