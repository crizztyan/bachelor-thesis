---
slug: schleifen
position: 6
title: Schleifen – Code wiederholen
summary: Wie du mit for, for...of und while Code automatisch wiederholst, Listen durchläufst und Schleifen mit break und continue steuerst.
minutes: 40
mdn: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Loops
goals:
  - Du verstehst, wozu Schleifen da sind und wann du sie einsetzt.
  - Du kannst eine for-Schleife mit ihren drei Teilen schreiben und Schritt für Schritt nachvollziehen.
  - Du kannst mit for...of alle Elemente eines Arrays durchlaufen.
  - Du weißt, wie eine while-Schleife funktioniert und wie du Endlosschleifen vermeidest.
  - Du kannst mit break eine Schleife beenden und mit continue einen Durchlauf überspringen.
---

## Wo stehen wir? Warum Schleifen?

Du kannst jetzt Listen in **Arrays** speichern und mit **Bedingungen** Entscheidungen treffen. Ein Problem bleibt: Wie gibst du alle Aufgaben einer Liste aus? Mit dem bisherigen Wissen würdest du jede Zeile einzeln schreiben:

```js
console.log(aufgaben[0]);
console.log(aufgaben[1]);
console.log(aufgaben[2]);
// ... und bei 100 Aufgaben 100 Zeilen?
```

Das ist mühsam, fehleranfällig und funktioniert nicht, wenn die Liste ihre Länge ändert. Menschen und Computer sind hier verschieden: Ein Computer wiederholt Dinge **schnell, genau und ohne Langeweile**. Du musst ihm nur sagen, **was** er wiederholen soll und **wie oft**.

Dafür gibt es **Schleifen** (*loops*). Eine Schleife führt denselben Code mehrfach aus, ohne dass du ihn mehrfach schreibst. Ein Alltagsbeispiel: „Rühre den Teig, bis er glatt ist.“ oder „Gehe fünf Runden um den Block.“ Jede Wiederholung heißt **Durchlauf** oder **Iteration** (*iteration*).

In diesem Kurs lernst du die wichtigsten Schleifen kennen: `for`, `for...of` und kurz `while`. Es gibt in JavaScript noch weitere, aber mit diesen kommst du fast überall aus.

## Die for-Schleife

Die `for`-Schleife eignet sich, wenn du **weißt, wie oft** etwas wiederholt werden soll. Sie hat einen Kopf mit **drei Teilen**, getrennt durch Semikolons, und danach den Block mit dem Code:

```js
for (Start; Bedingung; Schritt) {
  // Code, der wiederholt wird
}
```

Ein Beispiel, das von 1 bis 5 zählt:

```js run
for (let i = 1; i <= 5; i++) {
  console.log('Durchlauf Nummer', i);
}
```

Die Ausgabe:

```text
Durchlauf Nummer 1
Durchlauf Nummer 2
Durchlauf Nummer 3
Durchlauf Nummer 4
Durchlauf Nummer 5
```

Die drei Teile im Kopf bedeuten:

1. **Start** (`let i = 1`): Wird **einmal** vor dem ersten Durchlauf ausgeführt. Hier legst du eine **Zählvariable** (*counter*) an. Der Name `i` (für *index* oder *iteration*) ist üblich.
2. **Bedingung** (`i <= 5`): Wird **vor jedem Durchlauf** geprüft. Ist sie wahr, läuft der Block. Ist sie falsch, endet die Schleife.
3. **Schritt** (`i++`): Wird **nach jedem Durchlauf** ausgeführt. `i++` erhöht `i` um 1. Du kennst die Kurzschreibweise aus der Einheit über Zahlen.

### Schritt für Schritt

| Durchlauf | Wert von `i` | Test `i <= 5` | Aktion |
| --- | --- | --- | --- |
| 1 | 1 | wahr | Block läuft, danach `i` auf 2 |
| 2 | 2 | wahr | Block läuft, danach `i` auf 3 |
| 3 | 3 | wahr | Block läuft, danach `i` auf 4 |
| 4 | 4 | wahr | Block läuft, danach `i` auf 5 |
| 5 | 5 | wahr | Block läuft, danach `i` auf 6 |
| – | 6 | falsch | Schleife endet |

