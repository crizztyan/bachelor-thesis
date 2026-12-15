---
slug: bedingungen
position: 5
title: Bedingungen – Entscheidungen im Code
summary: Wie dein Programm mit if, else, switch und dem ternären Operator unterschiedliche Wege geht, je nachdem, ob ein Test wahr oder falsch ist.
minutes: 40
mdn: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Conditionals
goals:
  - Du verstehst, was eine Bedingung ist und warum Programme Entscheidungen treffen müssen.
  - Du kannst mit if, else if und else verschiedene Code-Wege schreiben.
  - Du kannst Tests mit Vergleichsoperatoren und mit &&, || und ! formulieren.
  - Du weißt, welche Werte in JavaScript als falsy gelten und welche als truthy.
  - Du kannst eine Fallunterscheidung mit switch, break und default schreiben.
  - Du kannst einfache Entscheidungen mit dem ternären Operator kurz ausdrücken.
---

## Wo stehen wir? Programme müssen entscheiden

Bisher lief dein Code immer **von oben nach unten**, Zeile für Zeile, ohne Abzweigung. Du kennst Variablen, Rechenoperatoren und Text, und du kannst Aufgaben in einem **Array** speichern.

Echte Programme müssen aber **reagieren**. Eine Aufgabe ist entweder erledigt oder offen. Eine Liste ist leer oder gefüllt. Ein Benutzer ist angemeldet oder nicht. Je nachdem soll etwas anderes passieren. Genau dafür gibt es **Bedingungen** (*conditionals*).

Eine Bedingung ist eine Code-Struktur, die einen **Test** durchführt. Das Ergebnis des Tests ist immer `true` (wahr) oder `false` (falsch). Davon hängt ab, welchen Code-Weg das Programm nimmt. Du kennst das aus dem Alltag:

> **Wenn** es regnet, nimmst du einen Regenschirm mit. **Sonst** lässt du ihn zu Hause.

Im ersten Abschnitt lernst du die wichtigste Bedingung kennen: `if`.

## if und else

Die Grundform sieht so aus:

```js
if (Test) {
  // Code, der nur bei wahrem Test läuft
}
```

Hinter `if` stehen in runden Klammern der **Test** und danach in geschweiften Klammern der **Block** (*block*) mit dem Code. JavaScript prüft den Test. Ist er `true`, läuft der Block. Ist er `false`, wird der Block übersprungen. Mit **`else`** („sonst“) legst du einen Alternativ-Weg fest:

```js run
const erledigt = true;

if (erledigt) {
  console.log('Aufgabe ist erledigt.');
} else {
  console.log('Aufgabe ist noch offen.');
}
console.log('Fertig geprüft.');
```

Die Ausgabe:

```text
Aufgabe ist erledigt.
Fertig geprüft.
```

Schritt für Schritt:

1. Die Variable `erledigt` hat den Wert `true`.
2. `if (erledigt)` prüft: Ist der Wert wahr? Ja, also läuft der erste Block.
3. Der `else`-Block wird übersprungen.
4. Die letzte Zeile steht außerhalb der Blöcke und läuft immer.

**Probiere aus:** Ändere `true` in `false` und führe das Beispiel erneut aus.

### Vergleiche als Test

Meist steht im Test kein fertiger Wahrheitswert, sondern ein **Vergleich**. Die Vergleichsoperatoren kennst du aus der Einheit über Zahlen. Sie liefern immer `true` oder `false`:

| Operator | Bedeutung | Beispiel | Ergebnis |
| --- | --- | --- | --- |
| `===` | gleich (Wert **und** Typ) | `5 === 5` | `true` |
| `!==` | ungleich | `5 !== 3` | `true` |
| `<` / `>` | kleiner / größer | `3 < 2` | `false` |
| `<=` / `>=` | kleiner oder gleich / größer oder gleich | `4 >= 4` | `true` |

```js run
const offeneAufgaben = 0;

if (offeneAufgaben === 0) {
  console.log('Alles erledigt, gut gemacht!');
} else {
  console.log(`Noch ${offeneAufgaben} Aufgaben offen.`);
}
```

:::warn Ein Gleichheitszeichen ist keine Frage
`=` **weist zu** (`offeneAufgaben = 0` setzt den Wert). `===` **vergleicht** (`offeneAufgaben === 0` fragt, ob er 0 ist). In einem Test willst du fast immer `===`. Verwende nicht `==`, denn es wandelt Typen automatisch um und liefert überraschende Ergebnisse.
:::

Ein weiterer Stolperstein: Die geschweiften Klammern sind bei nur einer Anweisung zwar optional, aber du solltest sie **immer schreiben**. Dann bleibt der Code lesbar, und du vergisst sie nicht, wenn später eine zweite Zeile dazukommt. Rücke den Code im Block außerdem immer um zwei Leerzeichen ein.

## Mehrere Fälle: else if

