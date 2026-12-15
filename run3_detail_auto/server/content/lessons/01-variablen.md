---
slug: variablen
position: 1
title: Variablen – Informationen speichern
summary: Variablen sind benannte Behälter für Werte. Du lernst, sie mit let und const anzulegen, sinnvoll zu benennen und die wichtigsten Datentypen zu unterscheiden.
minutes: 35
mdn: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables
goals:
  - Du verstehst, was eine Variable ist und warum jedes Programm Variablen braucht.
  - Du kannst Variablen mit let anlegen, ihnen Werte zuweisen und diese später ändern.
  - Du kannst Konstanten mit const anlegen und weißt, wann du let und wann const verwendest.
  - Du kannst Variablen nach bewährten Regeln benennen (camelCase, sprechende Namen).
  - Du kennst die wichtigsten Datentypen (String, Number, Boolean, Array, Object, undefined, null) und kannst sie mit typeof prüfen.
---

## Wo stehen wir? Wozu Variablen?

In der Einführung hast du gesehen, was JavaScript ist, und mit `console.log()` deine ersten Ausgaben erzeugt. Dabei standen die Werte immer direkt im Befehl, zum Beispiel `console.log('Hallo Welt!')`. Das reicht für einen ersten Test, aber ein echtes Programm muss sich Dinge **merken** können.

Stell dir unsere Aufgabenliste vor, die in diesem Kurs Stück für Stück entsteht. Eine einzelne Aufgabe hat einen Titel („Milch kaufen“), einen Status (erledigt oder offen) und vielleicht eine geschätzte Lernzeit. Das Programm muss diese Informationen irgendwo ablegen, später wieder lesen und manchmal ändern, zum Beispiel wenn du die Aufgabe abhakst. Genau dafür gibt es **Variablen**.

### Was ist eine Variable?

Eine Variable (*variable*) ist ein **benannter Behälter für einen Wert**. Du kannst dir eine Schublade mit einem Etikett vorstellen:

- Das **Etikett** ist der Name der Variablen, zum Beispiel `titel`.
- Der **Inhalt** ist der Wert, zum Beispiel der Text `'Milch kaufen'`.

Immer wenn du den Namen schreibst, holt der Computer den Inhalt der Schublade. Und du kannst den Inhalt austauschen, ohne das Etikett zu ändern. Daher kommt auch der Name: Eine Variable ist *veränderlich* (lateinisch *variabilis*).

Variablen gibt es in praktisch **jeder Programmiersprache**, nicht nur in JavaScript. Wer das Prinzip einmal verstanden hat, kann es überall wiederverwenden. Der Vorteil gegenüber festen Werten: Du schreibst den Wert nur einmal an einer Stelle auf. Ändert er sich, musst du nur diese eine Stelle anpassen, und alles, was die Variable benutzt, passt sich automatisch an.

### Kurz gefasst

- Eine Variable hat einen **Namen** und einen **Wert**.
- Programme brauchen Variablen, um sich Informationen zu merken und mit ihnen zu arbeiten.

## Variablen mit let anlegen

In JavaScript legst du eine Variable mit dem Schlüsselwort `let` an. Das Anlegen nennt man **Deklaration** (*declaration*). Danach gibst du ihr mit dem Gleichheitszeichen `=` einen ersten Wert. Das nennt man **Initialisierung** (*initialization*).

```js run
let titel = 'Milch kaufen';
console.log(titel);
```

Schritt für Schritt passiert Folgendes:

1. `let titel` legt eine neue Variable mit dem Namen `titel` an.
2. `=` ist der **Zuweisungsoperator** (*assignment operator*). Er speichert den Wert rechts in der Variablen links. Das Gleichheitszeichen bedeutet hier also nicht „ist gleich“ wie in der Mathematik, sondern „speichere in“.
3. `'Milch kaufen'` ist der Wert, ein Text.
4. `console.log(titel)` schreibt nicht das Wort „titel“, sondern den **Inhalt** der Variablen in die Ausgabe.

Beachte: Der Name `titel` steht ohne Anführungszeichen. Mit Anführungszeichen (`'titel'`) wäre es einfach der Text „titel“.

### Deklarieren und initialisieren getrennt

Du kannst beide Schritte auch getrennt ausführen. Eine Variable ohne Startwert hat automatisch den Wert `undefined` („nicht definiert“):

