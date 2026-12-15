---
slug: asynchron
position: 11
title: Asynchron – Warten, ohne zu blockieren
summary: Was asynchroner Code ist, wie Callbacks, Promises und async/await funktionieren und wie du Fehler beim Warten behandelst.
minutes: 40
mdn: https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS
goals:
  - Du kannst erklären, was synchroner und asynchroner Code ist und warum Warten den Browser nicht blockieren darf.
  - Du kennst Callbacks wie setTimeout() und Ereignisse als klassische Mittel der Asynchronität.
  - Du kannst async-Funktionen schreiben und mit await auf Ergebnisse warten.
  - Du weißt, dass eine async-Funktion immer ein Promise zurückgibt, und behandelst Fehler mit try ... catch.
  - Du verstehst, dass Promises hinter async/await stecken, und kannst then(), catch() und finally() verwenden.
---

## Wo stehen wir? Synchron und asynchron

In der letzten Einheit hast du **Ereignisse** kennengelernt. Dein Code hat dort nicht sofort etwas getan, sondern auf einen Klick **gewartet** und erst dann reagiert. Das ist schon ein erstes Beispiel für **asynchrone** Programmierung. In dieser Einheit schauen wir uns das Prinzip genauer an. Du brauchst es als Nächstes, um **Daten von einem Server zu laden**: Das dauert eine Weile, und die Seite soll in dieser Zeit nicht einfrieren.

### Synchron: eines nach dem anderen

Bisher lief dein Code **synchron** (*synchronous*): Der Browser führt die Zeilen von oben nach unten aus. Jede Zeile wartet, bis die vorherige fertig ist. Das ist wie ein Café mit nur einer Person: Sie nimmt die Bestellung auf, bereitet den Kaffee zu und **steht dabei die ganze Zeit an der Maschine**. Erst wenn der Kaffee fertig ist, ist der nächste Kunde dran.

Das ist bei schnellen Berechnungen unproblematisch. Wenn aber eine Aufgabe lange dauert, etwa das Laden von Daten über das Internet, würde die ganze Seite stehen bleiben: Kein Klick, kein Scrollen, nichts würde reagieren.

### Asynchron: anstoßen und weitermachen

Beim **asynchronen** Vorgehen (*asynchronous*) wird die lange Aufgabe nur **angestoßen**. Das Programm macht sofort weiter, und sobald das Ergebnis da ist, wird der Code dafür ausgeführt. Im Café: Die Person startet die Maschine, nimmt in der Zwischenzeit die nächste Bestellung auf und serviert den Kaffee, wenn er fertig ist.

Das folgende Beispiel simuliert das Laden der Aufgaben mit `setTimeout()`. Achte auf die Reihenfolge der Nummern in der Ausgabe:

```js run
console.log('1: Aufgaben werden geladen …');

setTimeout(() => {
  console.log('3: Die Aufgaben sind da!');
}, 1000);

console.log('2: Das Programm macht schon weiter.');
```

```text
1: Aufgaben werden geladen …
2: Das Programm macht schon weiter.
3: Die Aufgaben sind da!
```

Obwohl der Code mit „3“ im Quelltext vor „2“ steht, erscheint er zuletzt. Er wird erst nach einer Sekunde ausgeführt, und das Programm wartet nicht auf ihn. Probiere aus: Ändere die Wartezeit auf `0`. Die Reihenfolge bleibt gleich! Auch bei 0 Millisekunden läuft der Callback erst, wenn der restliche Code fertig ist.

## Callbacks und Ereignisse

Die klassische Lösung für asynchronen Code sind **Callbacks**: Du übergibst eine Funktion, die später aufgerufen wird, wenn die Aufgabe fertig ist. Das Prinzip kennst du schon:

- `addEventListener('click', handler)` ruft `handler` auf, wenn geklickt wird.
- `setTimeout(funktion, ms)` ruft `funktion` einmal nach `ms` Millisekunden auf.
- `setInterval(funktion, ms)` ruft `funktion` **immer wieder** im Abstand von `ms` Millisekunden auf, bis du es mit `clearInterval()` beendest.

Das folgende Beispiel ist ein Countdown, der jede Sekunde herunterzählt:

```js run
let sekunden = 3;

const timer = setInterval(() => {
  console.log('Countdown: ' + sekunden);
  sekunden = sekunden - 1;

  if (sekunden === 0) {
    clearInterval(timer);
    console.log('Zeit abgelaufen!');
  }
}, 1000);
```

`setInterval()` gibt eine ID zurück, die du in `timer` speicherst. Damit beendest du den Timer wieder. Vergisst du das, läuft er endlos weiter.

### Wenn Callbacks sich verschachteln

Was, wenn ein Schritt vom vorherigen abhängt? Zuerst die Aufgaben laden, dann die Details zur ersten Aufgabe? Mit Callbacks musst du die Aufrufe ineinander schachteln:

