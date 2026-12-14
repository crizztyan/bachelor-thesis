# Der Debugger und der fertige Lern-Tracker

**Rückblick:** Mit `console.log` und Fehlerbehandlung kommst du schon weit. Für kniffelige Fälle bieten die Entwicklerwerkzeuge einen **Debugger**: Er hält dein Programm mitten in der Ausführung an, damit du in Ruhe nachsehen kannst, was gerade passiert. Danach setzt du alles zusammen, was du gelernt hast.

## Den Debugger benutzen

Öffne die Entwicklerwerkzeuge (F12) und wechsle in den Bereich **Debugger** (Firefox) bzw. **Sources** (Chrome). Dort siehst du den Quelltext deiner Seite.

- **Breakpoint (Haltepunkt):** Ein Klick auf eine Zeilennummer setzt einen Haltepunkt. Wenn das Programm diese Zeile erreicht, **hält es an**. Die Seite „friert“ an dieser Stelle ein, und du kannst alles untersuchen.
- **Variablenwerte ansehen:** Du siehst die aktuellen Werte aller Variablen im aktuellen Scope. Fährst du mit der Maus über eine Variable im Code, zeigt der Debugger ihren Wert.
- **Watch-Ausdrücke (Überwachung):** Du trägst Ausdrücke ein, etwa `erledigt / gesamt`. Der Debugger zeigt ihren Wert bei jedem Schritt neu an.
- **Schritt für Schritt:** Mit den Knöpfen **Step over** (nächste Zeile ausführen), **Step into** (in einen Funktionsaufruf hineinspringen), **Step out** (die aktuelle Funktion beenden) und **Resume** (bis zum nächsten Haltepunkt weiterlaufen) gehst du den Code in deinem Tempo durch.
- **Aufrufliste (Call Stack):** Zeigt, welche Funktionen gerade ineinander aufgerufen wurden, um zur aktuellen Stelle zu kommen.

Du kannst den Debugger auch direkt aus dem Code auslösen:

```javascript
function berechneFortschritt(erledigt, gesamt) {
  debugger;
  return Math.round(erledigt / gesamt * 100);
}
```

**So liest du den Code:** Die Anweisung `debugger;` wirkt wie ein fest eingebauter Haltepunkt, aber nur, wenn die Entwicklerwerkzeuge geöffnet sind. Entferne sie, bevor du das Projekt veröffentlichst.

## Eine Strategie für die Fehlersuche

1. **Fehler nachstellen:** Finde heraus, wann er genau auftritt.
2. **Meldung lesen:** Typ, Beschreibung und Zeile geben Hinweise.
3. **Eingrenzen:** Setze Haltepunkte oder `console.log`-Ausgaben, um die Stelle zu finden, an der Erwartung und Wirklichkeit auseinanderlaufen.
4. **Vermutung prüfen:** Ändere genau eine Sache und teste.
5. **Verstehen, nicht nur flicken:** Frage dich, **warum** der Fehler entstand, damit er nicht wiederkehrt.

## Der fertige Lern-Tracker

Du hast jetzt alle Bausteine. Hier ist der Tracker als Ganzes. Du findest ihn auch als fertige Datei `beispiele/lern-tracker.html` im Projektordner. Öffne sie einfach im Browser.

**HTML (Struktur):**

```html
<h1>Mein Lern-Tracker</h1>
<p id="status" aria-live="polite"></p>

<form id="neue-aufgabe">
  <label for="titel">Neue Aufgabe</label>
  <input id="titel" type="text">
  <button type="submit">Hinzufügen</button>
</form>

<ul id="aufgabenliste"></ul>

<script src="tracker.js" defer></script>
```

**CSS (Aussehen), Auszug:**

```css
.erledigt {
  text-decoration: line-through;
  color: gray;
}
li { cursor: pointer; }
```

**JavaScript (Verhalten):**

