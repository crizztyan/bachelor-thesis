# Schleifen steuern: break und continue

**Rückblick:** Du kannst jetzt jedes Element einer Liste bearbeiten. Manchmal soll eine Schleife aber nicht stur jedes Element behandeln: Leere Einträge soll sie überspringen, und sobald sie gefunden hat, was sie sucht, soll sie aufhören. Dafür gibt es `continue` und `break`.

## `continue`: diesen Durchgang überspringen

`continue` beendet nur den **aktuellen Durchgang** und springt gleich zum nächsten.

Im Tracker kann es vorkommen, dass jemand eine Aufgabe ohne Titel angelegt hat. Solche leeren Einträge sollen nicht erscheinen:

```js
const aufgaben = ['Variablen', '', 'Text', 'Schleifen'];

for (const aufgabe of aufgaben) {
  if (aufgabe === '') {
    continue;
  }
  console.log(aufgabe);
}
```

**So liest du den Code:**

1. Die Schleife nimmt nacheinander jedes Element.
2. Ist das Element ein leerer Text, wird `continue` ausgeführt: Der Rest des Durchgangs (`console.log`) wird **übersprungen**, und die Schleife macht mit dem nächsten Element weiter.
3. Bei allen anderen Elementen wird der Titel ausgegeben.

**Ausgabe:** `Variablen`, `Text`, `Schleifen`.

## `break`: die ganze Schleife beenden

`break` beendet die **gesamte Schleife** sofort. Das ist nützlich, wenn du suchst und nach dem ersten Treffer nicht weitermachen musst.

```js
const titel = ['Variablen', 'Mathe', 'Text'];
let gefunden = -1;

for (let i = 0; i < titel.length; i++) {
  if (titel[i] === 'Mathe') {
    gefunden = i;
    break;
  }
}

console.log(gefunden);
```

**So liest du den Code:**

1. `gefunden` startet mit `-1` („nichts gefunden“), genau wie bei `indexOf()`.
2. Im zweiten Durchgang (`i` ist 1) passt der Titel. `gefunden` wird auf 1 gesetzt, und `break` beendet die Schleife. Das dritte Element wird gar nicht mehr angesehen.

**Ausgabe:** `1`.

> Merke: `continue` = „weiter mit dem nächsten Element“, `break` = „Schluss mit der ganzen Schleife“.

## Anwendung im Lern-Tracker: Erledigte zählen

Zur Vorbereitung auf die nächsten Einheiten stellen wir uns vor, der Tracker speichere für jede Aufgabe, ob sie erledigt ist (`true`) oder nicht (`false`). Jetzt zählt er die erledigten:

```js
const status = [true, false, true, true];
let anzahl = 0;

for (const erledigt of status) {
  if (erledigt) {
    anzahl++;
  }
}

console.log(`${anzahl} von ${status.length} erledigt`);
```

**So liest du den Code:** `if (erledigt)` nutzt, dass ein Wahrheitswert direkt als Bedingung taugt (Einheit 6.5). Nur bei `true` wird der Zähler erhöht.

**Ausgabe:** `3 von 4 erledigt`.

Damit hast du die Bausteine für den Fortschritt im Tracker: Schleife, Bedingung und Zähler.

## Typische Fehler

> **`break` außerhalb einer Schleife:** `break` und `continue` funktionieren nur innerhalb von Schleifen (und `break` in `switch`). Sonst gibt es einen Syntaxfehler.

> **Zähler bei `continue` nicht erhöht:** In einer klassischen `for`-Schleife erhöht `continue` den Zähler trotzdem. Bei anderen Schleifenarten (z. B. `while`) musst du aufpassen, sonst entsteht eine Endlosschleife.

> **`break` und `continue` verwechseln:** Wenn nach dem Treffer die ganze Schleife weiterläuft, hast du vermutlich `continue` statt `break` geschrieben.

## Begriffe in Kürze

- **`break`** – beendet die Schleife vollständig.
- **`continue`** – überspringt den Rest des aktuellen Durchgangs.
- **Zähler-Muster** – Variable vor der Schleife anlegen, in der Schleife erhöhen, danach auswerten.

## Ausblick

Der Tracker enthält inzwischen viele Code-Stücke, die sich wiederholen: Fortschritt berechnen, Meldungen bauen, Aufgaben durchlaufen. In der nächsten Einheit lernst du, solchen Code in **Funktionen** zu verpacken und sauber wiederzuverwenden.
