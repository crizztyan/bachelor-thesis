# JavaScript lernen – interaktiver Selbstlernkurs (Deutsch)

Eine Webanwendung, mit der Einsteiger JavaScript im Selbststudium lernen. Der Kurs folgt dem Lehrplan
[MDN Curriculum „6. JavaScript fundamentals“](https://developer.mozilla.org/en-US/curriculum/core/javascript-fundamentals/)
und besteht aus einer **Einführung** (JavaScript, HTML und CSS) plus den **15 Modulen** 6.1 bis 6.15
(Variablen, Math, Text, Arrays, Bedingungen, Schleifen, Funktionen, Objekte, DOM, Ereignisse, Async, fetch(), JSON,
Bibliotheken und Frameworks, Debugging).

* Alle Lektionen, Quizfragen, Antworten und Tests liegen in einer **relationalen SQLite-Datenbank** und werden über eine
  **REST-API** (Node.js/Express) ausgeliefert.
* Für Lernende gibt es **nichts zu installieren**: Es genügt ein aktueller Browser (Firefox, Chrome, Edge, Safari) auf
  beliebigem Gerät. Alle Beispiele und Programmieraufgaben laufen direkt im Browser.
* Jede Einheit endet mit einem Quiz aus Einfachauswahl-, Mehrfachauswahl-, offenen Fragen und Programmieraufgaben.
  **Bestanden ab 80 %**. Das Quiz kann beliebig oft wiederholt werden; falsch beantwortete Fragen lassen sich gezielt
  üben (mit sofortiger Rückmeldung).
* Eine ruhige Übersicht zeigt den Lernfortschritt (gelesene Abschnitte, bestes Quiz-Ergebnis, bestandene Einheiten).
* Barrierefrei und augenfreundlich gestaltet (siehe unten), responsiv, ohne ablenkende Elemente.

## Starten (für Betreiber)

Voraussetzung: [Node.js](https://nodejs.org) ab Version 22.13 (die Datenbank-Anbindung `node:sqlite` ist eingebaut).

```bash
npm install      # einmalig: installiert Express
npm start        # startet den Server
```

Beim Start wird die Datenbank `data/lernkurs.db` angelegt und mit den Inhalten aus `server/content/` befüllt.
Der Server sucht ab Port **3100** den ersten freien Port (Port 3000 wird bewusst nicht verwendet) und gibt die Adresse aus,
z. B. `http://localhost:3100`. Mit `PORT=8080 npm start` kann ein fester Port gewählt werden.

| Umgebungsvariable | Bedeutung | Standard |
| --- | --- | --- |
| `PORT` | fester Port | erster freier ab 3100 |
| `DB_PATH` | Pfad der SQLite-Datei | `data/lernkurs.db` |
| `CONTENT_DIR` | Ordner mit Lektionen/Quizfragen | `server/content` |

Die Lernenden öffnen einfach die Adresse im Browser (im lokalen Netz oder – wenn der Server öffentlich läuft – über das
Internet). Eine Installation auf ihrer Seite ist nicht nötig.

```bash
npm test         # Unit-, API- und Inhaltstests (inkl. Prüfung aller Musterlösungen)
npm run seed     # Inhalte erneut in die Datenbank schreiben (passiert auch bei jedem Start)
```

## Architektur

```
Browser (Vanilla-JS-SPA, keine Build-Schritte)         Server (Node.js + Express)            SQLite
  public/index.html, css/, js/                  ⇄ REST/JSON ⇄  server/routes/api.js     ⇄  data/lernkurs.db
  Code-Runner: Web Worker / Sandbox-iframe                      server/grading.js
                                                                server/seed.js ← server/content/*.md|js
```

### Datenbank-Schema (`server/schema.sql`)

| Tabelle | Inhalt |
| --- | --- |
| `modules`, `module_goals` | Lerneinheiten (Position 0–15) und ihre Lernziele |
| `sections` | Lektionsabschnitte (Markdown-Dialekt) |
| `questions` | Quizfragen (`single`, `multiple`, `open`, `code`) mit Erklärung, Musterlösung, Startcode |
| `answer_options` | Antwortoptionen mit Kennzeichnung der richtigen Antworten |
| `accepted_answers` | akzeptierte Antworten (exakt oder Regex) für offene Fragen |
| `code_tests` | Tests für Programmieraufgaben |
| `learners` | anonyme Lernende (zufällige ID, im Browser gespeichert; keine personenbezogenen Daten) |
| `section_progress` | gelesene Lektionsabschnitte |
| `attempts`, `attempt_questions`, `attempt_answers` | Quiz- und Übungsdurchläufe mit Antworten und Ergebnis |
| `v_latest_answers` (View) | letztes Ergebnis je Frage → Grundlage für „falsche Fragen üben“ |
| `demo_todos`, `demo_users` | Beispieldaten für den Übungsserver der fetch()-Lektion |

Fremdschlüssel mit `ON DELETE CASCADE`, `CHECK`-Constraints und Indizes sichern die Konsistenz. Das Schema nutzt nur
Standard-SQL-Konstrukte und lässt sich mit geringen Anpassungen (`AUTOINCREMENT`/`datetime('now')`, `RETURNING`) auch auf
PostgreSQL übertragen. Inhalte werden per Upsert über stabile Schlüssel (`slug`, `position`, `key`) eingespielt, sodass
der Lernfortschritt bei Inhaltsänderungen erhalten bleibt.

### REST-API

| Methode und Pfad | Zweck |
| --- | --- |
| `GET /api/modules` | alle Einheiten mit Fortschritt und Gesamtübersicht |
| `GET /api/modules/:slug` | Einheit mit Lernzielen, Lektionsabschnitten, Fortschritt |
| `POST /api/modules/:slug/sections/:position/read` | Abschnitt als gelesen markieren |
| `POST /api/modules/:slug/attempts` | Quiz (`{"mode":"quiz"}`) oder Übung (`{"mode":"practice","scope":"wrong\|all"}`) starten; liefert Fragen **ohne** Lösungen |
| `POST /api/attempts/:id/answers` | Antwort speichern und serverseitig bewerten (im Übungsmodus mit sofortiger Rückmeldung) |
| `POST /api/attempts/:id/finish` | Durchlauf auswerten (Bestehen: ≥ 80 %), liefert Lösungen und Erklärungen |
| `GET /api/attempts/:id`, `GET /api/modules/:slug/attempts` | Ergebnis bzw. Verlauf |
| `DELETE /api/progress` | Lernfortschritt des Browsers zurücksetzen |
| `/api/demo/...` | Übungsserver für fetch() (GET aus der Datenbank, schreibende Methoden nur simuliert) |

Die Zuordnung der Lernenden erfolgt über den Header `X-Learner-Id` (zufällige ID aus dem `localStorage`). Lösungen verlassen
den Server erst nach der Abgabe bzw. (beim Üben) nach der jeweiligen Antwort.

### Code ausführen – sicher im Browser

Beispiele und Programmieraufgaben werden **im Browser der Lernenden** ausgeführt, nicht auf dem Server:

* reines JavaScript in einem **Web Worker** (Endlosschleifen werden nach wenigen Sekunden hart beendet),
* DOM-Beispiele in einem **iframe mit `sandbox="allow-scripts"`** (eigener Origin, kein Zugriff auf die App oder Cookies).

Der Runner (`public/runner/`) hat eine eigene Content-Security-Policy; die App selbst läuft mit strenger CSP
(`script-src 'self'`). Der Server prüft bei Programmieraufgaben nur, dass alle Tests als bestanden gemeldet wurden – das
genügt für ein Selbstlernangebot, ist aber keine manipulationssichere Prüfung.

## Inhalte erweitern

Siehe [`server/content/AUTHORING.md`](server/content/AUTHORING.md) (Format der Lektionen und Quizfragen, Prüfbefehle).

## Barrierefreiheit und Gestaltung

* Kontraste mindestens WCAG AA (Text überwiegend AAA), warme gedeckte Hintergrundfarbe statt reinem Weiß,
  automatisch heller/dunkler Modus (`prefers-color-scheme`) plus manueller Umschalter.
* Status, richtig/falsch und Fortschritt werden nie nur durch Farbe vermittelt, sondern immer zusätzlich durch Symbol und Text.
* Semantisches HTML, Skip-Link, Landmarken, sichtbarer Fokus, vollständige Tastaturbedienung, Fokus auf der Überschrift
  nach jedem Seitenwechsel, `aria-live`-Ansagen, `prefers-reduced-motion` wird respektiert.
* Responsives Layout (Seitennavigation wird auf kleinen Bildschirmen zum Menü), Schriftgrößen in `rem`.

## Lizenz und Quellen

Die Lehrinhalte sind eigenständig auf Deutsch formuliert und orientieren sich an den Learning Outcomes des MDN Curriculum
(Mozilla, [CC-BY-SA 2.5](https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines/Attrib_copyright_license)).
