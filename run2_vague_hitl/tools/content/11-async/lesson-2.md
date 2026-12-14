# async und await: Promises leicht gemacht

**Rückblick:** Mit Promises kannst du asynchrone Schritte hintereinanderschalten. Das ist besser als verschachtelte Callbacks, aber noch immer eine eigene Schreibweise mit `then` und `catch`. Moderne JavaScript-Programme verwenden meist `async` und `await`. Sie lassen asynchronen Code fast so aussehen wie normalen, nacheinander ablaufenden Code. Unter der Haube arbeiten sie aber weiterhin mit **Promises**.

## `async` und `await`

- **`async`** vor einer Funktion macht daraus eine **asynchrone Funktion**.
- **`await`** vor einem Promise sagt: „Warte hier, bis das Promise fertig ist, und gib mir das Ergebnis.“ `await` darf nur innerhalb einer `async`-Funktion stehen.

Wir verwenden dieselbe Funktion `warte()` aus der letzten Lektion:

```js
function warte(ms) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`fertig nach ${ms} ms`), ms);
  });
}

async function ablauf() {
  console.log('Start');
  const erstes = await warte(200);
  console.log(erstes);
  const zweites = await warte(100);
  console.log(zweites);
  console.log('Ende');
}

ablauf();
console.log('Diese Zeile läuft sofort');
```

**So liest du den Code:**

1. `ablauf()` ist eine `async`-Funktion. Sie startet und gibt `Start` aus.
2. `await warte(200)` **pausiert nur diese Funktion**, bis das Promise erfüllt ist. Das Ergebnis (der Text) landet in `erstes`. Die restliche Seite bleibt währenddessen bedienbar.
3. Danach geht es weiter, genau in der Reihenfolge, in der die Zeilen stehen.
4. Die Zeile nach dem Aufruf `ablauf()` läuft **sofort**, weil `ablauf()` zurückkehrt, sobald es das erste Mal wartet.

**Ausgabe:** `Start`, `Diese Zeile läuft sofort`, dann `fertig nach 200 ms`, `fertig nach 100 ms` und `Ende`.

Vergleiche das mit der `then`-Kette aus der letzten Lektion: Der Ablauf liest sich jetzt wie eine normale Abfolge von Schritten.

## Rückgabewert einer async-Funktion

Eine `async`-Funktion liefert **immer ein Promise** zurück, auch wenn du einfach einen Wert mit `return` zurückgibst. Der Wert wird automatisch in ein Promise „verpackt“.

```js
async function gibZahl() {
  return 42;
}

const ergebnis = gibZahl();
console.log(ergebnis instanceof Promise);

gibZahl().then((zahl) => console.log(zahl));
```

**So liest du den Code:** `gibZahl()` liefert nicht direkt `42`, sondern ein Promise, das mit 42 erfüllt wird. Um an den Wert zu kommen, brauchst du `.then()` oder `await`.

**Ausgabe:** `true` und `42`.

## Fehlerbehandlung mit `try … catch`

Bei `async`/`await` fängst du Fehler mit `try … catch` ab, wie bei normalem Code. Wird ein awaited Promise **abgelehnt**, springt das Programm in den `catch`-Block.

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

async function speichereUndMelde(titel) {
  try {
    const text = await speichern(titel);
    console.log(text);
  } catch (fehler) {
    console.log(`Fehler: ${fehler.message}`);
  }
}

speichereUndMelde('Mathe');
speichereUndMelde('');
```

**So liest du den Code:**

1. Im `try`-Block steht der Code, der fehlschlagen kann.
2. Wird `speichern` abgelehnt, springt JavaScript sofort in den `catch`-Block. Der Fehler steckt im Parameter `fehler`.
3. `fehler.message` ist die Fehlermeldung, die wir mit `new Error('…')` mitgegeben haben.

**Ausgabe:** `Gespeichert: Mathe` und `Fehler: Titel fehlt`.

## Typische Fehler

> **`await` außerhalb einer async-Funktion:** Das führt zu einem Syntaxfehler. Schreibe `async function …` oder verwende `.then()`.

> **`await` vergessen:** Ohne `await` bekommst du statt des Ergebnisses das Promise selbst, in der Ausgabe als `Promise { <pending> }` erkennbar.

> **Fehler nicht abgefangen:** Ohne `try…catch` (oder `.catch()` beim Aufruf) bleibt ein abgelehntes Promise unbehandelt, der Fehler erscheint nur in der Konsole.

> **Nacheinander warten, obwohl es gleichzeitig gehen würde:** Zwei voneinander unabhängige Vorgänge hintereinander mit `await` zu starten dauert doppelt so lang. Fortgeschrittene starten sie gleichzeitig (z. B. mit `Promise.all`), das ist aber noch nicht Thema dieses Kurses.

## Begriffe in Kürze

- **`async`** – macht eine Funktion asynchron; sie liefert stets ein Promise.
- **`await`** – wartet auf ein Promise und liefert dessen Ergebnis.
- **`try … catch`** – fängt Fehler ab.
- **Error-Objekt** – Fehlerobjekt mit `message` (z. B. von `new Error('…')`).

## Ausblick

Mit `async` und `await` bist du gerüstet, Daten aus dem Netz zu holen. Genau darum geht es in der nächsten Einheit: `fetch()`.
