---
slug: debugging
position: 15
title: Debugging – Fehler finden und beheben
summary: Du lernst, Fehlerarten und Fehlermeldungen zu verstehen, mit der Konsole und den Entwicklerwerkzeugen nach Fehlern zu suchen und Fehler mit try…catch und throw gezielt zu behandeln.
minutes: 35
mdn: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_went_wrong
goals:
  - Du kannst Syntaxfehler, Laufzeitfehler und Logikfehler unterscheiden.
  - Du kannst häufige Fehlermeldungen wie SyntaxError, ReferenceError, TypeError und RangeError lesen und deuten.
  - Du kannst die Entwicklerwerkzeuge des Browsers öffnen und Konsole, Debugger und Netzwerk-Ansicht beschreiben.
  - Du kannst mit console.log(), console.error() und console.table() Fehler eingrenzen.
  - Du kannst Fehler mit if, try…catch…finally und throw behandeln und kennst Haltepunkte, Watch-Ausdrücke und Einzelschritte.
---

## Fehler gehören dazu

### Wo stehen wir?

Du hast jetzt alle Bausteine kennengelernt, die für eine kleine Webanwendung nötig sind: von Variablen bis zu `fetch()` und JSON. In der letzten Einheit hast du gesehen, dass auch fertiger Code von anderen Fehler enthalten kann. Jetzt geht es um die wichtigste Fähigkeit im Alltag von Entwicklerinnen und Entwicklern: **Fehler finden und beheben**. Das nennt man **Debugging** (englisch *bug* = Käfer, hier: Programmfehler).

Du hast sicher schon Fehler gemacht, während du diesen Kurs durchgearbeitet hast. Das ist normal und gehört zum Lernen. Wichtig ist, dass du Fehler **lesen** und **eingrenzen** kannst.

### Drei Arten von Fehlern

| Fehlerart | Wann tritt er auf? | Beispiel |
| --- | --- | --- |
| **Syntaxfehler** (*syntax error*) | Vor dem Start: Der Code ist grammatikalisch falsch, die Seite oder das Skript läuft gar nicht. | Eine schließende Klammer fehlt. |
| **Laufzeitfehler** (*runtime error*) | Beim Ausführen: Der Code ist formal richtig, aber eine Anweisung kann nicht ausgeführt werden. | Du rufst eine Funktion auf, die nicht existiert. |
| **Logikfehler** (*logic error*) | Es gibt keine Fehlermeldung, aber das Ergebnis ist falsch. | Du rechnest `+` statt `-`. |

Logikfehler sind am schwersten zu finden, weil der Browser sie nicht meldet. Für Syntax- und Laufzeitfehler bekommst du dagegen eine **Fehlermeldung**, und die ist dein bester Hinweis.

:::tip Fehlermeldungen sind Freunde
Eine Fehlermeldung sagt dir, **welche Art** von Fehler vorliegt, **was** schiefging und meist auch **in welcher Zeile**. Lies sie immer zuerst, bevor du anfängst, im Code herumzuprobieren.
:::

## Fehlermeldungen lesen

Fehlermeldungen bestehen aus einem **Fehlertyp** und einer **Beschreibung**, zum Beispiel `ReferenceError: anzahlAufgaben is not defined`. Die vier häufigsten Typen siehst du in dieser Tabelle:

| Typ | Bedeutung | Typische Ursache |
| --- | --- | --- |
| `SyntaxError` | Der Code ist grammatikalisch falsch. | Klammer, Anführungszeichen oder Komma fehlt |
| `ReferenceError` | Ein Name ist unbekannt. | Tippfehler im Variablennamen, Variable nie deklariert |
| `TypeError` | Ein Wert hat nicht den passenden Typ. | Zugriff auf eine Eigenschaft von `undefined`, Aufruf von etwas, das keine Funktion ist, Ändern einer `const`-Variablen |
| `RangeError` | Ein Wert liegt außerhalb des erlaubten Bereichs. | Negative Länge für ein Array, zu viele verschachtelte Aufrufe |

Die genaue Formulierung der Beschreibung hängt vom Browser ab. Die Beispiele hier zeigen die Texte, wie sie Chrome und viele andere Browser ausgeben. Die Fehlertypen sind aber überall gleich.

### SyntaxError

Der Browser kann den Code nicht einmal lesen. Führe das Beispiel aus und lies die Meldung. Dort fehlt eine schließende Klammer:

```js run error
console.log('Meine Aufgabenliste';
```

