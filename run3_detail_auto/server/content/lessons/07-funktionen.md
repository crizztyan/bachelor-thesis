---
slug: funktionen
position: 7
title: Funktionen – Code wiederverwenden
summary: Du lernst, eigene Funktionen zu schreiben, ihnen Werte zu übergeben, Ergebnisse zurückzugeben und Funktionen selbst als Werte (Callbacks) zu verwenden.
minutes: 40
mdn: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Functions
goals:
  - Du verstehst, wozu Funktionen da sind, und kannst Funktionen von Methoden unterscheiden.
  - Du kannst eine eigene Funktion mit Parametern schreiben, aufrufen und mit return ein Ergebnis zurückgeben.
  - Du kennst den Unterschied zwischen Parametern und Argumenten.
  - Du kannst benannte, anonyme und Pfeilfunktionen schreiben.
  - Du verstehst globalen Gültigkeitsbereich sowie Funktions- und Blockbereich.
  - Du kannst Funktionen als Callbacks an andere Funktionen übergeben.
---

## Wozu brauchen wir Funktionen?

### Wo stehen wir?

In den Einheiten 1 bis 6 hast du die Grundlagen gelernt: Variablen, Rechnen, Text, Arrays, Bedingungen und Schleifen. Damit kannst du schon kleine Programme schreiben. Aber sobald ein Programm größer wird, taucht ein Problem auf: Du schreibst dieselben Zeilen immer wieder. Für unsere Aufgabenliste müssten wir zum Beispiel für jede Aufgabe denselben Code zum Ausgeben kopieren. Ändert sich später etwas, musst du jede Kopie einzeln ändern.

Dafür gibt es **Funktionen** (*functions*). Eine Funktion ist ein benannter Codeblock, den du einmal schreibst und beliebig oft aufrufen kannst. Du kannst dir ein Rezept vorstellen: Du schreibst es einmal auf und kochst es danach, so oft du willst.

### Funktionen kennst du schon

Du hast bereits Funktionen benutzt, auch wenn wir sie noch nicht so genannt haben. Funktionen stecken überall in JavaScript. Viele sind **eingebaut** (*built-in*), der Browser bringt sie also mit. Andere schreibst du selbst (*user-defined*).

```js run
const titel = '  Einkaufen gehen  ';
console.log(titel.trim());
console.log(Math.max(3, 8, 5));
console.log(Number('42') + 1);

const aufgaben = ['Wäsche', 'Sport'];
aufgaben.push('Lernen');
console.log(aufgaben.length);
```

Erwartete Ausgabe:

```text
Einkaufen gehen
8
43
3
```

Dieses Beispiel nutzt vier eingebaute Funktionen: `trim()`, `Math.max()`, `Number()` und `push()`.

### Funktion oder Methode?

Eine **Methode** (*method*) ist eine Funktion, die zu einem Objekt gehört. Du erkennst sie am Punkt vor dem Namen: `titel.trim()` gehört zum Text `titel`, `aufgaben.push()` zum Array `aufgaben`, `Math.max()` zum Objekt `Math`. Eine „freie“ Funktion wie `Number('42')` steht dagegen ohne Punkt. Mit Objekten beschäftigen wir uns in der nächsten Einheit genauer.

### Eine Funktion aufrufen

Eine Funktion **aufrufen** (*invoke*, *call*) bedeutet, sie auszuführen. Dafür schreibst du ihren Namen und danach runde Klammern: `Math.max(3, 8, 5)`. Die Klammern sind wichtig. Ohne sie ruft JavaScript die Funktion nicht auf, sondern behandelt sie nur als Wert.

:::tip Probiere aus
Ändere die Zahlen in `Math.max()`. Ersetze `trim()` durch `toUpperCase()`. Was passiert?
:::

## Eine eigene Funktion schreiben

### Aufbau

Mit dem Schlüsselwort `function` legst du eine eigene Funktion an. Man nennt das eine **Funktionsdeklaration** (*function declaration*):

```js run
function begruessen() {
  console.log('Willkommen bei deiner Aufgabenliste!');
}

begruessen();
begruessen();
```

Schritt für Schritt:

1. `function` sagt: Jetzt kommt eine Funktion.
2. `begruessen` ist der Name. Er beschreibt, was die Funktion tut. Funktionsnamen beginnen oft mit einem Verb.
3. `()` enthält später die Parameter (hier noch keine).
4. Zwischen `{` und `}` steht der **Rumpf** (*body*), also der Code, der bei einem Aufruf läuft.

Beim Definieren passiert noch nichts. Erst die beiden Aufrufe `begruessen();` führen den Rumpf aus. Deshalb erscheint die Meldung zweimal.

