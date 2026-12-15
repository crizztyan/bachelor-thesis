---
slug: dom
position: 9
title: DOM – Webseiten mit JavaScript verändern
summary: Du lernst, wie der Browser eine Webseite als Baum von Objekten darstellt, wie du Elemente findest, erzeugst, einfügst, entfernst und gestaltest.
minutes: 45
mdn: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting
goals:
  - Du verstehst, was das DOM ist, und kennst die Objekte window, document und navigator.
  - Du kannst die Beziehungen zwischen Knoten im DOM-Baum benennen (Wurzel, Eltern, Kind, Geschwister, Nachfahre).
  - Du kannst Elemente mit querySelector(), querySelectorAll() und getElementById() finden.
  - Du kannst Elemente mit createElement() oder innerHTML erzeugen und mit appendChild() und remove() einfügen und entfernen.
  - Du kannst Attribute mit setAttribute() sowie Stile mit style und classList ändern.
---

## Was ist das DOM?

### Wo stehen wir?

In der letzten Einheit hast du Objekte kennengelernt: Sie bündeln Eigenschaften und Methoden. Jetzt wenden wir dieses Wissen im Browser an. Bisher hat dein JavaScript nur Text in der Konsole ausgegeben. Ab jetzt veränderst du die **Webseite selbst**. Dazu musst du wissen, wie der Browser die Seite intern darstellt. Dort kommen deine Objekte wieder vor.

### Vom HTML zum Objektbaum

Wenn der Browser eine HTML-Datei lädt, liest er sie nicht nur ein, um sie anzuzeigen. Er baut daraus im Speicher eine Struktur aus Objekten auf: das **DOM** (*Document Object Model*, „Dokument-Objekt-Modell“). Jedes Element wie `<p>` oder `<ul>` wird zu einem Objekt mit Eigenschaften und Methoden. Das DOM ist die Schnittstelle, über die JavaScript die Seite lesen und ändern kann. Ändert sich das DOM, aktualisiert der Browser sofort die Anzeige.

Das HTML in der Datei ist also nur die Vorlage. Dein JavaScript arbeitet mit dem DOM, nicht mit dem Text der HTML-Datei.

### Wichtige Objekte im Browser

Der Browser stellt JavaScript einige Objekte bereit, über die du auf ihn selbst zugreifen kannst:

| Objekt | Bedeutung | Beispiel |
| --- | --- | --- |
| `window` | Das Browserfenster bzw. der Tab. Es enthält alles andere und ist der globale Bereich. | `window.innerWidth` (Breite des Fensters) |
| `document` | Die geladene Webseite, also der Einstieg in das DOM. | `document.querySelector('p')` |
| `navigator` | Informationen über den Browser und das Gerät. | `navigator.language` (bevorzugte Sprache) |

Du brauchst `window.` meistens nicht auszuschreiben. `document` bedeutet dasselbe wie `window.document`.

```html run
<p id="info">Hier erscheinen Infos.</p>

<script>
  const info = document.querySelector('#info');
  info.textContent = 'Sprache deines Browsers: ' + navigator.language;

  console.log(typeof navigator.language);
  console.log(window.innerWidth > 0);
  console.log(window.document === document);
</script>
```

Erwartete Ausgabe in der Konsole:

```text
string
true
true
```

In diesen Beispielen steht das `<script>` unter dem HTML. Der Browser liest eine Seite von oben nach unten. So existiert der Absatz schon, wenn das Skript ihn sucht. (In echten Projekten bindest du Skripte mit `defer` ein, wie in der Einführung.) Probiere aus: Ersetze `navigator.language` durch `window.innerWidth`.

## Der DOM-Baum

Das DOM ist ein **Baum** (*tree*): Es gibt einen Anfang und von dort aus Verzweigungen. Jeder Punkt im Baum heißt **Knoten** (*node*). Die wichtigsten Arten sind Elementknoten (`<p>`, `<ul>`) und Textknoten (der Text darin).

```html
<html>
  <body>
    <ul id="liste">
      <li>Einkaufen</li>
      <li>Sport</li>
    </ul>
  </body>
</html>
```

### Verwandtschaftsbeziehungen

Die Knoten werden wie in einem Stammbaum beschrieben:

