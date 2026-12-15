---
slug: ereignisse
position: 10
title: Ereignisse – Auf Aktionen reagieren
summary: Wie du mit addEventListener auf Klicks, Tastatureingaben und andere Ereignisse reagierst, das Standardverhalten des Browsers verhinderst und Ereignisse mit Event-Delegation elegant bündelst.
minutes: 40
mdn: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events
goals:
  - Du verstehst, was ein Ereignis ist und wie der Browser dein JavaScript darüber informiert.
  - Du kannst mit addEventListener() Handler registrieren und mit removeEventListener() wieder entfernen.
  - Du kennst Handler-Eigenschaften (onclick) und Inline-Attribute und weißt, warum du sie meiden solltest.
  - Du kannst das Ereignisobjekt nutzen (event.type, event.target, event.key).
  - Du kannst mit preventDefault() das Standardverhalten des Browsers verhindern.
  - Du verstehst Event-Bubbling und kannst Event-Delegation mit closest() einsetzen.
---

## Wo stehen wir? Was sind Ereignisse?

In der letzten Einheit hast du das **DOM** kennengelernt: Du kannst Elemente finden, neue erzeugen und Texte oder Stile ändern. Deine Aufgabenliste lässt sich also schon auf der Seite anzeigen. Aber noch passiert alles sofort beim Laden der Seite. Niemand kann auf einen Button klicken und damit eine Aufgabe als erledigt markieren.

Genau dafür gibt es **Ereignisse** (*events*). Ein Ereignis ist ein **Signal des Browsers**, dass etwas Bestimmtes passiert ist. Vergleiche es mit einer Türklingel: Du sitzt zu Hause und tust etwas anderes. Wenn jemand klingelt, hörst du es und gehst zur Tür. Du schreibst also Code, der **wartet** und erst **reagiert**, wenn das Signal kommt.

Der Code, der auf ein Ereignis reagiert, heißt **Ereignis-Handler** (*event handler*) oder **Listener**. Ein Handler ist eine Funktion, die der Browser für dich aufruft. Das ist ein **Callback**, wie du ihn aus der Einheit über Funktionen kennst.

### Häufige Ereignisse

| Ereignis | Wann es ausgelöst wird |
| --- | --- |
| `click` | Ein Element wird angeklickt (oder per Tastatur aktiviert) |
| `input` | Der Inhalt eines Eingabefelds ändert sich bei jedem Tastendruck |
| `change` | Ein Wert wurde fertig geändert, z. B. eine Auswahl getroffen |
| `keydown` | Eine Taste wird gedrückt |
| `submit` | Ein Formular wird abgeschickt |
| `mouseover` | Der Mauszeiger fährt über ein Element |
| `DOMContentLoaded` | Die Seite wurde komplett eingelesen |

