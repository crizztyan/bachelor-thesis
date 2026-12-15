---
slug: bibliotheken
position: 14
title: Bibliotheken und Frameworks – Fertigen Code nutzen
summary: Du lernst, was Code von Drittanbietern ist, wann Bibliotheken und Frameworks helfen, worin sie sich unterscheiden und warum du nicht immer eines brauchst.
minutes: 30
mdn: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/Introduction
goals:
  - Du kannst erklären, was Code von Drittanbietern ist und warum Entwicklerinnen und Entwickler ihn nutzen.
  - Du kannst Bibliotheken (libraries) und Frameworks unterscheiden und das Prinzip „Inversion of Control“ erklären.
  - Du kannst Vorteile und Nachteile von Frameworks gegeneinander abwägen und weißt, wann reines JavaScript besser ist.
  - Du kennst Kriterien, um eine Bibliothek auszuwählen, und weißt, wie man sie in ein Projekt einbindet.
---

## Fremder Code im eigenen Projekt

### Wo stehen wir?

Du hast in den letzten Einheiten alles Wichtige gelernt, um eine Aufgabenliste mit reinem JavaScript zu bauen: Funktionen (Einheit 7), Objekte (8), das DOM (9), Ereignisse (10), Daten laden mit `fetch()` (12) und JSON (13). Dein Code besteht dabei fast nur aus Dingen, die du selbst geschrieben hast.

In echten Projekten ist das nicht üblich. Fast niemand schreibt alles allein. In dieser Einheit lernst du, **fertigen Code von anderen** sinnvoll zu nutzen und zu beurteilen. Diese Einheit ist überwiegend Theorie, mit ein paar kleinen Beispielen zum Ausprobieren.

### Was ist Code von Drittanbietern?

**Code von Drittanbietern** (*third-party code*) ist Funktionalität, die jemand anderes geschrieben hat und die du in deinem eigenen Projekt verwenden darfst. Du bist die erste Partei, der Browser ist die zweite, und die Autorinnen und Autoren des fremden Codes sind die dritte.

Du kennst das Prinzip schon im Kleinen: Wenn du `Math.round()` oder `console.log()` aufrufst, nutzt du Code, den du nicht selbst geschrieben hast. Der Unterschied ist, dass diese Funktionen im Browser **eingebaut** sind. Bibliotheken und Frameworks sind Code, den du **zusätzlich** in dein Projekt holst.

### Eine eigene Mini-Bibliothek

Das Grundprinzip lässt sich gut mit deinem eigenen Code zeigen: Du sammelst nützliche Hilfsfunktionen an einer Stelle und benutzt sie überall wieder. Eine Sammlung solcher Funktionen ist eine winzige **Bibliothek**.

```js run
const aufgabenHilfe = {
  kuerzen(text, maxLaenge) {
    if (text.length <= maxLaenge) return text;
    return text.slice(0, maxLaenge - 1) + '…';
  },
  prozentErledigt(aufgaben) {
    if (aufgaben.length === 0) return 0;
    const anzahlErledigt = aufgaben.filter((aufgabe) => aufgabe.erledigt).length;
    return Math.round((anzahlErledigt / aufgaben.length) * 100);
  },
};

const aufgaben = [
  { titel: 'JavaScript-Lektion lesen und alle Beispiele ausprobieren', erledigt: true },
  { titel: 'Quiz bestehen', erledigt: false },
  { titel: 'Pflanzen gießen', erledigt: true },
  { titel: 'Fahrrad reparieren', erledigt: false },
];

console.log(aufgabenHilfe.kuerzen(aufgaben[0].titel, 25));
console.log(aufgabenHilfe.prozentErledigt(aufgaben) + ' % erledigt');
```

```text
JavaScript-Lektion lesen…
50 % erledigt
```