- **Wurzel** (*root*): Der oberste Knoten. Bei einer Webseite ist das `<html>`.
- **Elternknoten** (*parent*): Das Element direkt über einem Knoten. Das `<ul>` ist Elternteil der beiden `<li>`.
- **Kindknoten** (*child*): Elemente direkt darunter. Die beiden `<li>` sind Kinder des `<ul>`.
- **Geschwister** (*siblings*): Knoten mit demselben Elternteil. Die beiden `<li>` sind Geschwister.
- **Nachfahren** (*descendants*): Alle Knoten unterhalb, auch Enkel und tiefer. Das `<body>` hat die `<li>` als Nachfahren, aber sie sind nicht seine direkten Kinder.

Du kannst diese Beziehungen mit Eigenschaften abfragen:

```html run
<ul id="liste">
  <li>Einkaufen</li>
  <li id="zwei">Sport</li>
  <li>Lernen</li>
</ul>

<script>
  const liste = document.querySelector('#liste');
  const zwei = document.querySelector('#zwei');

  console.log(zwei.parentElement.id);
  console.log(liste.children.length);
  console.log(liste.firstElementChild.textContent);
  console.log(zwei.previousElementSibling.textContent);
  console.log(zwei.nextElementSibling.textContent);
  console.log(document.documentElement.tagName);
</script>
```

Erwartete Ausgabe:

```text
liste
3
Einkaufen
Einkaufen
Lernen
HTML
```

`parentElement` ist das Elternelement, `children` die Liste der Kindelemente, `firstElementChild` das erste Kind. `previousElementSibling` und `nextElementSibling` liefern die Geschwister davor und danach. `document.documentElement` ist die Wurzel `<html>`.

## Elemente finden

Bevor du etwas an einem Element ändern kannst, brauchst du einen **Verweis** (*reference*) darauf. Er wird in einer Variablen gespeichert, sodass du das Element danach wie ein Objekt benutzt. Dafür gibt es drei häufige Methoden von `document`:

| Methode | Ergebnis |
| --- | --- |
| `document.querySelector('selektor')` | Das **erste** passende Element, oder `null`, falls keines passt. |
| `document.querySelectorAll('selektor')` | **Alle** passenden Elemente als Liste (`NodeList`), eventuell leer. |
| `document.getElementById('id')` | Das Element mit dieser ID, oder `null`. Schreibe die ID **ohne** `#`. |

Als Selektor kannst du dieselben Schreibweisen wie in CSS verwenden: `'p'` für alle Absätze, `'.aufgabe'` für die Klasse `aufgabe`, `'#titel'` für das Element mit der ID `titel`, `'li.erledigt'` für `<li>` mit der Klasse `erledigt`.

```html run
<h1 id="titel">Meine Aufgaben</h1>
<ul>
  <li class="aufgabe">Einkaufen</li>
  <li class="aufgabe erledigt">Sport</li>
  <li class="aufgabe">Lernen</li>
</ul>

<script>
  console.log(document.getElementById('titel').textContent);
  console.log(document.querySelector('.aufgabe').textContent);

  const alle = document.querySelectorAll('.aufgabe');
  console.log(alle.length);
  alle.forEach((eintrag) => console.log(eintrag.textContent));

  console.log(document.querySelector('.gibtEsNicht'));
  console.log(document.querySelectorAll('li.erledigt').length);
</script>
```

Erwartete Ausgabe:

```text
Meine Aufgaben
Einkaufen
3
Einkaufen
Sport
Lernen
null
1
```

Beachte: `querySelector('.aufgabe')` liefert nur das **erste** Element. Für alle brauchst du `querySelectorAll()`. Die Liste kannst du mit `forEach()` durchlaufen, so wie ein Array.

:::warn Gefunden? Prüfe auf null
Findet `querySelector()` nichts, ist das Ergebnis `null`. Greifst du darauf zu (`null.textContent`), gibt es einen `TypeError`. Häufige Ursachen sind Tippfehler im Selektor oder ein Skript, das vor dem Element ausgeführt wird.
:::

## Inhalte ändern und Elemente erzeugen

### Text ändern mit textContent

Die Eigenschaft `textContent` liest oder setzt den **Text** eines Elements. Sie ist die sicherste Wahl, weil der Text immer als reiner Text behandelt wird.

### HTML setzen mit innerHTML

`innerHTML` liest oder setzt den Inhalt eines Elements **als HTML-Text**. Enthält der Text Tags, baut der Browser daraus Elemente.

