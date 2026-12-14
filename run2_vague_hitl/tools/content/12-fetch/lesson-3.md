# Single-Page-Apps und ihre Stolpersteine

**Rückblick:** Du kannst Daten laden und senden, ohne dass die Seite neu geladen wird. Genau das macht der Tracker: Er ändert seine Anzeige nur an den Stellen, die sich geändert haben. Diese Bauweise hat einen Namen, und sie bringt einige wichtige Fallstricke mit sich, die du als angehende Webentwicklerin oder angehender Webentwickler kennen solltest.

## Was ist eine Single-Page-App?

Bei einer klassischen Webseite lädt jeder Klick auf einen Link eine **neue** HTML-Seite vom Server. Bei einer **Single-Page-App (SPA)** wird nur **eine** Seite geladen. Danach holt JavaScript mit `fetch()` bei Bedarf Daten und **verändert das DOM**, ohne die Seite neu zu laden. Das fühlt sich schnell und flüssig an, wie eine App. Der Lern-Tracker ist im Kern eine kleine SPA.

## Problem 1: Barrierefreiheit

Menschen, die einen **Screenreader** nutzen (eine Software, die Inhalte vorliest), bemerken Änderungen im DOM nicht automatisch. Lädt eine Seite neu, liest der Screenreader die neue Seite vor. Ändert JavaScript aber nur einen Teil der Seite, bleibt das für sie **stumm**: Eine neue Aufgabe erscheint, aber niemand sagt es ihnen.

Abhilfe schaffen unter anderem sogenannte **Live-Regionen** im HTML:

```html
<p id="status" aria-live="polite">3 von 5 Aufgaben erledigt</p>
```

Das Attribut `aria-live="polite"` sagt Hilfstechnologien: „Sage Änderungen an diesem Element an, sobald es passt.“ Die Lern-App, in der du dich gerade befindest, nutzt das beispielsweise für die Testergebnisse.

## Problem 2: Verlauf und Zurück-Knopf

Bei einer klassischen Seite hat jede „Seite“ eine eigene Adresse. Der **Zurück-Knopf** des Browsers führt zur vorherigen Seite, und Lesezeichen und geteilte Links funktionieren. Bei einer SPA ändert sich die Adresse nicht automatisch, wenn sich der Inhalt ändert. Folgen:

- Der Zurück-Knopf verlässt die ganze App, statt zum vorherigen Zustand zurückzugehen.
- Man kann einen bestimmten Zustand nicht als Link teilen oder als Lesezeichen speichern.
- Die Seite neu zu laden führt zurück zum Anfang.

Gute SPAs pflegen den **Verlauf** (die Browser-Historie) aktiv, damit die Adressleiste den aktuellen Zustand widerspiegelt. Die Lern-App, die du gerade benutzt, tut das, indem sie die Ansicht in die Adresse schreibt (der Teil nach dem `#`).

## Problem 3: Ladezeit und Fehlerfälle

Eine SPA muss beim ersten Laden oft viel JavaScript herunterladen. Und nur mit JavaScript funktioniert sie überhaupt. Wenn das Laden von Daten fehlschlägt, braucht der Nutzer eine **verständliche Rückmeldung** („Aufgaben konnten nicht geladen werden“) statt einer leeren Seite. Auch Ladezustände („Lade …“) gehören zu guter Nutzerführung.

## Fazit

Eine SPA ist keine schlechte Idee, aber auch nicht immer die beste. Für viele Seiten ist eine klassische Seite einfacher, schneller und robuster. Wenn du eine SPA baust, gehören **Barrierefreiheit**, **Verlauf** und **Fehlerbehandlung** von Anfang an dazu, nicht erst am Ende.

## Typische Fehler

> **Änderungen ohne Ankündigung:** Wenn sich Inhalte per JavaScript ändern, ohne dass Hilfstechnologien es erfahren, schließt das Menschen aus. Verwende Live-Regionen (`aria-live`).

> **Zustand nicht in der Adresse:** Wer jede Ansicht ohne eigene Adresse darstellt, enttäuscht Nutzer, die den Zurück-Knopf drücken.

> **Keine Rückmeldung bei Fehlern:** Eine leere Seite nach einem fehlgeschlagenen `fetch` ist für Nutzer unverständlich.

## Begriffe in Kürze

- **Single-Page-App (SPA)** – Webanwendung, die nur eine Seite lädt und Inhalte per JavaScript aktualisiert.
- **Screenreader** – Software, die Bildschirminhalte vorliest.
- **Live-Region (`aria-live`)** – Bereich, dessen Änderungen Hilfstechnologien ansagen.
- **Browser-Verlauf (History)** – Liste der besuchten Adressen, die der Zurück-Knopf nutzt.

## Ausblick

Beim Laden und Senden von Daten kam ständig der Ausdruck **JSON** vor. Was dahintersteckt, erfährst du in der nächsten Einheit.
