# Namen und Werttypen

## Gute Variablennamen

Gute Namen machen Code lesbar. Für Variablennamen gelten feste Regeln und bewährte Konventionen.

**Regeln**

- Erlaubt sind Buchstaben, Ziffern, `_` und `$`.
- Ein Name darf **nicht mit einer Ziffer beginnen**.
- Leerzeichen und Bindestriche sind nicht erlaubt.
- Reservierte Wörter wie `let`, `const` oder `class` sind verboten.
- Groß- und Kleinschreibung zählt: `punkte` und `Punkte` sind verschiedene Variablen.

**Konventionen**

- Verwende **camelCase**: `benutzerName`, `anzahlArtikel`.
- Wähle **aussagekräftige** Namen: `preisProStueck` statt `p` oder `x`.
- Namen von Konstanten dürfen in GROSSBUCHSTABEN stehen, wenn sie feste Werte wie `MAX_VERSUCHE` beschreiben.

```js
const maxVersuche = 3;
let aktuellerVersuch = 1;
let istAngemeldet = false;
```

Hier sind die Namen mit Absicht gewählt: `maxVersuche` ist fest (`const`), `aktuellerVersuch` zählt hoch (`let`), und `istAngemeldet` beginnt mit „ist“, damit sofort klar ist, dass die Variable `true` oder `false` enthält.

## Werttypen

In Variablen kannst du Werte verschiedener **Typen** speichern. Mit `typeof` erfährst du den Typ eines Werts.

```js
const text = 'Hallo';           // String (Zeichenkette)
const zahl = 3.5;               // Number (Zahl)
const wahrheit = true;          // Boolean (wahr/falsch)
const liste = [1, 2, 3];        // Array (Liste von Werten)
const person = { name: 'Ben' }; // Objekt (Sammlung benannter Werte)

console.log(typeof text);
console.log(typeof zahl);
console.log(typeof wahrheit);
console.log(typeof liste);
console.log(typeof person);
```

**So liest du den Code:**

1. Fünf Variablen, jede mit einem anderen Werttyp. Der Text nach `//` ist ein Kommentar und wird ignoriert.
2. `typeof text` fragt: „Welchen Typ hat der Wert in `text`?“ Die Antwort ist selbst ein Text.

**Ausgabe:** `string`, `number`, `boolean`, `object`, `object`.

Das Ergebnis `object` bei der Liste überrascht vielleicht:

Beachte: `typeof` meldet für Arrays `"object"`, weil Arrays in JavaScript spezielle Objekte sind. Mit `Array.isArray(liste)` prüfst du gezielt auf ein Array.

## Dynamische Typisierung

In JavaScript hat nicht die **Variable**, sondern der **Wert** einen Typ. Eine mit `let` angelegte Variable kann nacheinander verschiedene Typen enthalten. Das ist flexibel, kann aber zu Fehlern führen. Bleibe deshalb bei einer Variable möglichst bei einem Typ.

```js
let wert = 'zehn';
console.log(typeof wert);
wert = 10;
console.log(typeof wert);
```

**Ausgabe:** zuerst `string`, dann `number`. Dieselbe Variable enthält erst einen Text und später eine Zahl.

## Die Variablen des Lern-Trackers

Jetzt kannst du alle Daten beschreiben, die der Lern-Tracker braucht:

```js
const trackerTitel = 'Mein Lern-Tracker';
let gesamtAufgaben = 5;
let erledigteAufgaben = 2;
let alleErledigt = false;
const aufgaben = ['Variablen', 'Mathe', 'Text'];
const ersteAufgabe = { titel: 'Variablen', erledigt: true };

console.log(trackerTitel, gesamtAufgaben, erledigteAufgaben, alleErledigt);
console.log(aufgaben);
console.log(ersteAufgabe);
```

**So liest du den Code:** Titel (String), zwei Zählerstände (Number), ein Statusflag (Boolean), die Liste der Aufgabennamen (Array) und eine einzelne Aufgabe mit Titel und Status (Objekt). Alles, was sich später ändern kann, ist mit `let` angelegt.

**Ausgabe:** Eine Zeile mit den vier Werten und je eine Zeile für die Liste und das Objekt. Die genaue Darstellung unterscheidet sich je nach Browser leicht.

Diese Bausteine kommen in den nächsten Einheiten immer wieder vor: Zahlen und Rechnen (6.2), Text (6.3), Arrays (6.4) und Objekte (6.8).

## Typische Fehler

> **Zahl in Anführungszeichen:** `let anzahl = '5';` ist ein **Text**, keine Zahl. Beim Rechnen führt das zu überraschenden Ergebnissen (Einheit 6.2).

> **Ungültige Namen:** `1aufgabe`, `meine aufgabe` oder `meine-aufgabe` sind nicht erlaubt. Verwende `aufgabe1` und `meineAufgabe`.

> **Groß- und Kleinschreibung:** `erledigteAufgaben` und `ErledigteAufgaben` sind zwei verschiedene Variablen.

> **Wechselnde Typen:** Wer erst `anzahl = 5` und später `anzahl = 'fünf'` speichert, baut sich Fehler ein. Bleibe pro Variable bei einem Typ.

## Begriffe in Kürze

- **Typ** – die Art eines Werts (String, Number, Boolean, Array, Objekt).
- **String** – Text in Anführungszeichen.
- **Number** – eine Zahl.
- **Boolean** – ein Wahrheitswert: `true` oder `false`.
- **Array** – eine Liste von Werten in eckigen Klammern.
- **Objekt** – eine Sammlung benannter Werte in geschweiften Klammern.
- **camelCase** – Schreibweise mit Kleinbuchstaben am Anfang und Großbuchstaben bei jedem neuen Wort (`erledigteAufgaben`).

## Ausblick

Der Tracker kennt jetzt seinen Zustand. In der nächsten Einheit, **Mathe**, berechnest du daraus den Fortschritt in Prozent.
