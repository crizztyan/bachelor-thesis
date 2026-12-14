# Inhalte erzeugen, einfügen und entfernen

**Rückblick:** Du kannst Elemente im DOM finden. Jetzt veränderst du sie: Du änderst Texte, legst neue Aufgaben als Listeneinträge an und löschst alte.

## Text ändern

Jedes Element hat die Eigenschaft `textContent`. Sie enthält den Text des Elements und lässt sich lesen und überschreiben.

```javascript
const status = document.querySelector('#status');
console.log(status.textContent);

status.textContent = '1 von 3 Aufgaben erledigt';
```

**So liest du den Code:** Zuerst wird der aktuelle Text („0 von 3 Aufgaben erledigt“) ausgegeben. Durch die Zuweisung ändert sich der Text **sofort auf der Seite**.

## Neue Elemente erzeugen und einfügen

Ein neues Element entsteht in zwei Schritten: **Erzeugen** (es existiert dann nur im Speicher) und **Einfügen** in den DOM-Baum (erst dann ist es sichtbar).

```javascript
const liste = document.querySelector('#aufgabenliste');

const neuerEintrag = document.createElement('li');
neuerEintrag.textContent = 'DOM lernen';
liste.appendChild(neuerEintrag);
```

**So liest du den Code:**

1. `document.createElement('li')` erzeugt ein neues `<li>`-Element. Es hängt noch nirgends.
2. Mit `textContent` bekommt es seinen Text.
3. `liste.appendChild(neuerEintrag)` hängt es als **letztes Kind** an die Liste an. Erst jetzt erscheint es auf der Seite.

Alternativ geht es auch mit `innerHTML`. Das ist ein Text mit HTML-Code, den der Browser sofort in Elemente umwandelt:

```javascript
liste.innerHTML = '<li>Erste Aufgabe</li><li>Zweite Aufgabe</li>';
```

Das ist kurz, aber **riskant**, wenn der Text von Nutzern stammt. Schreibt jemand HTML oder sogar Skriptcode in das Eingabefeld, würde `innerHTML` ihn ausführen. Das nennt man *Cross-Site-Scripting* (XSS) und ist eine der häufigsten Sicherheitslücken. Verwende für Nutzereingaben deshalb `textContent` und `createElement`.

## Elemente entfernen

```javascript
const ersterEintrag = liste.firstElementChild;
liste.removeChild(ersterEintrag);
```

**So liest du den Code:** `firstElementChild` ist das erste Kind der Liste. `removeChild(…)` entfernt es aus dem DOM, es verschwindet von der Seite. Man ruft die Methode auf dem **Elternelement** auf und übergibt das Kind.

## Attribute setzen

Auch HTML-Attribute (z. B. `id`, `title`, `data-…`) lassen sich verändern:

```javascript
neuerEintrag.setAttribute('data-prioritaet', 'hoch');
neuerEintrag.setAttribute('title', 'Wichtige Aufgabe');
console.log(neuerEintrag.getAttribute('data-prioritaet'));
```

**So liest du den Code:** `setAttribute(name, wert)` setzt ein Attribut, `getAttribute(name)` liest es. Attribute der Form `data-…` sind für eigene Zusatzinformationen gedacht.

**Ausgabe:** `hoch`.

## Typische Fehler

> **Element erzeugt, aber nicht eingefügt:** Ohne `appendChild` bleibt das Element unsichtbar.

> **Das Element nur einmal einfügen können:** Ein Element kann nur an **einer** Stelle stehen. Fügst du dasselbe Element erneut ein, wird es **verschoben**, nicht kopiert. Erzeuge für jeden Eintrag ein neues Element.

> **`removeChild` auf dem falschen Objekt:** Es heißt `liste.removeChild(eintrag)`, nicht `eintrag.removeChild(liste)`.

> **`innerHTML` mit Nutzereingaben:** Das öffnet Sicherheitslücken. Verwende `textContent`.

## Begriffe in Kürze

- **`textContent`** – Text eines Elements lesen oder setzen.
- **`createElement()`** – erzeugt ein neues Element im Speicher.
- **`appendChild()`** – hängt ein Element als letztes Kind an.
- **`removeChild()`** – entfernt ein Kind-Element.
- **`setAttribute()`** – setzt ein HTML-Attribut.
- **`innerHTML`** – Inhalt als HTML-Text; Vorsicht bei Nutzereingaben.
