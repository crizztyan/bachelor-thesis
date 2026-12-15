---
slug: text
position: 3
title: Text – Strings erstellen und bearbeiten
summary: Du schreibst Text in JavaScript (Strings), setzt ihn mit Variablen zusammen, maskierst Sonderzeichen und nutzt die wichtigsten String-Methoden zum Suchen und Umformen.
minutes: 40
mdn: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Strings
goals:
  - Du kannst Strings mit passenden Anführungszeichen schreiben und mit + verketten.
  - Du kannst Sonderzeichen wie Anführungszeichen, Backslash und Zeilenumbruch mit einem Backslash maskieren.
  - Du kannst Template-Literale mit Variablen und über mehrere Zeilen verwenden.
  - Du kannst mit length, toString(), includes(), indexOf() und slice() Texte untersuchen.
  - Du kannst Texte mit toLowerCase(), toUpperCase(), trim() und replace() umformen und mit split() zerlegen.
---

## Wo stehen wir? Strings erstellen

Bisher haben wir mit Zahlen gerechnet: Wie viele Aufgaben sind erledigt, wie viel Prozent sind das? Aber was in einer Aufgabenliste vor allem zählt, ist **Text**: der Titel jeder Aufgabe, eine Beschreibung, die Meldung „3 von 8 erledigt“. In dieser Einheit lernst du, Text zu schreiben, aus Teilen zusammenzusetzen und zu bearbeiten, zum Beispiel um alle Titel einheitlich zu formatieren.

Ein Text heißt in der Programmierung **String** (*string*, „Zeichenkette“), weil er aus einer Kette einzelner Zeichen besteht. Du erzeugst ihn, indem du Zeichen zwischen **Anführungszeichen** schreibst. Du hast das schon getan. Eine solche feste Schreibweise im Code heißt **Literal** (*string literal*).

Es gibt drei Arten von Anführungszeichen:

| Schreibweise | Beispiel | Besonderheit |
| --- | --- | --- |
| einfach | `'Milch kaufen'` | der Normalfall |
| doppelt | `"Milch kaufen"` | gleichwertig zu einfach |
| Backticks | siehe unten | Template-Literal mit Extras |

### Die Anführungszeichen müssen zusammenpassen

Ein String muss mit demselben Zeichen **enden**, mit dem er **beginnt**. `'Hallo"` ist ein Fehler, denn JavaScript sucht vergeblich das zweite einfache Anführungszeichen. Suche dir einen Stil aus (in diesem Kurs: einfache) und bleibe dabei.

Ein Vorteil von zwei Varianten: Steckt im Text selbst ein Anführungszeichen, wählst du für den Text einfach die andere Sorte:

```js run
const titel = 'Milch kaufen';
const zitat = "Er sagte: 'Fang heute an!'";
console.log(titel);
console.log(zitat);
```

Probiere aus: Was passiert, wenn du in `zitat` außen ebenfalls einfache Anführungszeichen setzt? Du bekommst eine Fehlermeldung, denn JavaScript glaubt, der String ende beim ersten inneren Anführungszeichen. Wie du das löst, zeigt der nächste Abschnitt.

## Strings verbinden und Sonderzeichen

### Verketten mit +

Texte hängst du mit dem Operator `+` aneinander. Das nennt man **Verkettung** (*concatenation*). In der Math-Einheit hast du schon gesehen, dass `'25' + 5` zu `'255'` wird, das ist genau dieses Verhalten.

```js run
const vorname = 'Anna';
const titel = 'Milch kaufen';
const satz = 'Aufgabe von ' + vorname + ': ' + titel;
console.log(satz);
```

Beachte die Leerzeichen innerhalb der Anführungszeichen. Der Computer fügt keine automatisch hinzu: `'von' + vorname` ergäbe `vonAnna`.

Drei typische Stolpersteine bei Strings:

