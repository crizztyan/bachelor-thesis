'use strict';

module.exports = {
  slug: 'fetch',
  title: 'Netzwerkanfragen mit fetch()',
  summary: 'Daten von einem Server laden und senden: fetch(), Antwort-Eigenschaften, Fehlerbehandlung, HTTP-Methoden, REST und Single-Page-Apps.',
  mdnUrl: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Network_requests',

  sections: [
    {
      title: 'Wie spricht der Browser mit einem Server?',
      blocks: [
        ['text', 'Im letzten Modul hast du **Promises** und `async`/`await` kennengelernt: Damit wartet dein Code auf Ergebnisse, die erst später fertig sind, ohne die Seite einzufrieren. Bisher haben wir dafür selbst gebaute Beispiele mit `setTimeout` benutzt. In diesem Modul kommt der wichtigste echte Anwendungsfall: **Daten aus dem Netz holen**.'],
        ['text', 'Wofür brauchst du das im Buchladen? Bisher stehen alle Bücher fest in deinem Code. Ein echter Shop speichert sie aber in einer Datenbank auf einem **Server** (einem Computer im Internet, der Anfragen beantwortet). Deine Seite fragt den Server: „Welche Bücher gibt es gerade?“ – und zeigt die Antwort an. So ändern sich die Daten, ohne dass du den Code anfassen musst.'],
        ['heading', 'Client und Server'],
        ['text', 'Stell dir ein Restaurant vor: Der Gast (der **Client**, hier dein Browser) gibt eine Bestellung auf. Die Küche (der **Server**) bereitet das Gewünschte zu und schickt es zurück. Die Bestellung heißt **Anfrage** (englisch *request*), das Gelieferte **Antwort** (*response*).'],
        ['text', 'Die Regeln dieses Austauschs heißen **HTTP** (*Hypertext Transfer Protocol*). Eine Anfrage besteht aus einer **Methode** (was möchte ich tun?), einer **URL** (wo liegt die Sache?) und optional Zusatzinformationen (**Header**) und Inhalt (**Body**). Die Antwort enthält einen **Statuscode**, Header und meist einen Body mit den eigentlichen Daten.'],
        ['heading', 'Statuscodes'],
        ['text', 'Der Statuscode ist eine dreistellige Zahl, die zeigt, wie die Anfrage ausgegangen ist. Die erste Ziffer verrät die Gruppe:'],
        ['table', {
          head: ['Code', 'Name', 'Bedeutung'],
          rows: [
            ['200', 'OK', 'Alles gut, hier sind die Daten.'],
            ['201', 'Created', 'Etwas Neues wurde angelegt.'],
            ['204', 'No Content', 'Erfolgreich, aber es gibt nichts zurückzuschicken.'],
            ['404', 'Not Found', 'Die angefragte Adresse existiert nicht.'],
            ['500', 'Internal Server Error', 'Auf dem Server ist ein Fehler passiert.'],
          ],
        }],
        ['text', 'Merke dir die Gruppen: **2xx** bedeutet Erfolg, **4xx** bedeutet, dass die Anfrage ein Problem hatte (z. B. falsche Adresse), **5xx** bedeutet, dass der Server selbst versagt hat.'],
        ['example', `// So könnte eine Anfrage und ihre Antwort aussehen (nur als Objekte beschrieben)
const anfrage = { methode: 'GET', url: '/api/buecher' };
const antwort = { status: 200, name: 'OK', body: '2 Bücher' };

console.log('Anfrage:', anfrage.methode, anfrage.url);
console.log('Antwort:', antwort.status, antwort.name);
console.log('Inhalt:', antwort.body);`],
        ['note', 'Die Beispielcodes in diesem Kurs laufen in einer Sandbox **ohne Internetzugang**. Echten `fetch()`-Code siehst du deshalb in Codeblöcken zum Lesen. Ausführen kannst du dagegen **simulierte** Server-Antworten, mit denen du das Konzept gefahrlos ausprobierst.'],
      ],
    },
    {
      title: 'Die ersten Schritte mit fetch()',
      blocks: [
        ['text', 'Die Funktion `fetch()` ist im Browser eingebaut. Du gibst ihr eine URL, sie schickt die Anfrage los und liefert ein **Promise**. Sobald der Server geantwortet hat, wird dieses Promise mit einem **Response-Objekt** (der Antwort) erfüllt. Das ist genau das Muster aus dem letzten Modul – du benutzt es mit `await`:'],
        ['code', `async function ladeBuecher() {
  const antwort = await fetch('https://api.buecherwurm.example/buecher');
  const buecher = await antwort.json();
  console.log(buecher);
}

ladeBuecher();`],
        ['text', 'Es sind **zwei** `await`-Schritte nötig: Zuerst trifft die Antwort ein (Statuscode und Header), und erst danach lässt sich der Inhalt (der Body) auslesen. Das Auslesen mit `antwort.json()` dauert ebenfalls eine Weile und liefert deshalb wieder ein Promise. `json()` wandelt den Text der Antwort in echte JavaScript-Daten um – mehr dazu im nächsten Modul.'],
        ['text', 'Dasselbe geht auch mit der Promise-Kette aus dem letzten Modul:'],
        ['code', `fetch('https://api.buecherwurm.example/buecher')
  .then((antwort) => antwort.json())
  .then((buecher) => console.log(buecher))
  .catch((fehler) => console.log('Fehler:', fehler));`],
        ['heading', 'Wichtige Eigenschaften der Antwort'],
        ['table', {
          head: ['Eigenschaft', 'Bedeutung', 'Beispiel'],
          rows: [
            ['`antwort.status`', 'Der Statuscode als Zahl', '`200`, `404`'],
            ['`antwort.ok`', '`true`, wenn der Status zwischen 200 und 299 liegt, sonst `false`', '`true`'],
            ['`antwort.statusText`', 'Der Name des Statuscodes als Text', '`"OK"`'],
            ['`antwort.json()`', 'Liest den Body als JSON und liefert ein Promise', '`await antwort.json()`'],
          ],
        }],
        ['heading', 'Ausprobieren mit einer Attrappe'],
        ['text', 'Weil unsere Sandbox kein Netzwerk hat, bauen wir uns eine Attrappe (englisch *mock*): Die Funktion `mockFetch()` tut so, als wäre sie `fetch()`, und liefert ein Promise mit einer ähnlichen Antwort wie ein echter Server.'],
        ['example', `// Attrappe: verhält sich wie fetch(), liefert aber feste Daten
function mockFetch(url) {
  const buecher = [
    { id: 1, titel: 'Momo', preis: 12.9 },
    { id: 2, titel: 'Krabat', preis: 9.5 },
  ];
  return Promise.resolve({
    ok: true,
    status: 200,
    json: () => Promise.resolve(buecher),
  });
}

async function ladeBuecher() {
  const antwort = await mockFetch('/api/buecher');
  console.log('Status:', antwort.status, '– ok:', antwort.ok);
  const buecher = await antwort.json();
  console.log('Anzahl:', buecher.length);
  console.log('Erstes Buch:', buecher[0].titel);
}

ladeBuecher();`],
        ['warning', 'Vergiss das `await` vor `antwort.json()` nicht! Ohne `await` hast du nur das **Promise** in der Hand, nicht die Daten – `buecher.length` wäre dann `undefined`. Außerdem darf `await` nur innerhalb einer `async`-Funktion stehen.'],
      ],
    },
    {
      title: 'Wenn etwas schiefgeht: Fehler richtig behandeln',
      blocks: [
        ['text', 'Jetzt kommt eine Eigenheit, über die fast alle Anfänger stolpern: **`fetch()` lehnt sein Promise bei einem HTTP-Fehler wie 404 oder 500 nicht ab!** Das Promise wird nur dann abgelehnt, wenn die Anfrage gar nicht erst durchkam – etwa weil du offline bist, der Server nicht erreichbar ist oder der Browser die Anfrage aus Sicherheitsgründen blockiert (*CORS*, eine Schutzregel für Anfragen an fremde Webseiten).'],
        ['text', 'Der Grund: Aus Sicht des Netzwerks hat alles geklappt – der Server hat ja geantwortet, nur eben mit „Seite nicht gefunden“. Dass ein 404 ankam, ist eine **gültige Antwort**. Du musst selbst prüfen, ob die Antwort ein Erfolg war. Dafür gibt es `antwort.ok`.'],
        ['table', {
          head: ['Situation', 'Promise von fetch()', 'antwort.ok'],
          rows: [
            ['Server liefert 200 OK', 'wird erfüllt', '`true`'],
            ['Server liefert 404 oder 500', 'wird **trotzdem erfüllt**', '`false`'],
            ['Kein Internet / Server nicht erreichbar', 'wird **abgelehnt** (`TypeError`)', 'gibt es keine Antwort'],
          ],
        }],
        ['heading', 'Das Standardmuster'],
        ['code', `async function ladeBuch(id) {
  try {
    const antwort = await fetch('/api/buecher/' + id);
    if (!antwort.ok) {
      throw new Error('HTTP-Fehler ' + antwort.status);
    }
    return await antwort.json();
  } catch (fehler) {
    console.log('Laden fehlgeschlagen:', fehler.message);
    return null;
  }
}`],
        ['text', 'Dieses Muster hast du schon aus dem Async-Modul gesehen: `try…catch` fängt Fehler ab. Neu ist die Zeile `if (!antwort.ok)`: Sie wandelt einen HTTP-Fehler in einen echten Fehler um, damit er im `catch` landet. Mit `throw new Error(…)` löst du selbst einen Fehler aus.'],
        ['example', `// Attrappe mit drei möglichen Ausgängen
function mockFetch(url) {
  if (url === '/api/buecher/1') {
    return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve({ titel: 'Momo' }) });
  }
  if (url === '/api/offline') {
    return Promise.reject(new TypeError('Netzwerk nicht erreichbar'));
  }
  return Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) });
}

async function lade(url) {
  try {
    const antwort = await mockFetch(url);
    if (!antwort.ok) {
      console.log(url, '-> HTTP-Fehler', antwort.status);
      return;
    }
    const buch = await antwort.json();
    console.log(url, '->', buch.titel);
  } catch (fehler) {
    console.log(url, '-> Netzwerkfehler:', fehler.message);
  }
}

async function alleLaden() {
  await lade('/api/buecher/1');
  await lade('/api/buecher/999');
  await lade('/api/offline');
}

alleLaden();`],
        ['text', 'Beachte die zwei getrennten Wege: Der 404-Fall läuft **nicht** in den `catch`-Block, sondern wird mit `if (!antwort.ok)` abgefangen. Nur der Netzwerkfehler landet im `catch`.'],
        ['warning', 'Ohne die `ok`-Prüfung versucht dein Code, bei einem 404 die Fehlerseite als Buchdaten zu lesen. Das führt zu seltsamen Folgefehlern (z. B. leere Anzeige oder ein `SyntaxError` beim Lesen). Prüfe deshalb **immer** `antwort.ok`, bevor du den Body verarbeitest.'],
      ],
    },
    {
      title: 'Ressourcentypen: Text, JSON und Medien',
      blocks: [
        ['text', 'Ein Server liefert nicht nur Bücherlisten. Alles, was man per URL abrufen kann, nennt man eine **Ressource**: eine Textdatei, eine Liste von Daten, ein Bild, ein Video. Je nach Typ liest du die Antwort mit einer anderen Methode aus. Welche Art von Inhalt zurückkommt, steht im Header `Content-Type` der Antwort, zum Beispiel `application/json` oder `image/jpeg`.'],
        ['table', {
          head: ['Ressource', 'Auslese-Methode', 'Ergebnis'],
          rows: [
            ['Reiner Text, HTML, CSV', '`antwort.text()`', 'ein String'],
            ['Strukturierte Daten (JSON)', '`antwort.json()`', 'ein JavaScript-Objekt oder -Array'],
            ['Bilder, Audio, Video (Binärdaten)', '`antwort.blob()`', 'ein Blob (Datenklumpen)'],
          ],
        }],
        ['text', 'Alle diese Methoden liefern ein **Promise**, du brauchst also jedes Mal `await` (oder `.then()`). Ein **Blob** (*Binary Large Object*) ist ein Datenpaket aus Rohdaten, das der Browser z. B. als Bild anzeigen kann.'],
        ['heading', 'Beispiel: Ein Buchcover laden'],
        ['code', `async function zeigeCover() {
  const antwort = await fetch('https://api.buecherwurm.example/cover/momo.jpg');
  const blob = await antwort.blob();

  // Aus dem Blob entsteht eine temporäre Adresse, die ein <img> anzeigen kann
  const bildUrl = URL.createObjectURL(blob);
  document.querySelector('#cover').src = bildUrl;
}`],
        ['text', 'Für Bilder musst du aber nicht unbedingt `fetch()` benutzen: Ein `<img src="…">` im HTML lädt das Bild von allein. `fetch()` lohnt sich, wenn du die Daten selbst weiterverarbeiten willst – etwa zur Fehlerbehandlung oder für eine Fortschrittsanzeige.'],
        ['heading', 'Der Unterschied zwischen text() und json()'],
        ['text', 'JSON ist zunächst nur **Text** in einer besonderen Schreibweise. `text()` gibt dir diesen Text unverändert zurück, `json()` wandelt ihn gleich in echte JavaScript-Daten um. Die Attrappe unten kann beides:'],
        ['example', `const rohtext = '{"titel":"Momo","preis":12.9}';

function mockFetch(url) {
  return Promise.resolve({
    ok: true,
    status: 200,
    text: () => Promise.resolve(rohtext),
    json: () => Promise.resolve(JSON.parse(rohtext)),
  });
}

async function zeigeBeides() {
  const antwort1 = await mockFetch('/api/buch');
  const text = await antwort1.text();
  console.log(typeof text, '->', text);

  const antwort2 = await mockFetch('/api/buch');
  const daten = await antwort2.json();
  console.log(typeof daten, '->', daten.titel);
}

zeigeBeides();`],
        ['warning', 'Den Body einer Antwort kannst du nur **ein einziges Mal** auslesen. Wer `await antwort.text()` und danach `await antwort.json()` auf **derselben** Antwort aufruft, bekommt einen Fehler. Entscheide dich vorher für eine Methode – oder stelle eine neue Anfrage (wie im Beispiel oben mit `antwort1` und `antwort2`).'],
      ],
    },
    {
      title: 'HTTP-Methoden, REST und CRUD',
      blocks: [
        ['text', 'Bisher haben wir nur Daten **gelesen**. Ein Shop muss aber auch Dinge anlegen, ändern und löschen können. Dafür gibt es verschiedene **HTTP-Methoden**. Wenn du bei `fetch()` nichts angibst, benutzt es automatisch `GET`. Für alle anderen Methoden übergibst du als zweites Argument ein **Optionsobjekt**.'],
        ['table', {
          head: ['Methode', 'Zweck', 'CRUD-Begriff', 'Beispiel im Buchladen'],
          rows: [
            ['`GET`', 'Daten lesen', 'Read (lesen)', 'Alle Bücher oder ein einzelnes Buch holen'],
            ['`POST`', 'Neues anlegen', 'Create (erstellen)', 'Ein neues Buch hinzufügen'],
            ['`PUT`', 'Vorhandenes ersetzen/ändern', 'Update (aktualisieren)', 'Den Preis eines Buches ändern'],
            ['`DELETE`', 'Löschen', 'Delete (löschen)', 'Ein Buch aus dem Sortiment entfernen'],
          ],
        }],
        ['text', 'Die vier Buchstaben **CRUD** stehen für *Create, Read, Update, Delete* – die vier Grundoperationen, die man mit gespeicherten Daten machen kann. Eine Schnittstelle, die diese Operationen über HTTP-Methoden und sprechende URLs anbietet, nennt man oft **REST-Schnittstelle** (*REST API*). Typisch ist: Die URL benennt die Ressource (`/buecher` oder `/buecher/2`), die Methode sagt, was damit passieren soll.'],
        ['heading', 'Optionen: method, headers und body'],
        ['list', '`method`: die HTTP-Methode als String, z. B. `\'POST\'`.\n`headers`: ein Objekt mit Zusatzinformationen. `\'Content-Type\': \'application/json\'` sagt dem Server, dass der Body JSON-Text enthält.\n`body`: der Inhalt, den du senden willst. Er muss ein **String** sein, deshalb wandelst du Objekte mit `JSON.stringify()` in Text um.'],
        ['code', `// Create: neues Buch per POST anlegen
const antwort = await fetch('https://api.buecherwurm.example/buecher', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ titel: 'Krabat', preis: 9.5 }),
});

// Update: Buch Nr. 2 per PUT ändern
await fetch('https://api.buecherwurm.example/buecher/2', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ titel: 'Krabat', preis: 8.9 }),
});

// Delete: Buch Nr. 2 löschen (kein Body nötig)
await fetch('https://api.buecherwurm.example/buecher/2', { method: 'DELETE' });`],
        ['text', '`JSON.stringify(objekt)` macht aus einem Objekt einen JSON-Text, im nächsten Modul lernst du das genauer. Die Optionsobjekte lassen sich praktischerweise von einer kleinen Funktion bauen, die du ohne Server testen kannst:'],
        ['example', `function baueOptionen(methode, daten) {
  const optionen = { method: methode };
  if (daten !== undefined) {
    optionen.headers = { 'Content-Type': 'application/json' };
    optionen.body = JSON.stringify(daten);
  }
  return optionen;
}

const lesen = baueOptionen('GET');
const anlegen = baueOptionen('POST', { titel: 'Krabat', preis: 9.5 });

console.log(lesen.method, '– hat Body?', 'body' in lesen);
console.log(anlegen.method, '– Body:', anlegen.body);
console.log('Header:', anlegen.headers['Content-Type']);`],
        ['heading', 'Ein kleiner simulierter Server'],
        ['text', 'Die folgende Attrappe verwaltet eine Bücherliste im Speicher und reagiert auf die vier Methoden. So siehst du den gesamten CRUD-Kreislauf, ganz ohne Netzwerk. Beachte die Statuscodes: `201` beim Anlegen, `204` beim Löschen.'],
        ['example', `let buecher = [{ id: 1, titel: 'Momo' }];

function mockFetch(url, optionen = {}) {
  const methode = optionen.method || 'GET';
  const id = Number(url.split('/').pop());

  if (methode === 'POST') {
    const neu = { id: buecher.length + 1, ...JSON.parse(optionen.body) };
    buecher.push(neu);
    return Promise.resolve({ ok: true, status: 201, json: () => Promise.resolve(neu) });
  }
  if (methode === 'PUT') {
    buecher = buecher.map((b) => (b.id === id ? { id, ...JSON.parse(optionen.body) } : b));
    return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve({ id }) });
  }
  if (methode === 'DELETE') {
    buecher = buecher.filter((b) => b.id !== id);
    return Promise.resolve({ ok: true, status: 204 });
  }
  return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(buecher) });
}

async function crud() {
  const json = { 'Content-Type': 'application/json' };
  let r = await mockFetch('/api/buecher', { method: 'POST', headers: json, body: JSON.stringify({ titel: 'Krabat' }) });
  console.log('POST ->', r.status);
  r = await mockFetch('/api/buecher/2', { method: 'PUT', headers: json, body: JSON.stringify({ titel: 'Krabat (neu)' }) });
  console.log('PUT ->', r.status);
  r = await mockFetch('/api/buecher/1', { method: 'DELETE' });
  console.log('DELETE ->', r.status);
  r = await mockFetch('/api/buecher');
  const liste = await r.json();
  console.log('GET ->', liste.map((b) => b.titel).join(', '));
}

crud();`],
        ['warning', 'Bei `DELETE` antwortet ein Server häufig mit `204 No Content` – es gibt dann **keinen Body**. Rufst du dort trotzdem `antwort.json()` auf, entsteht ein Fehler. Auch das Vergessen des `Content-Type`-Headers bei `POST` führt oft dazu, dass der Server die gesendeten Daten nicht versteht.'],
      ],
    },
    {
      title: 'Single-Page-Apps: Komfort mit Stolperfallen',
      blocks: [
        ['text', 'Früher lud jeder Klick auf einen Link eine **komplett neue Seite**. Moderne Webanwendungen gehen oft einen anderen Weg: Sie laden die Seite nur **einmal** und tauschen danach mit `fetch()` und DOM-Skripting nur die Teile aus, die sich ändern. Solche Anwendungen heißen **Single-Page-Apps** (*SPA*, „Ein-Seiten-Anwendung“). Sie fühlen sich schnell und flüssig an – denk an dein E-Mail-Programm im Browser.'],
        ['text', 'Für den Buchladen hieße das: Klickt jemand auf „Fantasy“, holt dein Code per `fetch()` die Fantasy-Bücher und ersetzt die Liste auf der Seite. Der Rest bleibt stehen. Das hat aber Nebenwirkungen, die du als Entwicklerin oder Entwickler kennen musst – sonst schließt deine App Menschen aus oder verhält sich unerwartet.'],
        ['heading', 'Problem 1: Screenreader bemerken nichts'],
        ['text', 'Menschen, die nicht oder schlecht sehen, nutzen einen **Screenreader**, der den Seiteninhalt vorliest. Bei einer neu geladenen Seite beginnt er automatisch von vorn. Wenn deine SPA nur einen Teil austauscht, **sagt der Screenreader nichts an** – die Nutzerin weiß nicht, dass sich etwas geändert hat.'],
        ['text', 'Abhilfe schafft ein **Live-Bereich** (*live region*): Ein Element mit `aria-live="polite"` (oder `role="status"`) wird vom Screenreader vorgelesen, sobald sich sein Text ändert. Außerdem solltest du den Fokus (die Tastatur-Markierung) gezielt auf die neue Überschrift setzen.'],
        ['code', '<p id="status" role="status" aria-live="polite"></p>\n<ul id="buecherliste"></ul>', 'html'],
        ['code', `const status = document.querySelector('#status');
status.textContent = 'Fantasy-Bücher werden geladen …';
// … fetch() ausführen, Liste aktualisieren …
status.textContent = '12 Fantasy-Bücher geladen.';`],
        ['heading', 'Problem 2: Verlauf und Zurück-Button'],
        ['text', 'Weil die Seite nie neu geladen wird, ändert sich die **Adresse** nicht – der Browser-Verlauf bekommt keine neuen Einträge. Klickt jemand auf „Zurück“, verlässt er womöglich die ganze App, statt zur vorherigen Ansicht zurückzukehren. Auch ein **Lesezeichen** oder ein geteilter Link führt immer nur zur Startansicht.'],
        ['text', 'Lösung: Die **History API** des Browsers erlaubt es, die Adresse per JavaScript zu ändern (`history.pushState(…)`) und auf den Zurück-Button zu reagieren. Fertige **Router** in Frameworks erledigen das für dich. Zusätzlich solltest du den Seitentitel (`document.title`) aktualisieren.'],
        ['example', `// Simulierte Ansagen für den Live-Bereich (mit Attrappe statt echtem fetch)
function mockFetch(url) {
  return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve([1, 2, 3]) });
}

async function ladeKategorie(name) {
  console.log('Ansage:', name + ' wird geladen …');
  const antwort = await mockFetch('/api/kategorie/' + name);
  if (!antwort.ok) {
    console.log('Ansage: Laden fehlgeschlagen.');
    return;
  }
  const buecher = await antwort.json();
  console.log('Ansage:', buecher.length + ' Bücher in „' + name + '“ geladen.');
}

ladeKategorie('Fantasy');`],
        ['warning', 'Eine SPA ist nicht automatisch besser. Wenn du nur eine einfache Informationsseite hast, sind normale Seiten oft schneller, robuster und barrierefreier. Setze SPA-Techniken nur ein, wenn sie echten Nutzen bringen – und **teste** mit Tastatur und Screenreader.'],
      ],
    },
    {
      title: 'Zusammenfassung und Ausblick',
      blocks: [
        ['text', 'Du kannst jetzt mit Servern sprechen. Damit sind deine Programme nicht mehr auf Daten beschränkt, die fest im Code stehen.'],
        ['heading', 'Das hast du gelernt'],
        ['list', '`fetch(url)` schickt eine Anfrage und liefert ein **Promise**, das mit einem Response-Objekt erfüllt wird.\n`antwort.status` ist der Statuscode, `antwort.ok` ist `true` bei 200–299.\n**HTTP-Fehler wie 404 und 500 lehnen das Promise nicht ab** – prüfe `antwort.ok` selbst. Nur Netzwerkfehler führen in den `catch`-Block.\nJe nach Ressourcentyp liest du die Antwort mit `text()`, `json()` oder `blob()` aus – und nur **einmal**.\nMit `method`, `headers` und `body` sendest du `POST`, `PUT` und `DELETE`; das entspricht den **CRUD**-Operationen einer REST-Schnittstelle.\nSingle-Page-Apps brauchen Live-Bereiche für Screenreader und die History API für den Zurück-Button.'],
        ['heading', 'Unser Buchladen-Projekt'],
        ['text', 'Der Buchladen lädt seine Bücher jetzt (simuliert) vom Server, prüft die Antwort und bereitet die Anzeige vor:'],
        ['example', `function mockFetch(url) {
  const buecher = [
    { titel: 'Momo', preis: 12.9 },
    { titel: 'Krabat', preis: 9.5 },
    { titel: 'Die unendliche Geschichte', preis: 14 },
  ];
  return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(buecher) });
}

async function zeigeBuecher() {
  try {
    const antwort = await mockFetch('/api/buecher');
    if (!antwort.ok) {
      throw new Error('HTTP-Fehler ' + antwort.status);
    }
    const buecher = await antwort.json();
    for (const buch of buecher) {
      console.log(buch.titel + ' – ' + buch.preis.toFixed(2) + ' €');
    }
  } catch (fehler) {
    console.log('Bücher konnten nicht geladen werden:', fehler.message);
  }
}

zeigeBuecher();`],
        ['text', 'Im nächsten Modul **„Arbeiten mit JSON“** schaust du dir das Datenformat genauer an, in dem Server ihre Antworten schicken: Du lernst die Schreibregeln, den Zugriff auf verschachtelte Daten und den Umgang mit `JSON.parse()` und `JSON.stringify()`. Vorher: der Test!'],
      ],
    },
  ],

  questions: [
    {
      type: 'single',
      prompt: 'Was liefert der Aufruf `fetch(url)` zurück?',
      options: [
        ['Sofort die fertigen Daten', false],
        ['Ein Promise, das mit einem Response-Objekt erfüllt wird', true],
        ['Einen String mit dem Antworttext', false],
        ['Eine Zahl mit dem Statuscode', false],
      ],
      explanation: 'Netzwerkanfragen brauchen Zeit, deshalb gibt `fetch()` ein Promise zurück. Erst nach `await` (oder `.then()`) hast du das Response-Objekt, mit dem du Status und Inhalt auslesen kannst.',
      hint: 'Denk an das letzte Modul: Alles, worauf man warten muss, ist ein …',
    },
    {
      type: 'single',
      prompt: 'Ein Server antwortet auf `await fetch(\'/api/buch/999\')` mit dem Statuscode 404. Was passiert?',
      options: [
        ['Das Promise wird abgelehnt und `catch` wird ausgeführt', false],
        ['Das Promise wird erfüllt, `antwort.ok` ist `false` und `antwort.status` ist `404`', true],
        ['`fetch()` wiederholt die Anfrage automatisch', false],
        ['Das Promise bleibt für immer unerledigt', false],
      ],
      explanation: 'Für `fetch()` war die Anfrage erfolgreich, weil der Server geantwortet hat – auch wenn die Antwort „nicht gefunden“ lautet. Abgelehnt wird das Promise nur bei Netzwerkfehlern. Deshalb musst du `antwort.ok` selbst prüfen.',
    },
    {
      type: 'single',
      prompt: 'Mit welcher HTTP-Methode legst du in einer REST-Schnittstelle ein **neues** Buch an?',
      options: [['GET', false], ['POST', true], ['DELETE', false], ['READ', false]],
      explanation: '`POST` steht für „Create“ (neu anlegen). `GET` liest nur, `DELETE` löscht, und eine Methode `READ` gibt es in HTTP nicht.',
    },
    {
      type: 'multiple',
      prompt: 'Welche Aussagen über `antwort.ok` sind richtig? (Mehrere Antworten möglich)',
      options: [
        ['Bei Status 200 ist `antwort.ok` gleich `true`.', true],
        ['Bei Status 404 ist `antwort.ok` gleich `false`.', true],
        ['Bei Status 500 ist `antwort.ok` gleich `true`, weil der Server geantwortet hat.', false],
        ['`antwort.ok` ist nur bei genau dem Status 200 `true`.', false],
      ],
      explanation: '`ok` ist `true` für alle Statuscodes von 200 bis 299 (nicht nur 200) und `false` für alle anderen, also auch für 404 und 500. Dass der Server überhaupt geantwortet hat, ist dafür unerheblich.',
    },
    {
      type: 'multiple',
      prompt: 'Welche Probleme können bei Single-Page-Apps auftreten, wenn man nicht aufpasst? (Mehrere Antworten möglich)',
      options: [
        ['Screenreader sagen geänderte Inhalte nicht von selbst an.', true],
        ['Der Zurück-Button führt nicht zur vorherigen Ansicht, wenn der Verlauf nicht gepflegt wird.', true],
        ['`fetch()` funktioniert in Single-Page-Apps grundsätzlich nicht.', false],
        ['Single-Page-Apps können keine Bilder anzeigen.', false],
      ],
      explanation: 'Weil nur Teile der Seite ausgetauscht werden, merken Screenreader den Wechsel nicht (Lösung: Live-Bereiche) und der Verlauf bekommt keine neuen Einträge (Lösung: History API). `fetch()` und Bilder sind in SPAs ganz normal nutzbar.',
    },
    {
      type: 'open',
      prompt: 'Mit welcher HTTP-Methode löschst du eine Ressource? Gib nur den Namen der Methode an.',
      accepted: [['regex', '^(die )?(http[- ]?methode )?delete$']],
      sample: 'DELETE',
      explanation: 'Mit `method: \'DELETE\'` weist du den Server an, die Ressource zu löschen. In CRUD entspricht das dem „D“ für Delete.',
      hint: 'Das englische Wort für „löschen“, in Großbuchstaben.',
    },
    {
      type: 'open',
      prompt: 'Mit welcher Methode des Response-Objekts liest du ein Bild als Binärdaten aus? Gib nur den Methodennamen an.',
      accepted: [['regex', '^((antwort|response)\\.)?blob(\\(\\))?$']],
      sample: 'blob()',
      explanation: 'Bilder, Audio und Video sind Binärdaten. `antwort.blob()` liefert sie als Blob (Promise), den der Browser z. B. über `URL.createObjectURL()` anzeigen kann.',
      hint: 'Der Name steht für „Binary Large Object“ und beginnt mit b.',
    },
    {
      type: 'code',
      prompt: 'Schreibe die Funktion `holeBuchTitel(fetchFn)`. Sie ruft `fetchFn(\'/api/buch\')` auf und wartet auf die Antwort. Ist `antwort.ok` wahr, gibt sie den `titel` aus `await antwort.json()` zurück. Sonst gibt sie den Text `"Fehler "` gefolgt vom Statuscode zurück (z. B. `"Fehler 404"`).',
      starter: 'async function holeBuchTitel(fetchFn) {\n  const antwort = await fetchFn(\'/api/buch\');\n  // Dein Code hier\n\n  return null;\n}',
      solution: 'async function holeBuchTitel(fetchFn) {\n  const antwort = await fetchFn(\'/api/buch\');\n  if (!antwort.ok) {\n    return \'Fehler \' + antwort.status;\n  }\n  const buch = await antwort.json();\n  return buch.titel;\n}',
      tests: [
        { description: 'Erfolgreiche Antwort (200) liefert den Titel', call: 'holeBuchTitel(() => Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve({ titel: \'Momo\' }) }))', expected: 'Momo' },
        { description: 'Antwort 404 liefert "Fehler 404"', call: 'holeBuchTitel(() => Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) }))', expected: 'Fehler 404' },
        { description: 'Antwort 500 liefert "Fehler 500"', call: 'holeBuchTitel(() => Promise.resolve({ ok: false, status: 500, json: () => Promise.resolve({}) }))', expected: 'Fehler 500' },
        { description: 'Ein anderer Titel wird korrekt durchgereicht', call: 'holeBuchTitel(() => Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve({ titel: \'Krabat\' }) }))', expected: 'Krabat' },
      ],
      explanation: 'Erst wird die Antwort mit `await` abgewartet, dann mit `if (!antwort.ok)` auf HTTP-Fehler geprüft – `fetch()` lehnt bei 404/500 ja nicht ab. Nur bei Erfolg wird der Body mit `await antwort.json()` gelesen. Eine `async`-Funktion liefert selbst wieder ein Promise.',
      hint: 'Prüfe mit `if (!antwort.ok)` und gib im Fehlerfall `\'Fehler \' + antwort.status` zurück.',
    },
    {
      type: 'code',
      prompt: 'Schreibe die Funktion `baueOptionen(methode, daten)`, die das Optionsobjekt für `fetch()` erzeugt. Es enthält immer `method`. Wird `daten` übergeben (nicht `undefined`), kommen außerdem `headers` mit `{ \'Content-Type\': \'application/json\' }` und `body` mit `JSON.stringify(daten)` hinzu.',
      starter: 'function baueOptionen(methode, daten) {\n  const optionen = { method: methode };\n  // Dein Code hier\n\n  return optionen;\n}',
      solution: 'function baueOptionen(methode, daten) {\n  const optionen = { method: methode };\n  if (daten !== undefined) {\n    optionen.headers = { \'Content-Type\': \'application/json\' };\n    optionen.body = JSON.stringify(daten);\n  }\n  return optionen;\n}',
      tests: [
        { description: 'Die Methode wird übernommen', call: 'baueOptionen(\'DELETE\').method', expected: 'DELETE' },
        { description: 'Ohne Daten gibt es keinen Body', call: '\'body\' in baueOptionen(\'GET\')', expected: false },
        { description: 'Mit Daten ist der Body ein JSON-Text', call: 'baueOptionen(\'POST\', { titel: \'Momo\' }).body', expected: '{"titel":"Momo"}' },
        { description: 'Mit Daten wird der Content-Type gesetzt', call: 'baueOptionen(\'PUT\', { preis: 8 }).headers[\'Content-Type\']', expected: 'application/json' },
      ],
      explanation: 'Nur wenn Daten gesendet werden, braucht die Anfrage einen Body und den passenden Header. Der Body muss ein String sein, daher `JSON.stringify(daten)`. Bei `GET` und `DELETE` ohne Daten bleibt das Objekt bei `{ method }`.',
      hint: 'Mit `if (daten !== undefined) { … }` setzt du `optionen.headers` und `optionen.body`.',
    },
  ],
};
