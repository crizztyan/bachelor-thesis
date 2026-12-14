# Elemente hinzufügen, entfernen und umwandeln

**Rückblick:** Du kannst jetzt eine Liste anlegen, lesen und ändern. Im Tracker kommen aber ständig Aufgaben dazu und werden gelöscht. Dafür bringt jedes Array passende Methoden mit.

## Hinzufügen und entfernen

Es gibt vier Methoden, die man sich am besten als Paare merkt:

| Aktion | am **Ende** | am **Anfang** |
|---|---|---|
| hinzufügen | `push()` | `unshift()` |
| entfernen | `pop()` | `shift()` |

Merkhilfe: **push** und **pop** arbeiten hinten, **unshift** und **shift** vorne.

```js
const aufgaben = ['Variablen'];
aufgaben.push('Mathe');
aufgaben.push('Text');
aufgaben.unshift('Einführung');
console.log(aufgaben);

const letzte = aufgaben.pop();
const erste = aufgaben.shift();
console.log(letzte);
console.log(erste);
console.log(aufgaben);
```

**So liest du den Code:**

1. Start: `['Variablen']`.
2. `push('Mathe')` und `push('Text')` hängen hinten an: `['Variablen', 'Mathe', 'Text']`.
3. `unshift('Einführung')` setzt vorne ein: `['Einführung', 'Variablen', 'Mathe', 'Text']`.
4. `pop()` entfernt das **letzte** Element und **gibt es zurück**. Wir speichern es in `letzte`.
5. `shift()` entfernt das **erste** Element und gibt es zurück. Es landet in `erste`.
6. Übrig bleibt `['Variablen', 'Mathe']`.

**Ausgabe:** die Liste mit vier Elementen, dann `Text`, `Einführung` und `['Variablen', 'Mathe']`.

Die vier Methoden **verändern das Array selbst**. Anders als bei Strings entsteht keine Kopie.

## Liste in Text und zurück: `join()` und `split()`

Oft möchte man eine Liste als Text anzeigen, oder einen Text in eine Liste zerlegen. Zum Beispiel soll der Nutzer im Tracker Schlagwörter (Tags) durch Kommas getrennt eintippen können.

```js
const tags = ['js', 'anfänger', 'tracker'];
console.log(tags.join(', '));

const eingabe = 'js,anfänger,tracker';
console.log(eingabe.split(','));
```

**So liest du den Code:**

1. `join(', ')` setzt alle Elemente zu **einem Text** zusammen und fügt zwischen ihnen den angegebenen Trenner ein.
2. `split(',')` ist das Gegenstück. Es teilt einen **Text** an jedem Komma in einzelne Teile und liefert ein Array. `split` ist eine Methode von Strings, nicht von Arrays.

**Ausgabe:** `js, anfänger, tracker` und danach das Array `['js', 'anfänger', 'tracker']`.

## Typische Fehler

> **`push` und `unshift` verwechseln:** `push` fügt hinten an, `unshift` vorne. Prüfe das Ergebnis mit `console.log`.

> **Rückgabewert falsch verstehen:** `aufgaben.push('X')` liefert die neue **Länge** der Liste, nicht die Liste selbst. Schreibe nicht `aufgaben = aufgaben.push('X')`, sonst enthält `aufgaben` plötzlich eine Zahl.

> **Leere Liste:** `pop()` und `shift()` liefern bei einer leeren Liste `undefined`.

> **`split` ohne Trenner:** `'a,b'.split()` ergibt `['a,b']` (ein Element). Gib den Trenner an: `split(',')`.

## Begriffe in Kürze

- **`push()` / `pop()`** – am Ende hinzufügen bzw. entfernen.
- **`unshift()` / `shift()`** – am Anfang hinzufügen bzw. entfernen.
- **`join()`** – Array zu Text.
- **`split()`** – Text zu Array.
- **Rückgabewert** – das Ergebnis, das eine Methode zurückliefert.
