# Events: Auf Klicks und Eingaben reagieren

**Rückblick:** Der Tracker zeigt seine Aufgaben auf der Seite an (6.9). Aber noch passiert nichts, wenn jemand auf eine Aufgabe oder einen Knopf klickt. Programme im Browser sind meist **ereignisgesteuert**: Sie warten darauf, dass etwas passiert, und reagieren dann darauf.

## Was ist ein Event?

Ein **Event** (Ereignis) ist ein Signal des Browsers, dass etwas Bemerkenswertes passiert ist: Jemand hat geklickt, eine Taste gedrückt, ein Formular abgeschickt oder die Seite fertig geladen. Du kannst festlegen, dass bei einem bestimmten Event ein Stück Code ausgeführt wird. Dieser Code heißt **Event-Handler** (oder *Event-Listener*, wörtlich „Zuhörer“).

Häufige Events:

| Event | Wann wird es ausgelöst? |
|---|---|
| `click` | Ein Element wird angeklickt. |
| `submit` | Ein Formular wird abgeschickt. |
| `input` | Der Inhalt eines Eingabefelds ändert sich. |
| `keydown` | Eine Taste wird gedrückt. |
| `mouseover` | Die Maus bewegt sich über ein Element. |

## Einen Handler registrieren: `addEventListener()`

Die Standardmethode heißt `addEventListener(eventName, handlerFunktion)`. Der Handler ist ein **Callback** (Einheit 6.7).

```html
<button id="hinzufuegen">Aufgabe hinzufügen</button>
```

```javascript
const knopf = document.querySelector('#hinzufuegen');

knopf.addEventListener('click', () => {
  console.log('Der Knopf wurde geklickt');
});
```

**So liest du den Code:**

1. Zuerst holst du dir den Knopf aus dem DOM.
2. `addEventListener('click', …)` sagt: „Wenn dieses Element angeklickt wird, führe diese Funktion aus.“
3. Beim Registrieren passiert noch **nichts**. Die Funktion läuft erst bei jedem Klick. Mehrere Klicks führen die Funktion mehrmals aus.

## Das Event-Objekt

Der Browser übergibt dem Handler automatisch ein **Event-Objekt** mit Informationen zum Ereignis. Du bekommst es als Parameter:

```javascript
knopf.addEventListener('click', (event) => {
  console.log(event.type);
  console.log(event.target);
});
```

**So liest du den Code:** `event.type` ist der Name des Events (hier `'click'`). `event.target` ist das Element, auf dem das Ereignis **ausgelöst** wurde. Bei Tastatur-Events gibt `event.key` an, welche Taste gedrückt wurde.

## Standardverhalten verhindern: `preventDefault()`

Manche Events haben ein **Standardverhalten**: Ein Klick auf einen Link öffnet die Zieladresse, das Abschicken eines Formulars lädt die Seite neu. Für den Tracker wollen wir beim Abschicken des Formulars die Seite **nicht** neu laden, sondern die Aufgabe selbst hinzufügen. Dafür gibt es `event.preventDefault()`.

```html
<form id="neue-aufgabe">
  <label for="titel">Neue Aufgabe</label>
  <input id="titel" type="text">
  <button type="submit">Hinzufügen</button>
</form>
```

```javascript
const formular = document.querySelector('#neue-aufgabe');
const eingabe = document.querySelector('#titel');

formular.addEventListener('submit', (event) => {
  event.preventDefault();
  console.log(`Neue Aufgabe: ${eingabe.value}`);
  eingabe.value = '';
});
```

**So liest du den Code:**

1. `submit` wird ausgelöst, wenn jemand auf „Hinzufügen“ klickt oder in dem Feld die Eingabetaste drückt.
2. `event.preventDefault()` verhindert das automatische Neuladen der Seite.
3. `eingabe.value` ist der aktuelle Inhalt des Eingabefelds (immer ein **Text**).
4. `eingabe.value = ''` leert das Feld wieder.

## Handler wieder entfernen

Mit `removeEventListener()` entfernst du einen Handler. Dafür musst du **dieselbe Funktion** angeben, mit der du ihn registriert hast. Eine anonyme Funktion kannst du daher nicht entfernen. Gib ihr einen Namen:

```javascript
function zeigeHinweis() {
  console.log('Hinweis');
}

knopf.addEventListener('click', zeigeHinweis);
knopf.removeEventListener('click', zeigeHinweis);
```

## Andere Schreibweisen und warum du sie meiden solltest

Es gibt zwei ältere Möglichkeiten:

- **Handler-Eigenschaft:** `knopf.onclick = function () { … };`. Sie funktioniert, erlaubt aber nur **einen** Handler pro Event. Eine zweite Zuweisung überschreibt die erste.
- **Inline-Attribut im HTML:** `<button onclick="meineFunktion()">`. Davon wird abgeraten: Es **vermischt HTML und JavaScript**, ist bei vielen Elementen mühsam zu pflegen und funktioniert nur mit globalen Funktionen.

Verwende `addEventListener()`. Damit kannst du beliebig viele Handler pro Event anmelden und hältst HTML und JavaScript sauber getrennt.

## Typische Fehler

> **Funktion statt Handler aufrufen:** `knopf.addEventListener('click', zeigeHinweis())` führt `zeigeHinweis` **sofort** aus. Richtig: `zeigeHinweis` ohne Klammern.

> **`preventDefault()` vergessen:** Dann lädt die Seite beim Abschicken neu, und alle bisherigen Änderungen sind weg.

> **Falscher Eventname:** `'onclick'` oder `'Click'` funktionieren nicht. Der Name heißt `'click'` (klein, ohne `on`).

> **Element existiert noch nicht:** Wenn `querySelector` `null` liefert, schlägt `addEventListener` mit einem Fehler fehl. Prüfe den Selektor und binde das Skript mit `defer` ein.

## Begriffe in Kürze

- **Event** – Signal des Browsers, dass etwas passiert ist.
- **Event-Handler / Listener** – Funktion, die auf ein Event reagiert.
- **`addEventListener()` / `removeEventListener()`** – Handler anmelden bzw. entfernen.
- **Event-Objekt** – Informationen zum Ereignis (`type`, `target`, `key` …).
- **`preventDefault()`** – verhindert das Standardverhalten des Browsers.