Eine vollständige Liste findest du in der [Ereignis-Referenz von MDN](https://developer.mozilla.org/en-US/docs/Web/Events).

## Handler mit addEventListener() anmelden

Die empfohlene Methode heißt `addEventListener()`. Du rufst sie auf dem Element auf, das du beobachten willst, und übergibst zwei Dinge: den **Namen des Ereignisses** (als Text) und die **Handler-Funktion**.

Im Beispiel zählt ein Button, wie viele Aufgaben du erledigt hast. Klicke in der Vorschau mehrmals auf den Button:

```html run
<button id="erledigtKnopf">Aufgabe erledigt</button>
<p id="anzeige">Erledigt: 0</p>

<script>
  const knopf = document.querySelector('#erledigtKnopf');
  const anzeige = document.querySelector('#anzeige');
  let anzahlErledigt = 0;

  function aufgabeErledigt() {
    anzahlErledigt = anzahlErledigt + 1;
    anzeige.textContent = 'Erledigt: ' + anzahlErledigt;
    console.log('Klick Nr. ' + anzahlErledigt);
  }

  knopf.addEventListener('click', aufgabeErledigt);
</script>
```

Was passiert Schritt für Schritt?

1. Das Skript holt sich den Button und den Absatz aus dem DOM.
2. `addEventListener('click', aufgabeErledigt)` teilt dem Browser mit: „Wenn dieser Button angeklickt wird, rufe `aufgabeErledigt` auf.“
3. Das Skript ist danach fertig, die Funktion läuft noch **nicht**.
4. Bei jedem Klick ruft der Browser die Funktion auf. Sie erhöht den Zähler und aktualisiert den Text.

Probiere aus: Lasse die Funktion pro Klick um 2 hochzählen oder ändere den Ereignisnamen zu `'dblclick'` (Doppelklick).

:::warn Typischer Fehler: Klammern hinter dem Funktionsnamen
Schreibe `addEventListener('click', aufgabeErledigt)` und **nicht** `addEventListener('click', aufgabeErledigt())`. Mit den Klammern rufst du die Funktion sofort auf und übergibst nur deren Ergebnis. Der Handler soll aber erst beim Ereignis laufen. Du übergibst die Funktion selbst, nicht ihr Ergebnis.
:::

Du kannst auch eine Arrow-Function direkt übergeben, wenn der Handler kurz ist: `knopf.addEventListener('click', () => { … });`.

### Handler wieder entfernen

Mit `removeEventListener()` meldest du einen Handler wieder ab. Du musst dieselben Angaben machen wie beim Anmelden: den Ereignisnamen und **dieselbe Funktion**. Deshalb brauchst du eine Funktion mit Namen. Eine direkt übergebene Arrow-Function kannst du später nicht mehr entfernen, weil du sie nicht mehr ansprechen kannst.

```html run
<button id="einmalKnopf">Nur einmal klicken</button>
<p id="meldung">Noch nicht geklickt.</p>

<script>
  const knopf = document.querySelector('#einmalKnopf');
  const meldung = document.querySelector('#meldung');

  function einmalMelden() {
    meldung.textContent = 'Geklickt! Der Handler wurde entfernt.';
    knopf.removeEventListener('click', einmalMelden);
    console.log('Handler entfernt');
  }

  knopf.addEventListener('click', einmalMelden);
</script>
```

Der zweite Klick bewirkt nichts mehr. Ein Element darf übrigens **mehrere** Handler für dasselbe Ereignis haben. Sie werden in der Reihenfolge ausgeführt, in der du sie angemeldet hast.

## Andere Schreibweisen und warum du sie meiden solltest

Neben `addEventListener()` gibt es zwei ältere Möglichkeiten. Du wirst sie in fremdem Code oft sehen, deshalb solltest du sie erkennen.

**Handler-Eigenschaften** (*event handler properties*) heißen `onclick`, `oninput`, `onkeydown` usw. Du weist ihnen eine Funktion zu:

```js
knopf.onclick = () => console.log('Klick!');
```

**Inline-Ereignis-Attribute** (*inline event handler attributes*) stehen direkt im HTML-Element:

```html
<button onclick="console.log('Klick!')">Klick mich</button>
```

Das folgende Beispiel zeigt alle drei Varianten nebeneinander. Klicke jeden Button einmal und beobachte die Konsole:

```html run
<button id="knopfA">A: onclick-Eigenschaft</button>
<button id="knopfB" onclick="console.log('B: Inline-Attribut')">B: Inline-Attribut</button>
<button id="knopfC">C: addEventListener</button>

<script>
  const knopfA = document.querySelector('#knopfA');
  const knopfC = document.querySelector('#knopfC');

  knopfA.onclick = () => console.log('A: erster Handler');
  knopfA.onclick = () => console.log('A: zweiter Handler');

  knopfC.addEventListener('click', () => console.log('C: erster Handler'));
  knopfC.addEventListener('click', () => console.log('C: zweiter Handler'));
</script>
```

Bei Button A erscheint **nur** der zweite Handler, denn die Eigenschaft kann nur eine Funktion halten. Die zweite Zuweisung hat die erste überschrieben. Bei Button C laufen beide.

### Warum Inline-Attribute keine gute Idee sind

- **HTML und JavaScript werden vermischt.** Der Code ist schwer zu lesen und zu pflegen.
- **Du musst jedes Element einzeln ändern.** Bei 50 Buttons wären das 50 Attribute.
- **Sie sind unflexibel:** Mit dem Attribut kannst du nur einen Handler pro Ereignis festlegen.
- **Sie sind ein Sicherheitsrisiko:** Sicherheitsrichtlinien von Webseiten (Content Security Policy) verbieten Inline-Code oft vollständig.

:::tip Merke dir
Nutze immer `addEventListener()`. Er ist flexibel (mehrere Handler, entfernbar) und hält JavaScript aus dem HTML heraus.
:::

## Das Ereignisobjekt

Wenn der Browser deinen Handler aufruft, übergibt er ihm ein **Ereignisobjekt** (*event object*) mit allen Informationen zum Ereignis. Du bekommst es als ersten Parameter, meist `event` oder kurz `e` genannt. Wichtige Eigenschaften:

| Eigenschaft | Bedeutung |
| --- | --- |
| `event.type` | Name des Ereignisses, z. B. `'click'` |
| `event.target` | Das Element, an dem das Ereignis **ausgelöst** wurde |
| `event.currentTarget` | Das Element, an dem der Handler **angemeldet** ist |
| `event.key` | Bei Tastaturereignissen: die gedrückte Taste, z. B. `'a'` oder `'Enter'` |

Im Beispiel liest ein Eingabefeld die Tippeingabe mit. Klicke in das Feld und tippe etwas:

```html run
<input id="titelFeld" placeholder="Neue Aufgabe eingeben">
<p id="vorschau">Vorschau: </p>

<script>
  const feld = document.querySelector('#titelFeld');
  const vorschau = document.querySelector('#vorschau');

  feld.addEventListener('input', (event) => {
    vorschau.textContent = 'Vorschau: ' + event.target.value;
  });

  feld.addEventListener('keydown', (event) => {
    console.log('Ereignis ' + event.type + ', Taste: ' + event.key);
  });
</script>
```

Bei `input` ist `event.target` das Eingabefeld selbst. Seine Eigenschaft `value` enthält den aktuellen Text. Bei `keydown` verrät dir `event.key`, welche Taste gedrückt wurde. Probiere aus: Gib in der Konsole etwas aus, nur wenn `event.key === 'Enter'` ist.

## Standardverhalten verhindern

Manche Elemente haben ein **Standardverhalten** (*default behavior*): Ein Klick auf einen Link öffnet die Zieladresse, und das Abschicken eines Formulars lädt die Seite neu. Das ist praktisch, wenn du wirklich eine neue Seite willst. Für eine Aufgabenliste im Browser willst du aber meist selbst entscheiden, was passiert.

Mit `event.preventDefault()` sagst du dem Browser: „Lass das normale Verhalten weg, ich kümmere mich darum.“

```html run
<a id="hilfeLink" href="https://example.org/hilfe">Hilfe anzeigen</a>
<p id="status">Noch nichts passiert.</p>

<script>
  const link = document.querySelector('#hilfeLink');
  const status = document.querySelector('#status');

  link.addEventListener('click', (event) => {
    event.preventDefault();
    status.textContent = 'Der Link wurde nicht geöffnet.';
    console.log('Standardverhalten verhindert: ' + event.defaultPrevented);
  });
</script>
```

### Formulare mit JavaScript verarbeiten

Der wichtigste Anwendungsfall ist das `submit`-Ereignis eines Formulars. Ohne `preventDefault()` würde die Seite neu geladen und deine Liste wäre weg. So sieht ein typischer Handler für eine Aufgabenliste aus:

```html
<form id="formular">
  <input id="titelFeld" placeholder="Neue Aufgabe">
  <button>Hinzufügen</button>
</form>
<ul id="liste"></ul>
```

```js
const formular = document.querySelector('#formular');
const titelFeld = document.querySelector('#titelFeld');
const liste = document.querySelector('#liste');

formular.addEventListener('submit', (event) => {
  event.preventDefault();
  const titel = titelFeld.value.trim();
  if (titel === '') return;

  const eintrag = document.createElement('li');
  eintrag.textContent = titel;
  liste.appendChild(eintrag);
  titelFeld.value = '';
});
```

:::info Warum nicht ausführbar?
Die Vorschau in diesem Kurs blockiert aus Sicherheitsgründen das echte Abschicken von Formularen. Deshalb kannst du dieses Beispiel hier nicht ausführen. Auf einer normalen Webseite funktioniert es. Der Handler hört auf `submit` und nicht auf `click` des Buttons. So reagiert er auch, wenn jemand im Textfeld die Eingabetaste drückt.
:::

## Event-Bubbling und Event-Delegation

Ereignisse haben eine Besonderheit: Sie „blubbern“ nach oben. Dieses **Bubbling** (*event bubbling*) bedeutet: Klickst du auf einen Button in einem `<div>`, werden zuerst die Handler des Buttons aufgerufen, danach die des umgebenden `<div>`, dann die seiner Eltern, bis hinauf zur Seite. Das ist logisch, denn ein Klick auf den Button ist auch ein Klick auf alle Elemente, in denen der Button liegt.

```html run
<div id="aussen" style="padding: 1rem; background: #dbe8f5;">
  <button id="innen">Klick mich</button>
</div>

<script>
  const aussen = document.querySelector('#aussen');
  const innen = document.querySelector('#innen');

  innen.addEventListener('click', () => {
    console.log('innen: Der Button wurde geklickt');
  });

  aussen.addEventListener('click', (event) => {
    console.log('aussen: target = ' + event.target.id + ', currentTarget = ' + event.currentTarget.id);
  });
</script>
```

```text
innen: Der Button wurde geklickt
aussen: target = innen, currentTarget = aussen
```

Der äußere Handler wird also auch beim Klick auf den inneren Button aufgerufen. `event.target` ist dabei immer das Element, an dem es **angefangen** hat (der Button), `event.currentTarget` das Element, an dem der **laufende Handler hängt** (das `<div>`).

### Event-Delegation

Aus dem Bubbling ergibt sich ein mächtiges Muster, die **Event-Delegation** (*event delegation*). Statt an jede „Löschen“-Schaltfläche in der Aufgabenliste einen eigenen Handler zu hängen, meldest du **einen** Handler am gemeinsamen Elternelement an (der Liste). Dort findest du über `event.target` heraus, wo geklickt wurde.

Der Vorteil: Neue Aufgaben, die du später hinzufügst, funktionieren sofort, ohne dass du neue Handler anmelden musst. Probiere es aus: Füge Aufgaben hinzu und lösche sie.

```html run
<ul id="aufgabenListe">
  <li>Quiz bestehen <button class="loeschen">Löschen</button></li>
  <li>Einkaufen gehen <button class="loeschen">Löschen</button></li>
</ul>
<button id="neuKnopf">Aufgabe hinzufügen</button>

<script>
  const liste = document.querySelector('#aufgabenListe');
  const neuKnopf = document.querySelector('#neuKnopf');
  let nummer = 2;

  neuKnopf.addEventListener('click', () => {
    nummer = nummer + 1;
    const eintrag = document.createElement('li');
    eintrag.textContent = 'Neue Aufgabe ' + nummer + ' ';
    const loeschKnopf = document.createElement('button');
    loeschKnopf.className = 'loeschen';
    loeschKnopf.textContent = 'Löschen';
    eintrag.appendChild(loeschKnopf);
    liste.appendChild(eintrag);
  });

  liste.addEventListener('click', (event) => {
    const loeschKnopf = event.target.closest('.loeschen');
    if (loeschKnopf === null) return;
    const eintrag = loeschKnopf.closest('li');
    console.log('Gelöscht: ' + eintrag.firstChild.textContent.trim());
    eintrag.remove();
  });
</script>
```

Was macht `closest()`? `element.closest('.loeschen')` sucht vom Element aus **nach oben** das nächste Element, das zum Selektor passt (beginnend beim Element selbst). Findet es keines, liefert es `null`. Das ist wichtig, weil `event.target` auch ein Kindelement sein kann, zum Beispiel ein Symbol im Button. Mit `closest()` ist es egal, wo genau innerhalb des Buttons geklickt wurde. Klickt jemand neben einen Button auf die Liste, ist das Ergebnis `null` und der Handler beendet sich sofort mit `return`.

## Zusammenfassung und Ausblick

### Zusammenfassung

- Ein **Ereignis** ist ein Signal des Browsers (Klick, Tastendruck, Absenden …). Dein **Handler** ist die Funktion, die darauf reagiert.
- `element.addEventListener('click', funktion)` meldet einen Handler an. Übergib die Funktion **ohne Klammern**.
- `removeEventListener()` entfernt ihn wieder. Dafür brauchst du dieselbe, benannte Funktion.
- `onclick`-Eigenschaften halten nur einen Handler, Inline-Attribute vermischen HTML mit JavaScript. Verwende stattdessen `addEventListener()`.
- Das **Ereignisobjekt** liefert `type`, `target`, `currentTarget` und bei Tasten `key`.
- `event.preventDefault()` verhindert das Standardverhalten, zum Beispiel bei `submit` und bei Links.
- Ereignisse **blubbern** nach oben. Mit **Delegation** und `closest()` genügt ein Handler für viele Elemente, auch für später hinzugefügte.

### Ausblick

Bisher passiert alles sofort oder auf Klick. Oft muss ein Programm aber auf etwas **warten**, etwa auf Daten vom Server. In der nächsten Einheit über **asynchrones JavaScript** lernst du, wie dein Code warten kann, ohne die ganze Seite einzufrieren.
