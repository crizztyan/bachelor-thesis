---
slug: arrays
position: 4
title: Arrays – Listen von Werten
summary: Wie du mehrere Werte in einer Liste speicherst, einzelne Elemente liest und änderst und Listen mit push(), filter(), map() und Co. bearbeitest.
minutes: 40
mdn: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Arrays
goals:
  - Du verstehst, was ein Array ist und wann eine Liste besser ist als viele einzelne Variablen.
  - Du kannst ein Array mit eckigen Klammern erstellen und Elemente über ihren Index lesen und ändern.
  - Du kannst mit length und indexOf() Informationen über ein Array abfragen.
  - Du kannst mit push(), pop(), shift() und unshift() Elemente hinzufügen und entfernen.
  - Du kannst mit join() und split() zwischen Text und Arrays wechseln.
  - Du kannst mit forEach(), map() und filter() alle Elemente eines Arrays bearbeiten.
---

## Wo stehen wir? Warum Listen?

In den letzten Einheiten hast du gelernt, einzelne Werte in **Variablen** zu speichern, mit Zahlen zu rechnen und Text zu bearbeiten. Jede Variable enthält dabei genau **einen** Wert, zum Beispiel den Titel einer Aufgabe.

Unsere Aufgabenliste soll aber mehrere Aufgaben enthalten. Mit dem bisherigen Wissen müsstest du für jede Aufgabe eine eigene Variable anlegen:

```js
const aufgabe1 = 'Einkaufen';
const aufgabe2 = 'Wäsche waschen';
const aufgabe3 = 'JavaScript lernen';
```

Das wird schnell lästig. Was machst du bei 50 Aufgaben? Und wie fügst du später eine neue Aufgabe hinzu? Du brauchst eine Möglichkeit, **viele Werte unter einem Namen** zu speichern. Genau dafür gibt es das **Array** (deutsch: *Feld* oder *Liste*).

Ein Array ist wie eine **nummerierte Einkaufsliste**: Auf einem Zettel stehen mehrere Dinge untereinander, jedes an einer festen Stelle. Du kannst Dinge ablesen, durchstreichen und neue ergänzen.

### Ein Array erstellen

Ein Array schreibst du mit **eckigen Klammern**. Die Werte stehen darin durch Kommas getrennt:

```js run
const aufgaben = ['Einkaufen', 'Wäsche waschen', 'JavaScript lernen'];
console.log(aufgaben);
console.log(typeof aufgaben);
```

Die Ausgabe sieht so aus:

```text
[ 'Einkaufen', 'Wäsche waschen', 'JavaScript lernen' ]
object
```

Was passiert hier?

1. Die Variable `aufgaben` bekommt als Wert ein Array mit drei Texten.
2. `console.log(aufgaben)` zeigt das ganze Array an.
3. `typeof` meldet `object`. Arrays sind eine besondere Art von Objekten. Auf Objekte kommen wir in einer späteren Einheit zurück.

Ein Array darf **beliebige Werte** enthalten: Texte, Zahlen, Wahrheitswerte oder sogar gemischt. In der Praxis sammelt man aber meist gleichartige Werte, zum Beispiel nur Titel oder nur Zahlen. Ein leeres Array schreibst du als `[]`.

:::tip Gute Namen
Nenne ein Array im **Plural**: `aufgaben`, `lernzeiten`, `titel`. So erkennst du beim Lesen sofort, dass mehrere Werte darin stecken.
:::

## Elemente lesen und ändern

Jeder Wert in einem Array heißt **Element** (*element*). Jedes Element hat eine Nummer, den **Index** (*index*). Wichtig: Die Zählung beginnt bei **0**, nicht bei 1.

| Index | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Element | `'Einkaufen'` | `'Wäsche waschen'` | `'JavaScript lernen'` |

Auf ein Element greifst du mit eckigen Klammern und dem Index zu: `aufgaben[0]`.

```js run
const aufgaben = ['Einkaufen', 'Wäsche waschen', 'JavaScript lernen'];

console.log(aufgaben[0]);
console.log(aufgaben[2]);

aufgaben[1] = 'Wäsche aufhängen';
console.log(aufgaben);
```

Schritt für Schritt:

1. `aufgaben[0]` liest das **erste** Element: `Einkaufen`.
2. `aufgaben[2]` liest das **dritte** Element: `JavaScript lernen`.
3. `aufgaben[1] = 'Wäsche aufhängen'` ersetzt das zweite Element. Du benutzt also dieselbe Schreibweise zum Lesen und zum Schreiben.

