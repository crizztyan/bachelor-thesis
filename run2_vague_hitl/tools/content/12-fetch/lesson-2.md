# HTTP-Grundlagen, REST und CRUD

**Rückblick:** Mit `fetch()` kannst du Daten laden. Bisher haben wir nur gelesen. Der Tracker soll aber auch neue Aufgaben **speichern**, ändern und **löschen** können. Dafür musst du ein wenig über die Sprache wissen, in der Browser und Server miteinander reden.

## HTTP in Kürze

**HTTP** (HyperText Transfer Protocol) ist das Protokoll, mit dem Browser und Server Daten austauschen. Es folgt einem einfachen Frage-Antwort-Prinzip:

1. Der Browser sendet eine **Anfrage**: Sie enthält eine **Adresse** (URL), eine **Methode** („was soll passieren?“), optional zusätzliche Kopfzeilen (*Header*) und manchmal Daten (den *Body*).
2. Der Server sendet eine **Antwort** mit einem **Statuscode**, Kopfzeilen und meist einem Body.

Die wichtigsten **Methoden**:

| Methode | Bedeutung | Beispiel im Tracker |
|---|---|---|
| `GET` | Daten abrufen | Alle Aufgaben laden |
| `POST` | Neue Daten anlegen | Neue Aufgabe speichern |
| `PUT` | Vorhandene Daten ersetzen/ändern | Aufgabe ändern |
| `DELETE` | Daten löschen | Aufgabe löschen |

Wichtige **Statuscodes**: `200` OK, `201` erstellt, `204` OK ohne Inhalt, `400` fehlerhafte Anfrage, `404` nicht gefunden, `500` Serverfehler.

## REST und CRUD

**REST** ist ein verbreiteter Stil, Schnittstellen (*APIs*) zu gestalten. Die Grundidee: Jedes „Ding“ (hier: Aufgaben) hat eine **Adresse**, und die HTTP-Methode sagt, was damit geschehen soll.

- `/api/aufgaben` steht für **die Liste aller** Aufgaben.
- `/api/aufgaben/7` steht für **eine bestimmte** Aufgabe (mit der Nummer 7).

Die vier Grundoperationen für Daten heißen zusammen **CRUD**:

| CRUD | Bedeutung | HTTP-Methode | Beispiel |
|---|---|---|---|
| **C**reate | anlegen | `POST` | `POST /api/aufgaben` |
| **R**ead | lesen | `GET` | `GET /api/aufgaben/7` |
| **U**pdate | ändern | `PUT` | `PUT /api/aufgaben/7` |
| **D**elete | löschen | `DELETE` | `DELETE /api/aufgaben/7` |

## Anfragen mit fetch() senden

`fetch()` nimmt als zweites Argument ein Objekt mit **Optionen** entgegen. Ohne Optionen sendet es ein `GET`.

```javascript
// Create: neue Aufgabe anlegen
async function legeAufgabeAn(aufgabe) {
  const antwort = await fetch('/api/aufgaben', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(aufgabe),
  });
  if (!antwort.ok) {
    throw new Error(`Fehler ${antwort.status}`);
  }
  return await antwort.json();
}

// Delete: Aufgabe löschen
async function loescheAufgabe(id) {
  const antwort = await fetch(`/api/aufgaben/${id}`, { method: 'DELETE' });
  return antwort.ok;
}
```

**So liest du den Code:**

1. `method: 'POST'` legt die HTTP-Methode fest.
2. `headers` enthält Kopfzeilen. `Content-Type: application/json` teilt dem Server mit, dass der Body JSON ist.
3. `body` ist der Inhalt, der gesendet wird. Er muss **Text** sein, daher wandelt `JSON.stringify(aufgabe)` das Objekt in einen JSON-Text um (Details in der nächsten Einheit).
4. Beim Löschen genügt die Methode `DELETE` und die Adresse der Aufgabe. Die Nummer wird mit einem Template Literal in die Adresse eingebaut.
5. `loescheAufgabe` gibt `true` zurück, wenn der Server das Löschen bestätigt hat.

Für `PUT` sieht es genauso aus wie für `POST`, nur mit `method: 'PUT'` und der Adresse der bestehenden Aufgabe.

## Typische Fehler

> **Objekt statt Text als `body`:** `body: aufgabe` sendet nur `[object Object]`. Verwende `JSON.stringify(aufgabe)`.

> **`Content-Type` vergessen:** Dann weiß der Server nicht, dass er JSON bekommt, und lehnt die Anfrage oft ab.

> **Falsche Methode:** Mit `GET` kannst du nichts anlegen. Prüfe, ob du `POST`/`PUT`/`DELETE` brauchst.

> **Adresse falsch zusammengebaut:** `'/api/aufgaben' + id` (ohne `/`) ergibt `/api/aufgaben7`. Verwende ein Template Literal: `` `/api/aufgaben/${id}` ``.

## Begriffe in Kürze

- **HTTP** – Protokoll für die Kommunikation zwischen Browser und Server.
- **Anfrage / Antwort** – Request und Response.
- **Methode** – `GET`, `POST`, `PUT`, `DELETE`.
- **Statuscode** – Zahl, die das Ergebnis einer Anfrage beschreibt.
- **REST / API** – Stil bzw. Schnittstelle, über die Programme Daten austauschen.
- **CRUD** – Create, Read, Update, Delete.