- **Fehlende Anführungszeichen:** `console.log(Milch)` sucht eine Variable namens `Milch` und meldet einen Fehler. Mit Anführungszeichen (`'Milch'`) ist es ein Text.
- **Vergessene Leerzeichen:** Beim Verketten gibt es kein automatisches Leerzeichen.
- **Zahl oder Text?** `'3' + '4'` ergibt `'34'`, nicht `7`. Das kennst du aus der Math-Einheit.

### Sonderzeichen maskieren (Escapes)

Was, wenn der Text ein Anführungszeichen **derselben Sorte** enthält, zum Beispiel einen Apostroph? Dann setzt du vor das Zeichen einen **Backslash** `\`. Das heißt *escapen* (maskieren): „Dieses Zeichen gehört zum Text, es beendet ihn nicht.“

| Schreibweise | Ergebnis |
| --- | --- |
| `\'` | ein einfaches Anführungszeichen |
| `\"` | ein doppeltes Anführungszeichen |
| `\\` | ein Backslash |
| `\n` | ein Zeilenumbruch (*newline*) |

```js run
console.log('Das ist\'s!');
console.log("Sie sagte \"Hallo\".");
console.log('Ordner: C:\\Aufgaben');
console.log('Zeile 1\nZeile 2');
```

Die Ausgabe:

```text
Das ist's!
Sie sagte "Hallo".
Ordner: C:\Aufgaben
Zeile 1
Zeile 2
```

Der Backslash selbst ist also ein Sonderzeichen. Willst du ihn im Text haben, schreibst du ihn doppelt.

:::tip Welche Variante?
Am einfachsten ist es oft, die **andere** Anführungszeichen-Sorte für den Text zu wählen (`"Das ist's!"`). Escapes brauchst du, wenn beide Sorten im Text vorkommen oder für `\n` und `\\`.
:::

## Template-Literale

Lange Ketten aus `+` und Anführungszeichen sind mühsam und fehleranfällig. Es gibt eine bessere Lösung: **Template-Literale** (*template literals*). Du schreibst den Text zwischen **Backticks** (das ist das schräge Hochkomma, auf der deutschen Tastatur bei Umschalt + Akzent-Taste). Variablen und Rechnungen fügst du mit `${ … }` ein.

```js run
const titel = 'Milch kaufen';
const lernzeit = 25;

console.log(`Aufgabe: ${titel} (${lernzeit} Min.)`);
console.log(`In einer Stunde schaffst du ${60 / lernzeit} solche Aufgaben.`);
```

Schritt für Schritt:

1. Der Text beginnt und endet mit einem Backtick.
2. Alles in `${ … }` wird **als JavaScript ausgewertet**: ein Variablenname, aber auch eine Rechnung oder ein Methodenaufruf.
3. Das Ergebnis wird in den Text eingesetzt, Zahlen werden dabei automatisch zu Text.

Ein weiterer Vorteil: Template-Literale dürfen sich über **mehrere Zeilen** erstrecken. Jeder Zeilenumbruch im Code bleibt im Text erhalten, du brauchst kein `\n`.

```js run
const anzahlAufgaben = 8;
const anzahlErledigt = 6;
const prozent = Math.round(anzahlErledigt / anzahlAufgaben * 100);

const bericht = `Deine Aufgabenliste:
- Aufgaben insgesamt: ${anzahlAufgaben}
- Davon erledigt: ${anzahlErledigt}
- Fortschritt: ${prozent} %`;

console.log(bericht);
```

Probiere aus: Setze `anzahlErledigt` auf `8` und führe das Beispiel erneut aus. Der Bericht passt sich automatisch an.

:::info Ab jetzt
In diesem Kurs verwenden wir Template-Literale, sobald Variablen in einem Text vorkommen. Für feste Texte genügen einfache Anführungszeichen.
:::

## Texte untersuchen