```js run
function ladeAufgaben(callback) {
  setTimeout(() => callback(['Quiz bestehen', 'Einkaufen gehen']), 500);
}

function ladeDetails(titel, callback) {
  setTimeout(() => callback(titel + ' (fällig morgen)'), 500);
}

ladeAufgaben((aufgaben) => {
  console.log('Anzahl Aufgaben: ' + aufgaben.length);
  ladeDetails(aufgaben[0], (details) => {
    console.log('Details: ' + details);
  });
});
```

Schon bei zwei Schritten wandert der Code nach rechts. Bei fünf Schritten wird es unlesbar. Man nennt das scherzhaft *Callback Hell* („Callback-Hölle“). Auch Fehler sind mühsam zu behandeln. Deshalb hat JavaScript moderne Werkzeuge bekommen, die wir uns jetzt ansehen.

## async und await

Mit den Schlüsselwörtern `async` und `await` schreibst du asynchronen Code so, dass er **wie normaler, synchroner Code aussieht**. Dazu zwei Regeln:

- Eine Funktion mit `async` davor ist eine **async-Funktion**.
- In einer async-Funktion kannst du vor einen asynchronen Aufruf `await` schreiben. Dann **pausiert diese Funktion**, bis das Ergebnis da ist. Der Rest des Programms läuft währenddessen weiter.

Für das Beispiel brauchen wir eine kleine Hilfsfunktion `warte(ms)`. Sie gibt einen Platzhalter für „fertig nach `ms` Millisekunden“ zurück. Das ist ein **Promise** (dazu mehr im übernächsten Abschnitt). Für jetzt reicht es, dass du `await warte(500)` lesen kannst als „warte 500 Millisekunden“.

```js run
function warte(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function ladeAufgaben() {
  console.log('Lade Aufgaben …');
  await warte(500);
  console.log('Aufgaben geladen');
  return ['Quiz bestehen', 'Einkaufen gehen'];
}

async function start() {
  const aufgaben = await ladeAufgaben();
  console.log('Anzahl: ' + aufgaben.length);
}

start();
console.log('Diese Zeile läuft sofort.');
```

```text
Lade Aufgaben …
Diese Zeile läuft sofort.
Aufgaben geladen
Anzahl: 2
```

Was passiert Schritt für Schritt?

1. `start()` wird aufgerufen und ruft `ladeAufgaben()` auf. Dort erscheint „Lade Aufgaben …“.
2. Bei `await warte(500)` pausiert `ladeAufgaben()`. Die Kontrolle geht zurück an das restliche Programm.
3. Die Zeile „Diese Zeile läuft sofort.“ wird ausgegeben.
4. Nach 500 ms läuft `ladeAufgaben()` weiter und gibt die Liste zurück.
5. `start()` bekommt die Liste in `aufgaben` und gibt die Anzahl aus.

:::warn Typische Fehler
`await` darf nur **innerhalb einer async-Funktion** stehen. Vergisst du das `async` vor der Funktion, gibt es einen Syntaxfehler. Und vergisst du das `await` vor dem Aufruf, bekommst du statt des Ergebnisses nur den Platzhalter (das Promise).
:::

Probiere aus: Ändere die Wartezeit, füge einen dritten Schritt hinzu oder entferne in `start()` das Wort `await`. Was wird dann für `aufgaben.length` ausgegeben?

## Rückgabewert und Fehlerbehandlung

### Eine async-Funktion gibt immer ein Promise zurück

Was auch immer du in einer async-Funktion mit `return` zurückgibst: Von außen bekommst du **immer ein Promise** (*Versprechen*). Es steht für ein Ergebnis, das später fertig wird. Mit `await` holst du dir den eigentlichen Wert heraus.

```js run
async function zaehleAufgaben() {
  return 8;
}

async function haupt() {
  const ergebnis = zaehleAufgaben();
  console.log('Ohne await ein Promise: ' + (ergebnis instanceof Promise));

  const anzahl = await zaehleAufgaben();
  console.log('Mit await der Wert: ' + anzahl);
}

haupt();
```

```text
Ohne await ein Promise: true
Mit await der Wert: 8
```

### Fehler abfangen mit try ... catch

Beim Laden kann etwas schiefgehen: Die Aufgabe existiert nicht, der Server antwortet nicht. In einer async-Funktion behandelst du Fehler mit `try ... catch`, wie du es von normalem Code kennst. Alles im `try`-Block wird versucht. Tritt ein Fehler auf, springt das Programm in den `catch`-Block.

```js run
function warte(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function ladeAufgabe(id) {
  await warte(300);
  if (id > 3) {
    throw new Error('Aufgabe ' + id + ' gibt es nicht');
  }
  return 'Aufgabe ' + id;
}

async function zeigeAufgabe(id) {
  try {
    const aufgabe = await ladeAufgabe(id);
    console.log('Geladen: ' + aufgabe);
  } catch (fehler) {
    console.log('Fehler: ' + fehler.message);
  }
}

async function haupt() {
  await zeigeAufgabe(2);
  await zeigeAufgabe(7);
}

haupt();
```

