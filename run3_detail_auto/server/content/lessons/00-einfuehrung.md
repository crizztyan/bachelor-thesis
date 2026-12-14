---
slug: einfuehrung
position: 0
title: Einführung – JavaScript, HTML und CSS
summary: Was ist JavaScript, wofür braucht man es und wie arbeitet es mit HTML und CSS zusammen?
minutes: 20
mdn: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript
goals:
  - Du kannst erklären, welche Aufgabe HTML, CSS und JavaScript auf einer Webseite haben.
  - Du weißt, wo JavaScript ausgeführt wird und dass es nichts mit Java zu tun hat.
  - Du kannst ein Skript in eine HTML-Seite einbinden.
  - Du kannst mit console.log() eine erste Ausgabe erzeugen und kennst den Ablauf des Kurses.
---

## Das Web besteht aus drei Sprachen

Jede Webseite, die du kennst, wird aus drei Bausteinen zusammengesetzt. Jeder Baustein hat eine klar abgegrenzte Aufgabe:

| Sprache | Aufgabe | Vergleich mit einem Haus |
| --- | --- | --- |
| **HTML** | Struktur und Inhalt: Überschriften, Absätze, Bilder, Links | Mauern, Türen und Fenster |
| **CSS** | Aussehen: Farben, Schriften, Abstände, Layout | Anstrich, Möbel, Einrichtung |
| **JavaScript** | Verhalten: Reaktion auf Klicks, Berechnungen, Daten nachladen | Licht, Türklingel, Heizung |

Ohne HTML gäbe es nichts anzuzeigen. Ohne CSS sähe alles schlicht aus. Ohne JavaScript wäre die Seite statisch: Sie zeigt etwas an, aber sie *reagiert* nicht auf dich.

:::info Voraussetzungen
Du musst HTML und CSS nicht beherrschen. Wir erklären alles, was wir brauchen, an Ort und Stelle. Ein Grundverständnis, dass HTML aus „Elementen“ wie `<p>Text</p>` besteht, hilft aber.
:::

### Alle drei im Zusammenspiel

Das folgende Beispiel enthält alle drei Sprachen in einem Dokument. Klicke auf **Ausführen** und danach auf den Button in der Vorschau. Du darfst den Code auch verändern, zum Beispiel die Farbe oder den Text.

```html run
<!-- HTML: die Struktur -->
<h1 id="titel">Hallo Welt</h1>
<button id="knopf">Klick mich</button>

<style>
  /* CSS: das Aussehen */
  body { font-family: sans-serif; padding: 1rem; }
  h1 { color: #0b5c8c; }
  button { font-size: 1rem; padding: 0.5rem 1rem; }
</style>

<script>
  // JavaScript: das Verhalten
  const knopf = document.querySelector('#knopf');
  const titel = document.querySelector('#titel');
  knopf.addEventListener('click', () => {
    titel.textContent = 'Du hast geklickt!';
  });
</script>
```

Was passiert hier?

1. Das **HTML** legt eine Überschrift und einen Button an.
2. Das **CSS** färbt die Überschrift ein.
3. Das **JavaScript** wartet auf einen Klick und ändert dann den Text der Überschrift.

Du musst den Code jetzt noch nicht vollständig verstehen. Am Ende des Kurses wirst du solche Programme selbst schreiben können.

### Kurz gefasst

- HTML = Struktur, CSS = Aussehen, JavaScript = Verhalten.
- Alle drei arbeiten zusammen, haben aber jeweils ihre eigene Aufgabe.

## Was ist JavaScript?

JavaScript ist eine **Programmiersprache**. Mit ihr gibst du dem Computer Anweisungen, die er der Reihe nach abarbeitet. Das kann zum Beispiel sein:

- Zahlen berechnen (Warenkorb-Summe),
- Texte verarbeiten (Eingabe prüfen),
- Inhalte der Seite verändern (Menü ein- und ausklappen),
- Daten aus dem Internet laden (Wetterbericht).

### Wo läuft JavaScript?

Ursprünglich wurde JavaScript nur für **Webbrowser** entwickelt. Jeder moderne Browser (Firefox, Chrome, Safari, Edge) hat eine eingebaute JavaScript-Engine, die den Code ausführt. Deshalb brauchst du für diesen Kurs **nichts zu installieren**: Dein Browser genügt.

Heute läuft JavaScript auch außerhalb des Browsers, zum Beispiel auf Servern (mit Node.js). In diesem Kurs konzentrieren wir uns auf den Browser, denn dort steht JavaScript im Zusammenspiel mit HTML und CSS.

### Wichtige Eigenschaften

- **Interpretiert:** Du musst deinen Code nicht in einem eigenen Schritt „übersetzen“. Der Browser liest und führt ihn direkt aus.
- **Standardisiert:** Die Sprache ist unter dem Namen *ECMAScript* genormt. Browser setzen diesen Standard um.
- **Weit verbreitet:** JavaScript ist die einzige Programmiersprache, die alle Browser direkt verstehen.

:::warn Java ist nicht JavaScript
Trotz des ähnlichen Namens sind Java und JavaScript zwei völlig verschiedene Sprachen. Der Name war eine Marketingentscheidung aus den 1990er-Jahren. Wenn du also Java-Tutorials findest, helfen dir diese bei JavaScript nicht weiter.
:::

## JavaScript in eine Seite einbinden