Typische Meldung: `SyntaxError: missing ) after argument list`. Ergänze die Klammer nach dem Text, und das Beispiel läuft. Beachte: Bei einem Syntaxfehler läuft **gar nichts** vom Skript.

### ReferenceError

Du verwendest einen Namen, den es nicht gibt. Meistens ist das ein Tippfehler:

```js run error
const anzahlAufgaben = 3;
console.log('Anzahl:', anzahlAufgabe);
```

Typische Meldung: `ReferenceError: anzahlAufgabe is not defined`. Der Name wurde ohne das letzte `n` geschrieben. Vergleiche ihn mit der Deklaration in der ersten Zeile. Groß- und Kleinschreibung zählen dabei auch: `anzahlaufgaben` ist ein anderer Name.

### TypeError

Das ist der häufigste Fehler in der Praxis. Hier fragst du eine Aufgabe ab, die es nicht gibt (Index 5 existiert nicht), und greifst dann auf ihren Titel zu:

```js run error
const aufgaben = [{ titel: 'Quiz' }, { titel: 'Lernen' }];
const aufgabe = aufgaben[5];
console.log(aufgabe.titel);
```

Typische Meldung: `TypeError: Cannot read properties of undefined (reading 'titel')`. Das heißt: „Du wolltest die Eigenschaft `titel` lesen, aber der Wert davor ist `undefined`.“ Schau dir die Variable **vor** dem Punkt an und frage dich, warum sie keinen Wert hat. Eine ähnliche Meldung ist `x is not a function`. Dann hast du etwas aufgerufen, das keine Funktion ist, meist durch einen Tippfehler im Methodennamen.

### RangeError

```js run error
const aufgaben = new Array(-1);
console.log(aufgaben.length);
```

Typische Meldung: `RangeError: Invalid array length`. Eine Länge von -1 gibt es nicht. Du lernst: Der Wert hat zwar den richtigen Typ, liegt aber außerhalb des erlaubten Bereichs.

:::info Wo steht die Zeile?
Browser zeigen in der Fehlermeldung meist Dateiname und Zeilennummer an, zum Beispiel `skript.js:3`. Wenn du darauf klickst, springen die Entwicklerwerkzeuge direkt zu dieser Stelle. Beachte, dass die Zeile, in der der Fehler **bemerkt** wird, manchmal nicht die Zeile ist, in der er **entstanden** ist. Schau auch ein, zwei Zeilen davor.
:::

## Fehler mit der Konsole eingrenzen

Wenn es keine Fehlermeldung gibt (Logikfehler) oder die Ursache unklar ist, hilft die einfachste Methode: Du lässt dein Programm **berichten, was es gerade tut**. Dafür verwendest du die Konsole.

| Befehl | Wofür |
| --- | --- |
| `console.log(wert)` | normale Ausgabe, zum Beispiel den Wert einer Variablen |
| `console.warn(text)` | Warnung (meist gelb markiert) |
| `console.error(text)` | Fehlermeldung (meist rot markiert), ohne dass das Programm abbricht |
| `console.table(liste)` | zeigt ein Array von Objekten als übersichtliche Tabelle |

### Ein Logikfehler

Das folgende Programm soll die erledigten Aufgaben zählen, meldet aber ein falsches Ergebnis. Es gibt **keine** Fehlermeldung. Führe es aus und vergleiche das Ergebnis mit dem, was du erwartest (nur eine Aufgabe ist erledigt):

```js run
const aufgaben = [
  { titel: 'JSON lernen', erledigt: true },
  { titel: 'Bibliotheken verstehen', erledigt: false },
  { titel: 'Debugging üben', erledigt: false },
];

const erledigte = aufgaben.filter((aufgabe) => aufgabe.erledigt = true);

console.log('Erledigt:', erledigte.length);
console.table(aufgaben);
```

Die Ausgabe sagt `Erledigt: 3`. Erwartet wäre 1. Jetzt gehst du wie eine Detektivin oder ein Detektiv vor:

1. **Ergebnis prüfen:** Was kommt heraus? Was hätte herauskommen sollen?
2. **Eingrenzen:** Mit `console.table(aufgaben)` siehst du, dass jetzt **alle** Aufgaben als erledigt gelten. Die Daten wurden also verändert, und das darf ein `filter()` nicht tun.
3. **Ursache finden:** In der Bedingung steht ein einzelnes `=`. Das ist eine **Zuweisung**, kein Vergleich. Jede Aufgabe wird auf `true` gesetzt und gilt damit als erledigt.
4. **Beheben und prüfen:** Ersetze `=` durch `===` oder schreibe nur `aufgabe.erledigt`. Danach muss `Erledigt: 1` herauskommen.