```html run
<p id="a">Alt</p>
<p id="b">Alt</p>

<script>
  const eingabe = '<strong>Fett?</strong>';
  document.querySelector('#a').textContent = eingabe;
  document.querySelector('#b').innerHTML = eingabe;

  console.log(document.querySelector('#a').textContent);
  console.log(document.querySelector('#b').textContent);
</script>
```

Erwartete Ausgabe:

```text
<strong>Fett?</strong>
Fett?
```

Der erste Absatz zeigt die Zeichen `<strong>` als Text. Der zweite wandelt sie in ein echtes `<strong>`-Element um, deshalb erscheint nur „Fett?“ in Fettschrift.

:::warn innerHTML und fremde Eingaben
Setze **niemals** Text, den Benutzer eingeben oder der von außen kommt, mit `innerHTML` ein. Ein Angreifer könnte HTML oder Skripte einschleusen. Das nennt man *Cross-Site-Scripting* (XSS). Für normalen Text nimmst du `textContent`.
:::

### Neue Elemente mit createElement()

Sauberer ist es, Elemente einzeln zu bauen. `document.createElement('li')` erzeugt ein neues `<li>`. Es ist aber zuerst nur ein Objekt im Speicher und noch nicht auf der Seite sichtbar. Du füllst es mit `textContent` und fügst es danach in den Baum ein.

## Elemente einfügen und entfernen

Mit `elternteil.appendChild(kind)` hängst du ein Element als **letztes Kind** an. Damit erscheint es auf der Seite. Zum Entfernen gibt es zwei Möglichkeiten: `elternteil.removeChild(kind)` und die kürzere Variante `element.remove()`.

```html run
<ul id="liste">
  <li>Einkaufen</li>
  <li>Sport</li>
</ul>

<script>
  const liste = document.querySelector('#liste');

  const neu = document.createElement('li');
  neu.textContent = 'Lernen';
  liste.appendChild(neu);
  console.log(liste.children.length);

  const erstes = liste.firstElementChild;
  liste.removeChild(erstes);
  console.log(liste.children.length);

  neu.remove();
  console.log(liste.children.length);
</script>
```

Erwartete Ausgabe:

```text
3
2
1
```

Schritt für Schritt:

1. `createElement('li')` erzeugt das Element, `textContent` setzt den Text.
2. `appendChild(neu)` fügt es am Ende der Liste ein. Jetzt gibt es drei Einträge.
3. `removeChild(erstes)` entfernt „Einkaufen“ aus der Liste. Du brauchst dafür das Elternelement und das Kind.
4. `neu.remove()` entfernt das Element direkt. Nur „Sport“ bleibt übrig.

Probiere aus: Füge noch zwei weitere Aufgaben hinzu. Ändere die Reihenfolge von Erzeugen und Einfügen. Was fällt dir auf?

## Attribute, Klassen und Stile

### Attribute

HTML-Elemente haben **Attribute** (*attributes*), zum Beispiel `href` bei Links oder `title` bei vielen Elementen. Mit `element.setAttribute('name', 'wert')` setzt oder ändert du ein Attribut, mit `getAttribute('name')` liest du es.

### Klassen mit classList

Am besten gestaltest du Elemente, indem du CSS-Klassen an- und abschaltest. Das Aussehen steht dann im CSS, und JavaScript schaltet nur um. Dafür gibt es `element.classList`:

- `add('klasse')` fügt eine Klasse hinzu.
- `remove('klasse')` entfernt sie.
- `toggle('klasse')` schaltet sie um: Ist sie da, wird sie entfernt, sonst hinzugefügt.
- `contains('klasse')` fragt ab, ob sie gesetzt ist (`true` oder `false`).

### Direkte Stile mit style

Mit `element.style.eigenschaft` setzt du einzelne CSS-Werte direkt. CSS-Namen mit Bindestrich schreibst du in **camelCase**: aus `background-color` wird `backgroundColor`.

```html run
<style>
  .erledigt { text-decoration: line-through; }
  .wichtig { font-weight: bold; }
</style>

<p id="aufgabe">Einkaufen gehen</p>
<a id="hilfe">Hilfe zu JavaScript</a>

<script>
  const aufgabe = document.querySelector('#aufgabe');
  aufgabe.classList.add('erledigt');
  aufgabe.classList.toggle('wichtig');
  aufgabe.style.backgroundColor = '#fff3cd';
  console.log(aufgabe.classList.contains('erledigt'));
  console.log(aufgabe.className);

  const hilfe = document.querySelector('#hilfe');
  hilfe.setAttribute('href', 'https://developer.mozilla.org/');
  hilfe.setAttribute('title', 'Öffnet die MDN-Seite');
  console.log(hilfe.getAttribute('href'));
</script>
```

