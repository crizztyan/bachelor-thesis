# Inhalte schreiben (Lektionen und Quizfragen)

Alle Lerninhalte liegen als Dateien in diesem Ordner und werden beim Start (oder mit `npm run seed`)
in die SQLite-Datenbank geschrieben. Die Webanwendung liest sie ausschließlich über die API aus der Datenbank.

```
server/content/
  lessons/NN-slug.md     Lektionstext (Markdown-Dialekt, siehe unten)
  quizzes/NN-slug.js     Quizfragen als JavaScript-Modul (export default [...])
```

`NN` ist die Nummer der MDN-Einheit (`00` Einführung, `01` Variablen … `15` Debugging); `slug` steht im Frontmatter.

## Lektion: `lessons/NN-slug.md`

```markdown
---
slug: variablen
position: 1
title: Variablen
summary: Ein bis zwei Sätze, worum es geht.
minutes: 30
mdn: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables
goals:
  - Du kannst … (3–6 Lernziele, "Du kannst/Du verstehst/Du weißt …")
---

## Titel des ersten Abschnitts
Text …
```

* Jeder `## `-Titel beginnt einen **Abschnitt** (eine Seite im Lernpfad). 5–8 Abschnitte je Einheit, je ca. 150–400 Wörter
  plus Beispiele. Gesamt 1500–2500 Wörter. Lange Abschnitte lieber teilen.
* Innerhalb eines Abschnitts: `### ` und `#### ` für Zwischenüberschriften.

### Unterstützte Formatierung (alles andere wird als Text angezeigt!)

| Element | Schreibweise |
| --- | --- |
| Absatz | Text, Leerzeile trennt Absätze |
| fett / kursiv / Code | `**fett**`, `*kursiv*`, `` `code` `` |
| Link | `[Text](https://…)` (nur http/https) |
| Liste | `- Punkt` oder `1. Punkt` (keine Verschachtelung) |
| Tabelle | `\| A \| B \|` mit Trennzeile `\| --- \| --- \|`. **In Zellen kein senkrechter Strich `\|` verwenden** (auch nicht in Code, also kein `\|\|` in Tabellenzellen) |
| Zitat | `> Text` |
| Hinweisbox | `:::tip Titel` … `:::`  (Typen: `tip`, `info`, `warn`; Titel optional) |
| Codeblock statisch | ```` ```js ````, ```` ```html ````, ```` ```css ````, ```` ```text ```` (z. B. für erwartete Ausgabe) |
| **Ausführbar (JS)** | ```` ```js run ```` – editierbar, Button „Ausführen“, Ausgabe unterhalb |
| **Ausführbar (HTML)** | ```` ```html run ```` – komplettes Mini-Dokument mit `<style>`/`<script>`, Vorschau + Konsole |
| Absichtlicher Fehler | ```` ```js run error ```` – das Beispiel soll einen Fehler erzeugen (für Debugging-Beispiele) |

Kein rohes HTML im Fließtext, keine Bilder, keine verschachtelten Listen, keine Emojis als Informationsträger.

### Umgebung für ausführbare Beispiele

* ```` ```js run ````: läuft in einem **Web Worker** – es gibt **kein** `document`, `window`, `localStorage`, `prompt()`, `confirm()`.
  `console.log/info/warn/error/table`, `setTimeout`, `setInterval`, `fetch`, Promises, `async/await` und
  Top-Level-`await` funktionieren. `alert(x)` wird als Konsolenzeile ausgegeben.
  Die Ausführung endet, wenn keine Timer/Netzwerkanfragen mehr offen sind (max. 6 s).
