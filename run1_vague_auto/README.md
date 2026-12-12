# JavaScript-Selbstlernkurs

Ein Selbstlernprogramm für JavaScript auf Deutsch. Alle Lerninhalte, Fragen und Antworten liegen in einer **SQLite-Datenbank** und werden bei Bedarf von dort abgerufen.

## Funktionen

- **18 Lektionen in 5 Modulen** (Grundlagen, Funktionen, Objekte und Arrays, Fortgeschrittene Konzepte, Browser und DOM) mit Erklärungen, hervorgehobenen Codebeispielen, Hinweisen und Warnungen
- **104 Übungsfragen** in drei Formaten: Einfachauswahl, Mehrfachauswahl und Freitext, jeweils mit Erklärung zur Lösung
- **Quiz-Modi**: Fragen pro Lektion, Modul-Quiz, Zufallsquiz und Wiederholung der zuletzt falsch beantworteten Fragen
- **Lernfortschritt** (abgeschlossene Lektionen, gemeisterte Fragen, Trefferquote), ebenfalls in der Datenbank gespeichert
- Antworten werden **auf dem Server geprüft**: Die richtigen Lösungen gelangen erst nach dem Beantworten zum Browser
- Keine externen Abhängigkeiten, nur Node.js

## Voraussetzungen

Node.js **22.5 oder neuer** (benötigt das eingebaute Modul `node:sqlite`).

## Starten

```bash
npm start
```

Die Anwendung ist anschließend unter <http://127.0.0.1:3001> erreichbar.

Beim ersten Start wird die Datenbank `data/selfstudy.db` angelegt und automatisch mit den Kursinhalten befüllt.

| Variable  | Standard                | Bedeutung                       |
| --------- | ----------------------- | ------------------------------- |
| `PORT`    | `3001`                  | Port des Webservers             |
| `HOST`    | `127.0.0.1`             | Adresse, an die gebunden wird   |
| `DB_PATH` | `data/selfstudy.db`     | Pfad der SQLite-Datenbank       |

> Der Standardport ist 3001, weil Port 3000 auf dem Entwicklungssystem bereits belegt ist.

## Tests

```bash
npm test
```

Die Tests prüfen unter anderem, dass der Kursinhalt gültig ist, jede Frage mit der hinterlegten Lösung richtig beantwortet werden kann und die API keine Lösungen vorab preisgibt.

## Aufbau

```
content/        Ausgangsinhalte (Lektionen, Fragen, Antworten) als Quelle für die Datenbank
public/         Frontend (HTML, CSS, JavaScript ohne Framework)
src/schema.sql  Datenbankschema
src/db.js       Datenbankverbindung
src/repository.js  Alle Datenbankabfragen und die Antwortprüfung
src/app.js      HTTP-Server mit JSON-API und statischen Dateien
src/seed.js     Befüllt die Datenbank aus content/ (inklusive Validierung)
test/           Automatische Tests
```

### Datenmodell

```
modules ─┬─< lessons ─┬─< lesson_blocks   (Inhalte: heading, text, code, note, warning)
         │            ├─< questions ─< answers   (Optionen bzw. akzeptierte Freitext-Antworten)
         │            └── lesson_progress
         └─                 attempts (Antwortversuche je Frage)
```

### API

| Methode  | Pfad                                | Beschreibung                                      |
| -------- | ----------------------------------- | ------------------------------------------------- |
| `GET`    | `/api/course`                       | Module und Lektionen inklusive Fortschritt        |
| `GET`    | `/api/lessons/:slug`                | Lektion mit Inhaltsblöcken und Navigation         |
| `GET`    | `/api/lessons/:slug/questions`      | Fragen einer Lektion (ohne Lösungen)              |
| `POST`   | `/api/lessons/:slug/complete`       | Lektion als abgeschlossen markieren (`{ "completed": false }` hebt auf) |
| `GET`    | `/api/quiz?mode=random\|module\|review&module=<slug>&count=10` | Fragen für ein Quiz |
| `POST`   | `/api/questions/:id/answer`         | Antwort prüfen (`{ "selected": [ids] }` oder `{ "text": "…" }`) |
| `GET`    | `/api/progress`                     | Gesamtstatistik                                   |
| `DELETE` | `/api/progress`                     | Lernfortschritt zurücksetzen                      |

## Inhalte erweitern oder ändern

Die Inhalte stehen als Daten in `content/*.js`. Nach Änderungen schreibt

```bash
npm run reseed
```

die Datenbank neu. **Achtung:** Dabei wird auch der Lernfortschritt gelöscht. Vor dem Schreiben wird der Inhalt geprüft (zum Beispiel: genau eine richtige Option bei Einfachauswahl).

Fragenformat:

```js
{ type: 'single',   prompt: '…', code: '…', options: ['A', 'B', 'C'], correct: 1, explanation: '…' }
{ type: 'multiple', prompt: '…', options: ['A', 'B', 'C', 'D'], correct: [0, 2], explanation: '…' }
{ type: 'text',     prompt: '…', accepted: ['const', 'let'], explanation: '…' }
```

Bei Freitext-Antworten werden Leerzeichen am Rand, mehrfache Leerzeichen und ein abschließendes Semikolon ignoriert. Die Groß- und Kleinschreibung zählt.
