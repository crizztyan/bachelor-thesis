---
slug: fetch
position: 12
title: fetch() – Daten vom Server laden
summary: Wie du mit fetch() Text, Daten und Bilder von einem Server holst, Statuscodes prüfst, mit GET, POST, PUT und DELETE arbeitest und was bei Single-Page-Apps zu beachten ist.
minutes: 45
mdn: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Network_requests
goals:
  - Du kannst mit fetch() Text, JSON-Daten und Bilder (Blobs) von einem Server laden.
  - Du verstehst die Grundbegriffe von HTTP und REST (Anfrage, Antwort, Methode, Statuscode, CRUD).
  - Du kannst mit den Methoden GET, POST, PUT und DELETE über fetch() arbeiten.
  - Du prüfst mit response.ok und response.status, ob eine Anfrage erfolgreich war, und behandelst Fehler.
  - Du kennst die Chancen und Stolpersteine von Single-Page-Apps (Barrierefreiheit, Browser-Verlauf).
---

## Wo stehen wir? fetch() holt Daten

In der letzten Einheit hast du gelernt, wie Code **warten** kann: mit Promises, `async` und `await`. Dieses Wissen setzen wir jetzt ein. Bisher standen die Aufgaben deiner Liste fest im Code. In einer echten App liegen Daten aber auf einem **Server**, und der Browser muss sie **über das Netzwerk anfordern**. Das dauert, ist also **asynchron**. Genau dafür gibt es die Funktion `fetch()` („holen“). Sie ist der Standardweg, um im Browser Netzwerkanfragen zu stellen.

:::info Der Übungsserver
Alle Beispiele in diesem Kurs laufen gegen einen **Übungsserver** (Adressen beginnen mit `/api/demo/`). Er braucht kein Internet, liefert Aufgaben und Personen als Beispieldaten und verändert beim Schreiben nichts dauerhaft. So kannst du gefahrlos experimentieren.
:::

### Dein erster fetch()-Aufruf

Mit `fetch('/api/demo/text')` fragst du den Server nach einem Text. Das Ergebnis ist ein Promise. Du holst es mit `await` ab:

```js run
async function ladeText() {
  const response = await fetch('/api/demo/text');
  const text = await response.text();
  console.log(text);
}

ladeText();
```

```text
Hallo aus dem Übungsserver! Das hier ist reiner Text.
```

Was passiert Schritt für Schritt?

1. `fetch(adresse)` sendet die Anfrage. Das Promise wird erfüllt, sobald die **Antwort** (*response*) beim Browser eintrifft. Das Ergebnis ist ein `Response`-Objekt.
2. Die eigentlichen Daten stecken im **Body** der Antwort. Sie werden erst mit `response.text()` ausgelesen. Das ist ein zweites Promise, deshalb gibt es ein zweites `await`.

Probiere aus: Ersetze `text()` durch `json()`. Warum gibt es einen Fehler? Der Text ist kein JSON. Du siehst: Du musst die Methode passend zum Inhalt wählen.

## Verschiedene Ressourcen laden

Je nachdem, was der Server liefert, rufst du eine andere Methode der Antwort auf:

| Methode | Ergebnis | Typischer Einsatz |
| --- | --- | --- |
| `response.text()` | Text (String) | Reintext, HTML |
| `response.json()` | JavaScript-Wert (Objekt oder Array) | Daten von einer API |
| `response.blob()` | `Blob` (Binärdaten) | Bilder, Audio, Dateien |

### JSON-Daten

Die meisten Server liefern Daten im Format **JSON**. Es sieht aus wie JavaScript-Objekte und -Arrays, ist aber eigentlich Text. `response.json()` wandelt ihn in einen echten JavaScript-Wert um. In der nächsten Einheit schauen wir uns JSON genauer an. Hier nutzen wir nur `response.json()`.

Hinter `?userId=1` steht ein **Abfrage-Parameter** (*query string*): Der Server liefert nur die Aufgaben der Person mit der Nummer 1.

```js run
async function ladeAufgaben() {
  const response = await fetch('/api/demo/todos?userId=1');
  const aufgaben = await response.json();

  console.log('Anzahl: ' + aufgaben.length);
  for (const aufgabe of aufgaben) {
    const status = aufgabe.done ? 'erledigt' : 'offen';
    console.log(aufgabe.id + ': ' + aufgabe.title + ' (' + status + ')');
  }
}

ladeAufgaben();
```

