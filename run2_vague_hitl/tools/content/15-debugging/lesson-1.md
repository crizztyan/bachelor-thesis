# Fehlerarten und Fehlermeldungen verstehen

**Rückblick:** Du hast in den letzten Einheiten schon einige Fehlermeldungen gesehen. In dieser letzten Einheit lernst du, **systematisch** damit umzugehen. Das nennt man **Debugging** (wörtlich „Entwanzen“: Fehler, englisch *bugs*, aus dem Programm entfernen). Es gehört zum Programmieren dazu, auch bei Profis.

## Drei Arten von Fehlern

**1. Syntaxfehler (SyntaxError):** Der Code ist formal falsch geschrieben, etwa durch ein fehlendes Anführungszeichen oder eine fehlende Klammer. Der Browser kann den Code **gar nicht erst ausführen**. Die Meldung erscheint sofort.

```text
const titel = 'Mathe;     fehlendes schließendes Anführungszeichen
if (a > 3 {                fehlende schließende Klammer
```

**2. Laufzeitfehler:** Der Code ist formal korrekt, aber beim **Ausführen** passiert etwas Unmögliches, zum Beispiel der Zugriff auf eine unbekannte Variable. Das Programm bricht an dieser Stelle mit einer Fehlermeldung ab.

**3. Logikfehler:** Das Programm läuft ohne jede Fehlermeldung, liefert aber ein **falsches Ergebnis**. Diese Fehler sind am schwersten zu finden, weil der Computer nichts meldet:

```js
const erledigt = 3;
const gesamt = 5;
const prozent = erledigt / gesamt;
console.log(`${prozent} % erledigt`);
```

**Ausgabe:** `0.6 % erledigt`, aber gemeint waren `60 %`. Es fehlt die Multiplikation mit 100. Der Code läuft fehlerfrei, aber das Ergebnis ist falsch.

## Typische Fehlermeldungen lesen

Jede Meldung beginnt mit dem **Fehlertyp**, dann folgt eine Beschreibung. Dazu zeigt die Konsole **Datei und Zeilennummer**. Drei Typen begegnen dir ständig:

```js
try {
  console.log(unbekannteVariable);
} catch (fehler) {
  console.log(`${fehler.name}: ${fehler.message}`);
}

try {
  const aufgabe = null;
  console.log(aufgabe.titel);
} catch (fehler) {
  console.log(fehler.name);
}

try {
  JSON.parse('{kaputt');
} catch (fehler) {
  console.log(fehler.name);
}
```

**So liest du den Code:** `try … catch` fängt den Fehler ab und gibt Typ (`name`) und Beschreibung (`message`) aus (mehr dazu in der nächsten Lektion).

**Ausgabe:**

- `ReferenceError: unbekannteVariable is not defined`: Du verwendest einen **Namen, den es nicht gibt**. Meist ein Tippfehler oder eine Variable außerhalb ihres Scopes (6.7).
- `TypeError`: Du versuchst etwas mit einem Wert zu tun, der das nicht kann. Der Klassiker ist „**Cannot read properties of undefined/null**“, wenn du auf eine Eigenschaft von `undefined` oder `null` zugreifst. Eine Variable ist dann nicht das, was du erwartet hast.
- `SyntaxError`: Hier war der JSON-Text ungültig. Syntaxfehler treten auch beim Einlesen von Daten auf.

## Die Entwicklerwerkzeuge des Browsers

Du öffnest die **Entwicklerwerkzeuge** (englisch *Developer Tools*) mit **F12**. Die wichtigsten Bereiche:

- **Konsole (Console):** Ausgaben von `console.log()` und **Fehlermeldungen** mit Zeilenangabe. Klickst du auf die Zeilenangabe, springst du zur Stelle im Code.
- **Elemente (Inspector):** Das **DOM** der Seite, so wie der Browser es gerade sieht, samt CSS-Regeln.
- **Netzwerk (Network):** Alle Anfragen, auch die von `fetch()`, mit Statuscode und Antwort.
- **Debugger (Sources):** Hier hältst du dein Programm an und gehst es Schritt für Schritt durch (nächste Lektion).

## Einfaches Debugging mit der Konsole

Die einfachste Methode: Gib Werte an Schlüsselstellen aus.

```js
function berechneFortschritt(erledigt, gesamt) {
  console.log('erledigt:', erledigt, 'gesamt:', gesamt);
  const ergebnis = Math.round(erledigt / gesamt * 100);
  console.log('ergebnis:', ergebnis);
  return ergebnis;
}

berechneFortschritt(3, 5);
console.error('So sieht eine Fehlerausgabe aus');
console.warn('So sieht eine Warnung aus');
```

**So liest du den Code:** `console.log` mit mehreren Argumenten gibt sie durch Leerzeichen getrennt aus. Mit `console.error()` und `console.warn()` erscheinen Meldungen als Fehler bzw. Warnung hervorgehoben. So erkennst du, ob die Eingaben der Funktion stimmen und wo ein Wert unerwartet anders ist.

## Typische Fehler beim Fehlersuchen

> **Meldung nicht lesen:** Die Konsole nennt Typ, Beschreibung und Zeile. Das ist oft schon die halbe Lösung.

> **Mehrere Änderungen auf einmal:** Ändere immer nur **eine** Sache und teste dann. Sonst weißt du nicht, was geholfen hat.

> **Raten statt prüfen:** Gib Werte aus, statt zu vermuten, was in einer Variablen steckt.

> **Debug-Ausgaben vergessen:** Entferne `console.log`-Zeilen, bevor du dein Projekt veröffentlichst.

## Begriffe in Kürze

- **Debugging** – Fehler suchen und beheben.
- **Syntaxfehler** – formal falscher Code, der nicht ausgeführt wird.
- **Laufzeitfehler** – Fehler, die erst beim Ausführen auftreten (`ReferenceError`, `TypeError`).
- **Logikfehler** – Programm läuft, liefert aber ein falsches Ergebnis.
- **Entwicklerwerkzeuge** – Werkzeuge im Browser zum Untersuchen und Debuggen (F12).