### Parameter und Argumente

Eine Funktion, die immer dasselbe tut, ist langweilig. Nützlicher wird sie, wenn du ihr Werte mitgibst. Die Platzhalter in der Klammer der Definition heißen **Parameter** (*parameters*). Die echten Werte, die du beim Aufruf einsetzt, heißen **Argumente** (*arguments*).

```js run
function aufgabeAusgeben(titel, erledigt) {
  const symbol = erledigt ? '[x]' : '[ ]';
  console.log(symbol + ' ' + titel);
}

aufgabeAusgeben('Einkaufen', false);
aufgabeAusgeben('Lektion lesen', true);
aufgabeAusgeben('Sport');
```

Erwartete Ausgabe:

```text
[ ] Einkaufen
[x] Lektion lesen
[ ] Sport
```

Was passiert hier?

- `titel` und `erledigt` sind die **Parameter**. Sie verhalten sich im Rumpf wie Variablen.
- Beim ersten Aufruf ist `'Einkaufen'` das **Argument** für `titel` und `false` das Argument für `erledigt`. Die Zuordnung geschieht nach der Reihenfolge.
- Beim dritten Aufruf fehlt das zweite Argument. Der Parameter `erledigt` hat dann den Wert `undefined`, und der wirkt in der Bedingung wie „falsch“.

Für fehlende Argumente kannst du einen **Standardwert** (*default value*) festlegen: `function begruessen(name = 'Gast') { … }`. Er gilt nur, wenn kein Argument übergeben wird.

:::info Parameter oder Argument?
Merkhilfe: Der *Parameter* steht in der Definition (Platzhalter), das *Argument* steht im Aufruf (konkreter Wert). Im Alltag werden beide Wörter oft vermischt. Wichtig ist, dass du den Unterschied kennst.
:::

## Ergebnisse zurückgeben

### Mit return arbeiten

Bisher haben unsere Funktionen etwas ausgegeben. Oft willst du aber ein **Ergebnis** weiterverwenden, zum Beispiel in einer Rechnung oder in einer Variablen. Dafür gibt es `return`. Es beendet die Funktion und liefert einen **Rückgabewert** (*return value*) an die Stelle, an der du die Funktion aufgerufen hast.

```js run
function prozentErledigt(erledigt, gesamt) {
  if (gesamt === 0) {
    return 0;
  }
  return Math.round((erledigt / gesamt) * 100);
}

const prozent = prozentErledigt(3, 8);
console.log(prozent);
console.log('Erledigt: ' + prozentErledigt(1, 4) + ' %');
console.log(prozentErledigt(0, 0));
```

Erwartete Ausgabe:

```text
38
Erledigt: 25 %
0
```

Der Aufruf `prozentErledigt(3, 8)` wird im Programm durch seinen Rückgabewert ersetzt. Deshalb kannst du ihn in eine Variable speichern oder in einen Text einbauen. Die Funktion rechnet `3 / 8 * 100 = 37,5` und rundet auf 38.

### Wichtige Regeln für return

- Sobald `return` erreicht wird, endet die Funktion sofort. Code danach wird nicht mehr ausgeführt. Im Beispiel verlässt `return 0;` die Funktion, wenn `gesamt` null ist. So vermeidest du eine Division durch null.
- Eine Funktion kann nur **einen** Wert zurückgeben.
- Ohne `return` gibt eine Funktion automatisch `undefined` zurück.

```js run
function ohneReturn() {
  console.log('Ich gebe nichts zurück.');
}

const ergebnis = ohneReturn();
console.log(ergebnis);
```

Erwartete Ausgabe:

```text
Ich gebe nichts zurück.
undefined
```

:::warn Ausgeben ist nicht zurückgeben
`console.log()` zeigt einen Wert nur an. Wenn du mit dem Ergebnis weiterrechnen willst, brauchst du `return`. Das ist einer der häufigsten Einsteigerfehler.
:::

### Unsere Aufgabenliste

Mit Parametern und `return` können wir einen ersten Baustein für die Aufgabenliste schreiben:

```js run
function aufgabeHinzufuegen(liste, titel) {
  liste.push(titel);
  return liste.length;
}

const aufgaben = [];
console.log(aufgabeHinzufuegen(aufgaben, 'Einkaufen'));
console.log(aufgabeHinzufuegen(aufgaben, 'Sport'));
console.log(aufgaben);
```

Erwartete Ausgabe:

```text
1
2
[ 'Einkaufen', 'Sport' ]
```