Mit `throw new Error(…)` löst du selbst einen Fehler aus. In einer async-Funktion wird der Fehler zu einem **abgelehnten Promise** (*rejected*). `await` wirft ihn dann wieder als Fehler, den `catch` abfängt. Ohne `try ... catch` bliebe der Fehler unbehandelt und die Funktion bricht ab. Im Beispiel läuft die Ausgabe weiter, weil der Fehler abgefangen wird.

## Promises: das Fundament

`async` und `await` sind eine bequeme Schreibweise für **Promises** (*Versprechen*). Ein Promise ist ein Objekt, das ein Ergebnis darstellt, das noch nicht da ist. Denke an den Piepser im Restaurant: Du bekommst ihn sofort, das Essen aber erst später. Ein Promise hat drei Zustände:

| Zustand | Bedeutung |
| --- | --- |
| *pending* (wartend) | Das Ergebnis ist noch nicht da |
| *fulfilled* (erfüllt) | Es hat geklappt, es gibt einen Wert |
| *rejected* (abgelehnt) | Es ist ein Fehler aufgetreten |

### Promises selbst erzeugen

Mit `new Promise()` baust du ein Promise. Du übergibst eine Funktion mit zwei Parametern: `resolve` meldet Erfolg (mit Wert), `reject` meldet einen Fehler. So ist auch `warte()` aufgebaut: Es ruft `resolve` nach der Wartezeit auf.

### then, catch und finally

Statt `await` kannst du die Methoden des Promises verwenden:

- `.then(funktion)` läuft, wenn das Promise erfüllt wurde. Die Funktion bekommt den Wert.
- `.catch(funktion)` läuft, wenn es abgelehnt wurde. Sie bekommt den Fehler.
- `.finally(funktion)` läuft **immer** am Ende, egal ob Erfolg oder Fehler.

`then()` liefert selbst wieder ein Promise. Du kannst die Aufrufe deshalb **verketten** (*chaining*): Der Rückgabewert einer `then`-Funktion wird zum Wert für die nächste.

```js run
function pruefeTitel(titel) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (titel.trim() === '') {
        reject(new Error('Der Titel fehlt'));
      } else {
        resolve(titel.trim());
      }
    }, 300);
  });
}

pruefeTitel('  Quiz bestehen  ')
  .then((titel) => {
    console.log('Titel ok: ' + titel);
    return titel.length;
  })
  .then((laenge) => {
    console.log('Länge: ' + laenge);
    return pruefeTitel('');
  })
  .then(() => console.log('Das wird nie ausgegeben'))
  .catch((fehler) => console.log('Fehler: ' + fehler.message))
  .finally(() => console.log('Prüfung beendet'));
```

```text
Titel ok: Quiz bestehen
Länge: 13
Fehler: Der Titel fehlt
Prüfung beendet
```

Der Fehler im dritten Schritt überspringt alle folgenden `then`-Schritte und landet im `catch`. `finally` läuft zum Schluss. Dieselbe Logik wie `try ... catch ... finally`.

### Mehrere Promises gleichzeitig: Promise.all

Sollen mehrere unabhängige Aufgaben laufen, startest du sie gemeinsam. `Promise.all()` bekommt ein Array von Promises und wartet, bis **alle** fertig sind. Du erhältst ein Array der Ergebnisse in derselben Reihenfolge. Schlägt eines fehl, wird das Gesamtergebnis abgelehnt.

```js run
function warte(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function ladeAufgabe(id) {
  await warte(400);
  return 'Aufgabe ' + id;
}

async function haupt() {
  const start = Date.now();
  const ergebnisse = await Promise.all([ladeAufgabe(1), ladeAufgabe(2), ladeAufgabe(3)]);
  const dauer = Date.now() - start;
  console.log(ergebnisse);
  console.log('Schneller als nacheinander (1200 ms): ' + (dauer < 1000));
}

haupt();
```

Die drei Wartezeiten laufen gleichzeitig, deshalb dauert alles nur etwa 400 statt 1200 Millisekunden.

## Zusammenfassung und Ausblick

### Zusammenfassung

- **Synchron** heißt: eine Zeile nach der anderen, jede wartet auf die vorherige. **Asynchron** heißt: Eine lange Aufgabe wird angestoßen, das Programm macht weiter, das Ergebnis kommt später.
- Klassisch geschieht das mit **Callbacks** (`setTimeout`, `setInterval`, Ereignis-Handler). Verschachtelte Callbacks werden schnell unübersichtlich.
- Eine **async-Funktion** gibt immer ein **Promise** zurück. Mit `await` (nur in async-Funktionen) wartest du auf das Ergebnis.
- Fehler behandelst du mit `try ... catch`.
- Ein **Promise** ist *pending*, *fulfilled* oder *rejected*. `then()`, `catch()` und `finally()` lassen sich verketten. `Promise.all()` wartet auf mehrere Promises gleichzeitig.

### Ausblick

Das wichtigste Anwendungsgebiet für all das ist das Laden von Daten über das Netzwerk. In der nächsten Einheit lernst du mit **`fetch()`** Aufgaben von einem Server zu laden, und dabei kommen `await`, `try ... catch` und Promises zum Einsatz.
