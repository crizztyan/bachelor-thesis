# HTML, CSS und JavaScript im Zusammenspiel

**Rückblick:** Du weißt jetzt, dass JavaScript im Browser läuft und dass wir einen Lern-Tracker bauen. Bevor wir programmieren, musst du verstehen, woraus eine Webseite besteht. Denn JavaScript arbeitet nie allein.

## Drei Technologien, drei Aufgaben

Jede Webseite besteht aus drei Schichten:

- **HTML** (HyperText Markup Language) beschreibt **Inhalt und Struktur**: Das ist eine Überschrift, das ist ein Absatz, das ist eine Liste, das ist ein Knopf.
- **CSS** (Cascading Style Sheets) beschreibt das **Aussehen**: Farben, Schriftgrößen, Abstände, Anordnung.
- **JavaScript** beschreibt das **Verhalten**: Was passiert, wenn jemand klickt? Wann ändert sich etwas?

Ein Vergleich mit einem Haus: HTML sind die Mauern und Räume, CSS sind Farbe und Einrichtung, JavaScript ist die Elektrik, die Licht und Klingel funktionieren lässt.

## Das HTML des Lern-Trackers

So könnte das Grundgerüst des Lern-Trackers in HTML aussehen:

```html
<h1>Mein Lern-Tracker</h1>
<p id="status">0 von 3 Aufgaben erledigt</p>
<ul id="aufgabenliste">
  <li>Variablen verstehen</li>
  <li>Schleifen üben</li>
  <li>Funktionen schreiben</li>
</ul>
<button id="neue-aufgabe">Aufgabe hinzufügen</button>
```

**So liest du den Code:**

1. `<h1>` ist eine **Überschrift**. `<h1>…</h1>` besteht aus einem **öffnenden Tag** und einem **schließenden Tag** (mit `/`). Dazwischen steht der Inhalt. Zusammen ergibt das ein **Element**.
2. `<p>` ist ein **Absatz (Paragraph)**. Das Attribut `id="status"` gibt dem Element einen eindeutigen Namen. Über diesen Namen kann JavaScript es später finden.
3. `<ul>` ist eine ungeordnete Liste, `<li>` ein Listeneintrag.
4. `<button>` ist ein Knopf.

Ein **Attribut** liefert zusätzliche Informationen zu einem Element und steht immer im öffnenden Tag.

## Das CSS des Lern-Trackers

CSS besteht aus Regeln: Erst kommt die Auswahl (welche Elemente?), dann in geschweiften Klammern die Eigenschaften (was soll sich ändern?).

```css
h1 {
  color: darkblue;
}
.erledigt {
  text-decoration: line-through;
  color: gray;
}
```

Die erste Regel färbt alle Überschriften dunkelblau. Die zweite Regel gilt für alle Elemente mit der **Klasse** `erledigt`: Der Text wird durchgestrichen und grau. Später wird JavaScript diese Klasse hinzufügen, wenn du eine Aufgabe abhakst. So arbeiten CSS und JavaScript zusammen: CSS weiß, **wie** „erledigt“ aussieht, JavaScript entscheidet, **wann** eine Aufgabe erledigt ist.

## JavaScript kommt dazu

JavaScript wird mit dem Element `<script>` in die Seite eingebunden. Es gibt zwei Wege.

**Direkt in der Seite:**

```html
<script>
  console.log('Lern-Tracker gestartet');
</script>
```

**Als eigene Datei (empfohlen):**

```html
<script src="tracker.js" defer></script>
```

Die zweite Variante hält Struktur (HTML) und Verhalten (JavaScript) sauber getrennt. Das Attribut `defer` bedeutet: „Warte mit dem Ausführen, bis die ganze Seite gelesen wurde.“ Das ist wichtig, denn ein Skript kann nur Elemente finden, die schon existieren.

JavaScript kann dann zum Beispiel den Text des Statusabsatzes ändern:

```html
<script>
  const status = document.querySelector('#status');
  status.textContent = '1 von 3 Aufgaben erledigt';
</script>
```

**So liest du den Code:** `document` steht für die gesamte Seite. `querySelector('#status')` sucht darin das Element mit der id `status`. `textContent` ist der Text dieses Elements; ihm weisen wir einen neuen Text zu. Wie das genau funktioniert, lernst du in Einheit 6.9. Jetzt reicht es, das Zusammenspiel zu verstehen.

## Typische Fehler

> **Skript findet das Element nicht.** Steht das `<script>` oberhalb des Elements und hat kein `defer`, existiert das Element beim Ausführen noch nicht. Die Fehlermeldung lautet dann oft „null“ oder „Cannot read properties of null“.

> **Tippfehler im Dateinamen.** Wenn `src="tracker.js"` nicht zu deiner Datei passt, lädt der Browser nichts, und es erscheint keine Fehlermeldung auf der Seite, sondern nur in der Konsole.

## Begriffe in Kürze

- **HTML** – Sprache für Inhalt und Struktur einer Seite.
- **CSS** – Sprache für das Aussehen.
- **Element / Tag** – Baustein einer HTML-Seite, z. B. `<p>…</p>`.
- **Attribut** – Zusatzinformation zu einem Element, z. B. `id="status"`.
- **Klasse** – ein Name, mit dem mehrere Elemente gemeinsam gestaltet werden.
- **`<script>`** – bindet JavaScript in eine Seite ein.

## Ausblick

Jetzt schreibst du dein erstes echtes JavaScript und lernst, wie du Fehlermeldungen liest.
