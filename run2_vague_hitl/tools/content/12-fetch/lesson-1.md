# Daten aus dem Netz laden mit fetch()

**Rückblick:** Du kennst jetzt Promises und `async`/`await`. Damit kann der Tracker Dinge tun, die Zeit brauchen, ohne einzufrieren. Der wichtigste Anwendungsfall im Web ist, **Daten über das Netzwerk** zu laden oder zu senden. Der Tracker soll seine Aufgaben von einem Server holen können, etwa um sie auf mehreren Geräten zu synchronisieren.

## Was ist fetch()?

Die Funktion **`fetch()`** schickt eine Anfrage (englisch *request*) an eine Internetadresse und liefert ein **Promise** auf die Antwort (*response*). Weil Netzwerkzugriffe dauern können, ist `fetch()` immer asynchron. Du nutzt es deshalb mit `await`.

```javascript
async function ladeAufgaben() {
  const antwort = await fetch('https://example.org/api/aufgaben');

  if (!antwort.ok) {
    throw new Error(`Serverfehler: ${antwort.status}`);
  }

  const aufgaben = await antwort.json();
  return aufgaben;
}
```

**So liest du den Code:**

1. `fetch(url)` sendet die Anfrage. Das erste `await` wartet, bis die **Antwort beginnt** (die Kopfdaten sind da). Das Ergebnis ist ein **Response-Objekt**.
2. `antwort.ok` ist `true`, wenn der Server erfolgreich geantwortet hat (Statuscode 200 bis 299). `antwort.status` ist der Statuscode als Zahl.
3. Der Inhalt (der **Body**) der Antwort muss noch gelesen werden, und das dauert ebenfalls. `antwort.json()` liest ihn und wandelt ihn aus dem Textformat JSON in ein JavaScript-Objekt um (mehr dazu in der nächsten Einheit). Auch dafür brauchst du `await`.
4. Die Funktion gibt die Aufgaben zurück. Wie jede `async`-Funktion liefert sie also ein Promise.

## Wichtig: `fetch` lehnt bei Fehlerstatus nicht ab

Das Promise von `fetch()` wird **nur** abgelehnt, wenn die Anfrage gar nicht durchkam (z. B. keine Internetverbindung). Bei Antworten wie **404** („nicht gefunden“) oder **500** („Serverfehler“) wird es **erfüllt**, und du musst selbst mit `antwort.ok` prüfen, ob alles geklappt hat. Wer das vergisst, versucht, Fehlerseiten als Daten zu verarbeiten.

## Verschiedene Arten von Inhalten

Je nachdem, was der Server liefert, liest du den Body anders:

- `antwort.text()` – als normaler **Text** (z. B. HTML oder Klartext).
- `antwort.json()` – als **JSON** in ein Objekt oder Array umgewandelt.
- `antwort.blob()` – als **Binärdaten**, z. B. ein Bild.

## Ausprobieren ohne Internet

Damit du den Ablauf direkt ausprobieren kannst, ersetzen wir im folgenden Beispiel `fetch` durch eine **Testversion**, die eine Serverantwort nachahmt. Die Funktion `ladeAufgaben` bekommt die Abruf-Funktion als Parameter. Beim echten Einsatz würdest du sie einfach als `fetch` übergeben.

```js
const simuliertesFetch = async () => ({
  ok: true,
  status: 200,
  json: async () => [
    { titel: 'Variablen verstehen', erledigt: true },
    { titel: 'Schleifen üben', erledigt: false },
  ],
});

const simulierter404 = async () => ({ ok: false, status: 404 });

async function ladeAufgaben(abruf) {
  const antwort = await abruf('/api/aufgaben');
  if (!antwort.ok) {
    throw new Error(`Serverfehler: ${antwort.status}`);
  }
  return await antwort.json();
}

async function start() {
  const aufgaben = await ladeAufgaben(simuliertesFetch);
  console.log(`${aufgaben.length} Aufgaben geladen`);
  console.log(aufgaben[0].titel);

  try {
    await ladeAufgaben(simulierter404);
  } catch (fehler) {
    console.log(fehler.message);
  }
}

start();
```

**So liest du den Code:**

1. `simuliertesFetch` ist eine Funktion, die (wie `fetch`) ein Promise auf ein Objekt mit `ok`, `status` und `json()` liefert.
2. `ladeAufgaben` prüft `ok`, wirft bei Fehlern selbst einen Fehler und liest sonst den JSON-Inhalt.
3. In `start()` laden wir zuerst erfolgreich, danach simulieren wir einen 404-Fehler, den wir mit `try … catch` abfangen.

**Ausgabe:** `2 Aufgaben geladen`, `Variablen verstehen`, `Serverfehler: 404`.

## Typische Fehler

> **`await` vergessen:** `const antwort = fetch(url)` liefert ein Promise statt der Antwort. `antwort.json()` schlägt dann fehl.

> **Nur ein `await` bei JSON:** `const daten = (await fetch(url)).json()` liefert ein Promise. Du brauchst `await` auch vor `json()`.

> **`ok` nicht prüfen:** Bei Status 404 oder 500 läuft der Code sonst weiter und verarbeitet die Fehlerseite wie Daten.

> **Keine Fehlerbehandlung:** Netzwerkfehler gehören zum Alltag. Umgib `fetch` immer mit `try … catch`.

> **Falsche Adresse oder blockierte Anfrage:** Browser erlauben Anfragen an fremde Server nur, wenn diese es erlauben (CORS). Dann meldet die Konsole einen entsprechenden Fehler.

## Begriffe in Kürze

- **`fetch()`** – schickt eine Netzwerkanfrage und liefert ein Promise auf die Antwort.
- **Response** – das Antwortobjekt, mit `ok`, `status` und Lesefunktionen wie `json()`.
- **Statuscode** – Zahl, die das Ergebnis beschreibt (200 = OK, 404 = nicht gefunden, 500 = Serverfehler).
- **Body** – der Inhalt einer Antwort.