```text
Anzahl: 2
1: JavaScript-Lektion lesen (erledigt)
2: Quiz bestehen (offen)
```

Probiere aus: Lasse `?userId=1` weg. Dann bekommst du alle acht Aufgaben. Mit `/api/demo/users` bekommst du Personen.

### Bilder (Blobs)

Ein Bild ist kein Text. Mit `response.blob()` bekommst du die Rohdaten als **Blob** (*binary large object*). Ein Blob hat einen Medientyp (`type`) und eine Größe in Bytes (`size`):

```js run
async function ladeBild() {
  const response = await fetch('/api/demo/bild');
  const blob = await response.blob();
  console.log('Medientyp: ' + blob.type);
  console.log('Größe: ' + blob.size + ' Bytes');
}

ladeBild();
```

```text
Medientyp: image/svg+xml; charset=utf-8
Größe: 385 Bytes
```

Um das Bild auf der Seite anzuzeigen, machst du mit `URL.createObjectURL(blob)` eine Adresse daraus und trägst sie bei einem `<img>` als `src` ein:

```js
const bild = document.querySelector('#bild');
bild.src = URL.createObjectURL(blob);
```

:::info Warum nicht ausführbar?
Die Vorschau in diesem Kurs erlaubt aus Sicherheitsgründen keine Adressen, die mit `blob:` beginnen. Deshalb kannst du den letzten Schritt hier nicht ausprobieren. Auf einer normalen Seite funktioniert er.
:::

## HTTP und REST: wie Browser und Server sprechen

Hinter `fetch()` steckt das Protokoll **HTTP** (*Hypertext Transfer Protocol*). Es regelt, wie Browser (der **Client**) und Server miteinander reden. Das Prinzip: Der Client schickt eine **Anfrage** (*request*), der Server schickt eine **Antwort** (*response*).

- Eine **Anfrage** besteht aus der **Adresse** (URL), der **Methode** (was soll getan werden?), optionalen **Headern** (Zusatzinformationen) und optional einem **Body** (mitgeschickte Daten).
- Eine **Antwort** besteht aus einem **Statuscode**, Headern und meist einem Body.

### Methoden und CRUD

Viele Server folgen dem Entwurfsstil **REST**. Die Idee: Alles, womit du arbeitest (zum Beispiel eine Aufgabe), ist eine **Ressource** mit einer eigenen Adresse. Die **HTTP-Methode** sagt, was du damit tun möchtest. Programme, die so arbeiten, nennt man *RESTful APIs* (API = Programmierschnittstelle). Typisch ist **CRUD**: *Create, Read, Update, Delete* (anlegen, lesen, ändern, löschen).

| CRUD | Methode | Beispiel-Adresse | Bedeutung |
| --- | --- | --- | --- |
| Create | `POST` | `/api/demo/todos` | neue Aufgabe anlegen |
| Read | `GET` | `/api/demo/todos` und `/api/demo/todos/2` | alle Aufgaben bzw. eine Aufgabe lesen |
| Update | `PUT` | `/api/demo/todos/2` | Aufgabe 2 ändern |
| Delete | `DELETE` | `/api/demo/todos/2` | Aufgabe 2 löschen |

Wenn du `fetch()` nur mit einer Adresse aufrufst, verwendet es automatisch `GET`.

### Statuscodes

Der Statuscode ist eine dreistellige Zahl, die den Ausgang beschreibt. Die erste Ziffer verrät die Gruppe:

| Code | Bedeutung |
| --- | --- |
| `200` | OK: Anfrage erfolgreich |
| `201` | Created: Neue Ressource wurde angelegt |
| `404` | Not Found: Die Ressource gibt es nicht |
| `500` | Internal Server Error: Beim Server ist ein Fehler aufgetreten |

Allgemein stehen `2xx` für Erfolg, `4xx` für einen Fehler auf Seiten des Clients (z. B. falsche Adresse) und `5xx` für einen Fehler im Server.

## Status prüfen und Fehler behandeln

