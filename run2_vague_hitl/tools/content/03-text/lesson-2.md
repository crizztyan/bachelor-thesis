# Template Literals: Text mit eingebauten Werten

**Rückblick:** Du hast gesehen, dass die Verkettung mit `+` bei mehreren Teilen unübersichtlich wird. JavaScript bietet dafür eine elegantere Schreibweise: **Template Literals** (zu Deutsch etwa „Textvorlagen“).

## Werte in Text einbetten

Ein Template Literal wird in **Backticks** geschrieben. Innerhalb des Textes kannst du mit `${…}` beliebige Variablen oder Rechnungen einfügen.

```js
const erledigt = 3;
const gesamt = 5;
const prozent = 60;
console.log(`Du hast ${erledigt} von ${gesamt} Aufgaben erledigt (${prozent} %).`);
```

**So liest du den Code:**

1. Der gesamte Text steht in Backticks.
2. Bei `${erledigt}` ersetzt JavaScript den Platzhalter durch den **Inhalt** der Variablen `erledigt`, hier also `3`.
3. Das Gleiche passiert bei `${gesamt}` und `${prozent}`.
4. Alles andere, auch die Leerzeichen, bleibt unverändert. Du musst keine `+` und keine Zeichen für Leerzeichen mehr setzen.

**Ausgabe:** `Du hast 3 von 5 Aufgaben erledigt (60 %).`

Das ist genau die Meldung, die der Lern-Tracker anzeigen soll. Vergleiche sie mit der Variante aus der letzten Lektion: Der Satz ist jetzt direkt lesbar.

## Rechnungen im Platzhalter

In `${…}` darf nicht nur eine Variable stehen, sondern ein beliebiger **Ausdruck**, also alles, was einen Wert ergibt:

```js
const erledigt = 3;
const gesamt = 5;
console.log(`Noch offen: ${gesamt - erledigt} Aufgaben`);
```

JavaScript rechnet `gesamt - erledigt` aus (das ergibt 2) und setzt das Ergebnis in den Text ein. **Ausgabe:** `Noch offen: 2 Aufgaben`.

## Mehrere Zeilen

Template Literals dürfen sich über **mehrere Zeilen** erstrecken. Die Zeilenumbrüche im Code werden zu Zeilenumbrüchen im Text. Mit der Verkettung bräuchtest du dafür `\n`.

```js
const bericht = `Lern-Tracker
Erledigt: 3
Offen: 2`;
console.log(bericht);
```

**Ausgabe:** drei Zeilen, genau so, wie sie im Code stehen.

## Typische Fehler

> **Falsche Anführungszeichen:** `"Hallo ${name}"` ergibt den Text `Hallo ${name}` und fügt **nichts** ein. Platzhalter funktionieren nur in Backticks.

> **Falsche Klammern:** Es muss `${name}` heißen, nicht `{name}`, `$(name)` oder `${ name`.

> **Einrückung im Text:** In mehrzeiligen Template Literals werden auch Leerzeichen am Zeilenanfang zum Text. Rücke solche Texte daher nicht ein.

## Begriffe in Kürze

- **Template Literal** – ein Text in Backticks, der Platzhalter und Zeilenumbrüche erlaubt.
- **Platzhalter (`${…}`)** – Stelle im Template Literal, an der ein Wert eingefügt wird.
- **Ausdruck** – alles, was einen Wert ergibt, etwa `gesamt - erledigt`.