Erwartete Ausgabe:

```text
true
erledigt wichtig
https://developer.mozilla.org/
```

:::tip Klassen sind meistens besser als style
Wenn sich viele Eigenschaften gemeinsam ändern, lege im CSS eine Klasse an und schalte sie mit `classList` um. Das hält Aussehen und Verhalten getrennt. Nimm `style` für einzelne Werte, die sich berechnen, zum Beispiel die Breite eines Fortschrittsbalkens.
:::

## Die Aufgabenliste auf der Seite

Jetzt setzen wir alles zusammen. Wir haben eine Liste von Aufgaben (ein Array von Objekten, wie in der letzten Einheit) und eine Funktion, die für jede Aufgabe ein `<li>` erzeugt und einfügt. Dazu kommt ein Statustext, der zählt, wie viele Aufgaben erledigt sind.

```html run
<style>
  body { font-family: sans-serif; }
  .erledigt { text-decoration: line-through; color: #555; }
</style>

<h2>Meine Aufgaben</h2>
<ul id="liste"></ul>
<p id="status"></p>

<script>
  const aufgaben = [
    { titel: 'Einkaufen', erledigt: true },
    { titel: 'Sport', erledigt: false },
    { titel: 'Lernen', erledigt: false },
  ];

  const liste = document.querySelector('#liste');

  function aufgabeAnzeigen(aufgabe) {
    const eintrag = document.createElement('li');
    eintrag.textContent = (aufgabe.erledigt ? '[x] ' : '[ ] ') + aufgabe.titel;
    if (aufgabe.erledigt) {
      eintrag.classList.add('erledigt');
    }
    liste.appendChild(eintrag);
  }

  aufgaben.forEach(aufgabeAnzeigen);

  const anzahl = aufgaben.filter((aufgabe) => aufgabe.erledigt).length;
  document.querySelector('#status').textContent =
    anzahl + ' von ' + aufgaben.length + ' erledigt';
</script>
```

Was passiert hier?

1. Die Liste `<ul id="liste">` ist zu Beginn leer.
2. `aufgaben.forEach(aufgabeAnzeigen)` übergibt die Funktion als **Callback**. Für jede Aufgabe wird ein `<li>` erzeugt, mit Text gefüllt, bei Bedarf mit der Klasse `erledigt` versehen und angehängt.
3. Der Status wird mit `filter()` berechnet und mit `textContent` angezeigt.
4. Der Erledigt-Status ist doppelt sichtbar: durch das Zeichen `[x]` und durch die durchgestrichene Schrift, nicht nur durch Formatierung.

Probiere aus: Füge eine vierte Aufgabe zum Array hinzu. Die Seite passt sich automatisch an, ohne dass du das HTML änderst. Das ist die Stärke des DOM.

## Zusammenfassung

- Das **DOM** ist die Darstellung der Seite als Baum von Objekten. Dein JavaScript liest und verändert das DOM, nicht die HTML-Datei.
- `window` ist das Fenster, `document` die Seite und der Einstieg ins DOM, `navigator` liefert Browserinformationen.
- Knoten stehen in Beziehung: **Wurzel**, **Eltern**, **Kinder**, **Geschwister**, **Nachfahren**.
- Elemente findest du mit `querySelector()` (erstes Element oder `null`), `querySelectorAll()` (alle) und `getElementById()`.
- `textContent` setzt reinen Text, `innerHTML` setzt HTML. Bei fremden Eingaben ist `innerHTML` gefährlich (XSS).
- `createElement()` erzeugt ein Element, `appendChild()` fügt es ein, `remove()` oder `removeChild()` entfernt es.
- `setAttribute()` setzt Attribute, `classList` schaltet Klassen, `style` setzt einzelne CSS-Werte.

### Ausblick

Bisher läuft dein Code einmal von oben nach unten ab. Echte Webseiten reagieren aber auf Benutzer. In der nächsten Einheit **Ereignisse** lernst du, auf Klicks, Tastendrücke und Formulareingaben zu reagieren. So kannst du Aufgaben per Button hinzufügen und per Klick abhaken oder löschen.
