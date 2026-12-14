# Fehler behandeln: Bedingungen, try…catch und throw

**Rückblick:** Du weißt jetzt, welche Fehlerarten es gibt und wie du Meldungen liest. Besser als Fehler zu suchen ist, sie **gar nicht erst entstehen zu lassen** oder sauber auf sie zu **reagieren**. Dafür gibt es drei Mittel.

## 1. Fehler mit Bedingungen vermeiden

Viele Fehler kannst du verhindern, indem du Werte **prüfst**, bevor du sie verwendest:

```js
function titelAnzeigen(aufgabe) {
  if (aufgabe && aufgabe.titel) {
    return aufgabe.titel;
  }
  return '(ohne Titel)';
}

console.log(titelAnzeigen({ titel: 'Mathe' }));
console.log(titelAnzeigen({}));
console.log(titelAnzeigen(null));
```

**So liest du den Code:** `aufgabe && aufgabe.titel` ist nur wahr, wenn `aufgabe` existiert (nicht `null` oder `undefined`) **und** einen Titel hat. Wäre `aufgabe` `null`, würde ein direkter Zugriff auf `aufgabe.titel` einen `TypeError` auslösen. Dank `&&` wird der zweite Teil dann gar nicht erst ausgewertet.

**Ausgabe:** `Mathe`, `(ohne Titel)`, `(ohne Titel)`.

Auch beim Rechnen lohnt sich die Prüfung. Im Tracker würde `erledigt / gesamt` bei einer leeren Liste (`gesamt` ist 0) `NaN` ergeben:

```js
function fortschritt(erledigt, gesamt) {
  if (gesamt === 0) {
    return 0;
  }
  return Math.round(erledigt / gesamt * 100);
}

console.log(fortschritt(0, 0));
console.log(fortschritt(2, 4));
```

**Ausgabe:** `0` und `50`.

## 2. Fehler abfangen mit `try … catch`

Manche Fehler lassen sich nicht im Voraus vermeiden, etwa ungültige Daten von außen. Mit `try … catch` **fängst du sie ab**, sodass das Programm weiterläuft:

```js
function ladeAufgaben(text) {
  try {
    return JSON.parse(text);
  } catch (fehler) {
    console.log(`Daten konnten nicht gelesen werden (${fehler.name})`);
    return [];
  } finally {
    console.log('Ladeversuch beendet');
  }
}

console.log(ladeAufgaben('[1, 2]'));
console.log(ladeAufgaben('kaputt'));
```

**So liest du den Code:**

1. Im `try`-Block steht Code, der fehlschlagen könnte. Läuft alles gut, wird der `catch`-Block übersprungen.
2. Tritt im `try`-Block ein Fehler auf, springt das Programm **sofort** in den `catch`-Block. Der Fehler steckt im Parameter `fehler`.
3. Der optionale `finally`-Block läuft **immer**, ob mit oder ohne Fehler. Er eignet sich zum Aufräumen.

**Ausgabe:** `Ladeversuch beendet`, `[1, 2]`, dann `Daten konnten nicht gelesen werden (SyntaxError)`, `Ladeversuch beendet` und `[]`. Der `finally`-Block läuft jeweils, **bevor** das Ergebnis der Funktion ausgegeben wird.

## 3. Eigene Fehler auslösen mit `throw`

Du kannst selbst einen Fehler auslösen, wenn eine Funktion etwas Ungültiges bekommt, mit dem sie nicht sinnvoll arbeiten kann:

```js
function teile(a, b) {
  if (b === 0) {
    throw new Error('Division durch null');
  }
  return a / b;
}

try {
  console.log(teile(6, 3));
  console.log(teile(1, 0));
  console.log('Wird nicht erreicht');
} catch (fehler) {
  console.log(`Fehler: ${fehler.message}`);
}
```

**So liest du den Code:** `throw new Error('…')` erzeugt ein Fehlerobjekt und **wirft** es. Die Funktion wird sofort verlassen. Der Fehler wandert nach oben, bis ihn ein `catch` fängt (oder das Programm abbricht). Die Zeile `Wird nicht erreicht` wird übersprungen, weil schon beim zweiten Aufruf der Fehler geworfen wurde.

**Ausgabe:** `2` und `Fehler: Division durch null`.

> **Faustregel:** Verwende Bedingungen für Fälle, mit denen du rechnest (leere Eingabe, leere Liste), und `try … catch` für Dinge, die du nicht in der Hand hast (Netzwerk, fremde Daten).

## Typische Fehler

> **Leerer `catch`-Block:** Ein Fehler, der verschluckt wird, ist später kaum zu finden. Gib mindestens eine Meldung aus.

> **`throw` mit einem Text:** `throw 'Fehler'` funktioniert, aber ohne Stacktrace. Verwende `throw new Error('Fehler')`.

> **Zu viel in einen `try`-Block packen:** Wenn alles im `try` steht, weißt du nicht mehr, wo der Fehler entstand. Schütze nur die riskante Stelle.

> **Asynchrone Fehler übersehen:** Bei `fetch` brauchst du `await` im `try`-Block, sonst geht der Fehler am `catch` vorbei (Einheit 6.11).

## Begriffe in Kürze

- **`try … catch … finally`** – Code ausprobieren, Fehler abfangen, immer aufräumen.
- **`throw`** – löst einen Fehler aus.
- **`Error`** – Fehlerobjekt mit `name` und `message`.
- **Validierung** – Prüfen von Werten, bevor man sie benutzt.
