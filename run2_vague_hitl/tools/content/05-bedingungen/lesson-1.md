# Entscheidungen treffen: if, else und logische Operatoren

**Rückblick:** Der Tracker hat eine Liste von Aufgaben (6.4) und kann den Fortschritt in Prozent berechnen (6.2). Bisher macht er aber immer das Gleiche. Jetzt soll er **reagieren**: Bei 0 % soll er zum Starten motivieren, bei 100 % gratulieren. Dafür brauchst du **Bedingungen**.

## Was ist eine Bedingung?

Eine **Bedingung** (englisch *conditional*) ist eine Code-Struktur, die je nach Ergebnis eines Tests **unterschiedlichen Code** ausführt. Der Test ist ein Ausdruck, der `true` oder `false` ergibt, zum Beispiel ein Vergleich wie `prozent > 50` (siehe Einheit 6.2).

## `if` und `else`

```js
const prozent = 60;

if (prozent >= 50) {
  console.log('Mehr als die Hälfte geschafft!');
} else {
  console.log('Noch nicht die Hälfte geschafft.');
}
```

**So liest du den Code:**

1. `if (prozent >= 50)` – „Wenn `prozent` größer oder gleich 50 ist …“. Die Bedingung steht in runden Klammern.
2. Der Code in den geschweiften Klammern `{ … }` (ein **Codeblock**) läuft nur, wenn die Bedingung `true` ist.
3. `else` – „… andernfalls“. Dieser Block läuft nur, wenn die Bedingung `false` ist.

**Ausgabe:** `Mehr als die Hälfte geschafft!` Es läuft immer genau **einer** der beiden Blöcke.

## Mehrere Fälle: `else if`

Brauchst du mehr als zwei Fälle, hängst du beliebig viele `else if` an.

```js
const prozent = 60;

if (prozent === 100) {
  console.log('Alles geschafft!');
} else if (prozent >= 50) {
  console.log('Mehr als die Hälfte, weiter so!');
} else if (prozent > 0) {
  console.log('Ein Anfang ist gemacht.');
} else {
  console.log('Noch nichts erledigt, leg los!');
}
```

**So liest du den Code:** JavaScript prüft die Bedingungen **von oben nach unten**. Sobald eine zutrifft, wird ihr Block ausgeführt, und alle weiteren werden **übersprungen**. Bei 60 ist die erste Bedingung falsch, die zweite wahr. Deshalb erscheint die Meldung der zweiten Bedingung.

**Ausgabe:** `Mehr als die Hälfte, weiter so!`

Die **Reihenfolge ist wichtig**: Würdest du `prozent >= 50` vor `prozent === 100` prüfen, bekäme auch 100 % nur die Meldung „Mehr als die Hälfte“, denn 100 ist ebenfalls größer als 50.

## UND, ODER, NICHT

Mehrere Tests lassen sich mit **logischen Operatoren** kombinieren:

- `&&` (UND): wahr, wenn **beide** Seiten wahr sind.
- `||` (ODER): wahr, wenn **mindestens eine** Seite wahr ist.
- `!` (NICHT): dreht den Wahrheitswert um.

```js
const erledigt = 3;
const gesamt = 5;

const hatAufgaben = gesamt > 0;
const nochOffen = erledigt < gesamt;

console.log(hatAufgaben && nochOffen);
console.log(erledigt === 0 || erledigt === gesamt);
console.log(!nochOffen);
```

**So liest du den Code:** `hatAufgaben` ist `true` (5 > 0), `nochOffen` ist `true` (3 < 5).

1. `hatAufgaben && nochOffen` – beide wahr, also `true`.
2. `erledigt === 0 || erledigt === gesamt` – weder 3 gleich 0 noch 3 gleich 5, also `false`.
3. `!nochOffen` – das Gegenteil von `true`, also `false`.

**Ausgabe:** `true`, `false`, `false`.

In einer `if`-Bedingung sieht das zum Beispiel so aus: `if (gesamt > 0 && erledigt === gesamt) { … }` – „Es gibt Aufgaben, und alle sind erledigt.“

## Wahr und falsch ohne Vergleich: truthy und falsy

In einer Bedingung darf auch ein Wert stehen, der kein Wahrheitswert ist. JavaScript wandelt ihn dann um. Ein paar Werte gelten als **falsy** („falsch-artig“): `false`, `0`, `''` (leerer Text), `null`, `undefined` und `NaN`. **Alle anderen** gelten als **truthy** („wahr-artig“), sogar `'0'` oder eine leere Liste `[]`.

```js
const titel = '';

if (titel) {
  console.log('Titel vorhanden');
} else {
  console.log('Bitte einen Titel eingeben');
}
```

Ein leerer Text ist falsy, deshalb läuft der `else`-Block. So prüft der Tracker später, ob jemand beim Hinzufügen einer Aufgabe tatsächlich etwas eingetippt hat. **Ausgabe:** `Bitte einen Titel eingeben`.

## Typische Fehler

> **`=` statt `===`:** `if (prozent = 100)` **weist** 100 zu und ist immer wahr. Zum Vergleichen brauchst du `===`.

> **Falsche Reihenfolge bei `else if`:** Prüfe die **speziellsten** Fälle zuerst (100 %), die allgemeineren später (≥ 50 %).

> **Geschweifte Klammern vergessen:** Ohne `{ }` gehört nur die nächste Zeile zur Bedingung. Setze die Klammern immer, auch bei einer Zeile.

> **Bereich falsch geschrieben:** `0 < x < 10` funktioniert nicht wie in der Mathematik. Richtig ist `x > 0 && x < 10`.

> **`'0'` ist truthy:** Der Text `'0'` gilt als wahr. Die Zahl `0` dagegen als falsch.

## Begriffe in Kürze

- **Bedingung** – Code, der je nach Testergebnis unterschiedlich abläuft.
- **Codeblock** – Anweisungen in geschweiften Klammern `{ … }`.
- **`&&`, `||`, `!`** – logisches UND, ODER, NICHT.
- **truthy / falsy** – Werte, die in einer Bedingung als wahr bzw. falsch gelten.
