# Funktionen schreiben und aufrufen

**Rückblick:** Du hast in den letzten Einheiten viele kleine Bausteine für den Lern-Tracker gesammelt: den Fortschritt berechnen (6.2), Texte zusammensetzen (6.3), Listen durchgehen (6.4, 6.6), Entscheidungen treffen (6.5). In dieser Einheit lernst du, solche Bausteine in **Funktionen** zu verpacken, damit du sie bei Bedarf immer wieder verwenden kannst.

## Funktionen kennst du schon

Du hast bereits viele Funktionen benutzt, ohne sie so zu nennen: `Number('42')`, `Math.round(4.5)`, `console.log('Hallo')`, `aufgaben.push('Text')`. Eine **Funktion** ist ein benannter Codeblock, den du mit seinem Namen und runden Klammern **aufrufst**. Manche sind im Browser **eingebaut**, andere schreibst du **selbst**.

Wozu selbst schreiben? Stell dir vor, du berechnest den Fortschritt an zehn Stellen im Tracker. Änderst du die Rechnung, müsstest du zehn Stellen anpassen. Mit einer Funktion schreibst du die Rechnung **einmal** und rufst sie überall auf.

## Eine eigene Funktion definieren

```js
function berechneFortschritt(erledigt, gesamt) {
  return Math.round(erledigt / gesamt * 100);
}

console.log(berechneFortschritt(3, 5));
console.log(berechneFortschritt(1, 4));
```

**So liest du den Code:**

1. `function` – das Schlüsselwort, das eine Funktion **definiert**.
2. `berechneFortschritt` – der Name. Verwende Verben und camelCase: Eine Funktion „tut“ etwas.
3. `(erledigt, gesamt)` – die **Parameter**: Platzhalter für Werte, die beim Aufruf hereingegeben werden.
4. `{ … }` – der **Funktionskörper** mit dem Code.
5. `return …` – gibt ein Ergebnis an die Stelle zurück, von der aus die Funktion aufgerufen wurde, und beendet die Funktion.
6. `berechneFortschritt(3, 5)` – der **Aufruf**. Die Werte `3` und `5` heißen **Argumente**. Sie landen in den Parametern: `erledigt` ist 3, `gesamt` ist 5.

**Ausgabe:** `60` und `25`.

Wichtig: Beim **Definieren** passiert noch nichts. Der Code in der Funktion läuft erst, wenn du sie **aufrufst**.

## Parameter und Argumente

Beide Begriffe werden oft verwechselt:

- **Parameter** stehen in der Definition: `function f(a, b)`. Sie sind Platzhalter.
- **Argumente** stehen im Aufruf: `f(3, 5)`. Sie sind die tatsächlichen Werte.

## Rückgabewerte

Eine Funktion **mit** `return` liefert einen Wert, den du speichern oder weiterverwenden kannst. Eine Funktion **ohne** `return` liefert `undefined`.

```js
function sagHallo() {
  console.log('Hallo!');
}

const ergebnis = sagHallo();
console.log(ergebnis);
```

**So liest du den Code:** `sagHallo()` gibt „Hallo!“ aus, liefert aber nichts zurück. Deshalb ist `ergebnis` `undefined`. Das ist ein häufiger Anfängerfehler: **Ausgeben** (`console.log`) und **Zurückgeben** (`return`) sind verschiedene Dinge. Ausgegebene Werte sieht der Mensch, zurückgegebene Werte kann das Programm weiterverwenden.

**Ausgabe:** `Hallo!` und `undefined`.

## Funktion oder Methode?

Du kennst Schreibweisen wie `text.toUpperCase()` oder `aufgaben.push('x')`. Eine **Methode** ist eine Funktion, die **zu einem Objekt gehört** und über Punktschreibweise aufgerufen wird. Funktionen wie `berechneFortschritt(3, 5)` stehen für sich allein. Eine Methode „gehört“ zum Wert vor dem Punkt: `toUpperCase()` arbeitet mit **diesem** Text. Mehr zu Objekten erfährst du in Einheit 6.8.

## Typische Fehler

> **Funktion nur definiert, nie aufgerufen:** Ohne `berechneFortschritt(3, 5);` passiert nichts.

> **Klammern beim Aufruf vergessen:** `berechneFortschritt` ohne `()` ist die Funktion selbst, nicht ihr Ergebnis.

> **`return` vergessen:** Dann ist das Ergebnis `undefined`. Das erkennst du oft daran, dass in der Ausgabe `undefined` oder `NaN` auftaucht.

> **Code nach `return`:** Nach `return` wird die Funktion beendet. Alles darunter läuft nie.

> **Falsche Anzahl an Argumenten:** Fehlt ein Argument, ist der Parameter `undefined`. Rechnungen damit ergeben `NaN`.

## Begriffe in Kürze

- **Funktion** – benannter, wiederverwendbarer Codeblock.
- **Definieren / Aufrufen** – eine Funktion festlegen / ausführen.
- **Parameter** – Platzhalter in der Definition.
- **Argument** – tatsächlicher Wert beim Aufruf.
- **`return`** – gibt einen Wert zurück und beendet die Funktion.
- **Methode** – Funktion, die zu einem Objekt gehört.
