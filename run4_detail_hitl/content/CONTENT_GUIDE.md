# Autorenleitfaden für Lerninhalte

Jede Lerneinheit ist eine Datei `content/NN-slug.js` (CommonJS, `module.exports = {...}`).
Die Inhalte werden beim Serverstart in die SQLite-Datenbank übernommen (`server/db.js → syncContent`).
**Referenz für Stil, Tiefe und Format: `content/01-variablen.js`.** Prüfen mit `node scripts/validate-content.js <teil-des-dateinamens>`.

## Struktur

```js
module.exports = {
  slug: 'mathe',                 // a-z, 0-9, Bindestrich; eindeutig
  title: 'Math',                 // Anzeigename (Deutsch)
  summary: 'Ein Satz, worum es geht.',
  mdnUrl: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Math',
  sections: [ { title: '…', blocks: [ [typ, inhalt, sprache?], … ] }, … ],   // 5–7 Lektionen
  questions: [ … ],                                                           // 5–10 Fragen
};
```

### Blocktypen (`[typ, inhalt]`)

| Typ | Inhalt | Darstellung |
|---|---|---|
| `text` | String mit Inline-Markup | Absatz |
| `heading` | String | Zwischenüberschrift |
| `list` / `olist` | Einträge, getrennt durch `\n` | Aufzählung / nummerierte Liste |
| `code` | String; optional 3. Element: `'html'` oder `'css'` (Standard `js`) | Nicht ausführbarer Codeblock |
| `example` | JS-Code als String | **Ausführbar und editierbar** im Browser; `console.log` wird unten ausgegeben |
| `demo` | `{ html, css?, js? }` | Live-Vorschau mit bearbeitbarem HTML/CSS/JS (echtes DOM; für DOM- und Event-Module) |
| `note` / `tip` / `warning` | String mit Inline-Markup | Hinweisbox (Info / Tipp / Achtung) |
| `table` | `{ head: [..], rows: [[..],..] }` | Tabelle (Zellen mit Inline-Markup) |

**Inline-Markup** (nur in text/list/olist/note/tip/warning/heading/table-Zellen): `` `code` ``, `**fett**`, `*kursiv*`, `[Text](https://…)` (nur https).
Kein HTML schreiben – wird als Text angezeigt.

**JS-Stringregeln:** Fließtext in `'…'` oder `"…"` schreiben (Backticks für Inline-Code müssen dann nicht escaped werden;
Apostrophe im Deutschen vermeiden bzw. mit `\'` escapen). Code-Blöcke dürfen Template-Literale (`` `…` ``) sein,
**außer** der Code enthält selbst Backticks oder `${…}` – dann Zeilen mit `[ 'zeile1', 'zeile2' ].join('\n')` zusammensetzen.
Anführungszeichen im Fließtext deutsch typografisch („…“).

### Fragen

Jedes Modul hat **5–10 Fragen** und **muss alle vier Typen enthalten** (Empfehlung bei 8 Fragen: 3× single, 2× multiple, 1–2× open, 2× code).
Jede Frage hat `prompt`, `explanation` (erklärt *warum*, wird nach der Abgabe angezeigt) und optional `hint`.
Prompts und Optionen unterstützen Inline-Markup.

```js
{ type: 'single',   prompt, options: [['Text', false], ['Text', true], …], explanation }   // 3–5 Optionen, genau 1 richtig
{ type: 'multiple', prompt, options: […],  explanation }                                   // 2+ richtig, nicht alle
{ type: 'open',     prompt, accepted: [['exact','map'], ['regex','^(die )?methode map$']], sample: 'map', explanation }
{ type: 'code',     prompt, starter, solution, tests: [{description, call, expected}], explanation, hint }
```

* **Offene Fragen** haben eine **kurze, eindeutige** Antwort (1–4 Wörter oder ein kurzer Ausdruck), keine Aufsätze.
  Bewertet wird ohne Beachtung von Groß-/Kleinschreibung und Leerraum (bei `exact` zusätzlich ohne abschließendes `.`/`;`).
  `regex`-Muster werden mit Flag `i` gegen die Eingabe (Leerraum zusammengefasst) getestet – verankere sie (`^…$`) und
  fange gängige Schreibvarianten ab (mit/ohne Klammern, deutsch/englisch). `sample` muss selbst akzeptiert werden.
  Schreibe in den Prompt, was erwartet wird („Gib nur den Methodennamen an.“).
