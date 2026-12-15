'use strict';

module.exports = {
  slug: 'bibliotheken',
  title: 'Bibliotheken und Frameworks',
  summary: 'Fremdcode sinnvoll nutzen: Was Bibliotheken und Frameworks sind, wie sie sich unterscheiden und wann du sie besser nicht einsetzt.',
  mdnUrl: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/Introduction',

  sections: [
    {
      title: 'Fremdcode: Warum nicht alles selbst schreiben?',
      blocks: [
        ['text', 'Im letzten Modul hast du gelernt, Daten im JSON-Format zu lesen und zu schreiben. Damit kann dein Bücherwurm-Shop Bücher vom Server laden und wieder speichern. Jetzt wächst der Wunsch nach mehr: Ein **Diagramm** mit den meistverkauften Büchern, eine hübsche Oberfläche für den Warenkorb, vielleicht sogar ein 3D-Modell eines Bücherregals. Müsstest du das alles selbst programmieren, wärst du monatelang beschäftigt.'],
        ['text', 'Zum Glück musst du das nicht. Andere Entwicklerinnen und Entwickler haben solche Aufgaben bereits gelöst und ihren Code veröffentlicht. Code, den jemand anderes geschrieben hat und den du in dein Projekt einbindest, nennt man **Fremdcode** (englisch: *third-party code*). Die eingebauten Werkzeuge von JavaScript wie `Math` oder `JSON` gehören zur Sprache selbst – Fremdcode ist **zusätzlicher** Code, den du dir dazuholst.'],
        ['heading', 'Drei gute Gründe für Fremdcode'],
        ['list', '**Effizienz:** Du musst das Rad nicht neu erfinden. Eine fertige Lösung spart dir Zeit und enthält oft Tricks, auf die du allein nicht gekommen wärst.\n**Kompatibilität:** Gute Bibliotheken kümmern sich darum, dass ein Programm in verschiedenen Browsern und auf verschiedenen Geräten gleich funktioniert. Diese Unterschiede musst du dann nicht selbst ausgleichen.\n**Ökosystem:** Um beliebte Werkzeuge herum gibt es eine große Gemeinschaft: Anleitungen, Beispiele, Antworten auf Fragen und Erweiterungen. Du bist mit deinem Problem selten allein.'],
        ['heading', 'Dasselbe mit und ohne Hilfsfunktion'],
        ['text', 'Das Grundprinzip kennst du schon aus dem Modul „Funktionen“: Eine Funktion bündelt eine Idee, damit du sie nicht mehrfach schreiben musst. Eine Bibliothek ist im Kern nichts anderes – nur größer und von anderen geschrieben. Vergleiche, wie der Preis im Buchladen einmal ohne und einmal mit einer Hilfsfunktion formatiert wird:'],
        ['example', `const preisMomo = 12.9;
const preisKrabat = 9.5;

// Ohne Hilfsfunktion: derselbe Gedanke wird immer wieder abgeschrieben
console.log(preisMomo.toFixed(2).replace(".", ",") + " €");
console.log(preisKrabat.toFixed(2).replace(".", ",") + " €");

// Mit Hilfsfunktion: einmal schreiben, überall benutzen
function euro(betrag) {
  return betrag.toFixed(2).replace(".", ",") + " €";
}
console.log(euro(preisMomo));
console.log(euro(preisKrabat));`],
        ['note', 'Beide Varianten liefern dasselbe Ergebnis. Der Unterschied: Wenn sich die Schreibweise ändert (etwa „EUR“ statt „€“), musst du bei der zweiten Variante nur **eine** Stelle anpassen. Fertige Bibliotheken nehmen dir diese Arbeit in viel größerem Maßstab ab.'],
        ['warning', 'Fremdcode ist kein Zauberstab: Du musst ihn trotzdem verstehen, einbinden und pflegen. Wer ungeprüft alles einbaut, was gerade beliebt ist, bekommt oft mehr Probleme als Nutzen. Dazu kommen wir in den letzten Lektionen.'],
      ],
    },
    {
      title: 'Bibliothek oder Framework?',
      blocks: [
        ['text', 'Fremdcode gibt es in zwei wichtigen Spielarten: **Bibliotheken** (englisch: *libraries*) und **Frameworks**. Die Grenze ist nicht immer scharf, aber der Kerngedanke ist leicht zu verstehen. Eine **Bibliothek** ist eine Sammlung nützlicher Funktionen, aus der du dir nimmst, was du brauchst – wie ein **Werkzeugkasten**. Ein **Framework** (deutsch etwa „Rahmenwerk“) gibt dagegen die Struktur deines ganzen Programms vor – eher wie ein **Bausatz mit fertigem Grundriss**, in dem du nur noch deine eigenen Teile an den vorgesehenen Stellen einsetzt.'],
        ['heading', 'Inversion of Control – wer ruft wen auf?'],
        ['text', 'Der wichtigste Unterschied heißt **Inversion of Control** (deutsch: „Umkehr der Kontrolle“). Das klingt kompliziert, ist aber einfach:'],
        ['list', 'Bei einer **Bibliothek** bist **du** der Chef: Dein Code ruft die Funktionen der Bibliothek auf – wann und wie oft du willst.\nBei einem **Framework** ist das Framework der Chef: **Es** ruft **deinen** Code auf, wenn etwas passiert. Du legst nur fest, was dann geschehen soll.'],
        ['text', 'Eine Eselsbrücke: Bei einer Bibliothek heißt es „Ich rufe dich an, wenn ich dich brauche.“ Beim Framework heißt es „Ruf uns nicht an, wir rufen dich an.“ Du kennst das Muster bereits von Callbacks und Events: Auch beim `addEventListener()` hast du Code hinterlegt, den der Browser später selbst aufruft.'],
        ['heading', 'Eine Mini-Bibliothek: Du rufst auf'],
        ['text', 'Hier siehst du eine winzige „Bibliothek“ aus zwei Funktionen. Dein Code entscheidet, welche Funktion in welcher Reihenfolge benutzt wird:'],
        ['example', `// Mini-Bibliothek: eine Sammlung von Hilfsfunktionen
function summe(zahlen) {
  let ergebnis = 0;
  for (const zahl of zahlen) {
    ergebnis += zahl;
  }
  return ergebnis;
}

function durchschnitt(zahlen) {
  return summe(zahlen) / zahlen.length;
}

// DEIN Code bestimmt den Ablauf
const preise = [10, 20, 30];
console.log("Summe:", summe(preise));
console.log("Durchschnitt:", durchschnitt(preise));`],
        ['heading', 'Ein Mini-Framework: Es ruft dich auf'],
        ['text', 'Beim Framework ist es umgekehrt. Die Funktion `starteLaden` bestimmt den Ablauf. Du gibst ihr nur zwei Funktionen mit – `beimStart` und `beiBuch` –, die **sie selbst** zum passenden Zeitpunkt aufruft:'],
        ['example', `// Mini-Framework: bestimmt den Ablauf und ruft DEINEN Code auf
function starteLaden(buecher, app) {
  console.log("Framework: starte den Laden");
  app.beimStart();
  for (const titel of buecher) {
    app.beiBuch(titel);
  }
  console.log("Framework: fertig");
}

// Dein Code: nur die Teile, die das Framework aufrufen darf
starteLaden(["Momo", "Krabat"], {
  beimStart() { console.log("  Dein Code: Willkommen im Bücherwurm!"); },
  beiBuch(titel) { console.log("  Dein Code: zeige " + titel); },
});`],
        ['table', {
          head: ['Merkmal', 'Bibliothek', 'Framework'],
          rows: [
            ['Wer bestimmt den Ablauf?', 'Dein Code', 'Das Framework'],
            ['Wer ruft wen auf?', 'Du rufst die Bibliothek auf', 'Das Framework ruft deinen Code auf'],
            ['Umfang', 'Löst eine bestimmte Aufgabe (z. B. Diagramme zeichnen)', 'Gibt die Struktur der ganzen Anwendung vor'],
            ['Freiheit', 'Du kannst sie leicht ein- und wieder ausbauen', 'Du richtest dein Projekt nach ihren Regeln aus'],
          ],
        }],
        ['warning', 'Verwechsle nicht „groß“ mit „Framework“. Entscheidend ist nicht die Menge an Code, sondern **wer die Kontrolle hat**. Eine riesige Sammlung von Hilfsfunktionen bleibt eine Bibliothek, solange du selbst bestimmst, wann du sie aufrufst.'],
      ],
    },
    {
      title: 'Bekannte Beispiele und wie man sie einbindet',
      blocks: [
        ['text', 'Schauen wir uns ein paar bekannte Namen an. Du musst sie nicht auswendig kennen – es hilft aber, sie einmal gehört zu haben, denn du wirst ihnen in Stellenanzeigen, Tutorials und Projekten ständig begegnen.'],
        ['table', {
          head: ['Name', 'Wofür?', 'Einordnung', 'Möglicher Einsatz im Bücherwurm'],
          rows: [
            ['chart.js', 'Diagramme zeichnen', 'Bibliothek', 'Balkendiagramm der meistverkauften Bücher'],
            ['three.js', '3D-Grafik im Browser', 'Bibliothek', 'Drehbares 3D-Bücherregal'],
            ['React', 'Benutzeroberflächen aus Bausteinen (Komponenten)', 'Framework-ähnlich, nennt sich selbst „Bibliothek“', 'Warenkorb und Buchliste als Komponenten'],
            ['Angular', 'Komplette Webanwendungen mit festen Regeln', 'Framework', 'Der gesamte Shop mit Konto, Bestellung und Verwaltung'],
            ['Vue', 'Benutzeroberflächen, die sich schrittweise einführen lassen', 'Framework', 'Ein Teil der Seite, z. B. die Suchleiste'],
          ],
        }],
        ['note', 'Die Einordnung ist nicht ganz einheitlich: React bezeichnet sich selbst als Bibliothek, wird in der Praxis aber meist wie ein Framework verwendet, weil man sein Projekt um seine Bausteine herum aufbaut. Wichtiger als das Etikett ist das Prinzip der Kontrolle aus der letzten Lektion.'],
        ['heading', 'Wie bindet man Fremdcode ein?'],
        ['text', 'Es gibt zwei gängige Wege. Der einfachste: Du lädst die Bibliothek über ein `script`-Element von einem Server (einem sogenannten **CDN**, *Content Delivery Network*) in deine Seite. Danach stehen ihre Funktionen global zur Verfügung:'],
        ['code', '<canvas id="verkaeufe"></canvas>\n<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>\n<script src="meine-seite.js"></script>', 'html'],
        ['text', 'In deinem eigenen Skript kannst du die Bibliothek jetzt wie eine eingebaute Funktion benutzen. Hier zeichnet chart.js ein Balkendiagramm – **du** rufst `new Chart(...)` auf und gibst Daten mit:'],
        ['code', 'new Chart(document.getElementById("verkaeufe"), {\n  type: "bar",\n  data: {\n    labels: ["Momo", "Krabat"],\n    datasets: [{ label: "Verkäufe", data: [12, 7] }],\n  },\n});'],
        ['text', 'Der zweite Weg ist ein **Paketmanager** wie **npm**. Mit einem Befehl in der Kommandozeile lädst du die Bibliothek in dein Projekt und importierst sie in deinem Code. So arbeiten die meisten größeren Projekte, weil npm auch Versionen und Abhängigkeiten verwaltet. Der Befehl in der Kommandozeile lautet zum Beispiel `npm install chart.js`.'],
        ['tip', 'Die Beispiele auf dieser Seite laufen in einer geschützten Umgebung ohne Seitenzugriff, deshalb sind die Einbindungs-Beispiele hier als reiner Code abgebildet. Probiere sie in einer eigenen HTML-Datei auf deinem Rechner aus.'],
      ],
    },
    {
      title: 'Warum Frameworks? Der Zustand und die Anzeige',
      blocks: [
        ['text', 'Bibliotheken lösen kleine, klar umrissene Aufgaben. Warum gibt es dann zusätzlich große Frameworks wie React, Angular und Vue? Die Antwort liegt in einem Problem, das du aus dem DOM-Modul kennst: Je größer deine Seite wird, desto mühsamer ist es, sie **von Hand** aktuell zu halten.'],
        ['text', 'Stell dir den Warenkorb des Bücherwurm vor. Die Anzahl der Bücher steht an mehreren Stellen: im Kopf der Seite, in der Liste, in der Gesamtsumme, auf dem Bestellknopf. Ändert sich der Warenkorb, musst du jede dieser Stellen mit `querySelector()` suchen und einzeln anpassen. Vergisst du eine, zeigt die Seite widersprüchliche Zahlen. Das wird bei hunderten Elementen schnell unübersichtlich.'],
        ['heading', 'Die Idee: Zustand beschreiben, Anzeige folgt automatisch'],
        ['text', 'Frameworks lösen das mit einem Perspektivwechsel. Du speicherst die Daten an **einer** Stelle – dem **Zustand** (englisch: *state*) – und beschreibst einmal, wie daraus die Anzeige entsteht. Ändert sich der Zustand, aktualisiert das Framework die Anzeige **von selbst**. Das ist Inversion of Control in Aktion: Das Framework entscheidet, wann deine Anzeige-Funktion aufgerufen wird. Das folgende Mini-Beispiel zeigt die Grundidee mit einer einfachen Funktion statt echter Seite:'],
        ['example', `// Mini-"Framework": ruft die Anzeige bei jeder Änderung selbst auf
function erzeugeZustand(startwert, anzeigen) {
  let zustand = startwert;
  anzeigen(zustand);
  return {
    aendere(neuerWert) {
      zustand = neuerWert;
      anzeigen(zustand);
    },
  };
}

// Dein Code beschreibt nur, wie der Zustand aussieht
const warenkorb = erzeugeZustand(0, (anzahl) => {
  console.log("Im Warenkorb: " + anzahl + " Bücher");
});

warenkorb.aendere(1);
warenkorb.aendere(3);`],
        ['heading', 'Was Frameworks noch mitbringen'],
        ['list', '**Komponenten:** Die Seite wird aus wiederverwendbaren Bausteinen zusammengesetzt, z. B. „Buchkarte“, „Warenkorb“, „Suchleiste“.\n**Einheitliche Struktur:** Alle im Team wissen, wo welcher Code liegt. Neue Kolleginnen und Kollegen finden sich schneller zurecht.\n**Fertige Lösungen für Standardprobleme:** etwa mehrere Seiten in einer **Single-Page-Application**, Formulare prüfen oder Daten vom Server laden.\n**Ein großes Ökosystem:** Erweiterungen, Werkzeuge, Dokumentation und viele Fachleute, die sich damit auskennen.'],
        ['warning', 'Ein Framework nimmt dir nicht das Denken ab. Probleme mit der Zugänglichkeit (zum Beispiel Änderungen, die ein Screenreader nicht ansagt, oder ein kaputter Zurück-Button bei Single-Page-Anwendungen) musst du auch mit Framework selbst im Blick behalten.'],
      ],
    },
    {
      title: 'Wann du besser keine Bibliothek oder kein Framework nutzt',
      blocks: [
        ['text', 'Fremdcode klingt nach einer Lösung für alles – ist es aber nicht. Jede Bibliothek, die du einbaust, ist eine **Abhängigkeit**: Dein Projekt funktioniert nur, solange sie funktioniert. Deshalb solltest du dir vor jedem Einsatz die Frage stellen: „Brauche ich das wirklich?“ Hier sind die wichtigsten Gründe, die dagegen sprechen können.'],
        ['table', {
          head: ['Nachteil', 'Was das bedeutet', 'Beispiel im Bücherwurm'],
          rows: [
            ['Overkill', 'Die Lösung ist viel größer als das Problem', 'Für einen einzigen „In den Warenkorb“-Button braucht man kein Framework.'],
            ['Downloadgröße', 'Mehr Code bedeutet längere Ladezeit, besonders bei langsamem Netz oder auf dem Handy', 'Eine ganze Bibliothek laden, um nur eine einzige Funktion zu nutzen.'],
            ['Lernkurve', 'Du musst erst die Regeln und Begriffe lernen, bevor du produktiv wirst', 'Ein Neuling braucht Wochen, um ein Framework zu verstehen, statt den Button direkt zu bauen.'],
            ['Inkompatibilität', 'Zwei Bibliotheken oder Versionen passen nicht zusammen oder stören sich', 'Zwei Diagramm-Bibliotheken ändern dieselbe Seitenstelle.'],
            ['Wartung', 'Du musst Updates einspielen; wird das Projekt eingestellt, bleiben Fehler und Sicherheitslücken', 'Die Bibliothek wird nicht mehr gepflegt – dein Shop hat plötzlich eine Sicherheitslücke.'],
            ['Barrierefreiheit', 'Fremdcode kann Bedienelemente erzeugen, die mit Tastatur oder Screenreader nicht nutzbar sind', 'Ein Diagramm auf einer Zeichenfläche ist für Blinde nicht lesbar, wenn keine Textalternative existiert.'],
          ],
        }],
        ['heading', 'Der Gegencheck: Reicht Vanilla-JavaScript?'],
        ['text', 'Reines JavaScript ohne Zusatzcode nennt man oft **Vanilla-JavaScript** (nach der schlichtesten Eissorte). Für kleine Seiten, Prototypen und Lernprojekte reicht das meist völlig aus – und du verstehst dabei, was wirklich passiert. Auch die moderne Sprache selbst bringt vieles mit, wofür man früher Bibliotheken brauchte, etwa `fetch()` für Netzwerkanfragen oder `querySelector()` zum Auswählen von Elementen.'],
        ['warning', 'Ein typischer Anfängerfehler: für jede Kleinigkeit sofort eine Bibliothek zu installieren. Prüfe erst, ob die Sprache selbst die Aufgabe mit wenigen Zeilen löst. Jede unnötige Abhängigkeit macht dein Projekt größer, langsamer und schwerer zu pflegen.'],
        ['tip', 'Eine gute Faustregel: Setze Fremdcode ein, wenn er dir **viel Arbeit** erspart und du ihn **verstehst**. Lass ihn weg, wenn du nur eine Kleinigkeit brauchst, die du in wenigen Zeilen selbst schreiben kannst.'],
      ],
    },
    {
      title: 'Die richtige Wahl treffen',
      blocks: [
        ['text', 'Wenn der Nutzen die Nachteile überwiegt, stellt sich die nächste Frage: **Welche** Bibliothek oder welches Framework? Es gibt für fast jede Aufgabe mehrere Lösungen. Mit ein paar Prüfkriterien findest du schnell heraus, welche seriös aussieht. Dabei geht es nicht um „die beste“ Wahl für alle, sondern um die passende für dein Projekt.'],
        ['olist', '**Nutzen größer als Nachteile:** Spart mir das Werkzeug mehr Zeit, als es Aufwand, Größe und Lernzeit kostet?\n**Aktive Wartung:** Wurde der Code kürzlich aktualisiert? Werden Fehler und Sicherheitslücken behoben? Eine Bibliothek, die seit Jahren nicht angefasst wurde, ist riskant.\n**Große, aktive Community:** Gibt es Dokumentation, Tutorials und Antworten auf Fragen? Je mehr Menschen es benutzen, desto leichter findest du Hilfe.\n**Passende Größe:** Ist es nicht überdimensioniert? Eine kleine Aufgabe braucht keine riesige Lösung.\n**Verträglichkeit:** Funktioniert es mit deinen anderen Werkzeugen und erreicht es die Barrierefreiheit, die du brauchst?'],
        ['text', 'Die folgende Funktion bildet diese Gedanken als kleine Checkliste nach. Sie ist **kein offizielles Verfahren**, sondern eine Gedankenstütze, um das Abwägen zu üben. Sie zählt, wie viele Kriterien erfüllt sind, und gibt eine Empfehlung zurück:'],
        ['example', `function bewerte(werkzeug) {
  let punkte = 0;
  if (werkzeug.nutzenGroesserAlsNachteile) { punkte++; }
  if (werkzeug.aktivGewartet) { punkte++; }
  if (werkzeug.grosseCommunity) { punkte++; }

  if (punkte === 3) { return "Gute Wahl"; }
  if (punkte === 2) { return "Prüfe noch einmal genau"; }
  return "Lieber verzichten";
}

console.log(bewerte({ nutzenGroesserAlsNachteile: true, aktivGewartet: true, grosseCommunity: true }));
console.log(bewerte({ nutzenGroesserAlsNachteile: true, aktivGewartet: false, grosseCommunity: true }));
console.log(bewerte({ nutzenGroesserAlsNachteile: false, aktivGewartet: false, grosseCommunity: true }));`],
        ['note', 'Echte Entscheidungen sind weniger eindeutig: Ein kleines, junges Werkzeug kann hervorragend sein, ein bekanntes kann für deinen Fall trotzdem unpassend sein. Entscheide bewusst und probiere im Zweifel zuerst mit einem kleinen Prototyp aus.'],
        ['warning', 'Beliebtheit allein ist kein Qualitätsmerkmal. Ein Werkzeug, das „alle benutzen“, kann für dein Projekt viel zu groß sein. Und umgekehrt: Wähle nicht nur nach persönlichem Geschmack, sondern nach den Kriterien oben.'],
      ],
    },
    {
      title: 'Zusammenfassung und Ausblick',
      blocks: [
        ['text', 'Du kannst jetzt einordnen, was hinter den großen Namen der JavaScript-Welt steckt, und du weißt, wann sich Fremdcode lohnt – und wann nicht.'],
        ['heading', 'Das hast du gelernt'],
        ['list', '**Fremdcode** ist Code von anderen. Gründe dafür: **Effizienz**, **Kompatibilität** und ein großes **Ökosystem**.\nEine **Bibliothek** ist eine Sammlung von Funktionen, die **du** aufrufst (z. B. chart.js, three.js).\nEin **Framework** gibt die Struktur vor und ruft **deinen** Code auf – das nennt man **Inversion of Control** (z. B. Angular, Vue; React liegt dazwischen).\nFrameworks helfen bei großen Anwendungen: Zustand und Anzeige bleiben automatisch synchron, Komponenten schaffen Ordnung.\n**Nachteile:** Overkill, Downloadgröße, Lernkurve, Inkompatibilität, Wartung und Barrierefreiheit.\nGute **Auswahlkriterien:** Nutzen größer als Nachteile, aktive Wartung, große Community.'],
        ['heading', 'Unser Buchladen-Projekt'],
        ['text', 'Der Bücherwurm kann Bücher laden, anzeigen und in den Warenkorb legen. Du weißt jetzt, wie du Verkaufszahlen mit einer Bibliothek als Diagramm zeigen könntest – und dass du für den kleinen Shop zunächst kein Framework brauchst. Ein letztes Mal bündeln wir das Wissen in einer Funktion, die einen Preis formatiert – so wie es eine Bibliothek für dich tun würde:'],
        ['example', `function euro(betrag) {
  return betrag.toFixed(2).replace(".", ",") + " €";
}

const warenkorb = [
  { titel: "Momo", preis: 12.9 },
  { titel: "Krabat", preis: 9.5 },
];

for (const buch of warenkorb) {
  console.log(buch.titel + ": " + euro(buch.preis));
}`],
        ['text', 'Im letzten Modul **„JavaScript debuggen“** lernst du, Fehler in deinem Code systematisch zu finden und zu beheben: mit den Entwicklerwerkzeugen des Browsers, mit `console.log()` und mit `try…catch`. Mach vorher noch den Test!'],
      ],
    },
  ],

  questions: [
    {
      type: 'single',
      prompt: 'Was bedeutet **Inversion of Control** im Zusammenhang mit Frameworks?',
      options: [
        ['Du rufst alle Funktionen des Frameworks selbst in beliebiger Reihenfolge auf.', false],
        ['Das Framework ruft deinen Code auf, statt dass du ständig seinen Code aufrufst.', true],
        ['Das Framework wird nur für die Kontrolle von Fehlern verwendet.', false],
        ['Der Code wird in umgekehrter Reihenfolge ausgeführt.', false],
      ],
      explanation: 'Bei einem Framework liegt die Kontrolle über den Programmablauf beim Framework: Es ruft deinen Code (z. B. Callbacks) zum richtigen Zeitpunkt auf. Bei einer Bibliothek ist es umgekehrt – dort rufst du die Funktionen selbst auf.',
      hint: 'Denke an den Satz „Ruf uns nicht an, wir rufen dich an.“',
    },
    {
      type: 'single',
      prompt: 'Du möchtest im Bücherwurm ein Balkendiagramm der Verkäufe zeigen und rufst dafür selbst `new Chart(...)` auf. Was trifft auf chart.js am ehesten zu?',
      options: [
        ['Es ist eine Bibliothek: Du rufst ihre Funktionen auf, wenn du sie brauchst.', true],
        ['Es ist ein Framework, das den Ablauf deiner ganzen Anwendung bestimmt.', false],
        ['Es ist ein eingebauter Teil von JavaScript wie `Math`.', false],
        ['Es ist ein Browser-Programm, das keinen Code braucht.', false],
      ],
      explanation: 'chart.js löst eine einzelne Aufgabe (Diagramme zeichnen) und wird von deinem Code aufgerufen. Das ist das typische Bibliotheksmuster. Es gehört nicht zur Sprache selbst, sondern ist zusätzlicher Fremdcode.',
    },
    {
      type: 'single',
      prompt: 'In welchem Fall ist ein großes Framework am ehesten **Overkill**?',
      options: [
        ['Ein Shop mit vielen Seiten, Konten, Warenkorb und mehreren Entwicklerinnen im Team.', false],
        ['Eine Seite, auf der nur ein einziger Button einen Text ein- und ausblendet.', true],
        ['Eine Anwendung, deren Anzeige sich bei vielen Datenänderungen ständig aktualisieren muss.', false],
        ['Ein Projekt, das langfristig gepflegt und erweitert werden soll.', false],
      ],
      explanation: 'Für eine winzige Aufgabe ist ein Framework zu groß: Es verlängert die Ladezeit, erfordert Einarbeitung und bringt Abhängigkeiten – ein paar Zeilen Vanilla-JavaScript reichen. In den anderen Fällen helfen Frameworks tatsächlich.',
    },
    {
      type: 'multiple',
      prompt: 'Welche Nachteile kann der Einsatz einer Bibliothek oder eines Frameworks haben? (Mehrere Antworten möglich)',
      options: [
        ['Der Download vergrößert die Seite und kann sie langsamer machen.', true],
        ['Man muss erst lernen, wie das Werkzeug funktioniert (Lernkurve).', true],
        ['Das Projekt hängt davon ab, dass die Bibliothek weiter gepflegt wird.', true],
        ['Man darf danach keinen eigenen Code mehr schreiben.', false],
        ['JavaScript läuft danach nicht mehr im Browser.', false],
      ],
      explanation: 'Downloadgröße, Lernkurve und Wartung/Abhängigkeit sind echte Nachteile. Eigenen Code darfst du weiterhin schreiben, und der Browser führt JavaScript nach wie vor aus.',
    },
    {
      type: 'multiple',
      prompt: 'Welche Kriterien helfen dir, eine **seriöse** Bibliothek auszuwählen? (Mehrere Antworten möglich)',
      options: [
        ['Sie wird aktiv gewartet und regelmäßig aktualisiert.', true],
        ['Es gibt eine große Community mit Dokumentation und Antworten auf Fragen.', true],
        ['Der Nutzen ist größer als die Nachteile für mein Projekt.', true],
        ['Sie hat möglichst viele Funktionen, die ich gar nicht brauche.', false],
        ['Der Name klingt modern.', false],
      ],
      explanation: 'Aktive Wartung, eine hilfsbereite Community und ein Nutzen, der die Nachteile überwiegt, sind sinnvolle Auswahlkriterien. Ungenutzte Funktionen sind eher Ballast, und ein modern klingender Name sagt nichts über die Qualität aus.',
    },
    {
      type: 'open',
      prompt: 'Eine Sammlung nützlicher Funktionen, die du selbst aufrufst (wie chart.js), nennt man im Deutschen … ? Gib nur das eine Wort an.',
      accepted: [['regex', '^(die )?(bibliothek|library)$']],
      sample: 'Bibliothek',
      explanation: 'Eine **Bibliothek** (englisch *library*) stellt Funktionen bereit, die dein Code bei Bedarf aufruft. Ein Framework gibt dagegen den Ablauf vor.',
      hint: 'Dort stehen auch Bücher. Das Wort beginnt mit „B“.',
    },
    {
      type: 'open',
      prompt: 'Code, den andere Personen geschrieben haben und den du in dein Projekt einbindest, heißt auf Englisch *third-party code*. Wie lautet der deutsche Fachbegriff aus der Lektion (ein Wort)?',
      accepted: [['regex', '^(der )?(fremd-?code|drittanbieter-?code)$']],
      sample: 'Fremdcode',
      explanation: 'Der deutsche Begriff ist **Fremdcode**. Bibliotheken und Frameworks sind zwei Arten davon.',
      hint: 'Der Code stammt nicht von dir, er ist dir …',
    },
    {
      type: 'code',
      prompt: 'Baue eine kleine **Bibliotheksfunktion** für den Bücherwurm: `euro(betrag)` soll einen Preis als Text im deutschen Format zurückgeben – zwei Nachkommastellen, Komma statt Punkt, danach ein Leerzeichen und das Zeichen `€`. Beispiel: `euro(12.9)` → `"12,90 €"`.',
      starter: 'function euro(betrag) {\n  // Dein Code hier\n  return betrag;\n}',
      solution: 'function euro(betrag) {\n  return betrag.toFixed(2).replace(".", ",") + " €";\n}',
      tests: [
        { description: 'Eine Zahl mit einer Nachkommastelle', call: 'euro(12.9)', expected: '12,90 €' },
        { description: 'Eine ganze Zahl bekommt zwei Nachkommastellen', call: 'euro(5)', expected: '5,00 €' },
        { description: 'Null wird korrekt formatiert', call: 'euro(0)', expected: '0,00 €' },
        { description: 'Größere Zahl', call: 'euro(1234.5)', expected: '1234,50 €' },
      ],
      explanation: '`toFixed(2)` liefert einen Text mit genau zwei Nachkommastellen (`"12.90"`). `replace(".", ",")` ersetzt den Punkt durch ein Komma, danach hängst du ` €` an.',
      hint: 'Benutze `toFixed(2)`, dann `replace(".", ",")`, dann verkette `" €"`.',
    },
    {
      type: 'code',
      prompt: 'Baue ein **Mini-Framework**: `starteApp(buecher, app)` soll zuerst `app.beimStart()` und danach für jeden Titel in `buecher` einmal `app.beiBuch(titel)` aufrufen. Sammle alle Rückgabewerte in dieser Reihenfolge in einem Array und gib es zurück.',
      starter: 'function starteApp(buecher, app) {\n  const ergebnisse = [];\n  // Dein Code hier\n  return ergebnisse;\n}',
      solution: 'function starteApp(buecher, app) {\n  const ergebnisse = [];\n  ergebnisse.push(app.beimStart());\n  for (const titel of buecher) {\n    ergebnisse.push(app.beiBuch(titel));\n  }\n  return ergebnisse;\n}',
      tests: [
        { description: 'Start und zwei Bücher', call: 'starteApp(["Momo", "Krabat"], { beimStart: () => "Start", beiBuch: (t) => "Buch: " + t })', expected: ['Start', 'Buch: Momo', 'Buch: Krabat'] },
        { description: 'Ohne Bücher wird nur der Start aufgerufen', call: 'starteApp([], { beimStart: () => "Start", beiBuch: (t) => "Buch: " + t })', expected: ['Start'] },
        { description: 'Die Funktionen der App werden wirklich aufgerufen', call: 'starteApp(["A"], { beimStart: () => 1, beiBuch: (t) => t.length })', expected: [1, 1] },
      ],
      explanation: 'Das Framework (`starteApp`) bestimmt den Ablauf: erst der Start, dann jedes Buch. Dein Code (`beimStart`, `beiBuch`) wird nur aufgerufen – genau das ist Inversion of Control. Die Rückgabewerte sammelst du mit `push()`.',
      hint: 'Rufe `app.beimStart()` einmal auf, danach in einer `for…of`-Schleife `app.beiBuch(titel)`. Mit `ergebnisse.push(...)` merkst du dir die Ergebnisse.',
    },
  ],
};