**Probiere aus:** Ändere die Zahlen, zum Beispiel `i <= 10` oder `i = 0`. Zähle auch einmal rückwärts mit `for (let i = 5; i >= 1; i--)`.

### Arrays mit for durchlaufen

Mit der Zählvariable als **Index** kannst du ein Array von vorn bis hinten durchlaufen. Weil der Index bei 0 beginnt und der letzte Index `length - 1` ist, lautet die Bedingung `i < aufgaben.length`:

```js run
const aufgaben = ['Einkaufen', 'Wäsche waschen', 'JavaScript lernen'];

for (let i = 0; i < aufgaben.length; i++) {
  console.log(`${i + 1}. ${aufgaben[i]}`);
}
```

Die Ausgabe:

```text
1. Einkaufen
2. Wäsche waschen
3. JavaScript lernen
```

Jetzt reicht dieselbe Schleife für 3 Aufgaben genauso wie für 3000. Das ist der große Vorteil.

:::warn Typischer Fehler: um eins daneben
Schreibst du `i <= aufgaben.length` statt `i < aufgaben.length`, läuft die Schleife einmal zu oft. Dann ist `aufgaben[i]` plötzlich `undefined`. Solche Fehler nennt man *off-by-one* („um eins daneben“). Prüfe deshalb immer, ob die erste und die letzte Wiederholung stimmen.
:::

## Die for...of-Schleife

Oft interessiert dich der Index gar nicht, sondern nur jedes **Element**. Dafür gibt es die **`for...of`-Schleife**. Sie liest sich fast wie ein deutscher Satz: „Für jede Aufgabe **aus** der Liste …“.

```js run
const aufgaben = ['Einkaufen', 'Wäsche waschen', 'JavaScript lernen'];

for (const aufgabe of aufgaben) {
  console.log('Zu erledigen:', aufgabe);
}
```

Die Ausgabe:

```text
Zu erledigen: Einkaufen
Zu erledigen: Wäsche waschen
Zu erledigen: JavaScript lernen
```

Schritt für Schritt: Bei jedem Durchlauf holt JavaScript das **nächste Element** aus dem Array und legt es in der Variable `aufgabe` ab. Im ersten Durchlauf ist `aufgabe` also `'Einkaufen'`, im zweiten `'Wäsche waschen'` und so weiter. Wenn kein Element mehr übrig ist, endet die Schleife von selbst. Es gibt keinen Index, keine Bedingung und keinen Schritt, die du falsch schreiben könntest.

Du kannst `const` verwenden, weil für **jeden Durchlauf** eine neue Variable `aufgabe` entsteht.

### Mit Variablen außerhalb arbeiten

Interessant wird es, wenn die Schleife etwas **ansammelt**: eine Summe, einen Zähler oder einen Text. Die Variable dafür legst du **vor** der Schleife an, und zwar mit `let`, denn sie ändert sich.

```js run
const lernzeiten = [20, 45, 10, 60];
let summe = 0;

for (const minuten of lernzeiten) {
  summe += minuten;
}

console.log('Gesamt:', summe, 'Minuten');
console.log('Durchschnitt:', summe / lernzeiten.length, 'Minuten');
```

Die Ausgabe:

```text
Gesamt: 135 Minuten
Durchschnitt: 33.75 Minuten
```

Die Variable `summe` startet bei `0`. In jedem Durchlauf kommt die Lernzeit dazu: erst 20, dann 65, dann 75 und am Ende 135. `+=` kennst du aus den Zuweisungsoperatoren.

### for oder for...of?

| Situation | Besser geeignet |
| --- | --- |
| Alle Elemente eines Arrays nacheinander verarbeiten | `for...of` |
| Du brauchst die Position (den Index) | `for` |
| Du willst eine feste Anzahl Wiederholungen, z. B. 10 Mal | `for` |
| Nur rückwärts oder in Zweierschritten zählen | `for` |

`for...of` funktioniert übrigens nicht nur mit Arrays, sondern auch mit Text. Dann bekommst du Zeichen für Zeichen. Du kannst es mit `for (const buchstabe of 'Hallo')` ausprobieren.