Der Browser muss wissen, welcher Teil einer Datei JavaScript ist. Dafür gibt es das HTML-Element `<script>`. Es gibt zwei Möglichkeiten.

### Variante 1: Direkt in der HTML-Datei

```html
<script>
  console.log('Hallo aus der HTML-Datei!');
</script>
```

Das ist praktisch für kleine Tests, wird aber schnell unübersichtlich.

### Variante 2: Als eigene Datei (empfohlen)

Du speicherst den Code in einer Datei mit der Endung `.js` und verweist darauf:

```html
<script src="skript.js" defer></script>
```

Das hat mehrere Vorteile: HTML und JavaScript bleiben getrennt, du kannst dieselbe Datei auf mehreren Seiten nutzen, und der Code lässt sich leichter pflegen.

### Warum `defer`?

Der Browser liest eine HTML-Seite von oben nach unten. Steht ein Skript am Anfang, ist der Rest der Seite noch gar nicht geladen, das Skript findet also die Elemente nicht, mit denen es arbeiten soll. Das Attribut `defer` sagt dem Browser: „Lade das Skript, aber führe es erst aus, wenn die komplette Seite eingelesen ist.“ Das ist die einfachste und sicherste Lösung.

:::tip Merke dir
`<script src="datei.js" defer></script>` im `<head>` der Seite ist die moderne Standard-Schreibweise.
:::

### Kurz gefasst

- `<script>` bindet JavaScript ein: entweder direkt oder über `src`.
- Externe Dateien mit `defer` sind die beste Wahl.

## Dein erster Code

Der einfachste Weg, ein Ergebnis zu sehen, ist `console.log()`. Der Befehl schreibt eine Nachricht in die **Konsole**, einen Textbereich, der zu den Entwicklerwerkzeugen deines Browsers gehört.

In diesem Kurs hat jedes Beispiel mit dem Button **Ausführen** eine eigene Ausgabe direkt darunter. Probiere es aus:

```js run
console.log('Hallo Welt!');
console.log('Ich lerne JavaScript.');
```

### Aufbau eines Programms

- Ein Programm besteht aus **Anweisungen** (engl. *statements*). Jede Anweisung ist ein Befehl.
- Anweisungen werden **von oben nach unten** ausgeführt.
- Am Ende einer Anweisung steht üblicherweise ein Semikolon `;`.
- Text steht in Anführungszeichen: `'Hallo'`.
- Mit `//` beginnt ein **Kommentar**. Der Browser ignoriert ihn, er ist nur für Menschen gedacht.

```js run
// Das ist ein Kommentar und wird nicht ausgeführt.
console.log('Erste Zeile');
console.log('Zweite Zeile'); // auch hier hinten darf ein Kommentar stehen
```

### Rechnen geht sofort

JavaScript kann auch rechnen. Probiere es aus und ändere die Zahlen:

```js run
console.log(2 + 3);
console.log(10 * 4);
console.log('Zwei plus drei ist', 2 + 3);
```

:::tip Experimentieren ist erlaubt
Du kannst nichts kaputt machen. Wenn dein Code einen Fehler enthält, zeigt dir die Ausgabe eine Fehlermeldung an. Lies sie in Ruhe, korrigiere den Code und führe ihn erneut aus. Fehler gehören zum Programmieren dazu.
:::

## So funktioniert dieser Kurs

Der Kurs folgt dem Lehrplan „JavaScript fundamentals“ der Mozilla Developer Network (MDN). Er besteht aus 15 Lerneinheiten, die aufeinander aufbauen:

| Teil | Einheiten | Inhalt |
| --- | --- | --- |
| Grundlagen der Sprache | 1–6 | Variablen, Rechnen, Text, Arrays, Bedingungen, Schleifen |
| Bausteine | 7–8 | Funktionen und Objekte |
| JavaScript im Browser | 9–10 | DOM und Ereignisse |
| Daten und Netzwerk | 11–13 | Asynchronität, fetch(), JSON |
| Praxis | 14–15 | Bibliotheken und Frameworks, Fehlersuche |

### Der rote Faden: eine Aufgabenliste

Während des Kurses entsteht Stück für Stück eine kleine **Aufgabenliste**, wie du sie von To-do-Apps kennst. Zuerst speicherst du Daten, dann verarbeitest du sie und am Ende zeigst du sie auf einer Webseite an und lädst sie vom Server. So siehst du, wie die einzelnen Themen zusammenpassen.

### Ablauf einer Einheit

1. Lies die Lektion Abschnitt für Abschnitt. Probiere die Beispiele aus und verändere sie.
2. Mache das Quiz am Ende der Einheit. Es enthält Fragen mit einer Antwort, mit mehreren Antworten, offene Fragen und kleine Programmieraufgaben.
3. Eine Einheit gilt als **bestanden**, wenn du mindestens **80 %** der Fragen richtig beantwortest.
4. Hast du Fehler gemacht, kannst du die **falschen Fragen gezielt üben** oder das **Quiz jederzeit wiederholen**.

:::tip Tipp zum Lernen
Lerne lieber täglich 20 Minuten als einmal pro Woche drei Stunden. Und schreibe Beispiele immer selbst ab oder verändere sie. Nur Lesen reicht beim Programmieren nicht.
:::

### Ausblick

In der nächsten Einheit lernst du **Variablen** kennen: Das sind benannte Behälter, in denen dein Programm Informationen speichert. Sie sind die Grundlage für alles Weitere.
