# Asynchron programmieren: Callbacks und Promises

**Rückblick:** Der Tracker reagiert jetzt auf Klicks (6.10). Seine Daten gehen aber verloren, wenn du die Seite neu lädst. Um sie zu speichern oder aus dem Internet zu laden, brauchst du Vorgänge, die **Zeit** kosten. Diese Einheit erklärt, wie JavaScript damit umgeht, ohne dass die Seite einfriert.

## Synchron: eins nach dem anderen

Bisher lief jedes Programm **synchron**: Jede Anweisung wartet, bis die vorherige fertig ist. Das ist einfach zu verstehen, hat aber ein Problem. Dauert eine Anweisung lange (z. B. Daten aus dem Internet laden), steht **alles still**: Die Seite reagiert nicht mehr auf Klicks, bis der Vorgang fertig ist.

## Asynchron: nicht warten, weitermachen

Bei **asynchronem** Code startest du einen langen Vorgang und läufst **sofort weiter**. Sobald der Vorgang fertig ist, wird ein vorher festgelegter Code ausgeführt. Die Seite bleibt bedienbar.

Ein einfaches Beispiel ist `setTimeout()`. Es führt eine Funktion erst nach einer Wartezeit (in Millisekunden) aus. Klicke auf „Ausführen“ und achte auf die **Reihenfolge**:

```js
console.log('1: Start');

setTimeout(() => {
  console.log('3: nach einer Sekunde');
}, 1000);

console.log('2: Ende des Programms');
```

**So liest du den Code:**

1. Die erste Zeile gibt `1: Start` aus.
2. `setTimeout` merkt sich die Funktion und startet einen Timer. Das Programm **wartet nicht**.
3. Die letzte Zeile gibt sofort `2: Ende des Programms` aus.
4. Nach einer Sekunde ruft der Browser die gemerkte Funktion auf: `3: nach einer Sekunde`.

**Ausgabe:** in der Reihenfolge 1, 2, 3, **nicht** in der Reihenfolge, in der die Zeilen im Code stehen.

Auch Events (6.10) sind asynchron: Dein Klick-Handler läuft nicht beim Registrieren, sondern irgendwann später, wenn jemand klickt.

## Callbacks

Früher gab es für asynchronen Code nur **Callbacks**: Man übergibt eine Funktion, die nach dem Ende des Vorgangs aufgerufen wird (wie bei `setTimeout` oben). Das funktioniert, wird aber unübersichtlich, wenn mehrere Schritte nacheinander folgen sollen:

```js
setTimeout(() => {
  console.log('Aufgabe gespeichert');
  setTimeout(() => {
    console.log('Liste neu geladen');
    setTimeout(() => {
      console.log('Anzeige aktualisiert');
    }, 100);
  }, 100);
}, 100);
```

Jeder weitere Schritt schachtelt sich tiefer. Man spricht abwertend von einer „Pyramide des Grauens“ (*callback hell*). Fehlerbehandlung wird dabei besonders mühsam.

## Promises

Ein **Promise** („Versprechen“) ist ein Objekt, das das **künftige Ergebnis** eines asynchronen Vorgangs darstellt. Es hat drei Zustände:

- **pending** (ausstehend): noch nicht fertig.
- **fulfilled** (erfüllt): erfolgreich abgeschlossen, mit einem Ergebnis.
- **rejected** (abgelehnt): fehlgeschlagen, mit einem Fehler.

So erzeugst du ein Promise, das nach einer Wartezeit einen Text liefert:

```js
function warte(ms) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`fertig nach ${ms} ms`);
    }, ms);
  });
}

warte(300).then((ergebnis) => {
  console.log(ergebnis);
});
```

**So liest du den Code:**

1. `new Promise((resolve) => { … })` – du übergibst eine Funktion, die zwei Hilfsfunktionen bekommt. Wir brauchen hier nur `resolve`.
2. Wenn der Timer abläuft, ruft der Code `resolve(…)` auf. Das markiert das Promise als **erfüllt** und legt das Ergebnis fest.
3. `warte(300)` liefert **sofort** das Promise zurück. Mit `.then(…)` hinterlegst du eine Funktion, die ausgeführt wird, sobald das Promise erfüllt ist.

**Ausgabe:** nach etwa 0,3 Sekunden `fertig nach 300 ms`.

## Promises verketten

`.then()` liefert selbst wieder ein Promise. So lassen sich Schritte **nacheinander** statt verschachtelt schreiben:

```js
function warte(ms) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`fertig nach ${ms} ms`);
    }, ms);
  });
}

warte(200)
  .then((ergebnis) => {
    console.log(ergebnis);
    return warte(100);
  })
  .then((ergebnis) => {
    console.log(ergebnis);
    console.log('Alles erledigt');
  });
```

**So liest du den Code:** Der erste `then`-Block gibt sein Ergebnis aus und gibt **ein weiteres Promise zurück** (`warte(100)`). Der nächste `then`-Block startet erst, wenn dieses fertig ist. So entsteht eine flache Kette statt einer Pyramide.

**Ausgabe:** `fertig nach 200 ms`, `fertig nach 100 ms`, `Alles erledigt`.

## Fehler abfangen: `catch()`

Schlägt ein Vorgang fehl, **lehnt** das Promise ab (`reject`). Mit `.catch()` reagierst du darauf:

```js
function speichern(titel) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (titel === '') {
        reject(new Error('Titel fehlt'));
      } else {
        resolve(`Gespeichert: ${titel}`);
      }
    }, 100);
  });
}

speichern('Mathe')
  .then((text) => console.log(text))
  .catch((fehler) => console.log(`Fehler: ${fehler.message}`));

speichern('')
  .then((text) => console.log(text))
  .catch((fehler) => console.log(`Fehler: ${fehler.message}`));
```

**So liest du den Code:** `reject(new Error(…))` markiert das Promise als abgelehnt. Dann wird das `then` übersprungen, und `catch` bekommt den Fehler. Eine einzige `catch`-Stelle am Ende der Kette fängt Fehler aus **allen** Schritten davor ab.

**Ausgabe:** `Gespeichert: Mathe` und `Fehler: Titel fehlt`.

## Typische Fehler

> **Annehmen, dass Code der Reihe nach läuft:** Nach `setTimeout(…)` oder `.then(…)` ist das Ergebnis noch **nicht** da. Verwende es nur **innerhalb** der Callback- bzw. `then`-Funktion.

> **`return` in der Kette vergessen:** Wer in `.then()` ein Promise startet, aber nicht zurückgibt, wartet der nächste Schritt nicht darauf.

> **Kein `catch`:** Ohne Fehlerbehandlung verschwindet ein Fehler leicht. Setze am Ende jeder Promise-Kette ein `.catch()`.

> **`resolve` und `reject` doppelt aufrufen:** Nur der erste Aufruf zählt.

## Begriffe in Kürze

- **Synchron / asynchron** – nacheinander und wartend / startend und später fortsetzend.
- **Callback** – Funktion, die nach Abschluss aufgerufen wird.
- **Promise** – Objekt für ein künftiges Ergebnis (pending, fulfilled, rejected).
- **`then()` / `catch()`** – reagieren auf Erfolg bzw. Fehler eines Promise.
- **Verkettung** – mehrere `then`-Schritte nacheinander.