* ```` ```html run ````: läuft in einem **sandboxed iframe** mit echtem DOM. `<script>`-Inhalte werden nach dem
  Einfügen des Markups ausgeführt (nur Inline-Skripte, kein `src`). Kein `localStorage`, kein `alert/prompt`.
  `console.log` erscheint in der Konsolenausgabe unter der Vorschau.
* Beispiele mit Netzwerk benutzen **nur den eingebauten Übungsserver** (läuft offline, Daten aus der Datenbank),
  immer mit relativen URLs:

  | URL | Antwort |
  | --- | --- |
  | `GET /api/demo/todos` | JSON-Array mit 8 Aufgaben `{ id, title, done, userId }` (`?userId=1` filtert) |
  | `GET /api/demo/todos/2` | eine Aufgabe; unbekannte ID → Status 404 `{ "fehler": … }` |
  | `POST /api/demo/todos` | Body `{ "title": … }` → Status 201, simuliert (nichts wird gespeichert) |
  | `PUT /api/demo/todos/2` | simuliert, liefert die geänderte Aufgabe |
  | `DELETE /api/demo/todos/2` | simuliert, liefert `{ "geloescht": 2, … }` |
  | `GET /api/demo/users`, `/api/demo/users/1` | Personen `{ id, name, city, email }` (4 Stück) |
  | `GET /api/demo/text` | Reintext (`text/plain`) |
  | `GET /api/demo/bild` | SVG-Bild (für `response.blob()`) |
  | `GET /api/demo/langsam?ms=1500` | JSON-Antwort nach Verzögerung (max. 3000 ms) |
  | `GET /api/demo/fehler` | Status 500 |

### Didaktik und Stil (wichtig – Zielgruppe sind **Einsteiger**)

* Deutsch, Anrede **„du“**. Kurze Sätze. Fachbegriffe beim ersten Auftreten erklären und den englischen Begriff in
  Klammern/Kursiv nennen (z. B. „Variable (*variable*)“). Alltagsvergleiche/Analogien nutzen.
* **Roter Faden: die Aufgabenliste.** Über den Kurs wächst eine kleine To-do-App. Beispiele und Quizfragen verwenden
  dieses Thema (Aufgaben, Titel, erledigt/offen, Lernzeit …), damit die Einheiten zusammenhängen:
  1 Variablen: Titel/Status einer Aufgabe · 2 Math: Anzahl/Prozent erledigt · 3 Text: Titel formatieren ·
  4 Arrays: Liste von Aufgaben · 5 Bedingungen: Status-Texte, Priorität · 6 Schleifen: Liste ausgeben ·
  7 Funktionen: `aufgabeHinzufuegen()`, Callbacks · 8 Objekte: Aufgabe als Objekt, Konstruktor, `this` ·
  9 DOM: Liste auf der Seite anzeigen · 10 Ereignisse: Button/Formular/Löschen per Delegation ·
  11 Async: Laden simulieren · 12 fetch(): Aufgaben vom Übungsserver laden · 13 JSON: speichern/lesen ·
  14 Bibliotheken: Aufgabenliste mit/ohne Framework · 15 Debugging: Fehler in der Aufgabenliste finden.
* **Anfang jeder Einheit (erster Abschnitt):** kurz „Wo stehen wir?“ – Bezug zur vorherigen Einheit und warum das Thema
  jetzt dran ist. **Ende (letzter Abschnitt):** „Zusammenfassung“ (Stichpunkte) und „Ausblick“ auf die nächste Einheit.
* Pro Konzept: erst Motivation/Idee → Beispiel → **was passiert Schritt für Schritt** → typische Fehler/Stolpersteine.
  Nie mehrere neue Konzepte gleichzeitig einführen. Reihenfolge im Text = Reihenfolge der MDN-Learning-Outcomes.
* Mindestens **4 ausführbare Beispiele** je Einheit (`js run` bzw. `html run`), mit Aufforderung zum Verändern
  („Probiere aus: ändere …“). Die erwartete Ausgabe bei Bedarf als ```` ```text ```` angeben.
* `:::tip`, `:::warn`, `:::info` sparsam einsetzen (max. 1–2 pro Abschnitt).
* Bezeichner in Beispielen deutsch und ohne Umlaute (`aufgabe`, `titel`, `anzahlErledigt`), JavaScript-Schlüsselwörter und
  Methoden bleiben natürlich englisch. camelCase, sprechende Namen, `const` wenn möglich.
* Alle Aussagen müssen fachlich stimmen (MDN als Referenz). Alle Beispiele müssen laufen.
* Barrierefrei denken: keine Information nur über Farbe, Tabellen mit Kopfzeile, Links mit aussagekräftigem Text.

## Quiz: `quizzes/NN-slug.js`

```js
import { L } from '../helpers.js';   // L('zeile 1', 'zeile 2') -> mehrzeiliger String

export default [ /* Fragen */ ];
```

Je Einheit **8 Fragen** (erlaubt: 5–10; Einführung hat 5), gemischt und von leicht nach etwas schwerer:
ca. 3× `single`, 2× `multiple`, 1–2× `open`, 1–2× `code` (jeder der vier Typen muss vorkommen).
Bestanden ab 80 % (bei 8 Fragen also 7 richtig) – die Fragen müssen daher **eindeutig und fair** sein.
Nur Stoff abfragen, der in der Lektion vorkommt.