:::tip forEach oder for...of?
Aus der Array-Einheit kennst du `forEach()`. Es tut fast dasselbe wie `for...of`. Der Unterschied: Bei `for...of` kannst du die Schleife mit `break` abbrechen (siehe unten), bei `forEach` nicht. Beide sind in Ordnung, nimm die, die du besser lesen kannst.
:::

## Die while-Schleife

Manchmal weißt du **nicht im Voraus**, wie oft wiederholt werden muss. Dann hilft **`while`** („solange“). Die Schleife läuft, **solange** die Bedingung wahr ist. Sie prüft die Bedingung **vor jedem Durchlauf**.

```js run
let verbleibendeMinuten = 100;
let pomodoros = 0;

while (verbleibendeMinuten > 0) {
  verbleibendeMinuten -= 25;
  pomodoros++;
}

console.log('Du brauchst', pomodoros, 'Lerneinheiten à 25 Minuten.');
```

Die Ausgabe:

```text
Du brauchst 4 Lerneinheiten à 25 Minuten.
```

Schritt für Schritt: Die Schleife startet mit 100 Minuten. Nach dem ersten Durchlauf bleiben 75, danach 50, danach 25 und schließlich 0. Beim Test `0 > 0` ist die Bedingung falsch, die Schleife endet. Gezählt wurden 4 Durchläufe.

Im Unterschied zu `for` steht bei `while` nur die Bedingung im Kopf. Den Start legst du davor an, die Änderung machst du **selbst im Block**.

:::warn Vorsicht, Endlosschleife!
Vergisst du, im Block die Variable zu verändern (hier die Zeile mit `verbleibendeMinuten -= 25`), wird die Bedingung **nie falsch**. Die Schleife läuft dann endlos, und der Browser-Tab oder dein Programm hängt. Prüfe deshalb bei jeder Schleife: **Wird sich die Bedingung irgendwann ändern?** Das gilt auch für `for`: `for (let i = 0; i < 5; i--)` zählt in die falsche Richtung und endet nie.
:::

Eine Variante ist `do...while`. Sie prüft die Bedingung erst **nach** dem Block und läuft daher mindestens einmal. Sie wird selten gebraucht, du darfst sie aber erkennen.

## Schleifen steuern: break und continue

Manchmal soll eine Schleife **vorzeitig enden** oder **einen Durchlauf auslassen**. Dafür gibt es zwei Schlüsselwörter:

- **`break`** („abbrechen“) beendet die gesamte Schleife sofort. Das Programm macht hinter der Schleife weiter.
- **`continue`** („weitermachen“) bricht nur den **aktuellen Durchlauf** ab und springt zum nächsten.

### break: aufhören, wenn etwas gefunden wurde

Du suchst die erste erledigte Aufgabe. Danach musst du nicht weitersuchen:

```js run
const status = ['offen', 'offen', 'erledigt', 'offen', 'erledigt'];

for (let i = 0; i < status.length; i++) {
  console.log('Prüfe Aufgabe', i);
  if (status[i] === 'erledigt') {
    console.log('Erste erledigte Aufgabe gefunden an Position', i);
    break;
  }
}
console.log('Suche beendet.');
```

Die Ausgabe:

```text
Prüfe Aufgabe 0
Prüfe Aufgabe 1
Prüfe Aufgabe 2
Erste erledigte Aufgabe gefunden an Position 2
Suche beendet.
```

Nach dem Fund bei Index 2 beendet `break` die Schleife. Die Positionen 3 und 4 werden gar nicht mehr geprüft.

### continue: einen Durchlauf überspringen

Jetzt sollen nur die **offenen** Aufgaben ausgegeben werden. Bei erledigten springst du zum nächsten Durchlauf:

```js run
const aufgaben = [
  { titel: 'Einkaufen', erledigt: true },
  { titel: 'Wäsche waschen', erledigt: false },
  { titel: 'JavaScript lernen', erledigt: false },
];

for (const aufgabe of aufgaben) {
  if (aufgabe.erledigt) {
    continue;
  }
  console.log('Offen:', aufgabe.titel);
}
```