Oft gibt es mehr als zwei Möglichkeiten. Eine Aufgabe kann zum Beispiel *offen*, *in Arbeit* oder *fertig* sein. Dafür verkettest du Tests mit **`else if`** („sonst wenn“):

```js run
const prozentErledigt = 60;

if (prozentErledigt === 100) {
  console.log('Fertig!');
} else if (prozentErledigt >= 50) {
  console.log('Mehr als die Hälfte geschafft.');
} else if (prozentErledigt > 0) {
  console.log('Angefangen.');
} else {
  console.log('Noch nicht begonnen.');
}
```

Die Ausgabe:

```text
Mehr als die Hälfte geschafft.
```

Schritt für Schritt:

1. JavaScript prüft die Tests **von oben nach unten**.
2. `60 === 100`? Nein, weiter.
3. `60 >= 50`? Ja. Dieser Block läuft, und **alle weiteren Zweige werden übersprungen**.
4. Das abschließende `else` ohne Test fängt alle übrigen Fälle ab. Es ist optional.

Es läuft also immer **höchstens ein** Zweig. Deshalb ist die **Reihenfolge** wichtig: Würdest du `prozentErledigt >= 50` an den Anfang stellen, würde auch der Wert `100` dort landen, und `Fertig!` käme nie zum Zug. Setze die speziellsten Tests nach oben.

**Probiere aus:** Setze `prozentErledigt` nacheinander auf `100`, `50`, `10` und `0` und prüfe jedes Mal die Ausgabe.

## Tests kombinieren: &&, || und !

Manchmal brauchst du mehrere Bedingungen gleichzeitig. Mit **logischen Operatoren** (*logical operators*) setzt du Tests zusammen:

- `&&` heißt **UND** (*AND*): Der Test ist wahr, wenn **beide** Seiten wahr sind.
- `||` heißt **ODER** (*OR*): Der Test ist wahr, wenn **mindestens eine** Seite wahr ist. Du tippst zwei senkrechte Striche.
- `!` heißt **NICHT** (*NOT*): Es kehrt `true` und `false` um.

```js run
const erledigt = false;
const prioritaet = 3;

if (!erledigt && prioritaet >= 3) {
  console.log('Dringend: Mach das als Nächstes!');
}

if (erledigt || prioritaet === 1) {
  console.log('Diese Zeile erscheint nicht.');
} else {
  console.log('Weder erledigt noch Priorität 1.');
}
```

Die Ausgabe:

```text
Dringend: Mach das als Nächstes!
Weder erledigt noch Priorität 1.
```

Im ersten Test gilt: `!erledigt` ist `true` (denn `erledigt` ist `false`), und `prioritaet >= 3` ist ebenfalls `true`. Bei **UND** müssen beide stimmen, also läuft der Block. Im zweiten Test ist `erledigt` `false` und `prioritaet === 1` ebenfalls `false`. Bei **ODER** reicht ein wahrer Teil, hier ist aber keiner wahr, also läuft der `else`-Zweig.

:::tip Klammern helfen
Bei längeren Tests setzt du Klammern, um klar zu machen, was zusammengehört: `(a && b) || c`. Du musst dir die Rangfolge der Operatoren dann nicht merken.
:::

### Truthy und falsy

In einem `if` muss nicht unbedingt `true` oder `false` stehen. JavaScript wandelt jeden Wert in einen Wahrheitswert um. Werte, die dabei als **falsch** gelten, heißen **falsy**. Es sind genau diese:

- `false`
- `0` (und `-0`)
- `''` (der leere Text)
- `null`
- `undefined`
- `NaN`

**Alle anderen** Werte sind **truthy**, auch überraschende wie `'0'`, `'false'`, ein leeres Array `[]` oder eine negative Zahl `-1`.

```js run
const titel = '';
const aufgaben = ['Einkaufen'];

if (titel) {
  console.log('Titel vorhanden:', titel);
} else {
  console.log('Der Titel ist leer.');
}

if (aufgaben.length) {
  console.log('Es gibt', aufgaben.length, 'Aufgabe(n).');
}

if ([]) {
  console.log('Ein leeres Array ist truthy!');
}
```

Die Ausgabe:

```text
Der Titel ist leer.
Es gibt 1 Aufgabe(n).
Ein leeres Array ist truthy!
```

Das ist praktisch: `if (titel)` prüft, ob ein Text nicht leer ist. Und `if (aufgaben.length)` prüft, ob ein Array Elemente hat, denn die Länge `0` ist falsy. Das Array selbst, `if (aufgaben)`, ist dagegen **immer** truthy, auch wenn es leer ist.

## Viele Fälle: switch

Wenn du **einen Wert** mit vielen festen Möglichkeiten vergleichst, werden `else if`-Ketten lang. Dann ist **`switch`** übersichtlicher. Hier wird die Priorität einer Aufgabe als Zahl gespeichert und in Text umgewandelt:

```js run
const prioritaet = 2;
let beschreibung;

switch (prioritaet) {
  case 1:
    beschreibung = 'niedrig';
    break;
  case 2:
    beschreibung = 'mittel';
    break;
  case 3:
    beschreibung = 'hoch';
    break;
  default:
    beschreibung = 'unbekannt';
}

console.log(`Priorität: ${beschreibung}`);
```