Gemeinsam: `prompt` (Markdown: Inline-Code und Codeblöcke mit ```` ``` ```` sind erlaubt, z. B. für „Was gibt dieser Code aus?“)
und `explanation` (Pflicht; erklärt, **warum** die richtige Antwort stimmt und was an typischen falschen Antworten falsch ist).

```js
// Einfachauswahl: genau EINE richtige Option. [Text, true] = richtig. 3–5 Optionen, plausible Distraktoren.
{ type: 'single', prompt: '…', options: [['falsch'], ['richtig', true], ['falsch']], explanation: '…' }

// Mehrfachauswahl: 2+ richtige Optionen (nicht alle). Bewertet wird "alles oder nichts". 4–6 Optionen.
// Der Prompt endet mit "(Mehrere Antworten möglich)".
{ type: 'multiple', prompt: '… (Mehrere Antworten möglich)', options: [['a', true], ['b'], ['c', true], ['d']], explanation: '…' }

// Offene Frage: kurze, eindeutige Antwort (ein Wort, ein Ausdruck, ein Wert). Der Prompt sagt, in welcher Form
// geantwortet werden soll. Verglichen wird ohne Groß-/Kleinschreibung, mit zusammengefassten Leerzeichen und ohne
// abschließendes Semikolon. `accepted` = alle gültigen Schreibweisen, `regex` (optional) = Muster (case-insensitive,
// gegen den getrimmten Text), `solution` = Musterantwort, die angezeigt wird. Die Musterantwort MUSS akzeptiert werden.
{ type: 'open', prompt: '…', accepted: ['push', 'push()', '.push()'], regex: [], solution: 'push', explanation: '…' }

// Programmieraufgabe: kleine Aufgabe (ca. 2–10 Zeilen Lösung).
{
  type: 'code',
  prompt: 'Schreibe eine Funktion `summe(a, b)` …',        // Aufgabe genau beschreiben (Namen, Parameter, Rückgabe!)
  starter: L('function summe(a, b) {', '  // dein Code', '}'),   // Startcode (darf nicht schon alle Tests bestehen)
  solution: L('function summe(a, b) {', '  return a + b;', '}'),  // Musterlösung (muss alle Tests bestehen)
  tests: [
    ['summe(2, 3) ergibt 5', 'return summe(2, 3) === 5;'],     // [Beschreibung (deutsch), Testcode]
    ['funktioniert mit negativen Zahlen', 'return summe(-1, 1) === 0;'],
  ],
  explanation: '…',
}
```

**Tests für Programmieraufgaben:** Der Code der Lernenden läuft zuerst, danach der Testcode (jeweils in einer frischen
Umgebung). Der Testcode ist ein **Funktionsrumpf (async)**, hat Zugriff auf alles, was der Code der Lernenden deklariert hat
(Funktionen, `const`/`let`-Variablen), und auf `__logs` (Array aller `console.*`-Ausgaben als Strings), und muss `true`
zurückgeben (`await` ist erlaubt, z. B. für Promises). Wirft der Test eine Exception oder gibt er nicht `true` zurück,
gilt er als nicht bestanden. Hinweise:
* Mindestens 2, besser 3–4 Tests mit sprechenden deutschen Beschreibungen (sie werden den Lernenden angezeigt).
* Tests prüfen **Verhalten/Ergebnis**, nicht die Schreibweise – verschiedene richtige Lösungen müssen bestehen.
  Bei Ausgaben: `__logs.includes('…')` bzw. `__logs.join('\n')`. Ausgaben sind Strings wie bei `console.log` (Arrays als `[ 1, 2 ]`, Objekte als `{ a: 1 }`).
* Aufgabentext muss alle Namen/Signaturen nennen, die der Test braucht.
* Keine Endlosschleifen im Startcode. Kein Netzwerk in Tests außer dem Übungsserver (relative URLs).

**DOM-/Ereignis-Aufgaben:** Mit `html: '<ul id="liste"></ul><button id="btn">Hinzufügen</button>'` wird ein HTML-Ausgangszustand
bereitgestellt (er wird den Lernenden angezeigt). Der Code läuft in einem sandboxed iframe, vor **jedem** Test wird das DOM
neu aufgebaut. Tests dürfen `document.querySelector(...)`, `el.click()`, `el.dispatchEvent(new Event('input', { bubbles: true }))` usw. nutzen.
Für Zeit/Async im Test `await new Promise((r) => setTimeout(r, 50));`.

## Qualitätskriterien / Prüfen

```bash
ONLY=variablen node --test test/content.test.js      # Struktur, Lösungen der Fragen, Syntax der Beispiele (Node)
cd /tmp/opencode/pw && PLAYWRIGHT_HOST_PLATFORM_OVERRIDE=ubuntu24.04-x64 ONLY=variablen node verify.mjs
                                                       # echter Browser: Musterlösungen + alle ausführbaren Beispiele
```
(Mehrere Einheiten: `ONLY=variablen,math`.) Beide Prüfungen müssen ohne Fehler laufen.
