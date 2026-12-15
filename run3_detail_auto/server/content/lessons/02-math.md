---
slug: math
position: 2
title: Math – Rechnen und Vergleichen
summary: Du rechnest mit Zahlen, wandelst Text in Zahlen um, kennst Rechenreihenfolge, Kurzschreibweisen und Vergleiche und nutzt das Math-Objekt für Runden und Zufallszahlen.
minutes: 40
mdn: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Math
goals:
  - Du kannst mit den Grundrechenarten sowie Rest (%) und Potenz (**) in JavaScript rechnen.
  - Du verstehst, warum Zahlen in Anführungszeichen beim Rechnen Probleme machen, und wandelst sie mit Number() um.
  - Du kennst die Rechenreihenfolge und setzt Klammern gezielt ein.
  - Du kannst Werte mit ++, -- und mit Zuweisungsoperatoren wie += ändern.
  - Du kannst Werte mit Vergleichsoperatoren vergleichen und unterscheidest == von ===.
  - Du kannst Math.round(), Math.floor(), Math.ceil(), Math.random() und weitere Math-Methoden einsetzen.
---

## Wo stehen wir? Rechnen mit Zahlen

In der letzten Einheit hast du Variablen kennengelernt. Unsere Aufgabenliste kann sich jetzt den Titel, den Status und die Lernzeit einer Aufgabe merken. Aber Daten zu speichern ist nur die halbe Miete: Ein Programm soll mit ihnen auch **arbeiten**. Wie viele Aufgaben sind erledigt? Wie viel Prozent der Liste haben wir geschafft? Dafür musst du rechnen.

JavaScript beherrscht die Grundrechenarten. Die Zeichen dafür heißen **Operatoren** (*operators*). Die Werte, mit denen sie rechnen, heißen **Operanden**.

| Operator | Bedeutung | Beispiel | Ergebnis |
| --- | --- | --- | --- |
| `+` | Addition | `8 + 2` | `10` |
| `-` | Subtraktion | `8 - 2` | `6` |
| `*` | Multiplikation | `8 * 2` | `16` |
| `/` | Division | `8 / 2` | `4` |
| `%` | Rest einer Division (*remainder*) | `7 % 3` | `1` |
| `**` | Potenz (*exponent*) | `2 ** 3` | `8` |

Beachte: Malnehmen schreibst du mit dem Sternchen `*`, Teilen mit dem Schrägstrich `/`. Das Zeichen `x` oder `:` kennt JavaScript nicht.

```js run
const anzahlAufgaben = 8;
const anzahlErledigt = 6;

console.log(anzahlAufgaben + anzahlErledigt);
console.log(anzahlAufgaben - anzahlErledigt);
console.log(anzahlAufgaben * 2);
console.log(anzahlAufgaben / 2);
console.log(anzahlAufgaben % 3);
console.log(2 ** 3);
```

Die Ausgabe lautet:

```text
14
2
16
4
2
8
```

Der **Rest** (`%`) ist am Anfang ungewohnt: `8 % 3` fragt „Welcher Rest bleibt, wenn ich 8 durch 3 teile?“ Zweimal passt die 3 in die 8 (das sind 6), und es bleibt ein Rest von 2. Mit dem Rest kannst du zum Beispiel prüfen, ob eine Zahl gerade ist: `zahl % 2` ist bei geraden Zahlen `0`.

Probiere aus: Ändere die Zahlen und überlege dir vorher, was herauskommt. Was passiert bei `1 / 0`? (JavaScript antwortet mit `Infinity`, es gibt keinen Fehler.)

:::info Kommazahlen
Bei Kommazahlen schreibst du den **Punkt**: `2.5`. Wegen der Art, wie Computer Zahlen speichern, kann es kleine Rundungsfehler geben: `0.1 + 0.2` ergibt `0.30000000000000004`. Das ist in allen Programmiersprachen so und kein Fehler von JavaScript.
:::

## Zahlen sind nicht immer Zahlen

