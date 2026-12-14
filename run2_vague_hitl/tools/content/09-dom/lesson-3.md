# Stile und Klassen: Der Tracker wird sichtbar

**Rückblick:** Du kannst Elemente finden, erzeugen, einfügen und entfernen. Jetzt gibst du ihnen ein Aussehen, zum Beispiel soll eine erledigte Aufgabe durchgestrichen erscheinen. In der Einführung hast du dafür schon die CSS-Klasse `erledigt` gesehen.

## Stile direkt setzen: `element.style`

Jedes Element hat eine Eigenschaft `style`, über die sich einzelne CSS-Werte setzen lassen. CSS-Namen mit Bindestrich werden dabei in **camelCase** geschrieben (`background-color` wird zu `backgroundColor`).

```javascript
const status = document.querySelector('#status');
status.style.color = 'darkgreen';
status.style.backgroundColor = '#e5f6ec';
status.style.fontWeight = 'bold';
```

Das funktioniert, hat aber einen Nachteil: Das Aussehen steckt jetzt im JavaScript. Möchtest du es später ändern, musst du den Code ändern. Und die Stile ließen sich nicht mit CSS-Regeln überschreiben.

## Besser: Klassen mit `classList`

Eine saubere Lösung ist, das Aussehen im **CSS** zu definieren und im JavaScript nur **Klassen** zu setzen und zu entfernen:

```css
.erledigt {
  text-decoration: line-through;
  color: gray;
}
```

```javascript
const eintrag = document.querySelector('#aufgabenliste li');

eintrag.classList.add('erledigt');
console.log(eintrag.classList.contains('erledigt'));
eintrag.classList.remove('erledigt');
eintrag.classList.toggle('erledigt');
```

**So liest du den Code:**

1. `add('erledigt')` fügt die Klasse hinzu. Das CSS greift sofort, der Text erscheint durchgestrichen.
2. `contains('erledigt')` fragt, ob die Klasse gesetzt ist, und liefert `true` oder `false`.
3. `remove('erledigt')` entfernt sie wieder.
4. `toggle('erledigt')` schaltet um: Ist die Klasse da, wird sie entfernt, sonst hinzugefügt.

**Ausgabe:** `true`. Nach dem letzten Aufruf ist die Klasse gesetzt.

> **Faustregel:** CSS bestimmt, **wie** etwas aussieht, JavaScript bestimmt, **wann**. Nutze `classList` statt `style`.

## Alles zusammen: die Aufgabenliste anzeigen

Jetzt kannst du die Aufgabenobjekte aus Einheit 6.8 auf der Seite darstellen. Die Funktion ersetzt dabei die komplette Liste:

```javascript
function zeigeAufgaben(aufgaben) {
  const liste = document.querySelector('#aufgabenliste');
  liste.textContent = '';

  for (const aufgabe of aufgaben) {
    const eintrag = document.createElement('li');
    eintrag.textContent = aufgabe.titel;
    if (aufgabe.erledigt) {
      eintrag.classList.add('erledigt');
    }
    liste.appendChild(eintrag);
  }
}

zeigeAufgaben([
  { titel: 'Variablen verstehen', erledigt: true },
  { titel: 'Schleifen üben', erledigt: false },
]);
```

**So liest du den Code:**

1. Die Funktion holt sich die Liste.
2. `liste.textContent = ''` leert die Liste, indem alle bisherigen Kinder entfernt werden.
3. Die Schleife (6.6) geht jedes Objekt (6.8) durch. Für jedes wird ein `li` erzeugt, mit dem Titel beschriftet, bei erledigten Aufgaben mit der Klasse versehen und angehängt.

Das Ergebnis: Auf der Seite stehen zwei Einträge, der erste durchgestrichen. Dieser Code verbindet fast alles, was du bisher gelernt hast: Variablen, Schleifen, Bedingungen, Funktionen und Objekte.

## Typische Fehler

> **CSS-Namen mit Bindestrich in `style`:** `element.style.background-color` ist ungültig, denn JavaScript liest das als Subtraktion. Richtig: `style.backgroundColor`.

> **Punkt vor dem Klassennamen:** `classList.add('.erledigt')` ist falsch. In `classList` steht der Name **ohne** Punkt.

> **Liste nicht leeren:** Ruft man `zeigeAufgaben` mehrmals auf, ohne vorher zu leeren, erscheinen die Einträge doppelt.

> **Mehrere Klassen auf einmal:** `classList.add('a b')` geht nicht. Verwende `classList.add('a', 'b')`.

## Begriffe in Kürze

- **`element.style`** – direkter Zugriff auf einzelne CSS-Werte (camelCase).
- **`classList`** – Verwaltung der CSS-Klassen eines Elements (`add`, `remove`, `toggle`, `contains`).
- **Referenz** – Variable, die auf ein Element im DOM zeigt.

## Ausblick

Die Aufgaben stehen jetzt auf der Seite. Aber noch passiert nichts, wenn du darauf klickst. Das ändert die nächste Einheit: **Events**.