* **Codeaufgaben**: `starter` ist unvollständiger Code (Funktionsgerüst mit Kommentar `// Dein Code hier`), `solution` die Musterlösung.
  Jeder Test: `call` ist ein **JS-Ausdruck**, der *nach* dem Nutzercode im selben Gültigkeitsbereich ausgewertet wird
  (z. B. `'gesamtpreis(2, 5)'`), `expected` das **JSON-fähige** Ergebnis (kein `undefined`, `NaN`, `Infinity`, Funktionen).
  Mindestens 2–4 Tests, darunter Randfälle. `description` erklärt auf Deutsch, was geprüft wird.
  Der Startcode darf **nicht** alle Tests bestehen. Aufgaben als **Funktion** formulieren, die einen Wert zurückgibt
  (nicht per `console.log`). Für Arrays/Objekte, die verändert werden, im `call` eine IIFE nutzen:
  `'(() => { const a = [1]; fuegeHinzu(a, 2); return a; })()'`.
  Async-Code: `call` darf ein Promise liefern (wird abgewartet) – aber keine echten Netzwerkzugriffe (verboten in der Sandbox);
  nutze selbstgebaute `Promise.resolve`/`setTimeout`-Beispiele.
  **DOM-Aufgaben** (nur Module 9 und 10): zusätzlich `env: 'dom'` und `html: '<ul id="liste"></ul>'` (wird in `document.body`
  gesetzt, bevor der Nutzercode läuft). `document` ist verfügbar. Diese Aufgaben werden vom Validator nur strukturell geprüft –
  halte sie daher einfach und prüfe sie gedanklich sorgfältig; Ergebnisse müssen weiterhin JSON-fähig sein
  (z. B. `'document.querySelectorAll("#liste li").length'`).
* **Alle Antworten dürfen nur aus dem Lehrstoff der Einheit (und früherer Einheiten) beantwortbar sein.**
  Keine Fangfragen, keine Mehrdeutigkeit. Falsche Optionen sollen plausibel sein (typische Anfängerfehler).
* Wenn eine Frage Code zeigt, setze ihn in Backticks (Inline) – bei mehreren Zeilen vermeide Code im Prompt.

## Didaktik – gemeinsamer roter Faden

* Zielgruppe: **absolute Anfänger**, Sprache: **Deutsch**, Anrede **„du“**, freundlich, klar, keine Fachbegriffe ohne Erklärung
  (Fachbegriff beim ersten Auftreten fett setzen und kurz erklären, englischen Begriff nennen).
* **Roter Faden: der Online-Buchladen „Bücherwurm“.** Jedes Modul erweitert das Projekt um die jeweilige Fähigkeit
  (Variablen: Titel/Preis speichern → Math: Gesamtpreis/Rabatt rechnen → Text: Titel formatieren → Arrays: Bücherliste →
  Conditionals: Rabatte/Lieferbarkeit → Loops: alle Bücher durchgehen → Functions: wiederverwendbare Berechnungen →
  Objects: Buch als Objekt → DOM: Liste auf der Seite anzeigen → Events: „In den Warenkorb“-Button → Async → Fetch: Bücher vom Server
  laden → JSON → Libraries/Frameworks → Debugging).
* Aufbau jeder Einheit (**5–7 Lektionen**, jede 150–400 Wörter Erklärtext plus Beispiele):
  1. **Lektion 1** beginnt mit einem kurzen **Rückblick** auf das Vorherige und der Motivation („Wofür brauche ich das im Buchladen?“).
  2. Neue Konzepte in kleinen Schritten: erst Idee/Analogie, dann Syntax, dann ausführbares Beispiel (`example`), dann typische Fehler (`warning`).
  3. Die **letzte Lektion** ist „Zusammenfassung und Ausblick“: Liste „Das hast du gelernt“, Buchladen-Projektstand, Ausblick auf die nächste Einheit.
* Mindestens **ein `example` pro Lektion**, wo sinnvoll. Beispiele kurz (3–15 Zeilen), mit Kommentaren, sie müssen **fehlerfrei laufen**
  (Beispiele mit absichtlichen Fehlern in `try…catch` fassen oder als nicht ausführbaren `code`-Block zeigen).
  Beispiele laufen im Browser in einem Worker (kein `document`, kein Netzwerk) – für DOM-Themen `demo` benutzen,
  für Netzwerk (fetch) nur Code-Blöcke bzw. simulierte Antworten (`Promise.resolve`, `setTimeout`) verwenden.