Strings haben **Eigenschaften** und **Methoden**. Eine Eigenschaft (*property*) ist ein Wert, der zum String gehört. Eine Methode (*method*) ist eine kleine Funktion, die zum String gehört: Du schreibst sie mit einem Punkt hinter den Text oder die Variable und mit Klammern. Methoden verändern den ursprünglichen String **nie**. Strings sind unveränderlich, jede Methode liefert einen **neuen** Wert zurück, den du in einer Variablen speichern oder ausgeben kannst.

### length: die Länge

`length` verrät, wie viele Zeichen ein String hat (Leerzeichen zählen mit). Hier folgen keine Klammern, denn `length` ist eine Eigenschaft.

### toString(): in Text umwandeln

`toString()` macht aus einem Wert wie einer Zahl oder einem Boolean einen String. Beachte, dass du bei Zahlen-Literalen eine Variable oder Klammern brauchst.

### includes() und indexOf(): suchen

- `includes(suchtext)` antwortet mit `true` oder `false`, ob der Suchtext vorkommt.
- `indexOf(suchtext)` liefert die **Position** (den *Index*) des ersten Treffers. Gezählt wird ab **0**. Wird nichts gefunden, ist das Ergebnis `-1`.
- Beide unterscheiden **Groß- und Kleinschreibung**.

```js run
const titel = 'Milch kaufen';

console.log(titel.length);
console.log(titel.includes('kaufen'));
console.log(titel.includes('kaufen!'));
console.log(titel.includes('milch'));
console.log(titel.indexOf('kaufen'));
console.log(titel.indexOf('Brot'));

const lernzeit = 25;
console.log(lernzeit.toString() + ' Minuten');
```

Die Ausgabe:

```text
12
true
false
false
6
-1
25 Minuten
```

Warum `6`? Die Zeichen werden ab 0 durchnummeriert: `M` ist 0, `i` 1, `l` 2, `c` 3, `h` 4, das Leerzeichen 5 und das `k` von „kaufen“ steht an Position 6.

### Einzelne Zeichen lesen

Auf ein einzelnes Zeichen greifst du mit eckigen Klammern und der Position zu: `titel[0]` ist das erste Zeichen. Das letzte Zeichen hat die Position `titel.length - 1`, denn bei 12 Zeichen geht die Zählung von 0 bis 11.

```js run
const titel = 'Milch kaufen';
console.log(titel[0]);
console.log(titel[titel.length - 1]);
console.log(titel[100]);
```

Du siehst `M`, `n` und `undefined`. An einer Position, die es nicht gibt, meldet JavaScript keinen Fehler, sondern liefert `undefined`.

### slice(): einen Teil ausschneiden

`slice(start, ende)` schneidet einen Ausschnitt heraus. Das Zeichen an `start` ist dabei, das an `ende` nicht mehr. Lässt du `ende` weg, geht der Ausschnitt bis zum Schluss. Negative Zahlen zählen vom Ende her.

```js run
const titel = 'Milch kaufen';

console.log(titel.slice(0, 5));
console.log(titel.slice(6));
console.log(titel.slice(-6));
```

Das ergibt `Milch`, `kaufen` und noch einmal `kaufen`.

## Texte umformen

Die folgenden Methoden geben ebenfalls einen neuen String zurück.

| Methode | Wirkung | Beispiel | Ergebnis |
| --- | --- | --- | --- |
| `toUpperCase()` | alles groß | `'abc'.toUpperCase()` | `'ABC'` |
| `toLowerCase()` | alles klein | `'ABC'.toLowerCase()` | `'abc'` |
| `trim()` | Leerzeichen am Anfang und Ende entfernen | `'  hi  '.trim()` | `'hi'` |
| `replace(alt, neu)` | den ersten Treffer ersetzen | `'a-b-c'.replace('-', '+')` | `'a+b-c'` |
| `startsWith(text)` | beginnt der String mit text? | `'Milch'.startsWith('Mi')` | `true` |
| `split(trenner)` | in Teile zerlegen (ergibt ein Array) | `'a,b'.split(',')` | `['a', 'b']` |

