# Auftrag: Lerninhalte für einen deutschsprachigen JavaScript-Selbstlernkurs schreiben

Projekt: /home/chris/bachelor-thesis/run3_detail_auto  (Node.js + SQLite + Vanilla-JS-Frontend, schon fertig).
Du schreibst NUR Lerninhalte (Markdown-Lektion + Quiz-Datei) für die dir zugewiesenen Einheiten. Fasse keinen anderen
Code an, führe keine git-Befehle aus (committen macht der Auftraggeber), starte keine Server auf Port 3000 oder 3100
(die Prüfskripte wählen selbst freie Ports). Lege Dateien nur unter server/content/lessons/ und server/content/quizzes/ an.

Zielgruppe: Programmier-EINSTEIGER, die deutsch lernen wollen. Alles muss klar, Schritt für Schritt und mit rotem Faden
(Aufgabenliste) erklärt sein. Qualität geht vor Tempo – die Texte sind das Kernprodukt.

## Lies zuerst (in dieser Reihenfolge)
1. /home/chris/bachelor-thesis/run3_detail_auto/server/content/AUTHORING.md   – Format, Stil, Quizformat, Prüfbefehle (verbindlich!)
2. /home/chris/bachelor-thesis/run3_detail_auto/server/content/lessons/00-einfuehrung.md und quizzes/00-einfuehrung.js – fertige Referenz für Ton, Struktur, Format
3. /tmp/opencode/mdn-outcomes.md  – die MDN-Learning-Outcomes DEINER Einheiten (müssen alle abgedeckt sein)

## Für jede deiner Einheiten
* Datei `server/content/lessons/NN-slug.md` (Frontmatter: slug, position, title, summary, minutes, mdn, goals) – 5–8 Abschnitte,
  1500–2500 Wörter, mindestens 4 ausführbare Beispiele (`js run` / `html run`), erster Abschnitt mit „Wo stehen wir?“, letzter
  Abschnitt „Zusammenfassung“ + „Ausblick“. Titel im Format „Kurztitel – Untertitel“ (z. B. „Variablen – Informationen speichern“).
* Datei `server/content/quizzes/NN-slug.js` – 8 Fragen (single/multiple/open/code gemischt, jeder Typ mindestens einmal), mit
  Erklärungen. Die Fragen müssen eindeutig, fair und durch die Lektion abgedeckt sein (Bestehen = 80 %).
* Die Quizfragen sollen die wichtigsten Learning-Outcomes der Einheit prüfen, keine Details, die in der Lektion fehlen.
* Fachlich korrekt (MDN als Referenz; du darfst MDN per Web nachschlagen). Jede Codezeile muss tatsächlich so laufen.
* Dateinamen: 01-variablen, 02-math, 03-text, 04-arrays, 05-bedingungen, 06-schleifen, 07-funktionen, 08-objekte, 09-dom,
  10-ereignisse, 11-asynchron, 12-fetch, 13-json, 14-bibliotheken, 15-debugging (jeweils .md bzw. .js).

## Prüfen (beides muss fehlerfrei laufen, bevor du fertig meldest)
```
cd /home/chris/bachelor-thesis/run3_detail_auto && ONLY=<slug1>,<slug2>,<slug3> node --test test/content.test.js
cd /tmp/opencode/pw && PLAYWRIGHT_HOST_PLATFORM_OVERRIDE=ubuntu24.04-x64 ONLY=<slug1>,<slug2>,<slug3> node verify.mjs
```
Der zweite Befehl startet selbst einen Server und einen Headless-Browser und prüft Musterlösungen und alle ausführbaren Beispiele.
Lies Fehlermeldungen genau, korrigiere die Inhalte und wiederhole. Prüfe außerdem selbst nach: Stimmt die in `text`-Blöcken angegebene
erwartete Ausgabe wirklich (Node: `node -e` zum Gegenprüfen)? Gibt es Tippfehler/Umlaut-Fehler? Ist keine Quizfrage doppeldeutig?

## Abschlussmeldung
Kurz (max. 15 Zeilen): welche Dateien, Wortzahl je Lektion, ob beide Prüfungen grün sind, und Auffälligkeiten
(z. B. Format-Einschränkungen, die dich gestört haben, oder Fehler in der App/Runner, die du bemerkt hast – nicht selbst beheben, nur melden).
