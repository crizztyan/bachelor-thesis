# Event-Bubbling und Event-Delegation

**Rückblick:** Du kannst Handler an einzelne Elemente hängen. Im Tracker gibt es aber viele Listeneinträge, und es kommen laufend neue hinzu. Müsste jeder Eintrag einen eigenen Handler bekommen, wäre das aufwendig und bei später hinzugefügten Einträgen fehleranfällig. Eine elegantere Lösung beruht auf einer Eigenschaft von Events, die du zuerst verstehen musst.

## Event-Bubbling

Wird ein Element angeklickt, bekommt **nicht nur dieses Element** das Event, sondern auch alle seine Elternelemente: erst das angeklickte, dann das Elternelement, dann dessen Elternelement und so weiter, bis zum Dokument. Das Event „steigt auf“ wie eine Luftblase (*bubble*), daher der Name **Bubbling**.

```javascript
const liste = document.querySelector('#aufgabenliste');
const eintrag = liste.querySelector('li');

document.body.addEventListener('click', () => console.log('body'));
liste.addEventListener('click', () => console.log('ul'));
eintrag.addEventListener('click', () => console.log('li'));
```

**So liest du den Code:** Es gibt drei Handler auf drei Ebenen. Klickst du auf den Eintrag, erscheint in der Konsole nacheinander `li`, `ul`, `body`: vom innersten zum äußersten Element.

Mit `event.stopPropagation()` kannst du das Aufsteigen stoppen, brauchst das aber selten.

## Event-Delegation

Die Folge des Bubblings: Ein Handler am **Elternelement** bekommt auch die Klicks auf alle **Kinder** mit. In `event.target` steht, welches Kind tatsächlich angeklickt wurde. Statt hundert Handlern an hundert Listeneinträgen genügt **einer** an der Liste. Dieses Muster heißt **Event-Delegation** („der Elternhandler übernimmt die Arbeit für seine Kinder“).

Im Tracker soll ein Klick auf eine Aufgabe sie als erledigt markieren:

```javascript
const liste = document.querySelector('#aufgabenliste');

liste.addEventListener('click', (event) => {
  const eintrag = event.target.closest('li');
  if (eintrag) {
    eintrag.classList.toggle('erledigt');
  }
});
```

**So liest du den Code:**

1. Der Handler hängt an der `ul`, nicht an den einzelnen `li`.
2. `event.target` ist das Element, auf das geklickt wurde. Das kann ein `li` sein oder etwas darin (z. B. ein `<strong>`).
3. `closest('li')` sucht ausgehend vom angeklickten Element nach oben das nächste `li` (oder liefert das Element selbst, wenn es ein `li` ist). Trifft der Klick die Liste außerhalb eines Eintrags, ist das Ergebnis `null`, und nichts passiert. Deshalb die Prüfung `if (eintrag)`.
4. Mit `classList.toggle('erledigt')` schaltest du die CSS-Klasse um (Einheit 6.9).

Der große Vorteil: Auch **Einträge, die erst später hinzugefügt werden**, funktionieren automatisch, weil der Handler an der Liste hängt und nicht an den einzelnen Einträgen.

## Der Tracker reagiert: alles zusammen

Mit den Bausteinen aus den letzten Einheiten sieht die Steuerung des Trackers so aus:

```javascript
const formular = document.querySelector('#neue-aufgabe');
const eingabe = document.querySelector('#titel');
const liste = document.querySelector('#aufgabenliste');
const status = document.querySelector('#status');

function aktualisiereStatus() {
  const gesamt = liste.querySelectorAll('li').length;
  const erledigt = liste.querySelectorAll('li.erledigt').length;
  status.textContent = `${erledigt} von ${gesamt} Aufgaben erledigt`;
}

formular.addEventListener('submit', (event) => {
  event.preventDefault();
  const titel = eingabe.value;
  if (titel === '') {
    return;
  }
  const eintrag = document.createElement('li');
  eintrag.textContent = titel;
  liste.appendChild(eintrag);
  eingabe.value = '';
  aktualisiereStatus();
});

liste.addEventListener('click', (event) => {
  const eintrag = event.target.closest('li');
  if (eintrag) {
    eintrag.classList.toggle('erledigt');
    aktualisiereStatus();
  }
});
```

**So liest du den Code:** Beim Abschicken des Formulars wird, falls etwas eingetippt wurde, ein neuer Eintrag erzeugt. Ein Klick auf einen Eintrag schaltet ihn um. In beiden Fällen wird danach die Statuszeile aktualisiert. Die Zeile `if (titel === '') { return; }` beendet den Handler vorzeitig und verhindert leere Aufgaben.

## Typische Fehler

> **Delegation ohne Prüfung:** Ohne `if (eintrag)` reagierst du auch auf Klicks im leeren Bereich der Liste.

> **`event.target` mit dem Element des Handlers verwechseln:** `event.target` ist das Element, auf das geklickt wurde (innerste Ebene). `event.currentTarget` ist das Element, an dem der Handler hängt.

> **Handler an jedes neue Element hängen vergessen:** Wer Handler direkt an die Einträge hängt, muss das für jeden neu erzeugten Eintrag wiederholen. Delegation erspart das.

> **Gleichen Handler mehrfach registrieren:** Wenn du `addEventListener` in einer Funktion aufrufst, die mehrmals läuft, reagiert der Handler später mehrfach.

## Begriffe in Kürze

- **Bubbling** – ein Event steigt vom Ziel-Element zu den Elternelementen auf.
- **Event-Delegation** – ein Handler am Elternelement bedient die Events seiner Kinder.
- **`event.target`** – das Element, auf dem das Event ausgelöst wurde.
- **`closest()`** – sucht vom Element aus nach oben das nächste passende Element.

## Ausblick

Der Tracker ist interaktiv, aber alles geht verloren, sobald du die Seite neu lädst. Um Daten zu speichern oder aus dem Netz zu laden, musst du mit Vorgängen umgehen, die **Zeit brauchen**: In der nächsten Einheit lernst du **asynchrones JavaScript** kennen.