Die Funktion bekommt das Array selbst übergeben (nicht eine Kopie). Deshalb verändert `push()` im Inneren das Array `aufgaben` von außen.

## Funktionen schreiben: benannt, anonym und als Pfeil

JavaScript kennt mehrere Schreibweisen für Funktionen. Sie tun im Kern dasselbe.

```js run
// 1. Benannte Funktion (Deklaration)
function verdoppeln(zahl) {
  return zahl * 2;
}

// 2. Anonyme Funktion, in einer Variablen gespeichert
const verdreifachen = function (zahl) {
  return zahl * 3;
};

// 3. Pfeilfunktion (arrow function)
const halbieren = (zahl) => zahl / 2;
const begruessung = () => 'Hallo!';

console.log(verdoppeln(4), verdreifachen(4), halbieren(4), begruessung());
```

Erwartete Ausgabe:

```text
8 12 2 Hallo!
```

### Benannt und anonym

Eine **benannte Funktion** (*named function*) hat direkt hinter `function` einen Namen. Eine **anonyme Funktion** (*anonymous function*) hat keinen eigenen Namen. Du speicherst sie in einer Variablen oder übergibst sie direkt an eine andere Funktion (dazu später mehr). Eine Funktion in einer Variablen heißt auch **Funktionsausdruck** (*function expression*).

Ein praktischer Unterschied: Eine Deklaration mit `function name() {}` kannst du schon *vor* der Stelle aufrufen, an der sie im Code steht. Bei `const f = function () {}` geht das nicht, hier musst du zuerst definieren und dann aufrufen.

### Pfeilfunktionen

Die **Pfeilfunktion** (*arrow function*) ist eine kurze Schreibweise mit `=>`. Sie wird in modernem JavaScript sehr häufig verwendet.

- Mit einem Parameter darfst du die Klammern weglassen: `zahl => zahl * 2`. In diesem Kurs schreiben wir sie meistens trotzdem, das ist einheitlicher.
- Ohne Parameter brauchst du leere Klammern: `() => 'Hallo!'`.
- Steht nach dem Pfeil nur **ein Ausdruck** ohne geschweifte Klammern, ist er automatisch der Rückgabewert. Du brauchst kein `return`.
- Mit geschweiften Klammern `{ … }` brauchst du wieder ein ausdrückliches `return`:

```js run
const prozent = (erledigt, gesamt) => {
  const bruch = erledigt / gesamt;
  return Math.round(bruch * 100);
};
console.log(prozent(1, 2));
```

Probiere aus: Entferne das Wort `return`. Was gibt die Funktion jetzt zurück?

## Gültigkeitsbereich (Scope)

Der **Gültigkeitsbereich** (*scope*) legt fest, wo im Code eine Variable sichtbar ist. Das ist wie bei Zimmern: Was im Wohnzimmer liegt, siehst du im Badezimmer nicht.

### Global und lokal

- **Globaler Bereich** (*global scope*): Variablen außerhalb jeder Funktion und jedes Blocks. Sie sind überall sichtbar.
- **Funktionsbereich** (*function scope*): Variablen, die in einer Funktion deklariert werden (auch Parameter), gibt es nur innerhalb dieser Funktion.
- **Blockbereich** (*block scope*): Mit `let` und `const` deklarierte Variablen gelten nur innerhalb des Blocks `{ … }`, in dem sie stehen, etwa in einem `if` oder einer Schleife.

```js run
const projekt = 'Aufgabenliste';

function zeigeProjekt() {
  const minuten = 25;
  console.log(projekt + ': ' + minuten + ' Minuten');
}

zeigeProjekt();

const anzahl = 5;
if (anzahl > 3) {
  const meldung = 'Viele Aufgaben!';
  console.log(meldung);
}
console.log(typeof meldung);
```

Erwartete Ausgabe:

```text
Aufgabenliste: 25 Minuten
Viele Aufgaben!
undefined
```

Die Funktion darf `projekt` lesen, weil die Variable global ist. `meldung` gibt es nur im `if`-Block. Außerhalb kennt JavaScript den Namen nicht. `typeof` liefert für einen unbekannten Namen `'undefined'`, statt einen Fehler zu melden. Greifst du direkt darauf zu, gibt es einen Fehler:

```js run error
function berechne() {
  const ergebnis = 42;
}

berechne();
console.log(ergebnis);
```

Das ergibt `ReferenceError: ergebnis is not defined`. Die Variable lebt nur, während die Funktion läuft.

### Warum ist das nützlich?

Lokale Variablen verhindern, dass sich Funktionen gegenseitig stören. Zwei Funktionen dürfen beide eine Variable `summe` haben, ohne dass sie voneinander wissen. Dein Code wird dadurch übersichtlicher und sicherer.