Genau diesen Vergleichsoperator hast du in Einheit 2 und 5 kennengelernt. Probiere aus, den Fehler zu beheben.

:::tip Gib deinen Ausgaben Namen
`console.log(wert)` zeigt nur einen Wert. Besser ist `console.log('wert:', wert)`. So weißt du bei vielen Ausgaben sofort, wozu welche gehört. Vergiss nicht, die Debug-Ausgaben nach der Fehlersuche wieder zu entfernen.
:::

## Die Entwicklerwerkzeuge des Browsers

Jeder moderne Browser hat eingebaute **Entwicklerwerkzeuge** (*developer tools*, kurz *DevTools*). Sie zeigen dir, was auf der Seite im Hintergrund passiert. Im Kurs selbst sind sie nicht ausführbar, aber du solltest sie bei deinen eigenen Projekten sofort benutzen.

### Öffnen

| Browser | Tastenkombination |
| --- | --- |
| Chrome, Edge, Firefox (Windows und Linux) | `F12` oder `Strg + Umschalt + I` |
| Chrome, Edge, Firefox (macOS) | `Cmd + Option + I` |
| Safari | Zuerst in den Einstellungen unter „Erweitert“ die Entwicklerfunktionen aktivieren, dann `Cmd + Option + I` |

Alternativ klickst du mit der rechten Maustaste auf die Seite und wählst „Untersuchen“.

### Die wichtigsten Bereiche

| Bereich (Chrome / Firefox) | Wofür du ihn brauchst |
| --- | --- |
| **Konsole** (*Console*) | Zeigt `console.log()`-Ausgaben und Fehlermeldungen mit Dateiname und Zeile. Du kannst dort auch direkt JavaScript eingeben und ausprobieren. |
| **Elements / Inspektor** | Zeigt das DOM der Seite als Baum samt CSS. Du siehst, ob dein Skript die Elemente wirklich erzeugt hat. |
| **Sources / Debugger** | Zeigt den Quellcode. Hier setzt du Haltepunkte und gehst Schritt für Schritt durch den Code. |
| **Network / Netzwerk** | Listet jede Anfrage auf, auch die von `fetch()`: Adresse, Methode, Statuscode, Dauer und den Inhalt der Antwort. |

Besonders nützlich für die Aufgabenliste ist der Bereich **Netzwerk**. Wenn deine Aufgaben nicht erscheinen, kannst du dort prüfen, ob die Anfrage überhaupt abgeschickt wurde, welchen Statuscode (200, 404, 500 …) der Server geantwortet hat und was in der Antwort steht. Damit findest du schnell heraus, ob der Fehler beim Server oder in deinem Code liegt.

## Mit dem Debugger Schritt für Schritt vorgehen

Mit `console.log()` musst du den Code ändern und neu laden. Der **Debugger** ist mächtiger: Er hält dein Programm an einer Stelle an, und du kannst in Ruhe nachsehen, was gerade in den Variablen steht.

### Haltepunkte

Ein **Haltepunkt** (*breakpoint*) ist eine Markierung, an der die Ausführung **stoppt**. Du setzt ihn im Bereich *Sources* bzw. *Debugger*, indem du auf die **Zeilennummer** klickst. Lade die Seite neu oder löse die Aktion aus (zum Beispiel einen Klick). Sobald die markierte Zeile drankommt, hält das Programm an. Du kannst dann:

- mit der Maus über Variablen fahren und ihren **aktuellen Wert** sehen,
- im Bereich **Scope** (Gültigkeitsbereich) alle Variablen auflisten,
- im Bereich **Call Stack** sehen, welche Funktionen gerade ineinander aufgerufen wurden.

### Watch-Ausdrücke und Einzelschritte

Im Bereich **Watch** (Beobachten) gibst du Ausdrücke wie `aufgaben.length` ein. Das Werkzeug berechnet sie bei jedem Halt neu und zeigt dir, wie sie sich entwickeln.

Mit den Schaltflächen oberhalb steuerst du die Ausführung:

| Aktion | Taste | Bedeutung |
| --- | --- | --- |
| Fortsetzen (*Resume*) | `F8` | Läuft weiter bis zum nächsten Haltepunkt |
| Einen Schritt weiter (*Step over*) | `F10` | Führt die aktuelle Zeile aus. Aufgerufene Funktionen laufen komplett durch. |
| Hineingehen (*Step into*) | `F11` | Springt in die aufgerufene Funktion hinein |
| Herausgehen (*Step out*) | `Umschalt + F11` | Läuft bis zum Ende der aktuellen Funktion |

Auf manchen Rechnern ist `F8` oder `F10` durch das Betriebssystem belegt. Die Schaltflächen im Werkzeug funktionieren immer.

### Die Anweisung `debugger`

Alternativ schreibst du die Anweisung `debugger;` in deinen Code. Sind die Entwicklerwerkzeuge geöffnet, hält das Programm genau an dieser Stelle an, wie bei einem Haltepunkt. Sind sie geschlossen, passiert nichts. Entferne die Zeile, wenn du fertig bist.

```js
function aufgabeAbhaken(aufgabe) {
  debugger;
  aufgabe.erledigt = true;
}
```

:::tip Probiere es selbst
Öffne deine eigene Seite mit den Aufgaben, drücke `F12`, setze einen Haltepunkt in einer Funktion und löse sie aus. Zehn Minuten Übung sparen dir später Stunden.
:::

## Fehler vermeiden und behandeln

Bisher haben wir Fehler **gesucht**. Jetzt geht es darum, sie schon **im Code vorherzusehen**.

### Mit if vorbeugen

Viele Laufzeitfehler lassen sich mit einer Bedingung verhindern. Du prüfst, ob ein Wert da ist, bevor du ihn benutzt:

```js run
const aufgaben = [{ titel: 'Quiz' }, { titel: 'Lernen' }];

function titelHolen(nummer) {
  const aufgabe = aufgaben[nummer];
  if (aufgabe === undefined) {
    return 'Aufgabe ' + nummer + ' gibt es nicht';
  }
  return aufgabe.titel;
}

console.log(titelHolen(1));
console.log(titelHolen(5));
```

```text
Lernen
Aufgabe 5 gibt es nicht
```

Das ist das Beispiel von oben (TypeError), diesmal ohne Absturz.

### Fehler fangen mit try…catch…finally

Manchmal kannst du nicht vorhersehen, was schiefgeht, zum Beispiel wenn eine Serverantwort ungültiges JSON enthält. Dann fängst du den Fehler mit `try…catch` ab. Der Code im `try`-Block wird ausgeführt. Tritt ein Fehler auf, springt das Programm sofort in den `catch`-Block. Der Block `finally` ist optional und läuft **immer**, mit oder ohne Fehler.

```js run
const texte = ['{"titel": "Quiz"}', '{titel: Quiz}', 'null'];

for (const text of texte) {
  try {
    const aufgabe = JSON.parse(text);
    console.log('Gelesen:', aufgabe.titel);
  } catch (fehler) {
    console.log('Problem:', fehler.name);
  } finally {
    console.log('Eintrag geprüft');
  }
}
```

```text
Gelesen: Quiz
Eintrag geprüft
Problem: SyntaxError
Eintrag geprüft
Problem: TypeError
Eintrag geprüft
```

Beim dritten Text ergibt `JSON.parse('null')` den Wert `null`, und der Zugriff auf `null.titel` löst einen `TypeError` aus. Das Objekt `fehler` ist ein **Error-Objekt**. Seine wichtigsten Eigenschaften sind `name` (der Typ, zum Beispiel `SyntaxError`) und `message` (die Beschreibung). Probiere aus: Gib statt `fehler.name` die Eigenschaft `fehler.message` aus.

### Eigene Fehler auslösen mit throw

Du kannst selbst einen Fehler **auslösen** (*to throw* = „werfen“), wenn jemand deine Funktion falsch benutzt. Dafür erzeugst du mit `new Error('Text')` ein Error-Objekt und wirfst es mit `throw`:

```js run
function aufgabeHinzufuegen(liste, titel) {
  if (typeof titel !== 'string' || titel.trim() === '') {
    throw new Error('Der Titel darf nicht leer sein.');
  }
  liste.push({ titel: titel.trim(), erledigt: false });
}

const liste = [];
try {
  aufgabeHinzufuegen(liste, 'Quiz machen');
  aufgabeHinzufuegen(liste, '   ');
  console.log('Diese Zeile wird nie erreicht.');
} catch (fehler) {
  console.log('Fehler:', fehler.message);
} finally {
  console.log('Aufgaben in der Liste:', liste.length);
}
```

