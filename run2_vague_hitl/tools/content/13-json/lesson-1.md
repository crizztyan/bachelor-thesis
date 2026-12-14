# JSON: das Datenformat des Webs

**Rückblick:** Beim Laden und Senden von Daten mit `fetch()` bist du immer wieder auf `JSON` gestoßen: `antwort.json()`, `JSON.stringify(aufgabe)`. Es ist Zeit, dieses Format zu verstehen. Du brauchst es auch, damit der Tracker Daten **speichern** kann, denn über das Netzwerk und im Browser-Speicher lassen sich nur **Texte** ablegen, keine Objekte.

## Was ist JSON?

**JSON** steht für **J**ava**S**cript **O**bject **N**otation. Es ist ein **Textformat** zur Darstellung von Daten, das der Schreibweise von JavaScript-Objekten ähnelt. Es hat sich zum Standard für den Datenaustausch im Web entwickelt, weil es für Menschen lesbar und für fast jede Programmiersprache verständlich ist.

So könnten die Daten des Lern-Trackers als JSON aussehen:

```json
{
  "titel": "Mein Lern-Tracker",
  "aufgaben": [
    { "titel": "Variablen verstehen", "erledigt": true, "minuten": 25 },
    { "titel": "Schleifen üben", "erledigt": false, "minuten": 0 }
  ]
}
```

**So liest du den Code:** Außen steht ein **Objekt** in geschweiften Klammern. Es hat zwei Eigenschaften: `titel` (ein Text) und `aufgaben`. Die Eigenschaft `aufgaben` enthält ein **Array** in eckigen Klammern, dessen Elemente wieder Objekte sind. JSON kann also, genau wie JavaScript, **Objekte und Arrays beliebig verschachteln**. Auch ein Array allein kann ein vollständiges JSON-Dokument sein.

## Die Regeln von JSON

JSON ist **strenger** als ein JavaScript-Objekt im Code:

- Schlüssel stehen **immer in doppelten Anführungszeichen**: `"titel"` (nicht `titel` und nicht `'titel'`).
- Texte stehen in **doppelten** Anführungszeichen. Einfache sind **nicht** erlaubt.
- Erlaubte Werte: Text, Zahl, `true`/`false`, `null`, Objekt und Array.
- **Nicht** erlaubt: `undefined`, Funktionen, Kommentare und ein **Komma nach dem letzten Element**.

```text
{ "a": 1, }          ungültig: Komma am Ende
{ 'a': 1 }           ungültig: einfache Anführungszeichen
{ a: 1 }             ungültig: Schlüssel ohne Anführungszeichen
{ "a": undefined }   ungültig: undefined gibt es in JSON nicht
```

## JSON und JavaScript-Objekte: nicht dasselbe

Das ist eine häufige Verwechslung: Ein **JavaScript-Objekt** ist eine Datenstruktur im Arbeitsspeicher. **JSON** ist ein **Text**, der solche Daten beschreibt. Man muss zwischen beiden umwandeln:

- **Objekt → JSON-Text:** mit `JSON.stringify()`. Das braucht man **vor dem Senden oder Speichern**.
- **JSON-Text → Objekt:** mit `JSON.parse()`. Das braucht man **nach dem Empfangen oder Laden**.

In der nächsten Lektion wendest du beides an.

## Typische Fehler

> **Einfache Anführungszeichen:** `{'titel': 'Mathe'}` ist kein gültiges JSON. Nimm doppelte.

> **Komma am Ende:** `[1, 2, 3,]` ist in JSON ungültig.

> **JSON mit Objekt verwechseln:** Ein JSON-Text hat keine Eigenschaften. `jsonText.titel` ist `undefined`. Erst `JSON.parse()` macht daraus ein Objekt.

> **Kommentare in JSON:** JSON kennt keine Kommentare. `// …` führt zu einem Fehler beim Einlesen.

## Begriffe in Kürze

- **JSON** – Textformat für Daten, angelehnt an JavaScript-Objekte.
- **Serialisieren** – Daten in einen Text umwandeln (`JSON.stringify`).
- **Deserialisieren (Parsen)** – einen Text in Daten umwandeln (`JSON.parse`).
- **`null`** – Wert für „bewusst leer“, auch in JSON erlaubt.
