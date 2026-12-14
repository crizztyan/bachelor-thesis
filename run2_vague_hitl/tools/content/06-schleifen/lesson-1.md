# Schleifen: for und for…of

**Rückblick:** Der Tracker hat eine Liste von Aufgaben (6.4) und kann Entscheidungen treffen (6.5). Bisher musstest du aber jedes Element einzeln ansprechen: `aufgaben[0]`, `aufgaben[1]` und so weiter. Bei 100 Aufgaben wäre das unmöglich. Die Lösung sind **Schleifen**.

## Wozu Schleifen?

Eine **Schleife** (englisch *loop*) wiederholt einen Codeblock mehrmals, ohne dass du den Code mehrfach schreiben musst. Das ist praktisch, wenn du „etwas für jede Aufgabe tun“ oder „etwas zehnmal wiederholen“ möchtest.

## Die `for`-Schleife

```js
for (let i = 0; i < 3; i++) {
  console.log(`Durchgang ${i}`);
}
```

**So liest du den Code:** In den runden Klammern stehen drei Teile, durch Semikolons getrennt:

1. `let i = 0` – **Start:** Eine **Zählervariable** `i` wird mit 0 angelegt. Sie läuft einmal zu Beginn.
2. `i < 3` – **Bedingung:** Vor jedem Durchgang wird geprüft, ob sie noch wahr ist. Ist sie falsch, endet die Schleife.
3. `i++` – **Schritt:** Nach jedem Durchgang wird `i` um 1 erhöht.

In den geschweiften Klammern steht der Code, der bei jedem Durchgang läuft. Die Schleife durchläuft `i` mit den Werten 0, 1 und 2. Bei 3 ist die Bedingung `3 < 3` falsch, und die Schleife endet.

**Ausgabe:** `Durchgang 0`, `Durchgang 1`, `Durchgang 2`.

Der Name `i` (für „Index“) ist eine verbreitete Konvention für den Zähler.

## Eine Liste mit `for` durchgehen

Zählervariable und Index passen perfekt zusammen: Der Zähler läuft von 0 bis zur Länge der Liste minus 1.

```js
const aufgaben = ['Variablen', 'Mathe', 'Text'];

for (let i = 0; i < aufgaben.length; i++) {
  console.log(`${i + 1}. ${aufgaben[i]}`);
}
```

**So liest du den Code:** Die Bedingung `i < aufgaben.length` stellt sicher, dass `i` höchstens 2 wird (der letzte gültige Index). In jedem Durchgang ist `aufgaben[i]` das aktuelle Element. Für die Nummerierung zeigen wir `i + 1`, weil Menschen bei 1 zu zählen beginnen.

**Ausgabe:** `1. Variablen`, `2. Mathe`, `3. Text`.

## Die `for…of`-Schleife: einfacher für Listen

Wenn du nur an den **Elementen** interessiert bist und nicht an der Position, geht es kürzer:

```js
const aufgaben = ['Variablen', 'Mathe', 'Text'];

for (const aufgabe of aufgaben) {
  console.log(`- ${aufgabe}`);
}
```

**So liest du den Code:** „Für jede `aufgabe` aus `aufgaben` …“. In jedem Durchgang enthält die Variable `aufgabe` das nächste Element. Du brauchst weder Zähler noch Index. Dass hier `const` statt `let` steht, ist korrekt: Bei jedem Durchgang wird eine **neue** Variable angelegt.

**Ausgabe:** `- Variablen`, `- Mathe`, `- Text`.

> Als Faustregel: Nimm `for…of`, wenn du die Elemente einer Liste brauchst, und die klassische `for`-Schleife, wenn du den Index oder eine feste Anzahl von Wiederholungen brauchst.

## Anwendung im Lern-Tracker: Lernzeit addieren

Zu jeder Aufgabe merkt sich der Tracker, wie viele Minuten du gelernt hast. Jetzt soll er die **Gesamtzeit** berechnen:

```js
const minuten = [20, 35, 15];
let summe = 0;

for (const m of minuten) {
  summe += m;
}

console.log(`Gelernt: ${summe} Minuten`);
```

**So liest du den Code:**

1. `summe` startet bei 0.
2. In jedem Durchgang wird die Minutenzahl des aktuellen Eintrags dazuaddiert (`+=` aus Einheit 6.2): erst 20, dann 55, dann 70.
3. Nach der Schleife wird das Ergebnis ausgegeben.

**Ausgabe:** `Gelernt: 70 Minuten`.

Dieses Muster („Variable vor der Schleife anlegen, in der Schleife verändern“) begegnet dir ständig.

Es gibt noch weitere Schleifenarten (z. B. `while`). Für den Anfang reichen die beiden hier vorgestellten völlig aus.

## Typische Fehler

> **Endlosschleife:** `for (let i = 0; i < 5; i--)` zählt rückwärts, `i < 5` bleibt immer wahr, und die Schleife endet nie. Die Seite friert ein. Prüfe immer, ob sich der Zähler in Richtung des Endes bewegt.

> **Off-by-one-Fehler:** `i <= aufgaben.length` läuft einen Durchgang zu weit. Das letzte `aufgaben[i]` ist `undefined`. Verwende `<`.

> **`const` als Zähler:** `for (const i = 0; i < 3; i++)` führt zu einem Fehler, weil `i++` die Konstante ändern will. Nimm `let`.

> **`in` statt `of`:** `for (const x in liste)` liefert die **Indizes** als Text, nicht die Elemente. Für Elemente brauchst du `of`.

## Begriffe in Kürze

- **Schleife** – wiederholt Code mehrmals.
- **Durchgang (Iteration)** – eine einzelne Wiederholung.
- **Zähler** – Variable, die mitzählt (`i`).
- **`for`** – Schleife mit Start, Bedingung und Schritt.
- **`for…of`** – Schleife über die Elemente einer Liste.
- **Endlosschleife** – Schleife, deren Bedingung nie falsch wird.