```js run
let lernzeit;
console.log(lernzeit);

lernzeit = 25;
console.log(lernzeit);
```

Zuerst ist die Variable leer (`undefined`), danach enthält sie die Zahl `25`. In der Praxis schreibst du aber meistens beides in einer Zeile.

### Werte ändern (neu zuweisen)

Eine mit `let` angelegte Variable kannst du später **neu zuweisen** (*reassign*). Dafür schreibst du nur den Namen, ein `=` und den neuen Wert. Das Wort `let` kommt dabei **nicht** noch einmal vor, denn die Variable existiert ja schon.

```js run
let erledigt = false;
console.log('Erledigt?', erledigt);

erledigt = true;
console.log('Erledigt?', erledigt);
```

Probiere aus: Füge eine dritte Zeile hinzu, die `erledigt` wieder auf `false` setzt, und gib sie erneut aus.

Du kannst den neuen Wert auch aus dem alten berechnen. Zuerst wird die rechte Seite ausgewertet, dann wird das Ergebnis gespeichert:

```js run
let anzahlAufgaben = 3;
anzahlAufgaben = anzahlAufgaben + 1;
console.log(anzahlAufgaben);
```

:::warn Typische Fehler mit let
- `let titel = 'A'; let titel = 'B';` führt zu einem Fehler, denn eine Variable darf nur **einmal** deklariert werden. Zum Ändern schreibst du `titel = 'B';` ohne `let`.
- Eine Variable muss deklariert sein, bevor du sie benutzt. Sonst meldet JavaScript einen Fehler, zum Beispiel `ReferenceError: x is not defined`.
:::

## Konstanten mit const

Nicht alles soll sich ändern. Die maximale Anzahl an Aufgaben pro Liste, der Name der App oder die Zahl der Tage einer Woche bleiben gleich. Für solche Werte gibt es das Schlüsselwort `const` (von *constant*, Konstante).

```js run
const appName = 'Meine Aufgabenliste';
const maxAufgaben = 10;
console.log(appName, maxAufgaben);
```

Eine Konstante muss **sofort bei der Deklaration** einen Wert bekommen. Danach lässt sie sich nicht mehr neu zuweisen. Wenn du es trotzdem versuchst, bricht das Programm mit einem Fehler ab. Das folgende Beispiel soll genau das zeigen:

```js run error
const maxAufgaben = 10;
console.log(maxAufgaben);

maxAufgaben = 20;
console.log('Diese Zeile wird nie erreicht.');
```

Du siehst die Fehlermeldung `TypeError: Assignment to constant variable.` Das ist kein Unglück, sondern ein Schutz: `const` sagt allen, die deinen Code lesen: „Dieser Wert ändert sich nicht.“ Und JavaScript passt darauf auf.

### let oder const?

| | `let` | `const` |
| --- | --- | --- |
| Neu zuweisen möglich? | ja | nein |
| Wert beim Anlegen nötig? | nein | ja |
| Wann verwenden? | Wert ändert sich (Zähler, Status) | Wert bleibt gleich (Einstellungen, Namen) |

Eine bewährte Faustregel lautet: **Nimm standardmäßig `const`.** Wechsle zu `let` nur dann, wenn du den Wert später wirklich ändern musst. So entstehen weniger versehentliche Änderungen und der Code wird leichter zu verstehen.

In der Aufgabenliste könnte das so aussehen: Der Titel einer bestehenden Aufgabe wird nicht mehr geändert (`const`), der Status wechselt aber von offen zu erledigt (`let`).

:::info Und `var`?
In älterem Code begegnet dir noch das Schlüsselwort `var`. Es macht dasselbe wie `let`, hat aber ein paar überraschende Eigenheiten. Heute nutzt man `let` und `const`. Wir verwenden `var` in diesem Kurs nicht.
:::

## Gute Namen für Variablen

Den Namen einer Variablen wählst du selbst. Dafür gibt es feste Regeln und gute Gewohnheiten.

### Regeln (sonst gibt es einen Fehler)

- Erlaubt sind Buchstaben, Ziffern, der Unterstrich `_` und das Dollarzeichen `$`.
- Der Name darf **nicht mit einer Ziffer** beginnen (`2aufgabe` ist falsch, `aufgabe2` ist richtig).
- Keine Leerzeichen und keine Bindestriche (`meine aufgabe` und `meine-aufgabe` sind falsch).
- Reservierte Wörter wie `let`, `const`, `if` oder `class` sind als Namen verboten.
- Groß- und Kleinschreibung zählt: `titel` und `Titel` sind zwei verschiedene Variablen.

