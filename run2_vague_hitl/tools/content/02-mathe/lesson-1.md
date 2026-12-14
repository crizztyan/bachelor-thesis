# Rechnen mit Zahlen und Operatoren

**Rückblick:** In Einheit 6.1 hast du dem Lern-Tracker Variablen gegeben, zum Beispiel `gesamtAufgaben` und `erledigteAufgaben`. Jetzt soll er mit diesen Zahlen **rechnen**: Wie viele Aufgaben sind noch offen? Wie viel Prozent sind geschafft?

## Zahlen in JavaScript

JavaScript kennt für Zahlen einen einzigen Typ: **Number**. Ganze Zahlen (`7`) und Kommazahlen (`3.5`) werden gleich behandelt. Als Dezimaltrennzeichen dient der **Punkt**, nicht das Komma: `3.5`, nicht `3,5`.

## Die Grundrechenarten

Ein **Operator** ist ein Zeichen, das eine Rechenoperation auslöst. Die Werte, mit denen gerechnet wird, heißen **Operanden**. In `7 + 3` ist `+` der Operator, `7` und `3` sind die Operanden.

```js
console.log(7 + 3);
console.log(7 - 3);
console.log(7 * 3);
console.log(7 / 2);
console.log(7 % 3);
console.log(2 ** 3);
```

**So liest du den Code:**

1. `+` addiert, `-` subtrahiert.
2. `*` multipliziert (nicht `x`!), `/` dividiert (nicht `:`).
3. `%` ist der **Rest-Operator** (Modulo): Er liefert den Rest einer Division. 7 geteilt durch 3 ist 2, Rest 1.
4. `**` bedeutet „hoch“: `2 ** 3` ist 2 · 2 · 2.

**Ausgabe:** `10`, `4`, `21`, `3.5`, `1`, `8`.

Der Rest-Operator ist praktischer, als er zunächst klingt: Mit `zahl % 2 === 0` erkennst du gerade Zahlen, denn bei ihnen bleibt kein Rest.

## Die Reihenfolge der Rechnung

Wie in der Mathematik gilt **Punkt vor Strich**. Das nennt man **Operatorrangfolge** (oder Operatorpräzedenz). Mit Klammern bestimmst du die Reihenfolge selbst.

```js
console.log(2 + 3 * 4);
console.log((2 + 3) * 4);
```

**Ausgabe:** `14` und `20`. Im ersten Fall wird zuerst `3 * 4` gerechnet, im zweiten durch die Klammern zuerst `2 + 3`. Im Zweifel setze lieber eine Klammer zu viel als eine zu wenig. Das macht den Code auch für andere lesbar.

## Erhöhen und verringern

Zähler kommen in Programmen ständig vor, auch im Tracker: Jede abgehakte Aufgabe erhöht die Zahl der erledigten Aufgaben um 1. Dafür gibt es Kurzschreibweisen:

```js
let erledigteAufgaben = 0;
erledigteAufgaben++;
erledigteAufgaben++;
erledigteAufgaben--;
console.log(erledigteAufgaben);
```

`++` erhöht den Wert um 1 (**Inkrement**), `--` verringert ihn um 1 (**Dekrement**). Hier: 0, dann 1, dann 2, dann wieder 1. **Ausgabe:** `1`.

## Zuweisungsoperatoren

Statt `punkte = punkte + 5` kannst du kürzer schreiben `punkte += 5`:

```js
let punkte = 10;
punkte += 5;
punkte -= 3;
punkte *= 2;
punkte /= 4;
console.log(punkte);
```

**So liest du den Code:**

1. Start: 10.
2. `+= 5` → 15.
3. `-= 3` → 12.
4. `*= 2` → 24.
5. `/= 4` → 6.

**Ausgabe:** `6`.

## Anwendung im Lern-Tracker

Wie viele Aufgaben sind noch offen, und welcher Anteil ist erledigt?

```js
const gesamtAufgaben = 5;
let erledigteAufgaben = 3;

const offeneAufgaben = gesamtAufgaben - erledigteAufgaben;
const prozent = erledigteAufgaben / gesamtAufgaben * 100;

console.log(offeneAufgaben);
console.log(prozent);
```

**So liest du den Code:** Die offenen Aufgaben sind die Differenz aus allen und den erledigten. Für den Prozentwert teilst du erledigte durch alle (das ergibt 0.6) und multiplizierst mit 100.

**Ausgabe:** `2` und `60`.

## Typische Fehler

> **Komma statt Punkt:** `3,5` ist keine Kommazahl, sondern führt zu einem Fehler oder zu unerwarteten Ergebnissen. Schreibe `3.5`.

> **Klammern vergessen:** `2 + 3 * 4` ergibt 14, nicht 20. Wenn du etwas anderes meinst, setze Klammern.

> **`=` und `+=` verwechseln:** `punkte = 5` ersetzt den Wert, `punkte += 5` addiert 5 dazu.

> **Division durch null:** `5 / 0` ergibt `Infinity` (unendlich), ohne dass ein Fehler auftritt. Prüfe Werte, bevor du dividierst (mehr dazu in Einheit 6.5).

## Begriffe in Kürze

- **Operator** – Zeichen, das etwas berechnet (`+`, `-`, `*`, `/`, `%`, `**`).
- **Operand** – ein Wert, mit dem ein Operator rechnet.
- **Operatorrangfolge** – Reihenfolge, in der Operatoren abgearbeitet werden.
- **Inkrement / Dekrement** – um 1 erhöhen (`++`) bzw. verringern (`--`).
- **Zuweisungsoperator** – speichert ein Ergebnis in einer Variablen (`=`, `+=`, `-=` …).
