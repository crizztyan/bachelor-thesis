# JavaScript-Selbstlernkurs (Deutsch)

Interaktive Lernanwendung zu den **JavaScript-Grundlagen** nach dem MDN-Lehrplan
[„6. JavaScript fundamentals“](https://developer.mozilla.org/en-US/curriculum/core/javascript-fundamentals/):
eine Einführung (JavaScript, HTML und CSS) plus die 15 Module des Lehrplans – Variablen, Math, Text, Arrays, Bedingungen,
Schleifen, Funktionen, Objekte, DOM-Scripting, Events, Async, fetch(), JSON, Bibliotheken/Frameworks und Debugging.

* **16 Lerneinheiten**, insgesamt 110 Lektionen (roter Faden: ein kleiner Online-Buchladen, der mit jedem Modul wächst).
* Jede Einheit endet mit einem **Test aus 8–9 Fragen** (Einfachauswahl, Mehrfachauswahl, offene Fragen, Programmieraufgaben).
  **Bestanden ab 80 %.** Tests sind beliebig oft wiederholbar; falsch beantwortete Fragen können gezielt **geübt** werden
  (sofortige Erklärung).
* **Alle Inhalte, Fragen und Antworten liegen in einer relationalen SQLite-Datenbank** und werden über eine REST-API abgerufen.
* Läuft in jedem Browser. Beispielcode und Programmieraufgaben werden **direkt im Browser** in einer Sandbox ausgeführt.
* Barrierefrei und augenfreundlich: WCAG-AA-Kontraste (hell/dunkel), farbenblindheitsfreundliche Statusfarben (immer mit Symbol und Text),
  Tastaturbedienung, sichtbarer Fokus, Skip-Link, Screenreader-Ansagen beim Seitenwechsel, `prefers-reduced-motion`, responsives Layout.
  Automatisch geprüft mit axe-core (0 Verstöße).

## Starten

### Ohne Installation (empfohlen für Lernende)

Die ausführbare Datei enthält alles (Laufzeit, Server, Inhalte, Oberfläche). Einfach starten – der Browser öffnet sich automatisch:

```bash
./js-lernkurs-linux-x64        # öffnet http://localhost:3100
```

Die Datenbank (`lernapp.db`) liegt im Ordner `data/` neben der Datei (alternativ in `~/.js-selbstlernkurs`).
Ist Port 3100 belegt, wird automatisch der nächste freie Port verwendet.

### Für Entwickler (benötigt Node.js ≥ 24, keine weiteren Abhängigkeiten)

```bash
npm start            # http://localhost:3100
npm test             # API-Tests (Node-Testrunner)
npm run validate     # prüft alle Lerninhalte (Struktur, Musterlösungen gegen Tests)
npm run build        # baut dist/js-lernkurs-<plattform>-<arch> (Node Single Executable Application)
```

Umgebungsvariablen: `PORT` (Standard 3100), `HOST` (Standard 127.0.0.1; `0.0.0.0` für Zugriff im lokalen Netz),
`LERNAPP_DATA` (Datenordner), `NO_BROWSER=1` (Browser nicht automatisch öffnen).

> Die Build-Datei wird für das **aktuelle System** erzeugt (hier: Linux x64). Sie ist ca. 150 MB groß (enthält Node.js) und
> wird daher nicht ins Git-Repository eingecheckt (`dist/` ist ignoriert).

## Architektur

```
content/            Lerninhalte als Datendateien (16 Module) + CONTENT_GUIDE.md (Autorenleitfaden)
server/             Node.js-Backend ohne externe Abhängigkeiten (http + node:sqlite)
  schema.js         relationales Schema          api.js        REST-Routen
  db.js             DB-Zugriff, Content-Sync     grading.js    serverseitige Bewertung
public/             Frontend (Vanilla-JS-SPA, ES-Module, kein Build-Schritt)
  sandbox/          isolierte Ausführung von Lernenden-Code (Worker bzw. Iframe)
scripts/            validate-content.js, build-sea.js
test/               API-Tests
```

Beim Start werden die Inhalte aus `content/` **idempotent** in die Datenbank übernommen (Abgleich über Modul-Slug und Position, Änderungserkennung per Hash).
IDs und damit der Lernfortschritt bleiben bei Inhaltsänderungen erhalten. Das Frontend kennt die Inhalte nicht – es lädt Lektionen und Fragen erst bei Bedarf über die API.

### Datenbankschema (SQLite)

| Tabelle | Zweck |
|---|---|
| `modules` | Lerneinheiten (slug, Position, Titel, Kurzbeschreibung, MDN-Link) |
| `sections` → `content_blocks` | Lektionen und ihre Inhaltsblöcke (Text, Code, Beispiel, Demo, Tabelle, Hinweise) |
| `questions` | Fragen (Typ `single` / `multiple` / `open` / `code`, Text, Erklärung, Hinweis, Musterlösung) |
| `answer_options` | Antwortoptionen für Einfach-/Mehrfachauswahl (`is_correct`) |
| `accepted_answers` | akzeptierte Antworten offener Fragen (`exact` oder `regex`) |
| `code_exercises` → `code_tests` | Programmieraufgaben: Startcode, Lösung, Tests (Aufrufausdruck + erwartetes Ergebnis) |
| `users` | anonyme Nutzer-IDs (kein Login, keine personenbezogenen Daten) |
| `section_progress` | gelesene Lektionen |
| `attempts` → `attempt_answers` | Testversuche mit Antworten, Punktzahl und Bestanden-Status |
| `question_results` | letzter Stand je Frage und Nutzer (Basis für den Übungsmodus) |

### REST-API

Alle Endpunkte außer `POST /api/users` erwarten den Header `X-User-Id`.

| Methode und Pfad | Beschreibung |
|---|---|
| `POST /api/users` | legt eine anonyme Nutzer-ID an |
| `GET /api/overview` | alle Einheiten mit Fortschritt (Lektionen, bestes Ergebnis, Status, Übungsfragen) |
| `GET /api/modules/:slug` | Einheit mit Lektionsliste, Teststatus und Versuchsverlauf |
| `GET /api/modules/:slug/sections/:pos` | Inhaltsblöcke einer Lektion |
| `POST /api/modules/:slug/sections/:pos/complete` | Lektion als gelesen markieren |
| `POST /api/modules/:slug/quiz/start` | Testversuch starten (Fragen **ohne** Lösungen, Optionen gemischt) |
| `POST /api/attempts/:id/submit` | Test abgeben; Server bewertet und liefert Ergebnis, Erklärungen und Lösungen |
| `GET /api/modules/:slug/practice?mode=wrong\|all` | Übungsfragen |
| `POST /api/practice/check` | Einzelfrage prüfen (sofortiges Feedback, aktualisiert den Übungsstand) |
| `POST /api/reset` | eigenen Fortschritt löschen |

### Bewertung

* Einfach-/Mehrfachauswahl: serverseitig; bei Mehrfachauswahl müssen **genau** die richtigen Optionen gewählt sein.
* Offene Fragen: serverseitig, ohne Beachtung von Groß-/Kleinschreibung und Leerraum, gegen die in der DB hinterlegten akzeptierten Antworten.
* Programmieraufgaben: werden im Browser gegen die in der DB hinterlegten Tests ausgeführt; der Browser meldet das Ergebnis an den Server.
  Das ist für ein Selbstlernwerkzeug ausreichend (jemand, der das Ergebnis manipuliert, betrügt nur sich selbst) und vermeidet es,
  fremden Code auf dem Server auszuführen.
* Bestanden ⇔ `richtige · 100 ≥ 80 · Fragenanzahl`.

### Sicherheit

* Nutzercode läuft nie auf dem Server: reines JavaScript in einem **Web Worker**, DOM-Code in einem **Iframe mit `sandbox="allow-scripts"`**
  (eigener Ursprung, kein Zugriff auf die App). Beide laden über Seiten mit eigener, strenger CSP (`connect-src 'none'`: kein Netzwerk),
  Laufzeitbegrenzung 5 s (Worker wird beendet).
* Die App selbst hat eine strikte CSP (`script-src 'self'`, kein Inline-Script, kein `unsafe-eval`); Inhalte werden nie als HTML eingefügt.
* Der Server lauscht standardmäßig nur auf `127.0.0.1`.
* Bekannte Grenze: Endlosschleifen in DOM-Aufgaben (Iframe) lassen sich nicht abbrechen, da der Iframe den Hauptthread teilen kann.

## Inhalte erweitern

Neue oder geänderte Lerneinheiten werden als Datei `content/NN-slug.js` angelegt – Format und Stilregeln stehen in
[`content/CONTENT_GUIDE.md`](content/CONTENT_GUIDE.md). `npm run validate` prüft u. a., dass jede Musterlösung ihre Tests besteht,
der Startcode nicht, jede Musterantwort offener Fragen akzeptiert wird und jede Einheit 5–10 Fragen aller vier Typen hat.