Du hast die Funktionen einmal geschrieben und kannst sie in jedem Teil des Programms (und in jedem späteren Projekt) aufrufen, ohne den Code zu kopieren. Genau das ist der Gedanke hinter fremden Bibliotheken: Jemand anderes hat die Hilfsfunktionen geschrieben und gründlich getestet, und du verwendest sie.

Probiere aus: Ändere die maximale Länge in `kuerzen()`. Füge der Mini-Bibliothek eine dritte Funktion hinzu, zum Beispiel `anzahlOffen(aufgaben)`.

## Warum fremden Code verwenden?

Warum nicht alles selbst schreiben? Dafür gibt es drei gute Gründe.

### 1. Effizienz und Produktivität

Du sparst Zeit. Ein Diagramm zu zeichnen, ein Datum für verschiedene Sprachen zu formatieren oder eine 3D-Szene darzustellen: Das sind Probleme, an denen Teams monatelang gearbeitet haben. Mit fertigem Code löst du sie in einer Stunde. So kannst du dich auf das konzentrieren, was **dein** Projekt besonders macht.

### 2. Kompatibilität

Browser verhalten sich nicht immer gleich, und Geräte sind sehr unterschiedlich: Handys, Tablets, große Monitore, ältere Browser. Gute Bibliotheken sind auf vielen Browsern und Geräten getestet. Dieses Wissen musst du dir nicht selbst erarbeiten.

### 3. Unterstützung und Ökosystem

Beliebter Code hat eine **Community**: Es gibt Dokumentation, Tutorials, Antworten auf Fragen und Erweiterungen (*Plugins*). Wenn du auf ein Problem stößt, hat es meist schon jemand vor dir gehabt. Das nennt man das **Ökosystem** rund um eine Technologie.

:::info Fremder Code ist keine Abkürzung ohne Preis
Jede Bibliothek, die du hinzufügst, ist ein Stück Code, das du nicht selbst geschrieben hast und nicht vollständig kennst. Du musst ihr vertrauen, sie aktuell halten und verstehen, wie sie zu bedienen ist. Darauf kommen wir in den letzten Abschnitten zurück.
:::

## Bibliothek oder Framework?

Beide Begriffe werden oft durcheinandergebracht. Es gibt aber einen klaren Kernunterschied.

| Merkmal | Bibliothek (*library*) | Framework |
| --- | --- | --- |
| Umfang | löst ein **bestimmtes Problem** (Diagramme, Datumsformate, 3D) | ein **umfassendes Gerüst** für eine ganze Anwendung |
| Wer ruft wen auf? | **Du** rufst die Bibliothek auf | das Framework ruft **deinen Code** auf |
| Vorgaben | wenige, du entscheidest über Aufbau und Stil | viele: Struktur, Schreibweise und Ablauf sind vorgegeben |
| Beispiele | Chart.js (Diagramme), three.js (3D) | Angular, Vue, Svelte, Ember |

Die Grenze ist fließend. React nennt sich selbst eine Bibliothek, wird in der Praxis aber oft wie ein Framework eingesetzt.

### Inversion of Control

Der wichtigste Unterschied ist, **wer die Kontrolle hat**:

- Bei einer **Bibliothek** steuerst du den Ablauf. Du entscheidest, wann du welche Funktion aufrufst.
- Bei einem **Framework** gibst du die Kontrolle ab. Das Framework steuert den Ablauf. Du schreibst nur einzelne Teile (zum Beispiel „Was soll bei einer neuen Aufgabe passieren?“), und das Framework entscheidet, wann es sie aufruft.

Diesen Rollentausch nennt man **Inversion of Control** (*Umkehrung der Kontrolle*). Man sagt dazu auch das **Hollywood-Prinzip**: „Don't call us, we'll call you." („Ruf uns nicht an, wir rufen dich an.“) Du kennst das Prinzip schon von **Callback-Funktionen** (Einheit 7) und von `addEventListener()` (Einheit 10): Du schreibst die Funktion, aber der Browser entscheidet, wann er sie aufruft.

