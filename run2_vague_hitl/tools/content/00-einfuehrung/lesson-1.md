# Was ist JavaScript – und was bauen wir in diesem Kurs?

Willkommen! Du brauchst **keine Vorkenntnisse**, um diesen Kurs zu beginnen. Alles, was neu ist, wird erklärt, bevor wir es benutzen. Am Ende dieser Einheit weißt du, was JavaScript ist, wo es läuft und was du in den nächsten Einheiten Schritt für Schritt bauen wirst.

## Was ist JavaScript?

JavaScript ist eine **Programmiersprache**. Eine Programmiersprache ist eine Art, dem Computer genaue Anweisungen zu geben, die er der Reihe nach ausführt. Ein Programm ist eine solche Liste von Anweisungen.

JavaScript wurde für Webseiten entwickelt. Ohne JavaScript ist eine Webseite wie ein gedrucktes Plakat: Du kannst sie ansehen, aber sie reagiert nicht auf dich. Mit JavaScript kann eine Seite zum Beispiel:

- auf **Klicks und Eingaben** reagieren,
- ihren **Inhalt verändern**, ohne neu zu laden (z. B. einen neuen Eintrag in einer Liste anzeigen),
- **Daten aus dem Internet nachladen** (z. B. das Wetter),
- Berechnungen durchführen, Animationen abspielen und vieles mehr.

## Wo läuft JavaScript?

JavaScript läuft in deinem **Browser** (Firefox, Chrome, Safari, Edge …). Jeder Browser hat eine eingebaute **JavaScript-Engine**. Das ist ein Programmteil, der deinen **Quelltext** liest (also den Code, den du geschrieben hast) und ausführt. Du musst nichts installieren: Ein Browser und ein Texteditor genügen.

> **Wichtig:** JavaScript hat trotz des ähnlichen Namens **nichts mit Java** zu tun. Es sind zwei verschiedene Sprachen. Der Name war damals eine Marketing-Entscheidung.

## Das Projekt, das uns durch den Kurs begleitet: der Lern-Tracker

Programmieren lernt man am besten, indem man etwas baut. Deshalb entwickeln wir in diesem Kurs **ein einziges kleines Projekt**, das mit jeder Einheit wächst: den **Lern-Tracker**.

Der Lern-Tracker ist eine kleine Webseite, auf der du deine Lernaufgaben verwaltest:

- Du siehst eine **Liste von Aufgaben** (zum Beispiel „Variablen verstehen“).
- Du kannst Aufgaben **abhaken**.
- Die Seite zeigt deinen **Fortschritt**: „3 von 5 Aufgaben erledigt (60 %)“.
- Du kannst **neue Aufgaben hinzufügen**.
- Die Aufgaben werden **gespeichert** und beim nächsten Besuch wieder geladen.

Das klingt nach viel, aber jede Zutat dafür lernst du in einer eigenen Einheit kennen:

1. **Variablen** – Namen, Zahlen und Zustände merken.
2. **Mathe** – Fortschritt in Prozent berechnen.
3. **Text** – Meldungen wie „3 von 5 erledigt“ zusammensetzen.
4. **Arrays** – die Liste aller Aufgaben speichern.
5. **Bedingungen** – je nach Fortschritt unterschiedliche Meldungen zeigen.
6. **Schleifen** – alle Aufgaben der Reihe nach durchgehen.
7. **Funktionen** – Code in wiederverwendbare Bausteine packen.
8. **Objekte** – eine Aufgabe mit Titel, Status und Priorität beschreiben.
9. **DOM** – die Aufgaben auf der Seite anzeigen.
10. **Events** – auf Klicks reagieren.
11. **Asynchrones JavaScript** und 12. **fetch()** – Daten laden, ohne die Seite einzufrieren.
13. **JSON** – Daten speichern und austauschen.
14. **Bibliotheken und Frameworks** – wann man fertigen Code von anderen nutzt.
15. **Debugging** – Fehler finden und beheben.

Du siehst: Jede Einheit baut auf der vorherigen auf. Wenn du eine Einheit nicht ganz verstanden hast, lohnt es sich, sie noch einmal zu wiederholen, bevor du weitergehst.

## So funktioniert dieser Kurs

Jede Einheit besteht aus **Lektionen** (Erklärungen mit Beispielen), **Übungen** (du schreibst selbst Code, der automatisch geprüft wird) und einem **Quiz**. Codebeispiele mit dem Knopf „Ausführen“ kannst du sofort ausprobieren. Probiere sie aus und **verändere** den Code im Kopf: „Was würde passieren, wenn …?“

Eine Einheit gilt als bestanden, wenn du mindestens 80 % der Punkte erreichst. Jede richtige Quizantwort und jede gelöste Übung zählt einen Punkt.

Hier ist dein allererstes Programm. Klicke auf „Ausführen“:

```js
console.log('Willkommen beim Lern-Tracker!');
```

**So liest du den Code:**

1. `console` ist ein Werkzeug des Browsers, das auf die **Konsole** zeigt – einen Bereich, in dem Programme Text ausgeben.
2. `.log(...)` bedeutet: „Schreibe das, was in den Klammern steht, in die Konsole.“
3. `'Willkommen beim Lern-Tracker!'` ist ein Text. Texte stehen immer in Anführungszeichen.
4. Das Semikolon `;` beendet die Anweisung, ähnlich wie ein Punkt am Satzende.

**Ausgabe:** `Willkommen beim Lern-Tracker!`

## Typische Fehler

> **Es passiert nichts.** Bei `console.log` erscheint die Ausgabe nicht auf der Webseite, sondern nur in der Konsole. In diesem Kurs siehst du sie direkt unter dem Beispiel.

> **JavaScript und Java verwechseln.** Wenn du im Internet Hilfe suchst, schreibe „JavaScript“ und nicht nur „Java“, sonst findest du Anleitungen zu der falschen Sprache.

## Begriffe in Kürze

- **Programm** – eine Folge von Anweisungen für den Computer.
- **Browser** – das Programm, mit dem du Webseiten ansiehst.
- **JavaScript-Engine** – der Teil des Browsers, der JavaScript-Code ausführt.
- **Quelltext** – der Code, den du schreibst.
- **Konsole** – ein Bereich im Browser, in dem Programme Text ausgeben und Fehler anzeigen.

## Ausblick

Als Nächstes siehst du, wie JavaScript mit **HTML** und **CSS** zusammenarbeitet – den beiden anderen Zutaten jeder Webseite. Dort bekommst du auch das Grundgerüst des Lern-Trackers.
