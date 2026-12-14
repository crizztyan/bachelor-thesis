# JavaScript Selbstlernkurs (Deutsch)

Ein Selbstlernprogramm für JavaScript auf Deutsch, orientiert am MDN-Kerncurriculum
[„6. JavaScript fundamentals“](https://developer.mozilla.org/en-US/curriculum/core/javascript-fundamentals/),
mit einer Einführung zu JavaScript, HTML und CSS.

Alle **Lerninhalte, Fragen und Antworten** liegen in einer **SQLite-Datenbank** (`data/content.sqlite`)
und werden bei Bedarf per SQL abgefragt. Der Lernfortschritt wird in einer zweiten, lokalen SQLite-Datenbank
im Browser gespeichert.

## Starten

Es wird **weder Node.js noch Python noch Docker** benötigt, nur ein aktueller Browser.

1. Ordner herunterladen oder klonen.
2. Die Datei `index.html` per Doppelklick im Browser öffnen.

SQLite läuft dabei direkt im Browser (gebündeltes [sql.js](https://github.com/sql-js/sql.js), `vendor/sql-asm.js`).
Die Inhaltsdatenbank ist zusätzlich als `data/content-db.js` eingebettet, damit die App auch ohne Webserver
(`file://`) funktioniert.

Optional kann der Ordner mit einem beliebigen statischen Webserver ausgeliefert werden. Port 3000 ist auf dem
Entwicklungsrechner belegt, daher wird **Port 3001** verwendet, z. B. mit `python3 -m http.server 3001`
oder `npx serve -l 3001`. Über HTTP lädt die App die echte Datei `data/content.sqlite`.

## Aufbau des Kurses

| Einheit | Thema |
|---|---|
| Einführung | Was ist JavaScript, Zusammenspiel mit HTML und CSS, erstes Programm |
| 6.1 – 6.15 | Variablen, Mathe, Text, Arrays, Bedingungen, Schleifen, Funktionen, Objekte, DOM, Events, Async, fetch(), JSON, Bibliotheken/Frameworks, Debugging |

Alle Einheiten ziehen sich durch ein gemeinsames Projekt, den **Lern-Tracker** (eine kleine Aufgabenverwaltung).
Der fertige Tracker liegt in `beispiele/lern-tracker.html`.

Jede Lektion enthält einen Rückblick, schrittweise erklärte Codebeispiele (viele direkt im Browser ausführbar),
typische Fehler, ein Glossar der neuen Begriffe und einen Ausblick.

## Bestehensregel

Jede richtig beantwortete Quizfrage (bester Versuch) und jede gelöste Übung zählt einen Punkt.
Eine Einheit gilt als **bestanden**, wenn mindestens **80 %** aller Punkte erreicht sind.

## Code-Übungen

Die Übungen laufen sicher abgeschottet in einem Web Worker (bzw. sandboxed iframe bei DOM-Übungen). Die Tests
(Ausdruck + erwarteter Wert) kommen aus der Datenbank.

## Projektstruktur

```
index.html            App (Einstiegspunkt)
css/, js/             Oberfläche, Datenbankzugriff, Markdown-Renderer, Code-Runner
vendor/sql-asm.js     SQLite im Browser (sql.js, MIT-Lizenz)
data/                 content.sqlite + content-db.js (eingebettete Kopie)
beispiele/            Fertiger Lern-Tracker
tools/                Werkzeuge für Autorinnen/Autoren (benötigen Node.js, nur zum Erzeugen/Prüfen der Inhalte)
```

## Inhalte ändern oder erweitern (nur für Autorinnen und Autoren)

Die Inhalte liegen als Quelltext in `tools/content/<NN-name>/` (`index.js` für Metadaten, Fragen und Übungen,
`lesson-N.md` für die Lektionen). Danach:

```sh
node tools/build.js           # erzeugt data/content.sqlite und data/content-db.js
node tools/verify.js          # prüft, dass jede Musterlösung ihre Tests besteht (Startcode nicht)
node tools/check-lessons.js   # führt alle ausführbaren Codebeispiele der Lektionen aus
```

Das Datenbankschema steht in `tools/schema.sql`.
