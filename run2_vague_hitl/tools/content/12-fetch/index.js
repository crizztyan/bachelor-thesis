module.exports = {
  code: '6.12',
  title: 'Netzwerkanfragen mit fetch()',
  summary: 'Der Tracker spricht mit einem Server: fetch(), HTTP-Methoden, REST und CRUD sowie die Stolpersteine von Single-Page-Apps.',
  outcomes: [
    'Verstehen, dass `fetch()` für asynchrone Netzwerkanfragen verwendet wird.',
    'Typische Ressourcen kennen: Text, JSON, Medien und Daten von REST-APIs mit den Grundideen von REST und CRUD.',
    'Single-Page-Apps (SPAs) und ihre Probleme bei Barrierefreiheit und Bedienbarkeit (Verlauf, Zurück-Knopf) einordnen.',
    'HTTP-Grundlagen verstehen: Methoden wie `GET`, `POST`, `PUT` und `DELETE` und ihre Verwendung mit `fetch()`.',
  ],
  questions: [
    {
      q: 'Was liefert `fetch(url)` zurück?',
      explanation: '`fetch()` liefert ein Promise, das mit einem Response-Objekt erfüllt wird, sobald die Antwort des Servers beginnt.',
      answers: [['Ein Promise auf ein Response-Objekt.', true], ['Direkt die Daten als Objekt.', false], ['Einen Text mit dem HTML der Seite.', false], ['Den Statuscode als Zahl.', false]],
    },
    {
      q: 'Welche HTTP-Methode verwendest du normalerweise, um **Daten abzurufen**?',
      explanation: '`GET` ruft Daten ab. `POST` legt neue Daten an, `PUT` ändert vorhandene, `DELETE` löscht.',
      answers: [['`GET`', true], ['`POST`', false], ['`PUT`', false], ['`DELETE`', false]],
    },
    {
      q: 'Wofür steht die Abkürzung CRUD?',
      explanation: 'CRUD sind die vier Grundoperationen für Daten: Create (anlegen), Read (lesen), Update (ändern), Delete (löschen).',
      answers: [['Create, Read, Update, Delete', true], ['Copy, Run, Upload, Download', false], ['Connect, Request, Use, Disconnect', false], ['Check, Reload, Update, Display', false]],
    },
    {
      q: 'Welche HTTP-Methode passt zur CRUD-Operation „Create“ (neue Aufgabe anlegen)?',
      explanation: 'Neue Ressourcen legt man bei REST üblicherweise mit `POST` an.',
      answers: [['`POST`', true], ['`GET`', false], ['`DELETE`', false], ['`HEAD`', false]],
    },
    {
      q: 'Der Server antwortet auf `fetch(\'/api/gibt-es-nicht\')` mit Status 404. Was passiert mit dem Promise von `fetch()`?',
      explanation: '`fetch()` lehnt nur bei Netzwerkfehlern ab. Bei Fehlerstatus wie 404 wird das Promise erfüllt, und man muss `antwort.ok` oder `antwort.status` selbst prüfen.',
      answers: [['Es wird **erfüllt**; `antwort.ok` ist `false`.', true], ['Es wird abgelehnt und löst direkt den `catch`-Block aus.', false], ['Es bleibt für immer ausstehend.', false], ['Es liefert automatisch `null`.', false]],
    },
    {
      q: 'Welches Problem haben Single-Page-Apps oft für Nutzer von Screenreadern?',
      explanation: 'Wenn nur Teile der Seite per JavaScript aktualisiert werden, bekommen Screenreader das nicht automatisch mit. Live-Regionen (`aria-live`) können helfen.',
      answers: [['Inhaltsänderungen werden nicht automatisch angekündigt.', true], ['Screenreader können JavaScript nicht lesen.', false], ['SPAs funktionieren nur ohne Text.', false], ['SPAs lassen sich nicht mit Tastatur bedienen.', false]],
    },
  ],
  exercises: [
    {
      title: 'Text laden und Fehler melden',
      description: [
        '**Ausgangslage:** Der Tracker lädt eine Textdatei von einem Server. Da es hier kein echtes Netzwerk gibt, bekommt deine Funktion die Abruf-Funktion als zweiten Parameter `abruf` übergeben. Sie verhält sich wie `fetch`.',
        '**Aufgabe:** Schreibe die **asynchrone** Funktion `ladeText(url, abruf)`. Sie ruft `abruf(url)` auf und wartet auf die Antwort. Ist `antwort.ok` nicht `true`, wirft sie einen Fehler mit dem Text `Fehler <status>` (zum Beispiel `Fehler 404`). Andernfalls gibt sie den Text der Antwort zurück (`await antwort.text()`).',
        '**Hinweis:** `throw new Error(...)` wirft einen Fehler.',
      ].join('\n\n'),
      starter: 'async function ladeText(url, abruf) {\n  // Dein Code\n}',
      solution: "async function ladeText(url, abruf) {\n  const antwort = await abruf(url);\n  if (!antwort.ok) {\n    throw new Error(`Fehler ${antwort.status}`);\n  }\n  return await antwort.text();\n}",
      tests: [
        { desc: 'Erfolgreiche Antwort liefert den Text', expr: 'ladeText("/hallo.txt", async () => ({ ok: true, status: 200, text: async () => "Hallo" }))', expected: 'Hallo' },
        { desc: 'Status 404 führt zum Fehler "Fehler 404"', expr: '(async () => { try { await ladeText("/x", async () => ({ ok: false, status: 404 })); return "kein Fehler"; } catch (e) { return e.message; } })()', expected: 'Fehler 404' },
        { desc: 'Die übergebene Adresse wird verwendet', expr: '(async () => { let gesehen; await ladeText("/a.txt", async (u) => { gesehen = u; return { ok: true, status: 200, text: async () => "" }; }); return gesehen; })()', expected: '/a.txt' },
      ],
    },
    {
      title: 'Neue Aufgabe an den Server senden (POST)',
      description: [
        '**Ausgangslage:** Der Tracker schickt eine neue Aufgabe als JSON an den Server. Wieder bekommst du die Abruf-Funktion `abruf` als Parameter.',
        '**Aufgabe:** Schreibe die **asynchrone** Funktion `sendeAufgabe(url, aufgabe, abruf)`. Sie ruft `abruf(url, optionen)` auf. Die Optionen enthalten: die Methode `"POST"`, die Kopfzeile `"Content-Type": "application/json"` (im Objekt `headers`) und als `body` die Aufgabe als JSON-Text (`JSON.stringify(aufgabe)`). Zurückgegeben wird die als JSON gelesene Antwort (`await antwort.json()`).',
        '**Hinweis:** `abruf(url, { method: …, headers: { … }, body: … })`.',
      ].join('\n\n'),
      starter: 'async function sendeAufgabe(url, aufgabe, abruf) {\n  // Dein Code\n}',
      solution: "async function sendeAufgabe(url, aufgabe, abruf) {\n  const antwort = await abruf(url, {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify(aufgabe),\n  });\n  return await antwort.json();\n}",
      tests: [
        {
          desc: 'Anfrage enthält Methode, Kopfzeile und JSON-Body',
          expr: 'sendeAufgabe("/api/aufgaben", { titel: "Neu" }, async (url, opts) => ({ ok: true, status: 201, json: async () => ({ url, method: opts.method, kopf: opts.headers["Content-Type"], body: opts.body }) }))',
          expected: { url: '/api/aufgaben', method: 'POST', kopf: 'application/json', body: '{"titel":"Neu"}' },
        },
      ],
    },
    {
      title: 'Aufgabe löschen (DELETE)',
      description: [
        '**Ausgangslage:** Der Tracker löscht eine Aufgabe auf dem Server. Die Adresse einer einzelnen Aufgabe ist `/api/aufgaben/<id>`.',
        '**Aufgabe:** Schreibe die **asynchrone** Funktion `loescheAufgabe(id, abruf)`. Sie ruft `abruf` mit der Adresse `/api/aufgaben/<id>` und den Optionen `{ method: "DELETE" }` auf und gibt `true` zurück, wenn `antwort.ok` wahr ist, sonst `false`.',
        '**Beispiel:** `loescheAufgabe(7, abruf)` ruft `abruf("/api/aufgaben/7", { method: "DELETE" })` auf.',
      ].join('\n\n'),
      starter: 'async function loescheAufgabe(id, abruf) {\n  // Dein Code\n}',
      solution: "async function loescheAufgabe(id, abruf) {\n  const antwort = await abruf(`/api/aufgaben/${id}`, { method: 'DELETE' });\n  return antwort.ok;\n}",
      tests: [
        { desc: 'Erfolg ergibt true und richtigen Aufruf', expr: '(async () => { let aufruf; const mock = async (u, o) => { aufruf = [u, o.method]; return { ok: true, status: 204 }; }; const r = await loescheAufgabe(7, mock); return [r, aufruf]; })()', expected: [true, ['/api/aufgaben/7', 'DELETE']] },
        { desc: 'Fehlerstatus ergibt false', expr: 'loescheAufgabe(3, async () => ({ ok: false, status: 404 }))', expected: false },
      ],
    },
  ],
};
