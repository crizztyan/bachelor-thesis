'use strict';

// Hilfsfunktion für die DOM-Codeaufgabe: baut jeden Test frisch auf, klickt n-mal und liest die Anzeige.
const kaufenTest = (klicks) => `(() => {
  document.body.innerHTML = '<button id="kaufen">In den Warenkorb</button><p id="anzeige">Im Warenkorb: 0</p>';
  verbindeKaufen();
  const button = document.getElementById("kaufen");
  for (let i = 0; i < ${klicks}; i++) button.click();
  return document.getElementById("anzeige").textContent;
})()`;

// Hilfsfunktion für die Delegations-Aufgabe: simuliertes Element mit Klasse und data-id.
const klickTest = (klasse, id) => `(() => {
  const ziel = { classList: { contains: (name) => name === "${klasse}" }, dataset: { id: "${id}" } };
  return buchIdAusKlick({ target: ziel });
})()`;

// Hilfsfunktion für die preventDefault-Aufgabe: simuliertes Event, das sich merkt, ob preventDefault() aufgerufen wurde.
const mengeTest = (menge) => `(() => {
  let verhindert = false;
  const event = { preventDefault() { verhindert = true; } };
  const erlaubt = pruefeMenge(event, ${menge});
  return [erlaubt, verhindert];
})()`;