Jetzt kommt eine Falle, die auch erfahrenen Programmierern passiert. Erinnere dich: Ein Wert in Anführungszeichen ist ein **String** (Text), auch wenn er wie eine Zahl aussieht. Was geschieht, wenn du damit rechnest?

```js run
const lernzeitText = '25';
const extraZeit = 5;

console.log(lernzeitText + extraZeit);
console.log(typeof (lernzeitText + extraZeit));
console.log(lernzeitText - extraZeit);
```

Du erhältst:

```text
255
string
20
```

Schritt für Schritt:

- Das Zeichen `+` hat in JavaScript zwei Aufgaben: Zahlen addieren **und** Texte aneinanderhängen. Sobald einer der beiden Operanden ein Text ist, hängt JavaScript an: `'25' + 5` wird zu `'255'`. Das Ergebnis ist ein **String**.
- Bei `-`, `*` und `/` gibt es kein Textverhalten. Dort versucht JavaScript, den Text in eine Zahl zu verwandeln, und rechnet dann. Das klappt hier zufällig, ist aber ein Grund für Verwirrung.

Solche Texte entstehen oft ungewollt: Wenn du später Eingaben aus einem Formular liest, sind sie **immer** Strings, auch wenn der Benutzer `25` getippt hat.

### Mit Number() umwandeln

Die Funktion `Number()` wandelt einen Wert in eine Zahl um. Mache es **bevor** du rechnest:

```js run
const lernzeitText = '25';
const lernzeit = Number(lernzeitText);

console.log(lernzeit + 5);
console.log(typeof lernzeit);
console.log(Number('3.5'));
console.log(Number('abc'));
console.log(Number(''));
```

Du siehst:

```text
30
number
3.5
NaN
0
```

Was ist `NaN`? Es steht für **N**ot **a** **N**umber („keine Zahl“). Es kommt heraus, wenn eine Umwandlung oder Rechnung kein sinnvolles Zahlen-Ergebnis hat, etwa bei `Number('abc')`. Seltsam, aber wahr: `typeof NaN` ist `'number'`. Ob ein Wert `NaN` ist, prüfst du mit `Number.isNaN(wert)`, denn `NaN === NaN` ist **nicht** wahr.

:::warn Dezimalkomma
`Number('3,5')` ergibt `NaN`, denn JavaScript kennt nur den Punkt als Dezimaltrenner. Eingaben mit Komma musst du erst mit dem Punkt versehen.
:::

## Die Rechenreihenfolge

Was ergibt `2 + 3 * 4`? Wie in der Mathematik gilt in JavaScript **Punkt vor Strich**: Die Multiplikation wird zuerst ausgeführt. Diese Regel heißt **Operator-Vorrang** (*operator precedence*).

| Reihenfolge | Operator |
| --- | --- |
| 1 (zuerst) | Klammern `( )` |
| 2 | Potenz `**` |
| 3 | Mal, Geteilt, Rest: `*`, `/`, `%` |
| 4 (zuletzt) | Plus, Minus: `+`, `-` |

Bei gleichem Rang rechnet JavaScript **von links nach rechts**. (Die Potenz ist die Ausnahme, aber das brauchst du jetzt nicht.)

```js run
console.log(2 + 3 * 4);
console.log((2 + 3) * 4);
console.log(10 - 4 - 3);
console.log(2 ** 3 * 2);
```

Ausgabe:

```text
14
20
3
16
```

Wichtig wird das bei einer Prozentrechnung. Wie viel Prozent unserer Aufgaben sind erledigt? Anteil mal 100:

```js run
const anzahlAufgaben = 8;
const anzahlErledigt = 6;

const prozent = anzahlErledigt / anzahlAufgaben * 100;
console.log(prozent);

const mittelwert = (3 + 5) / 2;
const falsch = 3 + 5 / 2;
console.log(mittelwert, falsch);
```

Beim Mittelwert braucht die Summe Klammern. Ohne Klammern würde nur die `5` durch `2` geteilt und danach `3` addiert (`5.5` statt `4`).

