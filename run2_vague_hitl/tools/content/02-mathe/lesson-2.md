# Zahlen und Text, Vergleiche und das Math-Objekt

**Rückblick:** Du kannst jetzt rechnen und den Fortschritt in Prozent bestimmen. In dieser Lektion klären wir drei Dinge: Was passiert, wenn Zahlen als Text vorliegen? Wie vergleichst du Werte? Und wie rundest du Ergebnisse?

## Wenn Zahlen keine Zahlen sind

Eine Zahl in Anführungszeichen ist ein **String** (Text), keine Zahl. Das ist besonders wichtig, weil Werte aus Eingabefeldern auf Webseiten **immer als Text** ankommen, auch wenn jemand `5` eintippt.

```js
console.log(5 + 3);
console.log('5' + '3');
console.log('5' + 3);
console.log('5' * 3);
```

**So liest du den Code:**

1. `5 + 3` – zwei Zahlen werden addiert.
2. `'5' + '3'` – zwei Texte werden **aneinandergehängt**.
3. `'5' + 3` – sobald ein Operand ein Text ist, macht `+` daraus eine Verkettung.
4. `'5' * 3` – für `*` gibt es keine Textbedeutung, deshalb wandelt JavaScript den Text selbst in eine Zahl um.

**Ausgabe:** `8`, `53`, `53`, `15`.

Dass JavaScript Typen manchmal von selbst umwandelt, ist praktisch, aber tückisch. Verlasse dich nicht darauf, sondern wandle bewusst um.

## Text in Zahlen umwandeln

Die Funktion `Number()` wandelt einen Text in eine Zahl um. Passt der Text nicht, ist das Ergebnis `NaN` („Not a Number“, also „keine Zahl“).

```js
const eingabe = '42';
console.log(Number(eingabe) + 8);
console.log(Number('abc'));
console.log(typeof Number('7'));
```

**Ausgabe:** `50`, `NaN` und `number`.

## Vergleichsoperatoren

Vergleiche liefern immer einen Wahrheitswert (`true` oder `false`). Du brauchst sie ab Einheit 6.5, um Entscheidungen zu treffen.

```js
console.log(5 > 3);
console.log(5 <= 5);
console.log(5 === 5);
console.log(5 === '5');
console.log(5 !== 6);
console.log(5 == '5');
```

**So liest du den Code:** `>` größer, `<` kleiner, `>=` größer oder gleich, `<=` kleiner oder gleich. `===` prüft, ob **Wert und Typ** gleich sind. `!==` prüft, ob sie verschieden sind. `==` (zwei Gleichheitszeichen) wandelt vor dem Vergleich Typen um.

**Ausgabe:** `true`, `true`, `true`, `false`, `true`, `true`.

> **Merke:** Verwende immer `===` und `!==`. Der lockere Vergleich `==` führt zu Fehlern, die schwer zu finden sind, zum Beispiel ist `0 == ''` wahr.

## Das Math-Objekt

JavaScript bringt ein Werkzeugkasten-Objekt namens `Math` mit. Seine Funktionen rufst du mit `Math.name(…)` auf.

```js
console.log(Math.floor(4.9));
console.log(Math.ceil(4.1));
console.log(Math.round(4.5));
console.log(Math.PI);
```

`Math.floor()` rundet immer **ab**, `Math.ceil()` immer **auf**, `Math.round()` auf die **nächste** ganze Zahl. **Ausgabe:** `4`, `5`, `5`, `3.141592653589793`.

`Math.random()` liefert eine Zufallszahl zwischen 0 (inklusive) und 1 (exklusive). Möchtest du eine ganze Zufallszahl, kombinierst du die Funktionen:

```js
const anzahlTipps = 3;
const zufallsIndex = Math.floor(Math.random() * anzahlTipps);
console.log(zufallsIndex >= 0 && zufallsIndex <= 2);
```

**So liest du den Code:** `Math.random() * 3` ergibt eine Zahl von 0 bis knapp unter 3. `Math.floor()` schneidet die Nachkommastellen ab, übrig bleiben `0`, `1` oder `2`. Die Ausgabe `true` zeigt, dass der Index immer in diesem Bereich liegt. Später wählt der Tracker damit einen „Tipp des Tages“ aus einer Liste von drei Tipps.

## Anwendung im Lern-Tracker

Im Tracker zeigen wir ganze Prozentwerte, nicht `42.857142857142854`:

```js
const gesamtAufgaben = 7;
const erledigteAufgaben = 3;
const prozent = Math.round(erledigteAufgaben / gesamtAufgaben * 100);
console.log(prozent);
```

Hier werden erst 3 / 7 · 100 = 42,857… berechnet und dann auf die nächste ganze Zahl gerundet. **Ausgabe:** `43`.

## Typische Fehler

> **Text statt Zahl addieren:** `'2' + '3'` ergibt `'23'`. Wandle Eingaben mit `Number()` um, bevor du rechnest.

> **`NaN` übersehen:** `NaN` bedeutet, dass irgendwo eine Umwandlung fehlgeschlagen ist. Alle weiteren Rechnungen damit ergeben ebenfalls `NaN`.

> **`=` statt `===`:** `a = 5` speichert, `a === 5` vergleicht. Verwechselst du sie, ändert sich plötzlich der Wert einer Variablen.

> **Zufallszahl vergessen zu runden:** `Math.random() * 10` ist eine Kommazahl. Mit `Math.floor()` wird daraus eine ganze Zahl.

## Begriffe in Kürze

- **`Number()`** – wandelt einen Wert in eine Zahl um.
- **`NaN`** – „Not a Number“: Ergebnis einer fehlgeschlagenen Zahlenumwandlung.
- **Vergleichsoperator** – vergleicht zwei Werte und liefert `true` oder `false`.
- **`===`** – streng gleich (Wert und Typ).
- **`Math`** – Objekt mit Rechenfunktionen wie `floor`, `ceil`, `round` und `random`.

## Ausblick

Der Tracker kann rechnen. Als Nächstes geht es um **Text**: Aus Zahlen wie `3`, `5` und `60` wird die Meldung „Du hast 3 von 5 Aufgaben erledigt (60 %)“.