```javascript
const speicherSchluessel = 'lern-tracker';

function ladeAufgaben() {
  try {
    return JSON.parse(localStorage.getItem(speicherSchluessel)) || [];
  } catch (fehler) {
    console.error('Gespeicherte Daten sind beschädigt', fehler);
    return [];
  }
}

function speichereAufgaben(aufgaben) {
  localStorage.setItem(speicherSchluessel, JSON.stringify(aufgaben));
}

function berechneFortschritt(erledigt, gesamt) {
  if (gesamt === 0) {
    return 0;
  }
  return Math.round(erledigt / gesamt * 100);
}

const aufgaben = ladeAufgaben();
const formular = document.querySelector('#neue-aufgabe');
const eingabe = document.querySelector('#titel');
const liste = document.querySelector('#aufgabenliste');
const status = document.querySelector('#status');

function zeigeAn() {
  liste.textContent = '';
  for (let i = 0; i < aufgaben.length; i++) {
    const eintrag = document.createElement('li');
    eintrag.textContent = aufgaben[i].titel;
    eintrag.setAttribute('data-index', i);
    if (aufgaben[i].erledigt) {
      eintrag.classList.add('erledigt');
    }
    liste.appendChild(eintrag);
  }
  const erledigt = aufgaben.filter((aufgabe) => aufgabe.erledigt).length;
  const prozent = berechneFortschritt(erledigt, aufgaben.length);
  status.textContent = `${erledigt} von ${aufgaben.length} Aufgaben erledigt (${prozent} %)`;
}

formular.addEventListener('submit', (event) => {
  event.preventDefault();
  if (eingabe.value === '') {
    return;
  }
  aufgaben.push({ titel: eingabe.value, erledigt: false });
  eingabe.value = '';
  speichereAufgaben(aufgaben);
  zeigeAn();
});

liste.addEventListener('click', (event) => {
  const eintrag = event.target.closest('li');
  if (!eintrag) {
    return;
  }
  const aufgabe = aufgaben[Number(eintrag.getAttribute('data-index'))];
  aufgabe.erledigt = !aufgabe.erledigt;
  speichereAufgaben(aufgaben);
  zeigeAn();
});

zeigeAn();
```

**So liest du den Code:** Du erkennst fast jeden Baustein wieder.

1. **Variablen** (6.1): `speicherSchluessel`, `aufgaben`, `status` …
2. **Mathe** (6.2): Prozentrechnung mit `Math.round`.
3. **Text** (6.3): Das Template Literal für die Statuszeile.
4. **Arrays** (6.4): die Liste `aufgaben` mit `push` und `filter`.
5. **Bedingungen** (6.5): Prüfung auf leere Eingabe und auf `gesamt === 0`.
6. **Schleifen** (6.6): die `for`-Schleife in `zeigeAn`.
7. **Funktionen** (6.7): `ladeAufgaben`, `speichereAufgaben`, `berechneFortschritt`, `zeigeAn`.
8. **Objekte** (6.8): jede Aufgabe ist ein Objekt `{ titel, erledigt }`.
9. **DOM** (6.9): Elemente suchen, erzeugen, einfügen und mit Klassen gestalten.
10. **Events** (6.10): `submit` und `click` mit Delegation auf der Liste.
11. **JSON** (6.13): Speichern und Laden mit `JSON.stringify` und `JSON.parse`.
12. **Fehlerbehandlung** (6.15): `try … catch` beim Laden.

Der Tracker kommt ohne Bibliothek und Framework aus (6.14), und für ihn ist das auch die richtige Wahl.

## Typische Fehler

> **Breakpoint, aber die Zeile wird nie erreicht:** Dann läuft der Code an dieser Stelle gar nicht. Prüfe, ob der Handler oder die Funktion überhaupt aufgerufen wird.

> **`debugger;` vergessen:** Nutzer ohne geöffnete Werkzeuge merken nichts, aber der Code gehört nicht in die fertige Version.

> **Nur an Symptomen herumdoktern:** Wenn du das Problem nicht verstanden hast, taucht es an anderer Stelle wieder auf.

## Begriffe in Kürze

- **Debugger** – Werkzeug, um ein Programm anzuhalten und schrittweise auszuführen.
- **Breakpoint** – Haltepunkt, an dem das Programm stoppt.
- **Watch-Ausdruck** – Ausdruck, dessen Wert der Debugger laufend anzeigt.
- **Step over / into / out** – Schritt über eine Zeile, in eine Funktion hinein, aus ihr heraus.
- **Call Stack** – Liste der gerade verschachtelten Funktionsaufrufe.

## Zum Abschluss

Du hast die JavaScript-Grundlagen des MDN-Curriculums durchgearbeitet und nebenbei eine kleine Webanwendung gebaut. Der nächste Schritt wäre, sie zu erweitern (z. B. Aufgaben löschen oder bearbeiten, Prioritäten einführen), neue Themen wie Barrierefreiheit (MDN-Einheit 7) zu vertiefen und regelmäßig eigene Projekte zu bauen. Beim Programmieren lernt man vor allem durch Ausprobieren. Viel Erfolg!