**Probiere aus:** Ändere das erste Element in `'Sport machen'` und gib danach das ganze Array aus.

### Stolpersteine

- **Die Zählung beginnt bei 0.** Das erste Element hat den Index 0, das dritte den Index 2. Das ist am Anfang ungewohnt, aber überall in der Programmierung üblich.
- **Ein Index, der nicht existiert,** liefert `undefined`: `aufgaben[10]` ist `undefined`. Das ist kein Fehler, nur ein „da ist nichts“.
- **Ein `const`-Array kann sich trotzdem ändern.** `const` verbietet nur, der Variable ein *anderes* Array zuzuweisen. Die Elemente im Inneren darfst du ändern. Ein Beispiel: `aufgaben[1] = '…'` funktioniert, `aufgaben = []` führt zu einem Fehler.

## Länge und Suche: length und indexOf()

Wie viele Elemente hat ein Array? Das verrät die Eigenschaft **`length`**. Sie steht ohne Klammern hinter dem Array-Namen. Mit **`indexOf()`** findest du heraus, an welcher Position ein bestimmter Wert steht.

```js run
const aufgaben = ['Einkaufen', 'Wäsche waschen', 'JavaScript lernen'];

console.log(aufgaben.length);
console.log(aufgaben.indexOf('Wäsche waschen'));
console.log(aufgaben.indexOf('Sport machen'));

const letzteAufgabe = aufgaben[aufgaben.length - 1];
console.log(letzteAufgabe);
```

Die Ausgabe:

```text
3
1
-1
JavaScript lernen
```

- `aufgaben.length` ist `3`: Es gibt drei Elemente.
- `indexOf('Wäsche waschen')` liefert die Position `1`.
- Gibt es den Wert nicht, liefert `indexOf()` die Zahl **`-1`**. Das ist das Zeichen für „nicht gefunden“. Eine `0` bedeutet dagegen „gefunden, an erster Stelle“. Verwechsle das nicht.
- Weil die Zählung bei 0 beginnt, ist der Index des **letzten** Elements immer `length - 1`. Bei drei Elementen ist das der Index 2.

:::warn Länge ist nicht der letzte Index
`aufgaben[aufgaben.length]` ist `undefined`, denn bei drei Elementen gibt es nur die Indizes 0, 1 und 2. Das letzte Element holst du mit `aufgaben[aufgaben.length - 1]`.
:::

Die Methode `indexOf()` unterscheidet Groß- und Kleinschreibung und vergleicht streng wie `===`. Der Text `'einkaufen'` würde in unserer Liste also nicht gefunden.

## Elemente hinzufügen und entfernen

Eine Aufgabenliste ist nur nützlich, wenn man Aufgaben hinzufügen und erledigen kann. Dafür gibt es vier Methoden. Eine **Methode** (*method*) ist ein Befehl, der zu einem Wert gehört. Du rufst sie mit einem Punkt und Klammern auf: `aufgaben.push(…)`.

| Methode | Wirkung | Rückgabewert |
| --- | --- | --- |
| `push(x)` | fügt `x` **hinten** an | die neue Länge |
| `pop()` | entfernt das **letzte** Element | das entfernte Element |
| `unshift(x)` | fügt `x` **vorne** ein | die neue Länge |
| `shift()` | entfernt das **erste** Element | das entfernte Element |

Merkhilfe: `push` und `pop` arbeiten am **Ende** (wie bei einem Stapel Teller, bei dem du oben etwas drauflegst oder herunternimmst). `unshift` und `shift` arbeiten am **Anfang**.

```js run
const aufgaben = ['Einkaufen'];

aufgaben.push('Wäsche waschen');
aufgaben.push('Lernen');
console.log(aufgaben);

aufgaben.unshift('Aufstehen');
console.log(aufgaben);

const entfernt = aufgaben.pop();
console.log('Entfernt:', entfernt);

aufgaben.shift();
console.log(aufgaben);
```

Die Ausgabe:

```text
[ 'Einkaufen', 'Wäsche waschen', 'Lernen' ]
[ 'Aufstehen', 'Einkaufen', 'Wäsche waschen', 'Lernen' ]
Entfernt: Lernen
[ 'Einkaufen', 'Wäsche waschen' ]
```