:::tip Im Zweifel: Klammern
Du musst die Tabelle nicht auswendig lernen. Klammern sind immer erlaubt und machen deinen Code für andere (und für dich selbst) besser lesbar.
:::

## Hochzählen und Kurzschreibweisen

Werte hoch- oder herunterzuzählen, ist so häufig, dass es Kurzformen gibt. Du kennst bereits `anzahl = anzahl + 1`. Kürzer geht es so:

| Lang | Kurz | Name |
| --- | --- | --- |
| `zaehler = zaehler + 1` | `zaehler++` | Inkrement (*increment*) |
| `zaehler = zaehler - 1` | `zaehler--` | Dekrement (*decrement*) |
| `x = x + 5` | `x += 5` | Additionszuweisung |
| `x = x - 5` | `x -= 5` | Subtraktionszuweisung |
| `x = x * 2` | `x *= 2` | Multiplikationszuweisung |
| `x = x / 2` | `x /= 2` | Divisionszuweisung |

Diese Zeichen heißen **Zuweisungsoperatoren** (*assignment operators*). Sie verändern die Variable selbst, deshalb muss sie mit `let` angelegt sein. Mit `const` gäbe es einen Fehler.

```js run
let anzahlErledigt = 0;
anzahlErledigt++;
anzahlErledigt++;
console.log(anzahlErledigt);
anzahlErledigt--;
console.log(anzahlErledigt);

let lernzeit = 10;
lernzeit += 5;
console.log(lernzeit);
lernzeit -= 3;
console.log(lernzeit);
lernzeit *= 2;
console.log(lernzeit);
lernzeit /= 4;
console.log(lernzeit);
```

Die Ausgabe: `2`, `1`, `15`, `12`, `24`, `6`.

Beispiel aus der Aufgabenliste: Jedes Mal, wenn du eine Aufgabe abhakst, zählt `anzahlErledigt++` weiter. Und wenn du 15 Minuten Lernzeit auf eine Aufgabe draufschlägst, schreibst du `lernzeit += 15`.

## Werte vergleichen

Oft musst du wissen, ob ein Wert größer, kleiner oder gleich einem anderen ist. Dafür gibt es **Vergleichsoperatoren** (*comparison operators*). Ihr Ergebnis ist immer ein **Boolean**, also `true` oder `false`.

| Operator | Bedeutung | Beispiel | Ergebnis |
| --- | --- | --- | --- |
| `===` | strikt gleich | `5 === 5` | `true` |
| `!==` | strikt ungleich | `5 !== 6` | `true` |
| `<` | kleiner als | `3 < 5` | `true` |
| `>` | größer als | `3 > 5` | `false` |
| `<=` | kleiner oder gleich | `5 <= 5` | `true` |
| `>=` | größer oder gleich | `4 >= 5` | `false` |

```js run
const anzahlAufgaben = 8;
const anzahlErledigt = 6;

console.log(anzahlErledigt < anzahlAufgaben);
console.log(anzahlErledigt === anzahlAufgaben);
console.log(anzahlErledigt !== 0);
console.log(anzahlErledigt >= 6);
```

### Achtung: =, == und ===

Drei ähnliche Zeichen, drei verschiedene Bedeutungen:

- `=` **speichert** einen Wert in einer Variablen (`let a = 5;`). Es vergleicht nichts.
- `===` **vergleicht** Wert **und** Typ. `5 === '5'` ist `false`, denn eine Zahl ist kein Text.
- `==` vergleicht locker und wandelt vorher die Typen um. `5 == '5'` ist `true`. Das führt zu überraschenden Ergebnissen, zum Beispiel ist auch `0 == false` wahr.

```js run
console.log(5 === 5);
console.log(5 === '5');
console.log(5 == '5');
console.log(0 == false);
console.log(0 === false);
```

Die Ausgabe: `true`, `false`, `true`, `true`, `false`.

:::tip Empfehlung
Benutze **immer `===` und `!==`**. So vermeidest du Überraschungen durch automatische Umwandlung. Das lockere `==` brauchst du als Einsteiger nicht.
:::

