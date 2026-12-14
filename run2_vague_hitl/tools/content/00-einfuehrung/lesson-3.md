# Dein erstes JavaScript-Programm

**Rückblick:** Webseiten bestehen aus HTML (Inhalt), CSS (Aussehen) und JavaScript (Verhalten). In dieser Lektion lernst du die Grundregeln, nach denen JavaScript-Code geschrieben wird. Sie gelten für den gesamten Kurs.

## Anweisungen werden der Reihe nach ausgeführt

Ein JavaScript-Programm besteht aus **Anweisungen**. Der Browser liest sie von oben nach unten und führt jede nacheinander aus. Jede Anweisung endet üblicherweise mit einem **Semikolon**.

```js
console.log('Lern-Tracker gestartet');
console.log('Aufgabe 1: Variablen verstehen');
console.log('Aufgabe 2: Schleifen üben');
```

**Ausgabe:** drei Zeilen, genau in dieser Reihenfolge. Würdest du die Zeilen vertauschen, würde sich auch die Ausgabe vertauschen.

## Die Konsole in deinem Browser

Die Konsole ist dein wichtigstes Werkzeug beim Lernen. Du öffnest sie in den **Entwicklerwerkzeugen** des Browsers, meist mit der Taste **F12** (oder `Strg + Umschalt + I`, am Mac `Cmd + Option + I`). Dort wählst du den Reiter „Konsole“. Hier erscheinen alle Ausgaben von `console.log()` und alle Fehlermeldungen deiner Seite.

## Rechnen und Ausgeben

`console.log()` kann auch Rechenergebnisse ausgeben. JavaScript berechnet zuerst den Ausdruck in der Klammer und gibt dann das Ergebnis aus.

```js
console.log(3 + 2);
console.log('3 + 2');
```

**So liest du den Code:** In der ersten Zeile steht **keine** Anführungszeichen. JavaScript rechnet und gibt `5` aus. In der zweiten Zeile steht `3 + 2` in Anführungszeichen. Es ist deshalb ein **Text** und wird unverändert ausgegeben: `3 + 2`.

## Kommentare

Ein **Kommentar** ist eine Notiz für Menschen. JavaScript ignoriert ihn. Kommentare erklären, **warum** etwas im Code steht.

```js
// Das ist ein einzeiliger Kommentar
console.log('Sichtbar'); // Auch hinter Code möglich

/* Mehrzeilige Kommentare
   stehen zwischen Schrägstrich-Stern und Stern-Schrägstrich. */
```

## Groß- und Kleinschreibung zählt

JavaScript unterscheidet strikt zwischen Groß- und Kleinbuchstaben. `console` ist **nicht** dasselbe wie `Console`. Probiere es aus, indem du auf „Ausführen“ klickst:

```js
console.log('Das funktioniert');
Console.log('Das erzeugt einen Fehler');
```

Die erste Zeile funktioniert. Die zweite führt zu einem Fehler.

## Fehlermeldungen lesen

Fehler sind beim Programmieren völlig normal. Selbst erfahrene Entwicklerinnen und Entwickler sehen sie täglich. Wichtig ist, die Meldung **zu lesen**: Sie sagt dir meistens genau, was nicht stimmt. Bei obigem Beispiel steht dort sinngemäß: `Console is not defined` – „`Console` ist nicht definiert“. JavaScript kennt also kein Ding mit dem Namen `Console`, weil es `console` heißt.

## Typische Fehler

> **Anführungszeichen vergessen oder nicht zusammenpassend:** `console.log('Hallo);` oder `console.log('Hallo");` führt zu einer Fehlermeldung (SyntaxError). Öffnendes und schließendes Zeichen müssen gleich sein.

> **Klammern vergessen:** Zu jeder öffnenden Klammer `(` gehört eine schließende `)`.

> **Groß-/Kleinschreibung:** `Console.log`, `console.Log` oder `CONSOLE.LOG` funktionieren nicht.

## Begriffe in Kürze

- **Anweisung** – ein einzelner Befehl, meist mit `;` am Ende.
- **Ausdruck** – etwas, das einen Wert ergibt, z. B. `3 + 2`.
- **Kommentar** – Notiz im Code, die ignoriert wird (`// …`).
- **Syntaxfehler** – der Code ist formal falsch geschrieben (z. B. fehlendes Anführungszeichen).
- **Fehlermeldung** – Hinweis des Browsers, was schiefgelaufen ist.

## Ausblick

Im nächsten Abschnitt, **Variablen**, lernst du, Informationen wie den Titel deines Trackers oder die Anzahl erledigter Aufgaben unter einem Namen zu speichern. Damit beginnt der eigentliche Bau des Lern-Trackers.