Schritt für Schritt: Zuerst steht nur `Einkaufen` im Array. Zwei `push`-Aufrufe hängen zwei Aufgaben hinten an. `unshift` setzt `Aufstehen` an den Anfang. `pop` nimmt `Lernen` vom Ende und gibt es zurück, sodass du es in der Variable `entfernt` aufbewahren kannst. `shift` wirft schließlich `Aufstehen` vorne heraus.

Alle vier Methoden **verändern das Array selbst**. Du brauchst also kein `aufgaben = aufgaben.push(…)`. Das wäre sogar falsch, denn `push` liefert die neue Länge zurück und kein Array.

**Probiere aus:** Füge mit `push` eine vierte Aufgabe hinzu und lass dir mit `console.log(aufgaben.length)` die neue Länge ausgeben.

## Zwischen Text und Array wechseln: join() und split()

Oft musst du eine Liste als **einen Text** darstellen, zum Beispiel in einer Meldung. Oder du hast einen Text, der mehrere Einträge enthält, und willst eine Liste daraus machen. Dafür gibt es zwei Gegenstücke:

- **`join(trenner)`** macht aus einem Array einen **Text**. Der Trenner kommt zwischen die Elemente.
- **`split(trenner)`** macht aus einem Text ein **Array**. Der Text wird an jedem Trenner zerschnitten.

```js run
const aufgaben = ['Einkaufen', 'Wäsche waschen', 'Lernen'];

const text = aufgaben.join(', ');
console.log(text);

const eingabe = 'Sport,Lesen,Kochen';
const hobbys = eingabe.split(',');
console.log(hobbys);
console.log(hobbys.length);
```

Die Ausgabe:

```text
Einkaufen, Wäsche waschen, Lernen
[ 'Sport', 'Lesen', 'Kochen' ]
3
```

`join` und `split` verändern das Original **nicht**. Sie liefern etwas Neues zurück, das du in einer Variable speichern kannst. Lässt du bei `join` den Trenner weg, setzt JavaScript automatisch ein Komma ein. Gib den Trenner deshalb lieber immer an.

:::tip Ein Anwendungsfall
Ein Benutzer tippt „Sport,Lesen,Kochen“ in ein Textfeld. Mit `split(',')` erhältst du daraus drei einzelne Einträge, die du weiterverarbeiten kannst.
:::

## Alle Elemente bearbeiten: forEach(), map() und filter()

Bisher hast du einzelne Elemente angesprochen. Oft willst du aber **mit jedem Element** etwas tun: alle ausgeben, alle umwandeln oder nur manche auswählen. Dafür haben Arrays besondere Methoden. Sie bekommen als Argument eine kleine **Funktion**, die für jedes Element aufgerufen wird.

Funktionen lernst du in einer späteren Einheit ausführlich kennen. Für jetzt genügt dir diese Schreibweise, die man **Pfeilfunktion** (*arrow function*) nennt:

```js
(aufgabe) => aufgabe.toUpperCase()
```

Lies das so: „Gegeben ein Element, das ich `aufgabe` nenne, **dann** liefere `aufgabe.toUpperCase()`.“ Links vom Pfeil steht der Name für das aktuelle Element, rechts davon steht, was damit passieren soll.

### forEach(): etwas für jedes Element tun

`forEach()` ruft deine Funktion für jedes Element einmal auf, in der Reihenfolge des Arrays. Es gibt nichts zurück, es dient nur dazu, etwas auszuführen, zum Beispiel etwas auszugeben. Als zweiten Namen darfst du den Index mitnehmen:

```js run
const aufgaben = ['Einkaufen', 'Wäsche waschen', 'Lernen'];

aufgaben.forEach((aufgabe, index) => {
  console.log(`${index + 1}. ${aufgabe}`);
});
```

Die Ausgabe:

```text
1. Einkaufen
2. Wäsche waschen
3. Lernen
```

Beim ersten Durchlauf ist `aufgabe` gleich `'Einkaufen'` und `index` gleich `0`. Beim zweiten Durchlauf `'Wäsche waschen'` und `1`, und so weiter. Mit `index + 1` zählen wir für Menschen ab 1.

### map(): jedes Element umwandeln

`map()` erzeugt ein **neues Array** gleicher Länge. Jedes Element des neuen Arrays ist das Ergebnis deiner Funktion für das passende alte Element. Das Original bleibt unverändert.

