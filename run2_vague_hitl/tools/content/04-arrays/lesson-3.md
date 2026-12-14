# Listen verarbeiten: forEach, map und filter

**Rückblick:** Du kannst Elemente hinzufügen, entfernen und lesen. Oft willst du aber etwas mit **allen** Elementen tun: jede Aufgabe anzeigen, alle Titel in Großbuchstaben umwandeln oder nur bestimmte Aufgaben auswählen. Genau dafür gibt es die Methoden `forEach()`, `map()` und `filter()`.

## Ein wichtiger Vorgriff: Funktionen als Wert

Diese drei Methoden erwarten als Argument eine **Funktion**, die für jedes Element ausgeführt wird. Eine solche Funktion nennt man **Callback** (englisch für „Rückruf“): Du übergibst sie, und die Methode „ruft sie zurück“, sobald sie sie braucht.

Du schreibst sie hier in Form einer **Pfeilfunktion**:

```javascript
(aufgabe) => aufgabe.toUpperCase()
```

Lies das so: „Nimm eine Aufgabe (`aufgabe` ist der Name für das jeweilige Element) und gib `aufgabe.toUpperCase()` zurück.“ Was Funktionen genau sind und welche Schreibweisen es gibt, lernst du in Einheit 6.7. Hier genügt es, das Muster `(element) => …` zu erkennen.

## `forEach()`: für jedes Element etwas tun

```js
const aufgaben = ['Variablen verstehen', 'Mathe üben', 'Text üben'];

aufgaben.forEach((aufgabe) => {
  console.log(`Aufgabe: ${aufgabe}`);
});
```

**So liest du den Code:** Die Funktion wird nacheinander für jedes Element aufgerufen. `aufgabe` ist beim ersten Mal „Variablen verstehen“, dann „Mathe üben“, dann „Text üben“. Weil die Funktion mehrere Anweisungen enthalten könnte, steht sie in geschweiften Klammern `{ … }`.

**Ausgabe:** drei Zeilen: `Aufgabe: Variablen verstehen`, `Aufgabe: Mathe üben`, `Aufgabe: Text üben`.

## `map()`: jedes Element umwandeln

`map()` erzeugt aus einem Array ein **neues** Array. Jedes Element wird durch das Ergebnis der Funktion ersetzt.

```js
const aufgaben = ['Variablen verstehen', 'Mathe üben', 'Text üben'];
const grossTitel = aufgaben.map((aufgabe) => aufgabe.toUpperCase());
console.log(grossTitel);
console.log(aufgaben);
```

**So liest du den Code:** Für jedes Element wird `toUpperCase()` aufgerufen. Die Ergebnisse sammelt `map()` in einem neuen Array, das in `grossTitel` landet. Hier fehlen die geschweiften Klammern und das Wort `return`: Bei einer kurzen Pfeilfunktion mit nur einem Ausdruck ist der Wert automatisch das Ergebnis.

**Ausgabe:** `['VARIABLEN VERSTEHEN', 'MATHE ÜBEN', 'TEXT ÜBEN']`, danach unverändert `['Variablen verstehen', 'Mathe üben', 'Text üben']`.

## `filter()`: Elemente auswählen

`filter()` erzeugt ebenfalls ein neues Array. Es enthält nur die Elemente, für die die Funktion **`true`** liefert.

```js
const aufgaben = ['Variablen verstehen', 'Mathe üben', 'Text üben'];
const uebungen = aufgaben.filter((aufgabe) => aufgabe.includes('üben'));
console.log(uebungen);
```

**So liest du den Code:** Für jede Aufgabe wird geprüft, ob der Titel „üben“ enthält. Nur wenn das stimmt (`true`), kommt das Element in die neue Liste.

**Ausgabe:** `['Mathe üben', 'Text üben']`.

Beide Methoden lassen sich **hintereinander schalten**: Zuerst filtern, dann umwandeln.

```js
const aufgaben = ['Variablen verstehen', 'Mathe üben', 'Text üben'];
const ergebnis = aufgaben
  .filter((aufgabe) => aufgabe.includes('üben'))
  .map((aufgabe) => aufgabe.toUpperCase());
console.log(ergebnis);
```

**Ausgabe:** `['MATHE ÜBEN', 'TEXT ÜBEN']`.

## Typische Fehler

> **`map` mit `forEach` verwechseln:** `forEach` liefert **nichts** zurück (`undefined`). Willst du ein neues Array, brauchst du `map` oder `filter`.

> **Ergebnis nicht speichern:** `aufgaben.map(...)` allein verändert `aufgaben` nicht. Speichere das Ergebnis in einer neuen Variablen.

> **Geschweifte Klammern ohne `return`:** `aufgaben.map((a) => { a.toUpperCase(); })` ergibt lauter `undefined`. Mit Klammern `{}` brauchst du `return`, ohne Klammern nicht.

> **Callback mit Klammern aufrufen:** Du übergibst die Funktion, du rufst sie nicht selbst auf. Bei den Pfeilfunktionen oben passiert das automatisch richtig.

## Begriffe in Kürze

- **Callback** – eine Funktion, die an eine andere Funktion übergeben wird.
- **Pfeilfunktion** – kurze Schreibweise einer Funktion: `(x) => x * 2`.
- **`forEach()`** – führt etwas für jedes Element aus.
- **`map()`** – wandelt jedes Element um, ergibt ein neues Array.
- **`filter()`** – wählt Elemente aus, ergibt ein neues Array.

## Ausblick

Der Tracker hat jetzt eine Liste von Aufgaben. In der nächsten Einheit, **Bedingungen**, bringst du ihm bei, Entscheidungen zu treffen. Zum Beispiel zeigt er je nach Fortschritt eine andere Ermutigung an.