### Gewohnheiten (damit andere dich verstehen)

- **camelCase:** Der Name beginnt klein, jedes weitere Wort beginnt groß: `anzahlErledigt`, `geschaetzteLernzeit`. Die Großbuchstaben sehen aus wie Höcker eines Kamels (*camel*).
- **Sprechende Namen:** `anzahlErledigt` ist viel besser als `x` oder `a1`. Nach einem halben Jahr weißt du sonst nicht mehr, was `x` bedeutet.
- **Keine Umlaute und kein ß** in Namen. Sie sind technisch erlaubt, verursachen aber leicht Probleme. Schreibe `groesse` statt `größe`.
- **Konstanten:** Manche Teams schreiben fest eingebaute Einstellungen in GROSSBUCHSTABEN mit Unterstrichen (`MAX_AUFGABEN`). In diesem Kurs bleiben wir bei camelCase, auch für `const`.

```js run
const maxAufgaben = 10;
const titelDerAufgabe = 'Hausaufgaben machen';
let anzahlErledigt = 0;
let istErledigt = false;

console.log(titelDerAufgabe, anzahlErledigt, istErledigt, maxAufgaben);
```

Der Name `istErledigt` ist ein gutes Muster für Wahr/Falsch-Werte: Er klingt wie eine Ja/Nein-Frage („Ist die Aufgabe erledigt?“).

:::tip Probiere aus
Ändere `anzahlErledigt` in `anzahlerledigt` (nur kleingeschrieben) und führe das Beispiel aus. Du siehst eine Fehlermeldung, weil JavaScript Groß- und Kleinschreibung unterscheidet.
:::

## Die wichtigsten Datentypen

Eine Variable kann Werte **unterschiedlicher Art** speichern. Diese Art heißt **Datentyp** (*data type*). Du musst den Typ nicht angeben, JavaScript erkennt ihn am Wert. Die wichtigsten Typen für den Anfang:

| Typ | Beispiel | Verwendung in der Aufgabenliste |
| --- | --- | --- |
| String (Text) | `'Milch kaufen'` | Titel einer Aufgabe |
| Number (Zahl) | `25` oder `3.5` | Lernzeit in Minuten |
| Boolean (Wahrheitswert) | `true` oder `false` | erledigt oder offen |
| Array (Liste) | `['A', 'B', 'C']` | alle Aufgaben |
| Object (Objekt) | `{ titel: 'A', erledigt: false }` | eine Aufgabe mit mehreren Eigenschaften |

### String, Number und Boolean

- **String:** Ein Text steht in Anführungszeichen. Einfache (`'…'`) und doppelte (`"…"`) sind gleichwertig, du musst nur am Ende dasselbe Zeichen verwenden wie am Anfang.
- **Number:** Zahlen schreibst du ohne Anführungszeichen. Ganze Zahlen und Kommazahlen sind derselbe Typ. Als Dezimaltrenner dient der **Punkt**: `3.5`, nicht `3,5`.
- **Boolean:** Es gibt nur zwei Werte, `true` (wahr) und `false` (falsch), ohne Anführungszeichen. Sie sind benannt nach dem Mathematiker George Boole.

### Array und Object

- Ein **Array** speichert mehrere Werte in einer Reihenfolge, in eckigen Klammern, getrennt durch Kommas. Arrays bekommen bald eine eigene Einheit.
- Ein **Object** bündelt zusammengehörige Werte unter Namen, in geschweiften Klammern. Auch dafür folgt später eine eigene Einheit.

Hier siehst du alle fünf Typen zusammen. Die Details zu Arrays und Objekten lernst du später, jetzt genügt es, sie zu erkennen:

```js run
const titel = 'Milch kaufen';
const lernzeit = 25;
const erledigt = false;
const titelListe = ['Milch kaufen', 'Mathe üben', 'Sport machen'];
const aufgabe = { titel: 'Milch kaufen', erledigt: false };

console.log(titel);
console.log(lernzeit);
console.log(erledigt);
console.log(titelListe[0]);
console.log(aufgabe.titel);
```