Das folgende Beispiel zeigt beides nebeneinander:

```js run
const aufgaben = [
  { titel: 'Quiz bestehen', erledigt: false },
  { titel: 'Pflanzen gießen', erledigt: true },
];

// Bibliothek: DU steuerst den Ablauf und rufst die Funktion auf.
function grossschreiben(text) {
  return text.toUpperCase();
}
console.log(grossschreiben(aufgaben[0].titel));

// Framework: ES steuert den Ablauf und ruft DEINEN Code auf.
function starteApp(liste, meinCode) {
  console.log('Framework: App startet');
  for (const aufgabe of liste) {
    if (aufgabe.erledigt) {
      meinCode.beiErledigt(aufgabe);
    } else {
      meinCode.beiOffen(aufgabe);
    }
  }
  console.log('Framework: App ist fertig');
}

starteApp(aufgaben, {
  beiErledigt: (aufgabe) => console.log('Erledigt:', aufgabe.titel),
  beiOffen: (aufgabe) => console.log('Offen:', aufgabe.titel),
});
```

```text
QUIZ BESTEHEN
Framework: App startet
Offen: Quiz bestehen
Erledigt: Pflanzen gießen
Framework: App ist fertig
```

Bei `grossschreiben()` hast du die Kontrolle. Bei `starteApp()` übergibst du nur zwei kleine Funktionen. **Wann** sie laufen und **in welcher Reihenfolge**, entscheidet `starteApp()`. Echte Frameworks funktionieren nach demselben Muster, nur viel umfangreicher.

Probiere aus: Füge eine dritte Funktion `beiStart` zu deinem Code hinzu, die das Framework am Anfang aufruft.

## Warum Frameworks?

Frameworks gibt es, weil größere Anwendungen schnell unübersichtlich werden. Wenn du Aufgaben auf der Seite anzeigst, Ereignisse behandelst und Daten aktuell hältst, musst du von Hand dafür sorgen, dass die Anzeige immer zum Datenstand passt. Das wird bei vielen Funktionen mühsam und fehleranfällig.

Frameworks wie React, Vue oder Angular nehmen dir diese Arbeit ab. Du beschreibst, **wie die Seite für einen bestimmten Datenstand aussehen soll**, und das Framework kümmert sich darum, die Seite zu aktualisieren, sobald sich die Daten ändern. Weitere Gründe, warum sie so verbreitet sind:

- **Zeitersparnis:** Typische Aufgaben (Seitenaufbau, Daten verwalten, Navigation) sind schon gelöst.
- **Gemeinsame Struktur:** Alle im Team schreiben Code nach den gleichen Regeln. Neue Kolleginnen und Kollegen finden sich schneller zurecht.
- **Berufschancen:** Viele Unternehmen setzen auf React, Angular oder Vue. Kenntnisse in einem Framework werden in Stellenanzeigen oft verlangt.

### Die Aufgabenliste mit und ohne Framework

Auch ohne Framework kannst du das Prinzip „Daten → Anzeige“ umsetzen: Du hältst die Daten an einer Stelle und baust die Anzeige aus ihnen neu auf. Diese Idee steckt hinter jedem Framework:

```html run
<h3>Meine Aufgaben</h3>
<ul id="liste"></ul>
<p id="stand"></p>
<button id="neu">Aufgabe hinzufügen</button>

<script>
  const aufgaben = [
    { titel: 'JSON lernen', erledigt: true },
    { titel: 'Bibliotheken verstehen', erledigt: false },
  ];

  function zeichne() {
    const liste = document.querySelector('#liste');
    liste.innerHTML = '';
    for (const aufgabe of aufgaben) {
      const eintrag = document.createElement('li');
      eintrag.textContent = (aufgabe.erledigt ? '[x] ' : '[ ] ') + aufgabe.titel;
      liste.appendChild(eintrag);
    }
    document.querySelector('#stand').textContent = aufgaben.length + ' Aufgaben';
  }

  document.querySelector('#neu').addEventListener('click', () => {
    aufgaben.push({ titel: 'Neue Aufgabe ' + (aufgaben.length + 1), erledigt: false });
    zeichne();
  });

  zeichne();
</script>
```