Hier lauert der größte Stolperstein: **`fetch()` lehnt das Promise nur ab, wenn gar keine Antwort ankommt**, zum Beispiel weil das Netzwerk ausgefallen ist. Antwortet der Server mit `404` oder `500`, ist das Promise trotzdem erfüllt! Du musst den Status selbst prüfen:

- `response.status` ist der Statuscode als Zahl.
- `response.ok` ist `true` bei `200` bis `299`, sonst `false`.

```js run
async function pruefe(adresse) {
  const response = await fetch(adresse);
  console.log(adresse + ' hat Status ' + response.status + ', ok: ' + response.ok);
}

async function haupt() {
  await pruefe('/api/demo/todos/2');
  await pruefe('/api/demo/todos/99');
  await pruefe('/api/demo/fehler');
}

haupt();
```

```text
/api/demo/todos/2 hat Status 200, ok: true
/api/demo/todos/99 hat Status 404, ok: false
/api/demo/fehler hat Status 500, ok: false
```

Ein bewährtes Muster: Du prüfst `response.ok` und wirfst bei Misserfolg selbst einen Fehler. So landen beide Arten von Fehlern (Netzwerk **und** Status) im gleichen `catch`. Zusätzlich kannst du die **Header** der Antwort lesen, zum Beispiel mit `response.headers.get('content-type')`.

```js run
async function ladeAufgabe(id) {
  const response = await fetch('/api/demo/todos/' + id);
  if (!response.ok) {
    throw new Error('Der Server antwortete mit Status ' + response.status);
  }
  console.log('Inhaltstyp: ' + response.headers.get('content-type'));
  return await response.json();
}

async function haupt() {
  try {
    const aufgabe = await ladeAufgabe(2);
    console.log('Gefunden: ' + aufgabe.title);
    await ladeAufgabe(99);
    console.log('Das wird nicht ausgegeben.');
  } catch (fehler) {
    console.log('Fehler: ' + fehler.message);
  }
}

haupt();
```

Probiere aus: Ersetze in `ladeAufgabe` die Adresse `'/api/demo/todos/' + id` durch `'/api/demo/fehler'`. Welcher Statuscode steht dann in der Fehlermeldung?

## Daten senden: POST, PUT und DELETE

Für alles außer `GET` übergibst du `fetch()` als zweites Argument ein **Optionen-Objekt**:

- `method`: die HTTP-Methode als Text, z. B. `'POST'`.
- `headers`: ein Objekt mit Headern. Für JSON ist `'Content-Type': 'application/json'` üblich. Er sagt dem Server, wie der Body zu lesen ist.
- `body`: die Daten als Text. Aus einem Objekt machst du ihn mit `JSON.stringify(objekt)`.

Der Übungsserver **simuliert** das Speichern, verändert also nichts, antwortet aber wie ein echter Server.

```js run
async function haupt() {
  const kopf = { 'Content-Type': 'application/json' };

  const neu = await fetch('/api/demo/todos', {
    method: 'POST',
    headers: kopf,
    body: JSON.stringify({ title: 'Lernzeit planen' }),
  });
  console.log('POST: Status ' + neu.status);
  console.log(await neu.json());

  const geaendert = await fetch('/api/demo/todos/2', {
    method: 'PUT',
    headers: kopf,
    body: JSON.stringify({ done: true }),
  });
  const aufgabe = await geaendert.json();
  console.log('PUT: Aufgabe "' + aufgabe.title + '" erledigt: ' + aufgabe.done);

  const geloescht = await fetch('/api/demo/todos/2', { method: 'DELETE' });
  console.log('DELETE: Status ' + geloescht.status);
}

haupt();
```

Beachte: `POST` liefert den Status `201` (angelegt). `DELETE` braucht weder Header noch Body, die Adresse nennt ja schon die Aufgabe. Probiere aus: Ändere den Titel oder lasse `title` weg. Dann antwortet der Server mit Status `400`.

## Die Aufgabenliste aus dem Netz laden

Jetzt setzen wir alles zusammen: ein Button lädt die Aufgaben vom Übungsserver und zeigt sie im DOM an. Während des Ladens erscheint ein Hinweis. Bei einem Fehler zeigt die Seite eine Meldung.