Vergleiche brauchst du bald ständig: In der Einheit über Bedingungen entscheidest du damit, welcher Code ausgeführt wird.

## Das Math-Objekt

JavaScript bringt eine Sammlung nützlicher Rechenfunktionen mit, die zum eingebauten **Math-Objekt** gehören. Du rufst sie mit `Math.` davor auf.

| Aufruf | Bedeutung | Beispiel | Ergebnis |
| --- | --- | --- | --- |
| `Math.round(x)` | auf die nächste ganze Zahl runden | `Math.round(2.5)` | `3` |
| `Math.floor(x)` | immer **ab**runden | `Math.floor(2.9)` | `2` |
| `Math.ceil(x)` | immer **auf**runden | `Math.ceil(2.1)` | `3` |
| `Math.abs(x)` | Betrag (ohne Vorzeichen) | `Math.abs(-5)` | `5` |
| `Math.max(a, b, …)` | größte Zahl | `Math.max(3, 9, 4)` | `9` |
| `Math.min(a, b, …)` | kleinste Zahl | `Math.min(3, 9, 4)` | `3` |
| `Math.random()` | Zufallszahl von 0 bis unter 1 | `Math.random()` | z. B. `0.4821…` |

Mit `Math.round()` bringen wir unseren Prozentwert in eine schöne Form. Zwei von drei Aufgaben erledigt ergibt sonst `66.66666666666666`:

```js run
const prozent = 2 / 3 * 100;
console.log(prozent);
console.log(Math.round(prozent));
console.log(Math.floor(2.9), Math.ceil(2.1));
console.log(Math.abs(-5), Math.max(3, 9, 4), Math.min(3, 9, 4));
```

### Zufallszahlen

`Math.random()` liefert bei jedem Aufruf eine andere Kommazahl, die mindestens `0` und kleiner als `1` ist. Um eine **ganze** Zufallszahl in einem Bereich zu erhalten, multiplizierst du mit der Größe des Bereichs und rundest ab:

```js run
const zufall = Math.random();
console.log('Rohwert:', zufall);

const wuerfel = Math.floor(Math.random() * 6) + 1;
console.log('Würfel (1 bis 6):', wuerfel);
```

Schritt für Schritt für den Würfel: `Math.random() * 6` ergibt eine Zahl von 0 bis unter 6. `Math.floor` macht daraus 0, 1, 2, 3, 4 oder 5. Das `+ 1` verschiebt den Bereich auf 1 bis 6. Führe das Beispiel mehrmals aus: Die Zahlen ändern sich jedes Mal. So könnte unsere Aufgabenliste zum Beispiel eine zufällige Aufgabe „für heute“ auswählen.

## Zusammenfassung und Ausblick

### Zusammenfassung

- Rechenoperatoren: `+`, `-`, `*`, `/`, `%` (Rest) und `**` (Potenz). Es gilt Punkt vor Strich, mit Klammern steuerst du die Reihenfolge.
- Text in Anführungszeichen ist **keine** Zahl. `'25' + 5` ergibt den Text `'255'`. Mit `Number()` wandelst du Text in eine Zahl um. Gelingt das nicht, entsteht `NaN`.
- `x++` und `x--` zählen um 1 hoch oder herunter. Mit `+=`, `-=`, `*=` und `/=` änderst du eine Variable in einem Schritt.
- Vergleiche (`===`, `!==`, `<`, `>`, `<=`, `>=`) liefern `true` oder `false`. Verwende `===` statt `==`.
- Das **Math-Objekt** bietet `round`, `floor`, `ceil`, `abs`, `max`, `min` und `random`.

### Ausblick

Nach Zahlen kommt der zweite große Datentyp: **Text**. In der nächsten Einheit lernst du, Texte zu schreiben, mit Variablen zu mischen und zu bearbeiten. So bringst du zum Beispiel die Titel in der Aufgabenliste in eine einheitliche Form.
