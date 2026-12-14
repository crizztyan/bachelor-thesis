# switch und der Ternäroperator

**Rückblick:** Mit `if … else if … else` kannst du beliebig viele Fälle unterscheiden. Für zwei besondere Situationen gibt es elegantere Schreibweisen: wenn ein **einzelner Wert** mit vielen festen Möglichkeiten verglichen wird (`switch`) und wenn eine **kurze Entscheidung** direkt einen Wert liefern soll (Ternäroperator).

## `switch`: ein Wert, viele Fälle

Im Tracker hat jede Aufgabe eine Priorität: `'hoch'`, `'mittel'` oder `'niedrig'`. Für jede soll es einen eigenen Hinweis geben.

```js
const prioritaet = 'hoch';

switch (prioritaet) {
  case 'hoch':
    console.log('Zuerst erledigen!');
    break;
  case 'mittel':
    console.log('Bald erledigen.');
    break;
  case 'niedrig':
    console.log('Wenn Zeit ist.');
    break;
  default:
    console.log('Unbekannte Priorität');
}
```

**So liest du den Code:**

1. `switch (prioritaet)` – der Wert in den Klammern wird mit den folgenden Fällen verglichen.
2. `case 'hoch':` – „Falls der Wert `'hoch'` ist …“. Dann läuft der Code bis zum nächsten `break`.
3. `break;` beendet den `switch`. Ohne `break` würde JavaScript **einfach mit dem nächsten Fall weitermachen** (*fall-through*), auch wenn dessen Wert gar nicht passt.
4. `default:` – läuft, wenn **kein** Fall passt. Es entspricht dem `else`.

**Ausgabe:** `Zuerst erledigen!`

`switch` vergleicht streng (wie `===`). Es eignet sich, wenn **ein** Wert gegen viele feste Möglichkeiten geprüft wird. Für Bereiche (`prozent >= 50`) bleibt `if … else if` die bessere Wahl.

## Der Ternäroperator: eine Entscheidung als Wert

Manchmal brauchst du nur eine kurze Entscheidung, deren Ergebnis du gleich verwenden möchtest. Dafür gibt es den **Ternäroperator** (lat. *ternarius*, „aus drei Teilen bestehend“): `bedingung ? wertWennWahr : wertWennFalsch`.

```js
const erledigt = 5;
const gesamt = 5;

const status = erledigt === gesamt ? 'fertig' : 'in Arbeit';
console.log(status);
```

**So liest du den Code:** Lies `?` als „wenn ja, dann …“ und `:` als „sonst …“. Die Bedingung `erledigt === gesamt` ist wahr, also bekommt `status` den ersten Wert.

**Ausgabe:** `fertig`.

## Anwendung im Lern-Tracker: Einzahl oder Mehrzahl

Der Tracker soll „1 Aufgabe“, aber „2 Aufgaben“ schreiben. Mit dem Ternäroperator geht das direkt im Template Literal:

```js
const anzahl = 1;
console.log(`${anzahl} ${anzahl === 1 ? 'Aufgabe' : 'Aufgaben'} offen`);

const anzahl2 = 4;
console.log(`${anzahl2} ${anzahl2 === 1 ? 'Aufgabe' : 'Aufgaben'} offen`);
```

**Ausgabe:** `1 Aufgabe offen` und `4 Aufgaben offen`.

Setze den Ternäroperator nur für **einfache** Entscheidungen ein. Bei mehreren verschachtelten Fällen wird er unleserlich; dann ist `if … else` klarer.

## Typische Fehler

> **`break` vergessen:** Bei `switch` führt das dazu, dass auch die Anweisungen der folgenden Fälle ausgeführt werden. Das ist die häufigste `switch`-Falle.

> **`default` vergessen:** Dann passiert bei unerwarteten Werten still und leise nichts.

> **Typ-Unterschiede:** `switch` vergleicht streng. Der Text `'1'` passt nicht zu `case 1:`.

> **Ternärer Operator zu verschachtelt:** `a ? b : c ? d : e` ist schwer zu lesen. Nutze besser `if … else if`.

## Begriffe in Kürze

- **`switch`** – wählt anhand eines Werts einen von mehreren Fällen.
- **`case`** – ein einzelner Fall im `switch`.
- **`break`** – beendet den `switch` bzw. eine Schleife.
- **`default`** – Fall, wenn nichts anderes zutrifft.
- **Ternäroperator** – `bedingung ? a : b`: Kurzform einer einfachen Entscheidung.

## Ausblick

Der Tracker kann jetzt Entscheidungen treffen, aber noch für jede Aufgabe einzeln. In der nächsten Einheit, **Schleifen**, lernst du, denselben Code für alle Aufgaben der Liste automatisch zu wiederholen.