Die Ausgabe:

```text
Offen: Wäsche waschen
Offen: JavaScript lernen
```

Hier enthält das Array kleine **Objekte** mit `titel` und `erledigt`. Mit `aufgabe.titel` liest du den Titel. Objekte lernst du in einer späteren Einheit genauer kennen. Wichtig ist hier nur: Ist `aufgabe.erledigt` wahr, springt `continue` zum nächsten Element, und die Zeile mit `console.log` wird für diese Aufgabe ausgelassen.

**Probiere aus:** Ändere im Beispiel mit `break` den gesuchten Status in `'offen'` und beobachte, wann die Schleife stoppt.

## Die Aufgabenliste ausgeben

Jetzt kombinierst du Arrays, Bedingungen und Schleifen. Das Programm gibt die Aufgabenliste nummeriert mit Status aus, zählt die erledigten Aufgaben und berechnet den Fortschritt.

```js run
const aufgaben = [
  { titel: 'Einkaufen', erledigt: true },
  { titel: 'Wäsche waschen', erledigt: false },
  { titel: 'JavaScript lernen', erledigt: true },
  { titel: 'Sport machen', erledigt: false },
];

let anzahlErledigt = 0;

for (let i = 0; i < aufgaben.length; i++) {
  const aufgabe = aufgaben[i];
  const symbol = aufgabe.erledigt ? '[x]' : '[ ]';
  console.log(`${i + 1}. ${symbol} ${aufgabe.titel}`);

  if (aufgabe.erledigt) {
    anzahlErledigt++;
  }
}

const prozent = Math.round((anzahlErledigt / aufgaben.length) * 100);
console.log(`${anzahlErledigt} von ${aufgaben.length} erledigt (${prozent} %)`);
```

Die Ausgabe:

```text
1. [x] Einkaufen
2. [ ] Wäsche waschen
3. [x] JavaScript lernen
4. [ ] Sport machen
2 von 4 erledigt (50 %)
```

Schritt für Schritt: Die Schleife läuft vier Mal. In jedem Durchlauf holt sie die aktuelle Aufgabe, wählt mit dem ternären Operator das Symbol aus und gibt die Zeile aus. Ist die Aufgabe erledigt, steigt der Zähler `anzahlErledigt` um 1. Nach der Schleife berechnet `Math.round(…)` den Prozentwert.

**Probiere aus:** Füge eine fünfte Aufgabe hinzu und prüfe, ob sich die Ausgabe automatisch anpasst. Das ist die Stärke der Schleife: Die Zahl 4 steht nirgends im Code.

## Zusammenfassung und Ausblick

### Zusammenfassung

- **Schleifen** führen denselben Code mehrfach aus, ohne dass du ihn mehrfach schreibst. Ein Durchlauf heißt Iteration.
- `for (Start; Bedingung; Schritt) { … }` eignet sich, wenn die Anzahl der Wiederholungen bekannt ist oder du den Index brauchst. Für Arrays gilt: `for (let i = 0; i < array.length; i++)`.
- `for (const element of array) { … }` durchläuft alle Elemente direkt, ohne Index. Das ist meist die einfachste Wahl für Listen.
- `while (Bedingung) { … }` läuft, solange die Bedingung wahr ist. Du musst im Block selbst dafür sorgen, dass sie irgendwann falsch wird, sonst entsteht eine **Endlosschleife**.
- `break` beendet die ganze Schleife, `continue` überspringt nur den aktuellen Durchlauf.
- Ansammelnde Variablen (Summe, Zähler) legst du vor der Schleife mit `let` an.

### Ausblick

Dein Code wird jetzt länger, und manche Teile brauchst du an mehreren Stellen, zum Beispiel „Aufgabe hinzufügen“ oder „Fortschritt berechnen“. In der nächsten Einheit lernst du **Funktionen** kennen. Das sind benannte, wiederverwendbare Code-Bausteine, die du einmal schreibst und beliebig oft aufrufst. Damit wird aus unseren Einzelteilen eine echte Aufgabenliste.