Die Ausgabe:

```text
Priorität: mittel
```

So funktioniert es:

1. `switch (prioritaet)` nimmt den Wert, der verglichen werden soll.
2. Jeder `case` ist ein möglicher Wert. JavaScript vergleicht **streng** (wie `===`) von oben nach unten.
3. Beim ersten Treffer (`case 2`) läuft der Code ab dieser Stelle.
4. **`break`** beendet den `switch`. Ohne `break` würde JavaScript einfach mit den Zeilen des **nächsten** `case` weitermachen („Durchfallen“, *fall-through*) und am Ende `unbekannt` setzen. Das ist ein häufiger Fehler.
5. **`default`** läuft, wenn kein `case` passt, ähnlich wie das letzte `else`.

Absichtliches Durchfallen kann nützlich sein, wenn mehrere Fälle dasselbe tun sollen:

```js run
const prioritaeten = [1, 2, 3, 4];

prioritaeten.forEach((prioritaet) => {
  switch (prioritaet) {
    case 1:
    case 2:
      console.log(prioritaet, '-> kann warten');
      break;
    case 3:
      console.log(prioritaet, '-> bald erledigen');
      break;
    default:
      console.log(prioritaet, '-> unbekannt');
  }
});
```

Die Ausgabe:

```text
1 -> kann warten
2 -> kann warten
3 -> bald erledigen
4 -> unbekannt
```

Hier steckt der `switch` in einer `forEach`-Funktion aus der Array-Einheit. So prüfst du viele Werte nacheinander. Die Fälle `1` und `2` teilen sich bewusst denselben Code. Wie du Listen noch eleganter durchläufst, zeigt die nächste Einheit.

:::info switch oder else if?
`switch` eignet sich, wenn du **einen Wert auf Gleichheit** mit mehreren festen Möglichkeiten prüfst. Für Bereiche wie „größer als 50“ nimmst du `if` und `else if`.
:::

## Kurz und knapp: der ternäre Operator

Manchmal soll eine Bedingung nur einen **Wert** auswählen. Dafür gibt es den **ternären Operator** (*conditional operator*). Er ist der einzige Operator mit drei Teilen:

```js
Test ? Wert-wenn-wahr : Wert-wenn-falsch
```

Du liest ihn als: „Test? Dann der erste Wert, sonst der zweite.“

```js run
const erledigt = true;
const symbol = erledigt ? '[x]' : '[ ]';
console.log(symbol, 'Einkaufen');

const anzahl = 3;
const wort = anzahl === 1 ? 'Aufgabe' : 'Aufgaben';
console.log(`Du hast ${anzahl} ${wort}.`);
```

Die Ausgabe:

```text
[x] Einkaufen
Du hast 3 Aufgaben.
```

Ohne den ternären Operator müsstest du dafür vier bis fünf Zeilen mit `if` und `else` schreiben. Der ternäre Operator passt gut, wenn die Entscheidung klein ist und du das Ergebnis direkt in einer Variable oder in einem Text brauchst.

:::warn Nicht übertreiben
Verschachtelte ternäre Ausdrücke sind schwer zu lesen. Sobald es mehr als zwei Möglichkeiten gibt oder mehrere Anweisungen laufen sollen, nimm `if … else if … else`.
:::

## Zusammenfassung und Ausblick

### Zusammenfassung

- Eine **Bedingung** führt einen Test aus und wählt abhängig vom Ergebnis (`true` oder `false`) einen Code-Weg.
- `if (Test) { … }` führt den Block nur bei wahrem Test aus. `else` ist der Alternativ-Weg, `else if` fügt weitere Tests hinzu. Es läuft höchstens **ein** Zweig, und die Reihenfolge der Tests zählt.
- Tests entstehen mit Vergleichsoperatoren: `===`, `!==`, `<`, `>`, `<=`, `>=`. Benutze `===` statt `==` und verwechsle es nicht mit der Zuweisung `=`.
- `&&` (und), `||` (oder) und `!` (nicht) kombinieren Tests.
- **Falsy** sind `false`, `0`, `''`, `null`, `undefined` und `NaN`. Alles andere ist **truthy**, auch das leere Array `[]`.
- `switch` vergleicht einen Wert mit mehreren `case`-Fällen. Vergiss `break` nicht, nutze `default` für alles Übrige.
- `Test ? a : b` wählt kompakt einen von zwei Werten.

### Ausblick

Du kannst jetzt Entscheidungen treffen. Aber was, wenn du dieselbe Entscheidung für **jede** Aufgabe einer Liste mit 100 Einträgen treffen willst? Du möchtest den Code nicht 100 Mal schreiben. In der nächsten Einheit lernst du **Schleifen** kennen. Sie wiederholen Code automatisch, und zusammen mit Bedingungen kannst du damit ganze Listen auswerten.