```text
Fehler: Der Titel darf nicht leer sein.
Aufgaben in der Liste: 1
```

Schritt für Schritt: Die erste Aufgabe wird gespeichert. Beim zweiten Aufruf ist der Titel nach `trim()` leer, deshalb wirft die Funktion einen Fehler. Das Programm springt sofort in den `catch`-Block, die Zeile danach wird übersprungen. `finally` läuft zum Schluss in jedem Fall.

:::warn Fange Fehler nur ab, wenn du etwas damit tust
Ein leerer `catch`-Block verschluckt Fehler, und du suchst später ewig nach der Ursache. Gib die Meldung aus, zeige sie den Nutzern an oder behandle sie sinnvoll.
:::

## Zusammenfassung

### Zusammenfassung dieser Einheit

- Es gibt **Syntaxfehler** (Code falsch geschrieben), **Laufzeitfehler** (Anweisung kann nicht ausgeführt werden) und **Logikfehler** (falsches Ergebnis ohne Meldung).
- Eine Fehlermeldung nennt den **Typ** und die **Ursache**: `SyntaxError`, `ReferenceError` (unbekannter Name), `TypeError` (falscher Typ, z. B. Zugriff auf `undefined`), `RangeError` (Wert außerhalb des Bereichs).
- Mit `F12` öffnest du die **Entwicklerwerkzeuge**: *Konsole* (Ausgaben, Fehler), *Elements* (DOM), *Sources/Debugger* (Haltepunkte) und *Netzwerk* (Anfragen).
- Mit `console.log()`, `console.warn()`, `console.error()` und `console.table()` lässt du das Programm berichten.
- Der Debugger hält am **Haltepunkt** an. Du siehst Variablen und **Watch-Ausdrücke** und gehst mit *Step over/into/out* Schritt für Schritt vor. `debugger;` wirkt wie ein Haltepunkt im Code.
- Fehler vermeidest du mit `if`, fängst sie mit `try…catch…finally` ab und löst eigene mit `throw new Error('…')` aus.

### Rückblick: Die Aufgabenliste

Du hast in diesem Kurs Schritt für Schritt alles gelernt, was eine Aufgabenliste braucht:

| Einheit | Was du gelernt hast | Was in der Aufgabenliste daraus wird |
| --- | --- | --- |
| 1–3 | Variablen, Rechnen, Text | Titel, Status, Prozent erledigt, formatierte Texte |
| 4–6 | Arrays, Bedingungen, Schleifen | Liste von Aufgaben, Status-Texte, Ausgabe aller Einträge |
| 7–8 | Funktionen, Objekte | `aufgabeHinzufuegen()`, jede Aufgabe als Objekt |
| 9–10 | DOM, Ereignisse | Liste auf der Seite, Buttons und Formular |
| 11–13 | Asynchron, fetch(), JSON | Aufgaben vom Server laden, speichern und lesen |
| 14–15 | Bibliotheken, Debugging | Entscheiden, was du selbst baust, und Fehler finden |

### Ausblick: So lernst du weiter

Du kennst jetzt die Grundlagen von JavaScript im Browser. Damit sie sitzen, brauchst du vor allem eines: **Übung**. Baue dir ein eigenes kleines Projekt, zum Beispiel eine Aufgabenliste mit Speichern, einen Notizzettel oder ein Quiz. Mögliche nächste Schritte:

- Wiederhole die Einheiten, deren Quiz du nicht im ersten Versuch bestanden hast.
- Lies auf [MDN Learn Web Development](https://developer.mozilla.org/en-US/docs/Learn_web_development) weiter. Dort findest du den Lehrplan, nach dem dieser Kurs aufgebaut ist, mit vertiefenden Artikeln zu HTML, CSS, Barrierefreiheit und Werkzeugen wie Git.
- Schlage Befehle in der [JavaScript-Referenz auf MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript) nach. Das Nachschlagen gehört zum Alltag jeder Entwicklerin und jedes Entwicklers.
- Probiere ein Framework aus (React, Vue oder Svelte), wenn du größere Anwendungen bauen willst, und denke dabei an die Abwägung aus der letzten Einheit.
- Schaue dir später TypeScript und Node.js an, wenn du Code auf dem Server schreiben möchtest.

Gut gemacht: Du bist am Ende des Kurses angekommen. Mit dem Quiz zu dieser Einheit schließt du die letzte Lerneinheit ab.