* Deckt **alle** unten genannten Lernziele (MDN Learning outcomes) vollständig ab; alle Fragen beziehen sich auf den Stoff der Lektionen.
* Genauigkeit vor Umfang: Keine falschen Aussagen über JavaScript. Moderne Syntax (`let`/`const`, Arrow Functions, Template-Literale, `async`/`await`).
* Barrierefreiheit: Kein Inhalt darf nur über Farbe verständlich sein; Tabellen bekommen aussagekräftige Köpfe.

## Offizieller MDN-Lehrplan „6. JavaScript fundamentals“ (Learning outcomes)

Quelle: https://developer.mozilla.org/en-US/curriculum/core/javascript-fundamentals/ — MDN-Artikel-Basis:
`https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/<Seite>`

* **6.1 Variables** (`Variables`): Variablen verstehen; `let` deklarieren/initialisieren; neu zuweisen; `const`; Unterschied und Einsatz; Namenskonventionen; Datentypen (String, Number, Boolean, Array, Object).
* **6.2 Math** (`Math`): Grundrechenarten; Zahlen als Strings (`"5" + 5`) und was schiefgeht; `Number()`; Operatorrangfolge; `++`/`--`; Zuweisungsoperatoren (`+=`, `-=` …); Vergleichsoperatoren (`===`, `!==`, `<`, `>` …); `Math.random()`, `Math.floor()`, `Math.ceil()` (u. a. `Math.round()`).
* **6.3 Text** (`Strings`, `Useful_string_methods`): String-Literale; zusammenpassende Anführungszeichen; Verkettung; Escapen (`\'`, `\n`, `\\`); Template-Literale (Variablen einsetzen, mehrzeilig); `length`, `toString()`, `includes()`, `indexOf()`, `slice()`, `toLowerCase()`/`toUpperCase()`, `replace()`.
* **6.4 Arrays** (`Arrays`): Array = Liste; Syntax `[a, b, c]`, Zugriff `arr[x]`; ändern `arr[x] = y`; `length`, `indexOf()`, `push()`/`pop()`, `shift()`/`unshift()`, `join()`/`split()`; fortgeschritten `forEach()`, `map()`, `filter()`.
* **6.5 Conditionals** (`Conditionals`): `if … else if … else`; Vergleichsoperatoren in Tests; UND (`&&`), ODER (`||`), NICHT (`!`); `switch`; ternärer Operator.
* **6.6 Loops** (`Loops`): Zweck von Schleifen; `for`; `for … of`; `break` und `continue`. (Andere Schleifenarten nur kurz erwähnen.)
* **6.7 Functions** (`Functions`, `Build_your_own_function`, `Return_values`): Zweck; eingebaute vs. selbstgeschriebene Funktionen; Unterschied Funktion/Methode; Aufrufen; Rückgabewerte; globaler vs. Funktions-/Block-Scope; Argumente/Parameter; benannte & anonyme Funktionen; Callback-Funktionen; Arrow Functions.
* **6.8 JavaScript object basics** (`Object_basics`): fast alles ist ein Objekt; Objektliterale, Eigenschaften und Methoden, Verschachtelung; Konstruktoren (`new`, Konstruktorfunktion/`class` kurz); `this`; Punkt- und Klammer-Notation; Destrukturierung.
* **6.9 DOM scripting** (`DOM_scripting`): Was ist das DOM; `Navigator`/`Window`/`Document`; Knotenbeziehungen (Wurzel, Eltern, Kind, Geschwister, Nachfahre); Referenzen mit `querySelector()`/`getElementById()`; Erzeugen mit `createElement()`/`innerHTML`; `appendChild()`/`removeChild()`; `setAttribute()`; Stile mit `element.style.*` und `classList.*`.
* **6.10 Events** (`Events`, `Event_bubbling`): Was sind Events; `addEventListener()`/`removeEventListener()`; Event-Handler-Eigenschaften; Inline-Handler-Attribute und warum man sie meidet; Event-Objekt; `preventDefault()`; Event Delegation (Bubbling).
* **6.11 Async JavaScript basics** (`Extensions/Async_JS`): synchron vs. asynchron; Callbacks und Events als historische Mittel; `async`/`await` (Grundlagen, Rückgabewert einer async-Funktion, Fehlerbehandlung mit `try…catch`); Promises (Verkettung, `catch()`); async/await nutzt Promises.
* **6.12 Network requests with fetch()** (`Network_requests`): `fetch()` für asynchrone Netzwerkanfragen; Ressourcentypen (Text, JSON, Medien …); REST-Schnittstellen, CRUD; SPAs (Barrierefreiheits-/Usability-Probleme: Screenreader-Ansagen, Verlauf/Zurück-Button); HTTP-Grundlagen, Methoden `GET`, `POST`, `PUT`, `DELETE` mit `fetch()`.
* **6.13 Working with JSON** (`JSON`): Was ist JSON; Arrays in JSON; `response.json()`; Zugriff mit Punkt-/Klammer-Notation; `JSON.parse()`/`JSON.stringify()`; Syntaxregeln (doppelte Anführungszeichen, keine Kommentare, kein Komma am Ende).
* **6.14 Libraries and frameworks**: Fremdcode; warum nutzen (Effizienz, Kompatibilität, Ökosystem); Bibliothek vs. Framework (Beispiele chart.js, three.js, React, Angular, Vue; „Inversion of control“ einfach erklärt); warum Frameworks; wann **nicht** (Overkill, Downloadgröße, Lernkurve, Inkompatibilität, Wartung, Barrierefreiheit); Auswahlkriterien (Nutzen > Nachteile, Community, aktive Wartung).
* **6.15 Debugging JavaScript** (`What_went_wrong`): Fehlerarten (Syntax- vs. Logikfehler, Laufzeitfehler); typische Fehlermeldungen (`SyntaxError`, `ReferenceError`, `TypeError` …); Entwicklerwerkzeuge des Browsers (Konsole, Fehlerzeilen, Quelltext/Debugger); `console.log()`/`console.error()`; Fehlerbehandlung: Bedingungen zur Vorbeugung, `try…catch`, `throw`; Breakpoints, Watch-Ausdrücke, Schritt-für-Schritt.

