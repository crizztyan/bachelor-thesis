# Strings erstellen, verbinden und maskieren

**Rückblick:** Der Tracker kann jetzt rechnen und kennt zum Beispiel den Fortschritt `60`. Für Menschen ist die nackte Zahl aber wenig hilfreich. Besser wäre ein Satz wie „Du hast 3 von 5 Aufgaben erledigt (60 %)“. Dafür musst du mit **Text** umgehen können. In JavaScript heißt Text **String** (englisch für „Zeichenkette“).

## Strings erstellen

Einen String schreibst du als **String-Literal**: Der Text steht in Anführungszeichen. Dafür gibt es drei Varianten.

```js
const a = 'Hallo';
const b = "Welt";
const c = `JavaScript`;
console.log(a, b, c);
```

**So liest du den Code:** Die drei Variablen enthalten jeweils einen Text. `a` verwendet einfache Anführungszeichen, `b` doppelte und `c` sogenannte **Backticks** (der schräge Apostroph, auf der Tastatur meist neben der Rücktaste oder bei `Umschalt` + `´`). Zwischen einfachen und doppelten Anführungszeichen gibt es keinen Unterschied. Backticks können mehr, dazu kommen wir in der nächsten Lektion.

**Ausgabe:** `Hallo Welt JavaScript`.

Wichtig: Das öffnende und das schließende Zeichen müssen **zusammenpassen**. `'Hallo"` ist ungültig und führt zu einem Syntaxfehler.

## Anführungszeichen im Text: Maskieren

Was, wenn im Text selbst ein Anführungszeichen vorkommt? Zum Beispiel soll der Titel einer Tracker-Aufgabe `Lerne 'let' und 'const'` lauten. Der Text enthält einfache Anführungszeichen. Es gibt zwei Lösungen:

```js
const titel1 = "Lerne 'let' und 'const'";
const titel2 = 'Lerne \'let\' und \'const\'';
console.log(titel1);
console.log(titel2);
```

**So liest du den Code:**

1. `titel1` wird mit **doppelten** Anführungszeichen umschlossen. Die einfachen im Text stören dann nicht.
2. `titel2` verwendet außen einfache. Damit JavaScript die inneren nicht für das Textende hält, steht davor ein Backslash `\`. Das nennt man **Maskieren** (englisch *escaping*): „Dieses Zeichen gehört zum Text.“

**Ausgabe:** zweimal `Lerne 'let' und 'const'`.

Der Backslash erzeugt auch Sonderzeichen: `\n` ist ein **Zeilenumbruch**, `\\` ein einzelner Backslash.

```js
console.log('Zeile 1\nZeile 2');
console.log('Ein Backslash: \\');
```

**Ausgabe:** zwei Zeilen („Zeile 1“ und „Zeile 2“), danach `Ein Backslash: \`.

## Strings verbinden

Mit dem Plus-Operator hängst du Strings aneinander. Das nennt man **Verkettung** (englisch *concatenation*).

```js
const vorname = 'Ada';
const nachname = 'Lovelace';
console.log(vorname + ' ' + nachname);
```

**So liest du den Code:** `vorname + ' ' + nachname` verbindet drei Teile: den Vornamen, ein Leerzeichen (ein eigener kleiner Text!) und den Nachnamen. Ohne das Leerzeichen stünde alles zusammen. **Ausgabe:** `Ada Lovelace`.

## Anwendung im Lern-Tracker

So würdest du die Statusmeldung des Trackers mit Verkettung bauen:

```js
const erledigt = 3;
const gesamt = 5;
const meldung = 'Du hast ' + erledigt + ' von ' + gesamt + ' Aufgaben erledigt.';
console.log(meldung);
```

**So liest du den Code:** Hier werden Text und Zahlen gemischt. Sobald ein Teil der Verkettung ein Text ist, wandelt JavaScript die Zahlen automatisch in Text um (so wie du es in Einheit 6.2 bei `'5' + 3` gesehen hast). **Ausgabe:** `Du hast 3 von 5 Aufgaben erledigt.`

Das funktioniert, ist aber unübersichtlich: Bei jedem Teil musst du auf Anführungszeichen, Pluszeichen und Leerzeichen achten. Die nächste Lektion zeigt eine bessere Lösung.

## Typische Fehler

> **Fehlendes Anführungszeichen:** `const t = 'Hallo;` führt zu einem Syntaxfehler. Meistens markiert die Konsole die Stelle.

> **Apostroph im Text:** `'Lerne 'let''` bricht den Text zu früh ab. Verwende andere Anführungszeichen außen oder maskiere mit `\`.

> **Leerzeichen vergessen:** `'Hallo' + 'Welt'` ergibt `HalloWelt`. Das Leerzeichen musst du selbst einfügen.

> **Zahl und Text verwechseln:** `'3' + 2` ergibt `'32'`, nicht `5`.

## Begriffe in Kürze

- **String** – Text in einem Programm.
- **String-Literal** – ein Text, der direkt im Code in Anführungszeichen steht.
- **Maskieren (Escaping)** – ein Sonderzeichen mit `\` als normalen Text kennzeichnen.
- **Verkettung (Konkatenation)** – Strings mit `+` verbinden.
- **Backtick** – das Zeichen `` ` ``, mit dem Template Literals beginnen.