```html run
<button id="ladeKnopf">Aufgaben laden</button>
<p id="meldung" role="status"></p>
<ul id="liste"></ul>

<script>
  const ladeKnopf = document.querySelector('#ladeKnopf');
  const meldung = document.querySelector('#meldung');
  const liste = document.querySelector('#liste');

  async function ladeAufgaben() {
    meldung.textContent = 'Lade Aufgaben …';
    liste.replaceChildren();
    try {
      const response = await fetch('/api/demo/todos?userId=1');
      if (!response.ok) {
        throw new Error('Status ' + response.status);
      }
      const aufgaben = await response.json();
      for (const aufgabe of aufgaben) {
        const eintrag = document.createElement('li');
        eintrag.textContent = (aufgabe.done ? 'erledigt: ' : 'offen: ') + aufgabe.title;
        liste.appendChild(eintrag);
      }
      meldung.textContent = aufgaben.length + ' Aufgaben geladen.';
    } catch (fehler) {
      meldung.textContent = 'Laden fehlgeschlagen: ' + fehler.message;
    }
  }

  ladeKnopf.addEventListener('click', ladeAufgaben);
</script>
```

Probiere aus: Ändere die Adresse auf `/api/demo/fehler`, dann siehst du die Fehlermeldung. Mit `/api/demo/langsam?ms=2000` (antwortet erst nach 2 Sekunden) siehst du „Lade Aufgaben …“ länger.

## Single-Page-Apps: Chancen und Stolpersteine

Eine Seite wie diese, die **einmal geladen** wird und danach Inhalte per `fetch()` und DOM aktualisiert, nennt man **Single-Page-App** (*SPA*). Sie fühlt sich schnell an, weil nicht jedes Mal die ganze Seite neu lädt. Das bringt aber zwei Probleme mit sich, an die du als Entwickler denken musst.

### Barrierefreiheit

Wenn eine normale Seite neu lädt, lesen **Screenreader** den neuen Inhalt vor. Ändert JavaScript nur einen Teil der Seite, **bemerkt der Screenreader das standardmäßig nicht**. Menschen, die ihn nutzen, erfahren nichts vom neuen Inhalt. Eine Lösung ist eine **Live-Region**, wie `role="status"` im Beispiel: Änderungen darin werden vorgelesen. Zeige Lade- und Fehlerhinweise deshalb immer als **Text** an und nicht nur über Farbe.

### Verlauf und Zurück-Button

Eine SPA lädt keine neuen Seiten, deshalb legt der Browser **keine neuen Verlaufseinträge** an. Die Adresse in der Adressleiste ändert sich nicht. Der **Zurück-Button** führt dann aus der App heraus statt zum vorherigen Zustand, und du kannst einen bestimmten Zustand nicht als Lesezeichen speichern oder teilen. Abhilfe schafft die History-API des Browsers, die Bibliotheken für dich verwenden (mehr dazu in Einheit 14).

## Zusammenfassung und Ausblick

### Zusammenfassung

- `fetch(adresse)` stellt eine Netzwerkanfrage und gibt ein **Promise** mit einer `Response` zurück. Du brauchst `await` (oder `.then()`).
- Den Inhalt liest du mit `response.text()`, `response.json()` oder `response.blob()`. Auch das ist asynchron.
- HTTP besteht aus **Anfrage** und **Antwort**. **REST** ordnet CRUD den Methoden `POST`, `GET`, `PUT` und `DELETE` zu.
- `fetch()` lehnt nur bei Netzwerkfehlern ab. **Prüfe immer `response.ok`** (Status `200` bis `299`) oder `response.status`.
- Für `POST`, `PUT` und `DELETE` übergibst du `method`, `headers` und `body`. Das Objekt wandelst du mit `JSON.stringify()` in Text um.
- Bei **Single-Page-Apps** musst du Updates für Screenreader ankündigen (Live-Region) und den Verlauf bedenken.

### Ausblick

Du hast jetzt mehrmals `response.json()` und `JSON.stringify()` benutzt, ohne sie genau zu kennen. In der nächsten Einheit lernst du das Datenformat **JSON** richtig kennen: Wie es aufgebaut ist, wie du auf einzelne Werte zugreifst und wie du Objekte in Text und zurück umwandelst.