### Beispiel: Titel einer Aufgabe aufräumen

Nutzer tippen Titel oft unsauber ein: mit Leerzeichen am Rand oder in wilder Groß- und Kleinschreibung. Mit den Methoden bringst du sie in Form.

```js run
const eingabe = '   mILCH kaufen  ';

const bereinigt = eingabe.trim();
console.log(`[${bereinigt}]`);

const ersterBuchstabe = bereinigt.slice(0, 1).toUpperCase();
const rest = bereinigt.slice(1).toLowerCase();
const schoenerTitel = ersterBuchstabe + rest;
console.log(schoenerTitel);

console.log(schoenerTitel.replace('Milch', 'Brot'));
console.log(`Original: [${eingabe}]`);
```

Die Ausgabe:

```text
[mILCH kaufen]
Milch kaufen
Brot kaufen
Original: [   mILCH kaufen  ]
```

Schritt für Schritt: `trim()` entfernt die Leerzeichen an den Rändern. Danach wird der erste Buchstabe mit `slice(0, 1)` ausgeschnitten und groß gemacht, der Rest klein. Die Teile werden mit `+` wieder verbunden. Beachte, dass die Variable `eingabe` in der letzten Zeile unverändert ist, denn Methoden verändern das Original nicht.

Du kannst Methoden **verketten**: `eingabe.trim().toLowerCase()` ruft erst `trim()` auf und danach `toLowerCase()` auf dem Ergebnis.

### replace() und split()

`replace()` ersetzt **nur den ersten** Treffer. Soll alles ersetzt werden, nutzt du `replaceAll()`. Mit `split()` zerlegst du einen Text an einem Trennzeichen in eine Liste von Teilen (ein **Array**, darüber lernst du bald mehr):

```js run
const titel = 'Milch kaufen und Brot kaufen';
console.log(titel.replace('kaufen', 'holen'));
console.log(titel.replaceAll('kaufen', 'holen'));

const woerter = titel.split(' ');
console.log(woerter.length);
console.log(woerter[0]);
```

Der Text hat fünf Wörter, deshalb ist `woerter.length` gleich `5`, und `woerter[0]` ist `Milch`.

:::warn Groß-/Kleinschreibung beim Suchen
Weil `includes()`, `indexOf()` und `replace()` zwischen Groß- und Kleinschreibung unterscheiden, wandelst du Text oft vorher mit `toLowerCase()` um: `titel.toLowerCase().includes('milch')` findet auch „Milch kaufen“.
:::

## Zusammenfassung und Ausblick

### Zusammenfassung

- Ein **String** ist Text in Anführungszeichen. Anfang und Ende müssen dieselbe Sorte verwenden (`'…'` oder `"…"`).
- Mit `+` **verkettest** du Texte. Leerzeichen musst du selbst mitschreiben.
- Sonderzeichen **maskierst** du mit Backslash: `\'`, `\"`, `\\`, `\n`.
- **Template-Literale** (Backticks) setzen mit `${…}` Variablen und Rechnungen in den Text ein und dürfen über mehrere Zeilen gehen.
- Untersuchen: `length`, `toString()`, `includes()`, `indexOf()` (gibt `-1` zurück, wenn nichts gefunden wird), `slice(start, ende)`.
- Umformen: `toUpperCase()`, `toLowerCase()`, `trim()`, `replace()`, und mit `split()` zerlegst du einen Text.
- Strings sind **unveränderlich**: Methoden liefern immer einen neuen String.

### Ausblick

Am Ende des letzten Beispiels ist ein neuer Begriff aufgetaucht: das **Array**, eine Liste von Werten. In der nächsten Einheit **Arrays** lernst du, wie du mehrere Aufgaben in einer Liste speicherst, Einträge hinzufügst und entfernst und die Liste mit Methoden wie `map()` und `filter()` bearbeitest.