:::tip Faustregel
Deklariere Variablen so lokal wie möglich. Globale Variablen nur dann, wenn wirklich das ganze Programm sie braucht. Wenn du etwas aus einer Funktion nach außen geben willst, nutze `return`.
:::

## Callback-Funktionen

Funktionen sind in JavaScript **Werte**, genau wie Zahlen oder Text. Du kannst sie in Variablen speichern und als Argumente an andere Funktionen übergeben. Eine Funktion, die als Argument übergeben und später von der anderen Funktion aufgerufen wird, heißt **Callback** (*callback function*, „Rückruf“).

```js run
function wiederhole(anzahl, aktion) {
  for (let i = 1; i <= anzahl; i++) {
    aktion(i);
  }
}

function meldeNummer(nummer) {
  console.log('Durchlauf ' + nummer);
}

wiederhole(3, meldeNummer);
wiederhole(2, (n) => console.log('Anonym: ' + n));
```

Erwartete Ausgabe:

```text
Durchlauf 1
Durchlauf 2
Durchlauf 3
Anonym: 1
Anonym: 2
```

Beobachte genau: Es heißt `wiederhole(3, meldeNummer)` und **nicht** `meldeNummer()`. Mit Klammern würdest du die Funktion sofort aufrufen und ihr *Ergebnis* übergeben. Ohne Klammern übergibst du die Funktion selbst. Die Funktion `wiederhole` ruft sie dann auf, wann sie will.

### Wozu das Ganze?

Callbacks machen Funktionen flexibel. `wiederhole` weiß nicht, *was* getan wird, nur *wie oft*. Den Rest bestimmt, wer die Funktion benutzt. Du kennst das Muster schon aus Einheit 4: `forEach()`, `map()` und `filter()` erwarten alle eine Funktion als Argument. Auch Timer funktionieren so:

```js run
const titel = ['Einkaufen', 'Sport', 'Lernen'];

titel.forEach((eintrag, index) => {
  console.log((index + 1) + '. ' + eintrag);
});

const grossgeschrieben = titel.map((eintrag) => eintrag.toUpperCase());
console.log(grossgeschrieben);

const lange = titel.filter((eintrag) => eintrag.length > 5);
console.log(lange);

setTimeout(() => console.log('Erinnerung: Zeit für die erste Aufgabe!'), 500);
console.log('Das steht zuerst, der Timer kommt später.');
```

Erwartete Ausgabe:

```text
1. Einkaufen
2. Sport
3. Lernen
[ 'EINKAUFEN', 'SPORT', 'LERNEN' ]
[ 'Einkaufen', 'Lernen' ]
Das steht zuerst, der Timer kommt später.
Erinnerung: Zeit für die erste Aufgabe!
```

`setTimeout()` ruft den Callback erst nach 500 Millisekunden auf. In der Zwischenzeit läuft das Programm weiter. Genau dieses „später aufrufen“ ist der Hauptgrund für Callbacks, zum Beispiel für Klicks auf Buttons oder für geladene Daten. Beides kommt in späteren Einheiten vor.

Probiere aus: Ändere die Bedingung in `filter()`, zum Beispiel auf `eintrag.length > 8`, oder schreibe eine eigene Funktion und übergib sie an `forEach()`.

## Zusammenfassung

- Eine **Funktion** ist ein benannter, wiederverwendbarer Codeblock. Du definierst sie einmal und rufst sie mit `name()` beliebig oft auf.
- Eine **Methode** ist eine Funktion, die zu einem Objekt gehört (`text.trim()`).
- **Parameter** stehen in der Definition, **Argumente** beim Aufruf. Fehlende Argumente werden zu `undefined` (oder zum Standardwert).
- `return` beendet die Funktion und liefert ein Ergebnis. Ohne `return` ist das Ergebnis `undefined`.
- Funktionen schreibst du als Deklaration (`function name() {}`), als anonymen Funktionsausdruck oder als Pfeilfunktion (`() => …`).
- Variablen aus Funktionen oder Blöcken sind nur dort sichtbar (**Scope**). Globale Variablen sieht man überall.
- Ein **Callback** ist eine Funktion, die als Argument an eine andere Funktion übergeben wird. Du übergibst den Namen ohne Klammern.

### Ausblick

In der nächsten Einheit lernst du **Objekte** kennen. Damit fasst du die Eigenschaften einer Aufgabe (Titel, Status, Dauer) in einem einzigen Wert zusammen und gibst ihr eigene Methoden. Du erfährst auch, was es mit dem Schlüsselwort `this` auf sich hat.