### filter(): nur bestimmte Elemente behalten

`filter()` erzeugt ebenfalls ein **neues Array**, aber nur mit den Elementen, für die deine Funktion `true` liefert. Das neue Array kann daher kürzer sein.

```js run
const lernzeiten = [20, 45, 10, 60];

const inStunden = lernzeiten.map((minuten) => minuten / 60);
console.log(inStunden);

const lange = lernzeiten.filter((minuten) => minuten >= 30);
console.log(lange);

console.log(lernzeiten);
```

Die Ausgabe:

```text
[ 0.3333333333333333, 0.75, 0.16666666666666666, 1 ]
[ 45, 60 ]
[ 20, 45, 10, 60 ]
```

Schritt für Schritt: `map` rechnet jede Minutenzahl in Stunden um und liefert ein neues Array mit vier Werten. `filter` behält nur Zeiten ab 30 Minuten, also `45` und `60`. Das ursprüngliche Array `lernzeiten` ist am Ende immer noch vollständig.

**Probiere aus:** Ändere die Bedingung in `filter` so, dass nur Zeiten *unter* 30 Minuten übrig bleiben.

### Wann benutze ich was?

| Ich möchte … | Methode | Ergebnis |
| --- | --- | --- |
| für jedes Element etwas ausführen, z. B. ausgeben | `forEach` | nichts |
| jedes Element in etwas anderes umwandeln | `map` | neues Array, gleich lang |
| nur manche Elemente behalten | `filter` | neues Array, evtl. kürzer |

:::warn Häufiger Fehler
`map()` und `filter()` verändern das Original **nicht**. Wenn du das Ergebnis brauchst, musst du es in einer Variable speichern: `const lange = lernzeiten.filter(…)`. Sonst geht es verloren.
:::

## Eine kleine Aufgabenliste mit Arrays

Jetzt setzen wir alles zusammen. Die folgende Aufgabenliste besteht aus einem Array von Titeln. Wir fügen Aufgaben hinzu, entfernen eine, suchen nach einer und geben am Ende alles aus.

```js run
const aufgaben = ['Einkaufen', 'Lernen'];

aufgaben.push('Sport machen');
aufgaben.push('Putzen');

const position = aufgaben.indexOf('Lernen');
if (position !== -1) {
  console.log('„Lernen“ steht an Position', position);
}

aufgaben.shift();

const grossgeschrieben = aufgaben.map((titel) => titel.toUpperCase());
console.log(grossgeschrieben.join(' | '));
console.log(`Offene Aufgaben: ${aufgaben.length}`);
```

Die Ausgabe:

```text
„Lernen“ steht an Position 1
LERNEN | SPORT MACHEN | PUTZEN
Offene Aufgaben: 3
```

Beachte: Die Bedingung `if (position !== -1)` ist dir vielleicht noch neu. Sie führt den Code nur aus, wenn der Wert gefunden wurde. Mit solchen Entscheidungen beschäftigt sich die nächste Einheit.

## Zusammenfassung und Ausblick

### Zusammenfassung

- Ein **Array** speichert mehrere Werte in einer festen Reihenfolge: `const aufgaben = ['A', 'B', 'C'];`.
- Der **Index** beginnt bei **0**. Mit `aufgaben[0]` liest du, mit `aufgaben[0] = 'neu'` änderst du ein Element.
- `length` ist die Anzahl der Elemente, das letzte Element hat den Index `length - 1`.
- `indexOf(wert)` liefert die Position oder `-1`, wenn der Wert nicht vorkommt.
- `push` und `pop` arbeiten am **Ende**, `unshift` und `shift` am **Anfang**. Alle vier verändern das Array.
- `join(trenner)` macht aus einem Array einen Text, `split(trenner)` aus einem Text ein Array.
- `forEach` führt etwas für jedes Element aus, `map` wandelt jedes Element um, `filter` behält nur passende Elemente. `map` und `filter` liefern **neue** Arrays.

### Ausblick

Du hast jetzt eine Liste von Aufgaben. In der nächsten Einheit lernst du **Bedingungen** kennen. Damit entscheidet dein Programm, was passieren soll: Ist eine Aufgabe erledigt oder offen? Ist sie wichtig oder nicht? Danach folgen **Schleifen**, mit denen du eine ganze Liste Schritt für Schritt durchläufst.
