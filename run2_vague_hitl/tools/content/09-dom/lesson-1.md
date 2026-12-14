# Das DOM: die Seite als Baum von Objekten

**Rückblick:** Der Tracker verwaltet seine Daten jetzt als Objekte. Bisher sieht aber niemand etwas davon, denn alle Ausgaben landen in der Konsole. Ab jetzt zeigen wir die Aufgaben **auf der Webseite** an. Dazu musst du verstehen, wie JavaScript auf eine Webseite zugreift.

> **Hinweis zu den Beispielen:** Die Codebeispiele in dieser Einheit arbeiten mit einer echten Webseite. Sie haben deshalb keinen „Ausführen“-Knopf. Die Übungen dagegen laufen in einer kleinen Beispielseite und werden automatisch geprüft.

## Was ist das DOM?

Wenn der Browser eine HTML-Datei lädt, wandelt er sie in eine Struktur im Arbeitsspeicher um: das **Document Object Model (DOM)**. Jedes HTML-Element wird zu einem **Objekt**, und alle Objekte bilden zusammen einen **Baum**. JavaScript kann dieses Modell lesen und verändern. Verändert es das DOM, aktualisiert der Browser sofort die Anzeige.

Das HTML des Trackers:

```html
<body>
  <h1>Mein Lern-Tracker</h1>
  <p id="status">0 von 3 Aufgaben erledigt</p>
  <ul id="aufgabenliste">
    <li>Variablen verstehen</li>
    <li>Schleifen üben</li>
    <li>Funktionen schreiben</li>
  </ul>
</body>
```

Daraus entsteht im DOM dieser Baum:

```text
document
└── html
    ├── head
    └── body
        ├── h1
        ├── p#status
        └── ul#aufgabenliste
            ├── li
            ├── li
            └── li
```

## Verwandtschaft im Baum

Für die Beziehungen im Baum verwendet man Begriffe aus der Familie:

- **Wurzel (root):** das oberste Element, hier `html`.
- **Elternelement (parent):** das Element direkt darüber. Das Elternelement der `li`-Einträge ist die `ul`.
- **Kindelement (child):** ein Element direkt darunter. Die `ul` hat drei Kinder.
- **Geschwister (siblings):** Elemente mit demselben Elternelement, z. B. die drei `li`.
- **Nachfahre (descendant):** alle Elemente irgendwo unterhalb, also Kinder, Enkel und so weiter. Die `li` sind Nachfahren von `body`.

## Window, Navigator und Document

Im Browser kennt JavaScript drei zentrale Objekte:

- **`window`** – das Browserfenster bzw. der Tab. Es enthält zum Beispiel die Fenstergröße (`window.innerWidth`) und die Adresse (`window.location`).
- **`navigator`** – Informationen über den Browser selbst, etwa die eingestellte Sprache (`navigator.language`).
- **`document`** – die geladene Webseite, also der Einstiegspunkt ins DOM.

```javascript
console.log(window.innerWidth);
console.log(navigator.language);
console.log(document.title);
```

**So liest du den Code:** Die drei Zeilen geben die Fensterbreite in Pixeln, die Spracheinstellung (z. B. `de-DE`) und den Titel der Seite aus dem `<title>`-Element aus. Du arbeitest ab jetzt vor allem mit `document`.

## Elemente finden

Bevor du ein Element verändern kannst, brauchst du eine **Referenz** darauf, also eine Variable, die das Elementobjekt enthält. Dafür gibt es:

```javascript
const status = document.getElementById('status');
const liste = document.querySelector('#aufgabenliste');
const ersterEintrag = document.querySelector('#aufgabenliste li');
const alleEintraege = document.querySelectorAll('#aufgabenliste li');

console.log(alleEintraege.length);
```

**So liest du den Code:**

1. `getElementById('status')` sucht das Element mit dieser `id`. Beachte: kein `#` im Namen.
2. `querySelector(…)` sucht mit einem **CSS-Selektor**: `#name` für eine id, `.name` für eine Klasse, `name` für einen Elementtyp, `#a li` für „li innerhalb von #a“. Du bekommst das **erste** passende Element.
3. `querySelectorAll(…)` liefert **alle** passenden Elemente in einer listenähnlichen Sammlung. Mit `length` kannst du sie zählen, und mit `for…of` durchgehen.

**Ausgabe:** `3`.

Findet `querySelector` nichts, ist das Ergebnis `null`.

## Typische Fehler

> **Skript läuft zu früh:** Steht dein `<script>` im HTML vor den Elementen und hat kein `defer`, findet `querySelector` nichts und liefert `null`. Binde das Skript mit `defer` ein (siehe Einführung).

> **`#` vergessen oder zu viel:** `querySelector('status')` sucht ein Element `<status>`. Für eine id brauchst du `#status`, bei `getElementById('status')` dagegen **kein** `#`.

> **Auf `null` zugreifen:** `document.querySelector('#gibt-es-nicht').textContent` führt zu „Cannot read properties of null“. Prüfe Schreibweise und Zeitpunkt.

> **Sammlung wie ein Element behandeln:** `querySelectorAll('li').textContent` funktioniert nicht, weil du eine **Sammlung** hast. Gehe sie mit einer Schleife durch.

## Begriffe in Kürze

- **DOM** – Baumstruktur aus Objekten, die eine HTML-Seite im Browser darstellt.
- **Knoten (Node)** – ein Eintrag im DOM-Baum, meist ein Element.
- **Eltern, Kind, Geschwister, Nachfahre** – Beziehungen im Baum.
- **`window`, `navigator`, `document`** – Fenster, Browserinformationen, Seite.
- **Selektor** – Muster, mit dem Elemente gefunden werden (z. B. `#status`).