Die letzten beiden Zeilen greifen auf einen Teil des Inhalts zu: `titelListe[0]` ist das erste Element der Liste (gezählt wird ab 0), `aufgabe.titel` ist die Eigenschaft `titel` des Objekts.

### Zahlen und Text sind nicht dasselbe

Der Wert `'25'` (mit Anführungszeichen) ist ein **Text**, der zufällig aus Ziffern besteht, und keine Zahl. Das wird später beim Rechnen wichtig. Merke dir: Anführungszeichen machen aus allem einen String.

## Den Typ prüfen, undefined und null

Wenn du nicht sicher bist, welchen Typ ein Wert hat, hilft der Operator `typeof` (*type of*). Er liefert den Namen des Typs als Text.

```js run
console.log(typeof 'Milch kaufen');
console.log(typeof 25);
console.log(typeof true);
console.log(typeof '25');
console.log(typeof undefined);
```

Die Ausgabe sieht so aus:

```text
string
number
boolean
string
undefined
```

Beachte die vierte Zeile: `'25'` in Anführungszeichen ist ein `string`.

### undefined und null

Zwei besondere Werte bedeuten „es ist nichts da“, aber auf unterschiedliche Art:

- `undefined` bedeutet: „Hier wurde noch kein Wert vergeben.“ JavaScript setzt ihn automatisch ein, zum Beispiel bei einer Variablen ohne Startwert.
- `null` bedeutet: „Hier ist absichtlich kein Wert.“ Du setzt ihn selbst, zum Beispiel für eine Aufgabe, die noch kein Fälligkeitsdatum hat.

```js run
let faelligkeit = null;
let prioritaet;

console.log(faelligkeit);
console.log(prioritaet);
console.log(typeof prioritaet);
```

### Besonderheiten von typeof

`typeof` ist hilfreich, hat aber zwei Eigenheiten, die du kennen solltest:

- `typeof null` ergibt `'object'`. Das ist ein bekannter, historisch bedingter Fehler der Sprache, der nie behoben wurde.
- Auch Arrays ergeben `'object'`, denn technisch sind Arrays besondere Objekte. Ob etwas ein Array ist, prüfst du mit `Array.isArray(wert)`.

```js run
console.log(typeof null);
console.log(typeof ['A', 'B']);
console.log(Array.isArray(['A', 'B']));
console.log(Array.isArray('A'));
```

:::info Variablen sind nicht an einen Typ gebunden
Mit `let` kannst du den Typ des Inhalts später wechseln: erst eine Zahl, dann einen Text. JavaScript erlaubt das, aber es ist selten klug. Eine Variable `lernzeit`, die mal eine Zahl und mal ein Text ist, führt schnell zu Fehlern. Bleibe pro Variable bei einer Art von Wert.
:::

## Zusammenfassung und Ausblick

### Zusammenfassung

- Eine **Variable** ist ein benannter Behälter für einen Wert. Du legst sie an (**deklarieren**), gibst ihr einen Startwert (**initialisieren**) und liest sie über ihren Namen.
- Mit **`let`** deklarierte Variablen kannst du neu zuweisen: `zaehler = zaehler + 1;`. Beim Neuzuweisen steht kein `let` mehr davor.
- Mit **`const`** deklarierte Konstanten bekommen sofort einen Wert und lassen sich nicht neu zuweisen. Faustregel: erst `const`, nur bei Bedarf `let`.
- Gute Namen sind **sprechend**, in **camelCase**, ohne Umlaute und ohne Leerzeichen. Für Ja/Nein-Werte passen Namen wie `istErledigt`.
- Die wichtigsten Datentypen sind **String**, **Number**, **Boolean**, **Array** und **Object**. Dazu kommen `undefined` (noch kein Wert) und `null` (absichtlich leer).
- `typeof` verrät den Typ eines Werts. Bei `null` und Arrays liefert es `'object'`.

### Ausblick

Unsere Aufgabenliste kann jetzt Titel, Status und Lernzeit einer Aufgabe speichern. In der nächsten Einheit **Math** lernst du, mit Zahlen zu rechnen: Wie viele Aufgaben sind erledigt, wie viel Prozent sind das, und wie vergleichst du Werte miteinander? Dort erfährst du auch, warum `'25'` und `25` beim Rechnen einen großen Unterschied machen.
