# Callback-Funktionen und Pfeilfunktionen

**Rückblick:** Du weißt jetzt, dass Funktionen **Werte** sind: Man kann sie in Variablen speichern. In Einheit 6.4 hast du bereits mit `map()` und `filter()` gearbeitet und dabei Funktionen weitergegeben. In dieser Lektion verstehst du, was dahintersteckt, und schreibst eigene Funktionen dieser Art.

## Callbacks: Funktionen als Argumente

Ein Argument kann selbst eine Funktion sein. Eine solche Funktion nennt man **Callback**. Warum ist das praktisch? Die aufgerufene Funktion legt fest, **wann** und **wie oft** etwas passiert. Der Aufrufer legt fest, **was** passiert.

```js
function fuerJedeAufgabe(liste, aktion) {
  for (const eintrag of liste) {
    aktion(eintrag);
  }
}

fuerJedeAufgabe(['Variablen', 'Mathe'], function (titel) {
  console.log(`Erledigt: ${titel}`);
});
```

**So liest du den Code:**

1. `fuerJedeAufgabe` bekommt eine Liste und eine Funktion `aktion`.
2. In der Schleife wird `aktion(eintrag)` für jedes Element aufgerufen. Hier wird `aktion` wie jede andere Funktion benutzt.
3. Beim Aufruf übergeben wir die Liste und eine anonyme Funktion, die einen Text ausgibt.

**Ausgabe:** `Erledigt: Variablen` und `Erledigt: Mathe`.

Genau so funktioniert `forEach()`, das du kennst. Der Unterschied ist nur, dass `forEach` bereits fertig eingebaut ist.

## Pfeilfunktionen

Moderne JavaScript-Programme verwenden für kurze Funktionen meist die **Pfeilfunktion** (*arrow function*). Sie ist eine kürzere Schreibweise:

```js
const verdopple1 = function (x) {
  return x * 2;
};

const verdopple2 = (x) => {
  return x * 2;
};

const verdopple3 = (x) => x * 2;

console.log(verdopple1(5), verdopple2(5), verdopple3(5));
```

**So liest du den Code:**

1. `verdopple1` – die bekannte Schreibweise.
2. `verdopple2` – statt `function` steht ein Pfeil `=>` hinter den Parametern.
3. `verdopple3` – besteht der Körper nur aus **einem Ausdruck**, fallen die geschweiften Klammern und `return` weg. Der Wert des Ausdrucks ist automatisch das Ergebnis.

**Ausgabe:** `10 10 10`.

Weitere Varianten: Ohne Parameter schreibst du leere Klammern `() => 'Hallo'`. Bei mehreren Parametern trennst du sie mit Kommas: `(a, b) => a + b`.

## Anwendung im Lern-Tracker

Die Funktionen aus den vorherigen Einheiten lassen sich jetzt elegant zusammenfassen:

```js
const berechneFortschritt = (erledigt, gesamt) => Math.round(erledigt / gesamt * 100);

const statusText = (erledigt, gesamt) =>
  `Du hast ${erledigt} von ${gesamt} Aufgaben erledigt (${berechneFortschritt(erledigt, gesamt)} %).`;

console.log(statusText(3, 5));
```

**So liest du den Code:** Die zweite Funktion **ruft die erste auf**. Funktionen bauen so aufeinander auf. Jede erledigt eine kleine Aufgabe und trägt einen aussagekräftigen Namen. Das macht den Tracker-Code lesbar.

**Ausgabe:** `Du hast 3 von 5 Aufgaben erledigt (60 %).`

## Typische Fehler

> **Callback aufrufen statt übergeben:** `liste.forEach(zeige())` führt `zeige` sofort aus und übergibt das Ergebnis. Richtig ist `liste.forEach(zeige)` oder `liste.forEach((x) => zeige(x))`.

> **Pfeilfunktion mit `{ }` ohne `return`:** `(x) => { x * 2 }` liefert `undefined`. Entweder `(x) => x * 2` oder `(x) => { return x * 2; }`.

> **Pfeilfunktion vor der Definition aufrufen:** Eine in `const` gespeicherte Funktion existiert erst ab der Zeile, in der sie definiert wird. Rufe sie nicht weiter oben auf.

## Begriffe in Kürze

- **Callback** – Funktion, die einer anderen Funktion als Argument übergeben wird.
- **Pfeilfunktion** – kurze Funktionsschreibweise mit `=>`.
- **Ausdruck** – Code, der einen Wert ergibt (z. B. `x * 2`).

## Ausblick

Der Tracker hat jetzt wiederverwendbare Bausteine. Bisher besteht eine Aufgabe aber nur aus einem Titel. In der nächsten Einheit, **Objekte**, fasst du Titel, Status und Priorität zu einer einzigen Einheit zusammen.