module.exports = {
  slug: 'events',
  title: 'Events',
  summary: 'Auf Klicks, Tastendrücke und andere Ereignisse reagieren: addEventListener, das Event-Objekt, preventDefault und Event Delegation.',
  mdnUrl: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events',

  sections: [
    {
      title: 'Was sind Events?',
      blocks: [
        ['text', 'Im letzten Modul hast du das **DOM** kennengelernt und die Bücherliste des „Bücherwurm“ auf der Seite angezeigt. Die Liste ist aber noch **tot**: Du kannst auf nichts klicken, und nichts passiert, wenn jemand etwas eintippt. Ein Online-Shop braucht mindestens einen Knopf „In den Warenkorb“. Genau dafür sind **Events** da.'],
        ['text', 'Ein **Event** (deutsch: Ereignis) ist ein Signal des Browsers: „Hier ist gerade etwas passiert!“ Die Besucherin klickt auf einen Button, drückt eine Taste, bewegt die Maus oder schickt ein Formular ab – jedes Mal löst der Browser ein Event aus. Dein Programm kann darauf **lauschen** und reagieren.'],
        ['text', 'Stell dir eine Türklingel vor: Du sitzt im Wohnzimmer und tust etwas anderes. Du rufst nicht alle zwei Sekunden „Ist da jemand?“, sondern wartest, bis es klingelt. Erst dann stehst du auf und öffnest. Das Klingeln ist das Event, dein Aufstehen und Öffnen ist die Reaktion – in JavaScript nennt man sie **Event-Handler** (Ereignisbehandler) oder **Listener** („Zuhörer“).'],
        ['heading', 'Dein erster Klick-Handler'],
        ['text', 'Probiere die Vorschau aus. Der Code sucht den Button und die Anzeige (wie im DOM-Modul mit `querySelector()`) und sagt dem Button: „Wenn jemand auf dich klickt, führe diese Funktion aus.“ Ändere gern den Text im JavaScript-Teil – die Vorschau wird neu aufgebaut.'],
        ['demo', {
          html: '<button id="kaufen">In den Warenkorb</button>\n<p id="anzeige">Noch nichts im Warenkorb.</p>',
          css: 'body { font-family: sans-serif; padding: 1rem; }\nbutton { font-size: 1rem; padding: 0.5rem 1rem; }',
          js: `const button = document.querySelector('#kaufen');
const anzeige = document.querySelector('#anzeige');

button.addEventListener('click', () => {
  anzeige.textContent = 'Momo liegt jetzt im Warenkorb!';
});`,
        }],
        ['text', 'Wichtig: Die Funktion in den Klammern läuft **nicht sofort**, sondern erst, wenn das Event eintritt – und zwar jedes Mal, wenn es eintritt. Dein Programm „wartet“ also nicht untätig, sondern hinterlegt einen Auftrag für später. Dieses Prinzip begegnet dir im nächsten Modul („Asynchrones JavaScript“) wieder.'],
        ['heading', 'Häufige Events'],
        ['table', {
          head: ['Event-Name', 'Wann wird es ausgelöst?', 'Typischer Einsatz im Buchladen'],
          rows: [
            ['`click`', 'Ein Element wird angeklickt (auch per Tastatur-Enter auf Buttons)', 'Button „In den Warenkorb“'],
            ['`dblclick`', 'Doppelklick auf ein Element', 'Buchcover vergrößern'],
            ['`keydown` / `keyup`', 'Eine Taste wird gedrückt / losgelassen', 'Suchfeld: auf Enter reagieren'],
            ['`input`', 'Der Inhalt eines Eingabefelds ändert sich', 'Suche während des Tippens'],
            ['`submit`', 'Ein Formular wird abgeschickt', 'Bestellformular prüfen'],
            ['`mouseover`', 'Die Maus fährt über ein Element', 'Hinweis zum Buch einblenden'],
            ['`DOMContentLoaded`', 'Die Seite ist fertig aufgebaut', 'Startcode ausführen'],
          ],
        }],
        ['tip', 'Eine vollständige Liste findest du in der MDN-Übersicht „Event reference“. Du musst die Namen nicht auswendig lernen – für den Anfang genügen `click`, `input`, `keydown` und `submit`.'],
      ],
    },
    {
      title: 'Listener mit addEventListener() verwalten',
      blocks: [
        ['text', 'Die empfohlene Methode, auf Events zu reagieren, heißt `addEventListener()` („füge einen Zuhörer hinzu“). Du rufst sie **am Element** auf und übergibst zwei Dinge: den **Namen des Events** als String und die **Funktion**, die bei diesem Event laufen soll.'],
        ['code', 'element.addEventListener("click", funktion);'],
        ['text', 'Die Funktion kann **anonym** (direkt dort hingeschrieben, meist als Arrow Function) oder **benannt** sein. Eine solche Funktion, die du einer anderen Funktion zur späteren Ausführung übergibst, ist eine **Callback-Funktion** – das Prinzip kennst du aus dem Funktionen-Modul.'],
        ['code', '// anonyme Arrow Function\nbutton.addEventListener("click", () => {\n  console.log("Geklickt!");\n});\n\n// benannte Funktion\nfunction inDenWarenkorb() {\n  console.log("Geklickt!");\n}\nbutton.addEventListener("click", inDenWarenkorb);'],
        ['warning', 'Schreibe bei einer benannten Funktion **keine Klammern** hinter den Namen! `addEventListener("click", inDenWarenkorb())` ruft die Funktion sofort auf und übergibt deren Rückgabewert (meist `undefined`). Du willst aber die Funktion **selbst** übergeben, nicht ihr Ergebnis.'],
        ['heading', 'Mehrere Listener, ein Element'],
        ['text', 'Du darfst dasselbe Event auf demselben Element mehrfach abonnieren. Alle Funktionen laufen dann nacheinander – in der Reihenfolge, in der du sie hinzugefügt hast. So kann ein Skript „Zähler erhöhen“ und ein anderes „Meldung anzeigen“ erledigen, ohne sich zu stören.'],
        ['heading', 'Listener wieder entfernen'],
        ['text', 'Mit `removeEventListener()` nimmst du einen Listener wieder weg. Dafür musst du **dieselben Argumente** angeben wie beim Hinzufügen: denselben Event-Namen und **dieselbe Funktion** (genauer: dieselbe Referenz). Deshalb funktioniert das Entfernen nur, wenn du die Funktion vorher benannt oder in einer Variablen gespeichert hast. Probiere es aus: Nach einem Klick auf „Aktion beenden“ reagiert der Kauf-Button nicht mehr.'],
        ['demo', {
          html: '<button id="kaufen">In den Warenkorb</button>\n<button id="stopp">Aktion beenden</button>\n<p id="anzeige">Im Warenkorb: 0</p>',
          css: 'body { font-family: sans-serif; padding: 1rem; }\nbutton { font-size: 1rem; padding: 0.5rem 1rem; margin-right: 0.5rem; }',
          js: `const kaufButton = document.querySelector('#kaufen');
const stoppButton = document.querySelector('#stopp');
const anzeige = document.querySelector('#anzeige');
let anzahl = 0;

function inDenWarenkorb() {
  anzahl = anzahl + 1;
  anzeige.textContent = 'Im Warenkorb: ' + anzahl;
}

kaufButton.addEventListener('click', inDenWarenkorb);

stoppButton.addEventListener('click', () => {
  kaufButton.removeEventListener('click', inDenWarenkorb);
  anzeige.textContent = 'Aktion beendet bei ' + anzahl + ' Büchern.';
});`,
        }],
        ['warning', 'Eine **anonyme** Funktion kann man nicht entfernen: `removeEventListener("click", () => {…})` erzeugt eine *neue* Funktion, die nicht mit der ursprünglichen identisch ist – der Aufruf bleibt wirkungslos, und es gibt nicht einmal eine Fehlermeldung.'],
        ['tip', 'Soll ein Listener nur **ein einziges Mal** laufen (z. B. „Willkommensrabatt einlösen“), übergib als dritten Parameter `{ once: true }`: `button.addEventListener("click", rabatt, { once: true });` – der Browser entfernt ihn dann automatisch nach dem ersten Auslösen.'],
      ],
    },
    {
      title: 'Handler-Eigenschaften und Inline-Handler',
      blocks: [
        ['text', '`addEventListener()` ist nicht der einzige Weg, auf Events zu reagieren. In altem Code und in Tutorials wirst du zwei weitere Varianten finden. Du solltest sie erkennen und verstehen, warum man sie heute meist **vermeidet**.'],
        ['heading', 'Variante 1: Event-Handler-Eigenschaften'],
        ['text', 'Jedes Element hat Eigenschaften wie `onclick`, `oninput` oder `onsubmit`. Weist du ihnen eine Funktion zu, wird sie beim passenden Event ausgeführt.'],
        ['code', 'button.onclick = () => {\n  console.log("Geklickt!");\n};'],
        ['text', 'Das funktioniert und ist kurz. Der Haken: Eine Eigenschaft kann nur **einen Wert** haben. Wenn du `onclick` ein zweites Mal setzt, **überschreibst** du die erste Funktion. Mit `addEventListener()` bleiben dagegen alle Listener erhalten. Teste es selbst: Klicke zuerst auf Button A, dann auf Button B und beobachte die Ausgabe.'],
        ['demo', {
          html: '<button id="a">Button A (onclick)</button>\n<button id="b">Button B (addEventListener)</button>\n<p id="ausgabe">Ausgabe: </p>',
          css: 'body { font-family: sans-serif; padding: 1rem; }\nbutton { font-size: 1rem; padding: 0.5rem 1rem; margin-right: 0.5rem; }',
          js: `const a = document.querySelector('#a');
const b = document.querySelector('#b');
const ausgabe = document.querySelector('#ausgabe');

function schreibe(text) {
  ausgabe.textContent = ausgabe.textContent + text + ' | ';
}

a.onclick = () => schreibe('A1');
a.onclick = () => schreibe('A2'); // überschreibt A1!

b.addEventListener('click', () => schreibe('B1'));
b.addEventListener('click', () => schreibe('B2')); // B1 bleibt erhalten`,
        }],
        ['heading', 'Variante 2: Inline-Handler im HTML'],
        ['text', 'Ganz alt ist es, den JavaScript-Code direkt als **Attribut** in das HTML zu schreiben, etwa `onclick="…"`. Man nennt das einen **Inline-Handler** („Handler in der Zeile“).'],
        ['code', '<button onclick="alert(\'Im Warenkorb!\')">In den Warenkorb</button>', 'html'],
        ['text', 'Das sieht bequem aus, ist aber aus mehreren Gründen eine schlechte Idee:'],
        ['list', '**HTML und JavaScript werden vermischt.** Struktur und Verhalten gehören getrennt – sonst wird die Seite unübersichtlich.\nDu musst den Code **bei jedem Element wiederholen**. Bei 50 Büchern stehen 50 Attribute im HTML, und jede Änderung muss 50-mal erfolgen.\nDer Code steckt in einem **String** und ist schwerer zu lesen, zu testen und zu debuggen.\nStrenge Sicherheitsregeln des Browsers (die sogenannte *Content Security Policy*) **blockieren** Inline-Handler oft.'],
        ['table', {
          head: ['Variante', 'Mehrere Listener möglich?', 'Listener entfernbar?', 'Empfehlung'],
          rows: [
            ['`addEventListener()`', 'Ja', 'Ja, mit `removeEventListener()`', 'Standardwahl'],
            ['`element.onclick = …`', 'Nein, die letzte Zuweisung gewinnt', 'Nur durch Zuweisung von `null`', 'Nur für ganz kleine Skripte'],
            ['`onclick="…"` im HTML', 'Nein', 'Umständlich', 'Meiden'],
          ],
        }],
        ['note', 'Merke dir einfach: **Nutze immer `addEventListener()`.** Die beiden anderen Varianten musst du nur wiedererkennen können, wenn du fremden Code liest.'],
      ],
    },
    {
      title: 'Das Event-Objekt',
      blocks: [
        ['text', 'Ein Event ist mehr als ein „Es hat geklickt“. Der Browser möchte dir auch verraten, **wo** geklickt wurde, **welche Taste** gedrückt wurde oder **welches Element** betroffen war. Diese Informationen packt er in ein **Event-Objekt** und übergibt es automatisch als **ersten Parameter** an deine Funktion. Üblicherweise nennt man den Parameter `event` (oder kurz `e`).'],
        ['code', 'button.addEventListener("click", (event) => {\n  console.log(event.type);   // "click"\n  console.log(event.target); // das angeklickte Element\n});'],
        ['table', {
          head: ['Eigenschaft', 'Bedeutung', 'Beispiel'],
          rows: [
            ['`event.type`', 'Name des Events', '`"click"`, `"keydown"`'],
            ['`event.target`', 'Das Element, an dem das Event **ursprünglich** ausgelöst wurde', 'der angeklickte `<li>`'],
            ['`event.currentTarget`', 'Das Element, an dem der **Listener hängt**', 'die `<ul>`, an der du `addEventListener` aufgerufen hast'],
            ['`event.key`', 'Bei Tastatur-Events: die gedrückte Taste', '`"a"`, `"Enter"`'],
            ['`event.clientX` / `event.clientY`', 'Bei Maus-Events: Position im Fenster', '`120`, `85`'],
          ],
        }],
        ['text', 'In der Vorschau siehst du das Event-Objekt in Aktion: Tippe etwas in das Suchfeld, um `event.key` zu sehen, und klicke danach auf einen Buchtitel, um `event.target` zu sehen.'],
        ['demo', {
          html: '<input id="suche" placeholder="Titel eintippen …">\n<p id="taste">Noch keine Taste gedrückt.</p>\n<ul id="buecher">\n  <li>Momo</li>\n  <li>Krabat</li>\n  <li>Die unendliche Geschichte</li>\n</ul>\n<p id="auswahl">Noch nichts angeklickt.</p>',
          css: 'body { font-family: sans-serif; padding: 1rem; }\nli { cursor: pointer; }',
          js: `const suche = document.querySelector('#suche');
const taste = document.querySelector('#taste');
const auswahl = document.querySelector('#auswahl');

suche.addEventListener('keydown', (event) => {
  taste.textContent = 'Taste: ' + event.key;
});

document.querySelectorAll('#buecher li').forEach((eintrag) => {
  eintrag.addEventListener('click', (event) => {
    auswahl.textContent = event.type + ' auf: ' + event.target.textContent;
  });
});`,
        }],
        ['heading', 'Handler sind ganz normale Funktionen'],
        ['text', 'Ein Handler ist nichts Magisches: Er ist eine Funktion, die ein Objekt mit bestimmten Eigenschaften bekommt. Das bedeutet, du kannst ihn auch **selbst aufrufen** und ein Objekt mit den benötigten Eigenschaften übergeben – das ist praktisch zum Ausprobieren und Testen, auch ohne Seite und ohne Klicks. Genau so prüfen wir später einige Aufgaben im Test.'],
        ['example', '// Ein Handler: bekommt ein Event-Objekt und liest daraus\nfunction zeigeKlick(event) {\n  console.log("Typ:", event.type);\n  console.log("Ziel:", event.target.id);\n}\n\n// Wir simulieren ein Event mit einem selbstgebauten Objekt\nzeigeKlick({ type: "click", target: { id: "kaufen" } });\nzeigeKlick({ type: "click", target: { id: "merken" } });'],
        ['warning', 'Verwechsle nicht `event.target` und `event.currentTarget`. Bei einem Button ohne Kinder sind sie gleich – sobald du den Listener an ein **Elternelement** hängst, ist `target` das angeklickte Kind und `currentTarget` das Elternelement. Das brauchst du gleich bei der Event Delegation.'],
      ],
    },
    {
      title: 'Standardverhalten verhindern mit preventDefault()',
      blocks: [
        ['text', 'Manche Elemente tun von sich aus etwas, wenn ein Event eintritt: Ein **Link** öffnet eine neue Seite, ein **Formular** wird abgeschickt und lädt die Seite neu, ein Klick auf eine Checkbox hakt sie ab. Das nennt man das **Standardverhalten** (englisch: *default behavior*) des Browsers.'],
        ['text', 'Im Buchladen ist das oft im Weg. Stell dir das Bestellformular vor: Die Kundin trägt eine Menge ein und klickt auf „Bestellen“. Der Browser würde das Formular abschicken und die Seite neu laden – deine Prüfung („Menge muss mindestens 1 sein“) käme zu spät. Mit `event.preventDefault()` sagst du dem Browser: „Lass das Standardverhalten sein, ich kümmere mich selbst darum.“'],
        ['code', 'formular.addEventListener("submit", (event) => {\n  event.preventDefault(); // Seite nicht neu laden!\n  // … eigene Prüfung und Verarbeitung …\n});'],
        ['text', 'Teste die Vorschau: Das Formular prüft die Menge und gibt eine Meldung aus, **ohne** dass die Seite neu lädt. Der Link darunter öffnet nichts – wenn du die Zeile mit `preventDefault()` im Link-Handler löschst, öffnet er wieder die Zieladresse.'],
        ['demo', {
          html: '<form id="bestellung">\n  <label>Menge: <input id="menge" type="number" value="0"></label>\n  <button type="submit">Bestellen</button>\n</form>\n<p id="meldung"></p>\n<a id="link" href="https://example.com">Zur Startseite</a>',
          css: 'body { font-family: sans-serif; padding: 1rem; }\ninput { width: 4rem; }\nbutton { padding: 0.3rem 0.8rem; }',
          js: `const formular = document.querySelector('#bestellung');
const meldung = document.querySelector('#meldung');
const link = document.querySelector('#link');

formular.addEventListener('submit', (event) => {
  event.preventDefault(); // kein Neuladen der Seite
  const menge = Number(document.querySelector('#menge').value);
  if (menge < 1) {
    meldung.textContent = 'Bitte mindestens 1 Buch bestellen.';
  } else {
    meldung.textContent = 'Danke! Bestellt: ' + menge + ' Buch/Bücher.';
  }
});

link.addEventListener('click', (event) => {
  event.preventDefault(); // der Link wird nicht geöffnet
  meldung.textContent = 'Der Link wurde blockiert.';
});`,
        }],
        ['heading', 'preventDefault() nur bei Bedarf'],
        ['text', 'Du musst `preventDefault()` nicht immer aufrufen. Ein sinnvolles Muster: Du prüfst Eingaben und verhinderst das Absenden **nur, wenn etwas nicht stimmt**. Weil ein Handler eine normale Funktion ist, kannst du die Logik auch mit einem simulierten Event ausprobieren:'],
        ['example', 'function pruefeMenge(event, menge) {\n  if (menge < 1) {\n    event.preventDefault(); // Absenden stoppen\n    return "Ungültige Menge";\n  }\n  return "Menge in Ordnung";\n}\n\n// Simuliertes Event: preventDefault ist hier nur eine Funktion, die etwas ausgibt\nconst event = { preventDefault() { console.log("Standardverhalten verhindert"); } };\n\nconsole.log(pruefeMenge(event, 0));\nconsole.log(pruefeMenge(event, 3));'],
        ['warning', 'Du musst `preventDefault()` **im Handler** aufrufen, bevor dieser endet – und es verhindert nur das **Standardverhalten**, nicht die weitere Ausbreitung des Events (darum geht es in der nächsten Lektion). Außerdem ändert es nichts an Events, die der Browser gar nicht abbrechen lässt.'],
      ],
    },
    {
      title: 'Bubbling und Event Delegation',
      blocks: [
        ['text', 'Auf der Buchladen-Seite steht eine Liste mit 50 Büchern, jedes mit einem Button „Kaufen“. Bräuchtest du für jeden Button einen eigenen Listener? Zum Glück nicht – dank einer Eigenschaft von Events, die **Bubbling** heißt.'],
        ['heading', 'Event Bubbling: Events steigen auf'],
        ['text', 'Klickst du auf einen Button, der in einem `<div>` liegt, das wiederum in `<body>` liegt, dann klickst du in Wahrheit auf **alle drei gleichzeitig**. Das Event startet am innersten Element (dem **Ziel**, *target*) und **steigt** dann wie eine Luftblase (englisch *bubble*) Ebene für Ebene nach oben: Button → div → body → document. Auf jeder Ebene werden dabei passende Listener ausgeführt. Klicke in der Vorschau auf den Button und beobachte das Protokoll:'],
        ['demo', {
          html: '<div id="aussen" style="padding: 1.5rem; border: 2px solid #555;">\n  Äußeres div\n  <button id="innen">Klick mich</button>\n</div>\n<pre id="protokoll"></pre>',
          css: 'body { font-family: sans-serif; padding: 1rem; }\nbutton { font-size: 1rem; padding: 0.4rem 0.8rem; }',
          js: `const aussen = document.querySelector('#aussen');
const innen = document.querySelector('#innen');
const protokoll = document.querySelector('#protokoll');

function protokolliere(name) {
  return (event) => {
    protokoll.textContent += name + ': target=' + event.target.id + ', currentTarget=' + event.currentTarget.id + '\\n';
  };
}

innen.addEventListener('click', protokolliere('Button'));
aussen.addEventListener('click', protokolliere('Div'));`,
        }],
        ['text', 'Du siehst: Der Listener am `<div>` wird **auch** ausgelöst, obwohl du auf den Button geklickt hast. Dabei bleibt `event.target` immer der Button (der Ursprung), während `event.currentTarget` das Element ist, an dem der gerade laufende Listener hängt.'],
        ['heading', 'Event Delegation: ein Listener für viele Elemente'],
        ['text', 'Aus dem Bubbling ergibt sich ein elegantes Muster: die **Event Delegation** („Aufgaben übertragen“). Statt an jeden Button einen Listener zu hängen, hängst du **einen einzigen** an das gemeinsame **Elternelement**. Dort fragst du mit `event.target`, welches Kind tatsächlich angeklickt wurde, und reagierst nur dann, wenn es das richtige war – zum Beispiel per `classList.contains("kaufen")`.'],
        ['text', 'Das hat zwei große Vorteile: Du brauchst nur **einen** Listener (weniger Code, weniger Speicher), und er funktioniert auch für Elemente, die erst **später** hinzugefügt werden. Probiere es aus: Füge neue Bücher hinzu und kaufe sie – ohne dass für sie ein neuer Listener nötig wäre.'],
        ['demo', {
          html: '<ul id="regal">\n  <li>Momo <button class="kaufen" data-id="1">Kaufen</button></li>\n  <li>Krabat <button class="kaufen" data-id="2">Kaufen</button></li>\n</ul>\n<button id="neu">Neues Buch ins Regal stellen</button>\n<p id="info">Noch nichts gekauft.</p>',
          css: 'body { font-family: sans-serif; padding: 1rem; }\nli { margin-bottom: 0.4rem; }\nbutton { padding: 0.3rem 0.8rem; }',
          js: `const regal = document.querySelector('#regal');
const neu = document.querySelector('#neu');
const info = document.querySelector('#info');
let nummer = 3;

// EIN Listener für alle Kaufen-Buttons – auch für spätere
regal.addEventListener('click', (event) => {
  if (event.target.classList.contains('kaufen')) {
    info.textContent = 'Buch Nr. ' + event.target.dataset.id + ' liegt im Warenkorb.';
  }
});

neu.addEventListener('click', () => {
  const eintrag = document.createElement('li');
  eintrag.innerHTML = 'Buch ' + nummer + ' <button class="kaufen" data-id="' + nummer + '">Kaufen</button>';
  regal.appendChild(eintrag);
  nummer = nummer + 1;
});`,
        }],
        ['tip', 'Mit `data-id="1"` im HTML speicherst du eigene Daten am Element. Im JavaScript liest du sie über `element.dataset.id` – praktisch, um zu erfahren, **welches** Buch gemeint ist.'],
        ['warning', 'Bei der Delegation kann `event.target` auch ein **Kind** des gewünschten Elements sein (z. B. ein `<span>` im Button) – dann schlägt der Klassentest fehl. Ein Ausweg ist `event.target.closest(".kaufen")`, das vom Ziel aus nach oben das passende Element sucht. Mit `event.stopPropagation()` lässt sich das Aufsteigen stoppen; benutze es sparsam, denn es kann andere Listener aushebeln.'],
      ],
    },
    {
      title: 'Zusammenfassung und Ausblick',
      blocks: [
        ['text', 'Du hast jetzt gelernt, dass Webseiten nicht nur Inhalte anzeigen, sondern auf ihre Besucher **reagieren** können. Das ist der Schritt von der statischen Seite zur interaktiven Anwendung – und die Voraussetzung für jeden Warenkorb.'],
        ['heading', 'Das hast du gelernt'],
        ['list', 'Ein **Event** ist ein Signal des Browsers (Klick, Taste, Formular …); ein **Handler** (Listener) ist die Funktion, die darauf reagiert.\n`addEventListener("event", funktion)` registriert einen Listener; `removeEventListener()` entfernt ihn – dafür brauchst du dieselbe, **benannte** Funktion.\nHandler-Eigenschaften (`onclick`) kennen nur eine Funktion; Inline-Handler im HTML vermischen Struktur und Verhalten – beide meidest du.\nDas **Event-Objekt** (`event.type`, `event.target`, `event.key` …) kommt automatisch als erster Parameter.\n`event.preventDefault()` verhindert das Standardverhalten des Browsers, z. B. das Absenden eines Formulars.\nEvents **steigen auf** (Bubbling). Mit **Event Delegation** genügt ein Listener am Elternelement für viele Kinder.'],
        ['heading', 'Unser Buchladen-Projekt'],
        ['text', 'Der Warenkorb kann jetzt auf Klicks reagieren. Die folgende Funktion ist ein Handler, wie du ihn im Regal per Delegation einsetzen würdest. Wir testen ihn mit simulierten Events:'],
        ['example', 'const warenkorb = [];\n\n// Handler für das Bücherregal (Event Delegation)\nfunction beiKlick(event) {\n  const ziel = event.target;\n  if (ziel.classList.contains("kaufen")) {\n    warenkorb.push(ziel.dataset.id);\n  }\n}\n\n// Hilfsfunktion: baut ein simuliertes Ziel-Element\nfunction element(klasse, id) {\n  return { classList: { contains: (name) => name === klasse }, dataset: { id } };\n}\n\nbeiKlick({ target: element("kaufen", "1") });\nbeiKlick({ target: element("cover", "1") });   // kein Kaufen-Button\nbeiKlick({ target: element("kaufen", "2") });\n\nconsole.log("Im Warenkorb:", warenkorb);'],
        ['text', 'Bislang liegen alle Bücherdaten fest im Code. In echten Shops kommen sie aber vom Server – und das dauert einen Moment. Im nächsten Modul **„Asynchrones JavaScript“** lernst du, wie dein Programm warten kann, ohne die Seite einzufrieren: mit Callbacks, Promises und `async`/`await`. Mach vorher noch den Test!'],
      ],
    },
  ],

  questions: [
    {
      type: 'single',
      prompt: 'Welche Zeile registriert die Funktion `zeigeMeldung` **korrekt** als Klick-Handler?',
      options: [
        ['`button.addEventListener("click", zeigeMeldung);`', true],
        ['`button.addEventListener("click", zeigeMeldung());`', false],
        ['`button.addEventListener(zeigeMeldung, "click");`', false],
        ['`button.click(zeigeMeldung);`', false],
      ],
      explanation: 'Der erste Parameter ist der Event-Name, der zweite die Funktion **selbst** ohne Klammern. Mit Klammern würde `zeigeMeldung()` sofort ausgeführt und nur ihr Rückgabewert übergeben.',
      hint: 'Event-Name zuerst, dann die Funktion – und die Funktion wird nicht aufgerufen.',
    },
    {
      type: 'single',
      prompt: 'Ein `<button>` liegt in einem `<div>`. Beide haben einen Klick-Listener: Der Button-Listener gibt `"Button"` aus, der div-Listener `"Div"`. Was wird nach einem Klick auf den Button ausgegeben?',
      options: [
        ['Nur „Button“', false],
        ['Nur „Div“', false],
        ['Erst „Button“, dann „Div“', true],
        ['Erst „Div“, dann „Button“', false],
      ],
      explanation: 'Das Event startet am angeklickten Element (Button) und steigt dann zu den Elternelementen auf (Bubbling). Deshalb läuft zuerst der Button-Listener und danach der Listener des divs.',
    },
    {
      type: 'multiple',
      prompt: 'Welche Aussagen über Handler-Eigenschaften (`onclick`), Inline-Handler und `addEventListener()` sind richtig? (Mehrere Antworten möglich)',
      options: [
        ['Weist du `button.onclick` ein zweites Mal eine Funktion zu, überschreibt sie die erste.', true],
        ['Mit `addEventListener()` können mehrere Listener für dasselbe Event am selben Element hängen.', true],
        ['Inline-Handler (`onclick="…"` im HTML) vermischen HTML und JavaScript und gelten deshalb als schlechte Praxis.', true],
        ['Inline-Handler sind die moderne, empfohlene Schreibweise.', false],
        ['`onclick` und `addEventListener()` verhalten sich bei mehrfacher Registrierung gleich.', false],
      ],
      explanation: 'Eine Eigenschaft hält nur einen Wert, die zweite Zuweisung überschreibt also die erste. `addEventListener()` sammelt dagegen alle Listener. Inline-Handler sind veraltet, weil sie Struktur und Verhalten vermischen.',
    },
    {
      type: 'multiple',
      prompt: 'Was trifft auf **Event Delegation** zu? (Mehrere Antworten möglich)',
      options: [
        ['Ein einziger Listener am Elternelement kann Klicks auf viele Kindelemente behandeln.', true],
        ['Sie funktioniert auch für Kindelemente, die erst später per JavaScript hinzugefügt werden.', true],
        ['Man erkennt mit `event.target`, welches Kindelement angeklickt wurde.', true],
        ['Man muss für jedes Kindelement einen eigenen Listener registrieren.', false],
        ['Sie funktioniert nur, wenn das Bubbling mit `preventDefault()` abgeschaltet wurde.', false],
      ],
      explanation: 'Delegation nutzt das Bubbling: Das Event steigt vom Kind zum Elternelement auf, wo ein einziger Listener es abfängt. `event.target` verrät das Kind. Weil der Listener am Elternelement hängt, werden auch spätere Kinder erfasst.',
    },
    {
      type: 'open',
      prompt: 'Mit welcher Methode des Event-Objekts verhinderst du das Standardverhalten des Browsers (z. B. das Neuladen beim Absenden eines Formulars)? Gib nur den Methodennamen an.',
      accepted: [['regex', '^(event\\.|e\\.)?preventDefault(\\(\\s*\\))?$']],
      sample: 'preventDefault',
      explanation: 'Die Methode heißt `preventDefault()` („verhindere das Standardverhalten“). Du rufst sie im Handler auf dem Event-Objekt auf: `event.preventDefault()`.',
      hint: 'Sie beginnt mit „prevent“ und endet auf „Default“.',
    },
    {
      type: 'open',
      prompt: 'Wie heißt der englische Fachbegriff dafür, dass ein Event vom angeklickten Element zu seinen Elternelementen **aufsteigt**? Gib nur den Begriff an.',
      accepted: [['regex', '^(event[ -]?)?bubbling$']],
      sample: 'Bubbling',
      explanation: 'Dieses Aufsteigen nennt man **Bubbling** (von „bubble“ = Blase). Es ist die Grundlage der Event Delegation.',
      hint: 'Das Wort erinnert an Luftblasen.',
    },
    {
      type: 'code',
      prompt: 'Schreibe die Funktion `pruefeMenge(event, menge)` für ein Bestellformular. Ist `menge` **kleiner als 1**, rufe `event.preventDefault()` auf und gib `false` zurück. Andernfalls gib `true` zurück, ohne `preventDefault()` aufzurufen. (Der Test übergibt ein simuliertes Event-Objekt.)',
      starter: 'function pruefeMenge(event, menge) {\n  // Dein Code hier\n\n  return true;\n}',
      solution: 'function pruefeMenge(event, menge) {\n  if (menge < 1) {\n    event.preventDefault();\n    return false;\n  }\n  return true;\n}',
      tests: [
        { description: 'Menge 0: Absenden wird verhindert (Ergebnis false, preventDefault aufgerufen)', call: mengeTest(0), expected: [false, true] },
        { description: 'Menge 3: gültig, preventDefault wird nicht aufgerufen', call: mengeTest(3), expected: [true, false] },
        { description: 'Randfall Menge 1: noch gültig', call: mengeTest(1), expected: [true, false] },
        { description: 'Negative Menge -2: wird verhindert', call: mengeTest(-2), expected: [false, true] },
      ],
      explanation: 'Mit `if (menge < 1)` erkennst du ungültige Mengen. Nur in diesem Fall rufst du `event.preventDefault()` auf und gibst `false` zurück. Bei `menge === 1` ist alles in Ordnung, deshalb lautet die Bedingung „kleiner als 1“ und nicht „kleiner gleich 1“.',
      hint: 'Prüfe mit `if (menge < 1)` und rufe darin `event.preventDefault()` auf.',
    },
    {
      type: 'code',
      prompt: 'Das Bücherregal nutzt **Event Delegation**: Ein Listener am `<ul>` ruft `buchIdAusKlick(event)` auf. Hat das angeklickte Element (`event.target`) die Klasse `"kaufen"` (`event.target.classList.contains("kaufen")`), gib seine Buch-Id zurück (`event.target.dataset.id`). Sonst gib `null` zurück.',
      starter: 'function buchIdAusKlick(event) {\n  // Dein Code hier\n\n  return null;\n}',
      solution: 'function buchIdAusKlick(event) {\n  if (event.target.classList.contains("kaufen")) {\n    return event.target.dataset.id;\n  }\n  return null;\n}',
      tests: [
        { description: 'Klick auf einen Kaufen-Button liefert dessen Id', call: klickTest('kaufen', '7'), expected: '7' },
        { description: 'Klick auf ein anderes Element (Klasse cover) liefert null', call: klickTest('cover', '7'), expected: null },
        { description: 'Andere Id: Klick auf Kaufen-Button mit Id 12', call: klickTest('kaufen', '12'), expected: '12' },
      ],
      explanation: 'In der Delegation prüfst du mit `event.target`, ob das richtige Kind getroffen wurde. Nur dann liest du `dataset.id`; bei allen anderen Klicks im Regal passiert nichts (hier: `null`).',
      hint: 'Verwende `event.target.classList.contains("kaufen")` in einer `if`-Bedingung.',
    },
    {
      type: 'code',
      env: 'dom',
      html: '<button id="kaufen">In den Warenkorb</button>\n<p id="anzeige">Im Warenkorb: 0</p>',
      prompt: 'Vervollständige `verbindeKaufen()`: Bei **jedem Klick** auf den Button erhöht sich die Variable `anzahl` um 1, und der Text im Absatz `#anzeige` wird zu `"Im Warenkorb: "` plus der aktuellen Anzahl (z. B. `"Im Warenkorb: 2"`). Button und Absatz sind bereits ausgewählt.',
      starter: 'function verbindeKaufen() {\n  const button = document.getElementById("kaufen");\n  const anzeige = document.getElementById("anzeige");\n  let anzahl = 0;\n\n  // Dein Code hier\n}',
      solution: 'function verbindeKaufen() {\n  const button = document.getElementById("kaufen");\n  const anzeige = document.getElementById("anzeige");\n  let anzahl = 0;\n\n  button.addEventListener("click", () => {\n    anzahl = anzahl + 1;\n    anzeige.textContent = "Im Warenkorb: " + anzahl;\n  });\n}',
      tests: [
        { description: 'Nach zwei Klicks steht „Im Warenkorb: 2“ in der Anzeige', call: kaufenTest(2), expected: 'Im Warenkorb: 2' },
        { description: 'Nach einem Klick steht „Im Warenkorb: 1“ in der Anzeige', call: kaufenTest(1), expected: 'Im Warenkorb: 1' },
        { description: 'Ohne Klick bleibt die Anzeige bei „Im Warenkorb: 0“', call: kaufenTest(0), expected: 'Im Warenkorb: 0' },
      ],
      explanation: 'Mit `button.addEventListener("click", …)` registrierst du eine Funktion, die bei jedem Klick läuft. Darin erhöhst du `anzahl` und schreibst den neuen Text per `textContent` in die Anzeige. Ohne Klick läuft die Funktion nie, deshalb bleibt der Anfangstext stehen.',
      hint: 'Rufe `button.addEventListener("click", () => { … })` auf und ändere darin `anzahl` und `anzeige.textContent`.',
    },
  ],
};