## Auftrag an Autoren (verbindlich)

Titel/Slugs aller Einheiten (für Rück-/Ausblicke und `title`):
00 Einführung (`einfuehrung`) · 01 Variablen · 02 Math (`math`) · 03 Text (`text`) · 04 Arrays (`arrays`) · 05 Bedingungen (Conditionals) (`bedingungen`) ·
06 Schleifen (Loops) (`schleifen`) · 07 Funktionen (`funktionen`) · 08 Objekte (`objekte`) · 09 DOM-Scripting (`dom`) · 10 Events (`events`) ·
11 Asynchrones JavaScript (`async`) · 12 Netzwerkanfragen mit fetch() (`fetch`) · 13 Arbeiten mit JSON (`json`) · 14 Bibliotheken und Frameworks (`bibliotheken`) · 15 JavaScript debuggen (`debugging`)

* 6–7 Lektionen pro Einheit, jede mit echtem Erklärtext (≥ 150 Wörter; Validator-Warnung < 120 Wörter beheben), ausführbaren `example`-Blöcken und `warning`-Hinweisen zu typischen Anfängerfehlern.
  Decke **alle** MDN-Lernziele des Moduls vollständig und korrekt ab.
* Test: 8–9 Fragen, alle vier Typen, Erklärungen begründen das *Warum*; mehrere Fragen prüfen Verständnis (Code lesen und Ausgabe vorhersagen).
  Offene Fragen: kurze eindeutige Antworten, robuste Regex-Varianten. Codeaufgaben: Funktionen mit 3–4 Tests inkl. Randfällen.
* Beispiele müssen fehlerfrei laufen, alle Fakten müssen stimmen. Beispiele laufen im Browser in einem Web Worker (kein DOM, kein Netzwerk).
  Prüfe Beispielcode zusätzlich selbst mit `node` (Skripte unter `/tmp/opencode/`), damit die im Text behaupteten Ausgaben stimmen.
* Validierung: `cd /home/chris/bachelor-thesis/run4_detail_hitl && node scripts/validate-content.js <teil-des-dateinamens>` – bis **0 Fehler und 0 Warnungen**.
* Schreibe **nur** deine eigenen `content/NN-slug.js`. Keine anderen Dateien ändern, keine git-Befehle, keine Server starten.
* Abschlussmeldung (max. 5 Zeilen): Dateien, Zahl Lektionen/Fragen, Validator-Ergebnis, offene Zweifel.