Hier musst du **selbst** daran denken, nach jeder Änderung `zeichne()` aufzurufen. Vergisst du es, stimmt die Anzeige nicht mehr. Ein Framework erledigt das automatisch. Zum Vergleich: So ähnlich sieht dieselbe Liste in einer Vue-Vorlage aus (nur zur Ansicht, kein Code zum Ausführen):

```text
<ul>
  <li v-for="aufgabe in aufgaben">{{ aufgabe.titel }}</li>
</ul>
```

Du beschreibst nur das Ergebnis. Wann und wie die Liste im DOM aktualisiert wird, regelt das Framework. Das ist die Inversion of Control in Aktion.

## Wann ein Framework die falsche Wahl ist

Frameworks sind mächtig, aber nicht immer die beste Lösung. MDN nennt mehrere Gründe, die gegen ein Framework sprechen können:

| Nachteil | Was das bedeutet |
| --- | --- |
| **Zu groß für kleine Projekte** | Für eine einfache Seite mit ein paar Zeilen JavaScript ist reines („vanilla“) JavaScript oft einfacher. |
| **Mehr Daten zum Laden** | Ein Framework ist selbst viel JavaScript. Es muss beim ersten Besuch heruntergeladen werden. Die Seite startet dadurch langsamer. |
| **Lernaufwand** | Jedes Framework hat eigene Schreibweisen und Regeln. Du musst sie zusätzlich zu JavaScript lernen. |
| **Passt nicht zu bestehendem Code** | In ein vorhandenes Projekt lässt sich ein Framework nicht immer einfügen. |
| **Wartung** | Frameworks bekommen regelmäßig neue Versionen. Dein Projekt muss mitziehen, sonst entstehen Sicherheitslücken oder Inkompatibilitäten. |
| **Barrierefreiheit** | Wenn das Framework alle Seitenwechsel im Browser selbst durchführt, gehen oft Standardverhalten verloren: Bildschirmleseprogramme bemerken neue Inhalte nicht automatisch, und Vor- und Zurück-Schaltfläche funktionieren nicht mehr wie erwartet. |

Du siehst: Ein Framework **löst** Probleme, schafft aber auch neue. Deshalb gilt die Faustregel: **Nimm ein Framework nur, wenn die Vorteile die Nachteile überwiegen.** Für unsere kleine Aufgabenliste wäre ein Framework übertrieben. Das gesamte Projekt passt in wenige Dateien.

:::tip Reines JavaScript ist kein Rückschritt
Alles, was du in diesem Kurs gelernt hast, gilt auch in jedem Framework. React, Vue und Angular sind in JavaScript (oder TypeScript) geschrieben. Wer die Grundlagen gut kennt, lernt ein Framework deutlich schneller.
:::

## Auswählen und einbinden

### Woran erkennst du eine gute Bibliothek?

Frage dich vor der Entscheidung:

1. **Löst sie mein Problem?** Und überwiegen die Vorteile die Nachteile?
2. **Gibt es gute Unterstützung?** Eine freundliche, aktive Community, verständliche Dokumentation, viele Antworten im Netz.
3. **Wird sie aktiv gepflegt?** Wurde sie seit über einem Jahr nicht mehr aktualisiert, ist das ein Warnsignal. Du bekommst keine Fehlerbehebungen mehr, auch keine Sicherheitsupdates.
4. **Welche Lizenz hat sie?** Die Lizenz legt fest, was du mit dem Code tun darfst, zum Beispiel ob du ihn in einem kommerziellen Produkt einsetzen darfst.

Diese Fragen kannst du sogar als kleines Programm ausdrücken. Das Beispiel prüft erfundene Kandidaten (die Namen gibt es nicht wirklich) gegen die Kriterien:

```js run
const kandidaten = [
  { name: 'super-diagramm', loestProblem: true, monateSeitUpdate: 2, lizenz: 'MIT' },
  { name: 'alt-diagramm', loestProblem: true, monateSeitUpdate: 30, lizenz: 'MIT' },
  { name: 'andere-bibliothek', loestProblem: false, monateSeitUpdate: 1, lizenz: 'MIT' },
];

function istGeeignet(bibliothek) {
  return bibliothek.loestProblem && bibliothek.monateSeitUpdate <= 12;
}

const geeignet = kandidaten.filter(istGeeignet);
console.log('Geeignet:', geeignet.map((bibliothek) => bibliothek.name));
```

```text
Geeignet: [ 'super-diagramm' ]
```

Probiere aus: Füge ein weiteres Kriterium hinzu, zum Beispiel dass die Lizenz `'MIT'` sein muss. Welcher Kandidat kommt dazu, wenn du die Grenze für das letzte Update auf 36 Monate erhöhst?

### Wie bindest du eine Bibliothek ein?

Es gibt zwei übliche Wege. Beide sind hier nur zur Ansicht, denn im Kurs läuft alles offline:

**Über ein `<script>`-Element** lädst du die Datei von einem **CDN** (*Content Delivery Network*, ein Server, der Dateien schnell ausliefert). Die Version steht dabei in der Adresse:

```html
<script src="https://cdn.jsdelivr.net/npm/chart.js@4" defer></script>
```

**Über npm** (*Node Package Manager*, das Paketsystem von Node.js) installierst du die Bibliothek auf deinem Rechner. Ein Befehl im Terminal genügt: `npm install chart.js`. Danach wird sie in deine Dateien importiert oder von einem Werkzeug zu einer Datei zusammengefasst.

### Auf Version und Sicherheit achten

- Prüfe die **Version**. Eine neue Hauptversion kann alte Schreibweisen ändern. Lege deshalb im Projekt fest, welche Version du benutzt.
- Lade Code nur aus **vertrauenswürdigen Quellen**. Eine Bibliothek läuft mit denselben Rechten wie dein eigener Code. Ist sie manipuliert oder hat sie selbst Schwachstellen, ist auch deine Seite betroffen. Man nennt das ein Risiko in der **Lieferkette** (*supply chain*).
- Weniger Bibliotheken bedeuten weniger Angriffsfläche und weniger Wartung. Binde nur ein, was du wirklich brauchst.

## Zusammenfassung

- **Code von Drittanbietern** ist fertiger Code, den andere geschrieben haben und den du in deinem Projekt nutzen kannst.
- Gründe dafür: **Effizienz**, **Kompatibilität** auf vielen Browsern und Geräten sowie **Community und Ökosystem**.
- Eine **Bibliothek** löst ein bestimmtes Problem, und **du** rufst sie auf (zum Beispiel Chart.js, three.js).
- Ein **Framework** ist ein umfassendes Gerüst für ganze Anwendungen (zum Beispiel Angular, Vue). Es gibt Struktur und Ablauf vor und **ruft deinen Code auf**: Das ist die **Inversion of Control** („Hollywood-Prinzip“).
- Frameworks sparen Zeit und sind gefragt, haben aber Nachteile: Overkill für kleine Projekte, mehr Daten zum Laden, Lernaufwand, Wartung, mögliche Probleme mit der Barrierefreiheit.
- Wähle Bibliotheken nach **Nutzen, Support und Pflege**. Achte auf Version, Lizenz und Sicherheit.

### Ausblick

Fertiger Code und eigener Code haben eines gemeinsam: Sie enthalten Fehler. In der nächsten und letzten Einheit lernst du, wie du **Fehler findest und behebst**: Fehlermeldungen lesen, die Entwicklerwerkzeuge deines Browsers nutzen und Fehler mit `try…catch` abfangen.
