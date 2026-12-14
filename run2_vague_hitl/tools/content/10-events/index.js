module.exports = {
  code: '6.10',
  title: 'Events',
  summary: 'Der Tracker reagiert auf Klicks und Eingaben: Event-Handler, Event-Objekt, preventDefault, Bubbling und Delegation.',
  outcomes: [
    'Verstehen, was Events sind: Signale des Browsers, auf die man mit Code reagieren kann.',
    'Event-Handler mit `addEventListener()` und `removeEventListener()` verwalten und Handler-Eigenschaften sowie Inline-Handler einordnen.',
    'Das Event-Objekt verwenden.',
    'Standardverhalten mit `preventDefault()` verhindern.',
    'Event-Delegation verstehen und anwenden.',
  ],
  questions: [
    {
      q: 'Wie registrierst du eine Funktion `zeige`, die bei jedem Klick auf `knopf` ausgeführt wird?',
      explanation: 'Mit `addEventListener(\'click\', zeige)`. Beachte, dass die Funktion **ohne Klammern** übergeben wird. Mit `zeige()` würde sie sofort ausgeführt.',
      answers: [['`knopf.addEventListener(\'click\', zeige)`', true], ['`knopf.addEventListener(\'click\', zeige())`', false], ['`knopf.click(zeige)`', false], ['`knopf.addEventListener(\'onclick\', zeige)`', false]],
    },
    {
      q: 'Warum soll man Inline-Handler wie `<button onclick="tuWas()">` vermeiden?',
      explanation: 'Inline-Handler vermischen HTML und JavaScript und sind bei vielen Elementen schwer zu pflegen. Mit `addEventListener()` bleibt der Code getrennt und flexibel.',
      answers: [['Sie vermischen HTML und JavaScript und sind schwer zu pflegen.', true], ['Sie funktionieren in keinem Browser.', false], ['Sie sind langsamer als alle anderen Handler.', false], ['Sie erlauben keine Klicks.', false]],
    },
    {
      q: 'Was bewirkt `event.preventDefault()` im Handler eines `submit`-Events?',
      explanation: 'Es verhindert das Standardverhalten des Browsers, also das Absenden des Formulars und das Neuladen der Seite.',
      answers: [['Das Standardverhalten (Neuladen der Seite) wird verhindert.', true], ['Das Formular wird gelöscht.', false], ['Der Handler wird entfernt.', false], ['Das Event wird an alle Elternelemente weitergegeben.', false]],
    },
    {
      q: 'Was enthält `event.target` bei einem Klick-Event?',
      explanation: '`event.target` ist das Element, auf dem das Ereignis ausgelöst wurde, also das tatsächlich angeklickte Element.',
      answers: [['Das Element, auf das geklickt wurde.', true], ['Den Namen des Events als Text.', false], ['Die Mauskoordinaten.', false], ['Immer das `document`.', false]],
    },
    {
      q: 'Was ist Event-Delegation?',
      explanation: 'Statt an jedes Kind-Element einen eigenen Handler zu hängen, registriert man einen einzigen Handler am Elternelement und nutzt das Bubbling sowie `event.target`.',
      answers: [['Ein Handler am Elternelement bearbeitet die Events seiner Kind-Elemente.', true], ['Jedes Element bekommt zehn Handler.', false], ['Ein Event wird an einen anderen Browser gesendet.', false], ['Ein Handler wird gelöscht, nachdem er einmal lief.', false]],
    },
    {
      q: 'Warum funktioniert `knopf.removeEventListener(\'click\', () => { … })` meistens nicht?',
      explanation: '`removeEventListener` braucht dieselbe Funktion (Referenz), die auch registriert wurde. Eine neue anonyme Funktion ist ein anderes Objekt, selbst wenn sie gleich aussieht.',
      answers: [['Weil nicht dieselbe Funktion übergeben wird wie beim Registrieren.', true], ['Weil `removeEventListener` nur für `submit` funktioniert.', false], ['Weil Pfeilfunktionen verboten sind.', false], ['Weil man Handler nie entfernen kann.', false]],
    },
  ],
  exercises: [
    {
      title: 'Klickzähler für erledigte Aufgaben',
      html: '<button id="zaehler">Erledigt: 0</button>',
      description: [
        '**Ausgangslage:** Auf der Beispielseite gibt es einen Knopf `#zaehler`, der die Anzahl erledigter Aufgaben anzeigt. Jeder Klick bedeutet: eine weitere Aufgabe wurde erledigt.',
        '**Aufgabe:** Schreibe die Funktion `initialisiereZaehler()`. Sie soll einen Klick-Handler am Knopf anmelden. Bei jedem Klick erhöht sich die Zahl, und der Knopftext lautet danach `Erledigt: <Zahl>` (also `Erledigt: 1`, `Erledigt: 2`, …).',
        '**Hinweis:** Lege **außerhalb** des Handlers eine Variable `anzahl` an und erhöhe sie im Handler. Der Testcode ruft `initialisiereZaehler()` auf und klickt dann per Code auf den Knopf.',
      ].join('\n\n'),
      starter: 'function initialisiereZaehler() {\n  // Dein Code\n}',
      solution: "function initialisiereZaehler() {\n  const knopf = document.getElementById('zaehler');\n  let anzahl = 0;\n  knopf.addEventListener('click', () => {\n    anzahl++;\n    knopf.textContent = `Erledigt: ${anzahl}`;\n  });\n}",
      tests: [
        { desc: 'Nach zwei Klicks steht "Erledigt: 2" auf dem Knopf', expr: "(initialisiereZaehler(), document.getElementById('zaehler').click(), document.getElementById('zaehler').click(), document.getElementById('zaehler').textContent)", expected: 'Erledigt: 2' },
        { desc: 'Nach einem weiteren Klick steht "Erledigt: 3" auf dem Knopf', expr: "(document.getElementById('zaehler').click(), document.getElementById('zaehler').textContent)", expected: 'Erledigt: 3' },
      ],
    },
    {
      title: 'Aufgaben per Klick abhaken (Delegation)',
      html: '<ul id="aufgabenliste">\n  <li>Variablen</li>\n  <li>Mathe</li>\n</ul>',
      description: [
        '**Ausgangslage:** Ein Klick auf eine Aufgabe soll sie als erledigt markieren. Auch Aufgaben, die später hinzugefügt werden, sollen funktionieren.',
        '**Aufgabe:** Schreibe die Funktion `aktiviereDelegation()`. Sie soll **einen einzigen** Klick-Handler an der Liste `#aufgabenliste` anmelden. Wird ein `<li>` angeklickt, schaltet der Handler dessen CSS-Klasse `erledigt` um (`classList.toggle`).',
        '**Hinweis:** `event.target` liefert das angeklickte Element, `closest("li")` findet das passende Listenelement. Ein Handler an jedem einzelnen `li` besteht den zweiten Test nicht, da später hinzugefügte Einträge ihn nicht hätten.',
      ].join('\n\n'),
      starter: 'function aktiviereDelegation() {\n  // Dein Code\n}',
      solution: "function aktiviereDelegation() {\n  const liste = document.getElementById('aufgabenliste');\n  liste.addEventListener('click', (event) => {\n    const eintrag = event.target.closest('li');\n    if (eintrag) {\n      eintrag.classList.toggle('erledigt');\n    }\n  });\n}",
      tests: [
        { desc: 'Klick auf den ersten Eintrag markiert ihn als erledigt', expr: "(aktiviereDelegation(), document.querySelector('#aufgabenliste li').click(), document.querySelector('#aufgabenliste li').classList.contains('erledigt'))", expected: true },
        { desc: 'Ein zweiter Klick schaltet die Markierung wieder aus', expr: "(document.querySelector('#aufgabenliste li').click(), document.querySelector('#aufgabenliste li').classList.contains('erledigt'))", expected: false },
        { desc: 'Auch ein später hinzugefügter Eintrag reagiert auf Klicks', expr: "(() => { const li = document.createElement('li'); li.textContent = 'Neu'; document.getElementById('aufgabenliste').appendChild(li); li.click(); return li.classList.contains('erledigt'); })()", expected: true },
      ],
    },
    {
      title: 'Formular für neue Aufgaben',
      html: '<form id="formular">\n  <input id="titel" type="text">\n  <button type="submit">Hinzufügen</button>\n</form>\n<ul id="aufgabenliste"></ul>',
      description: [
        '**Ausgangslage:** Die Beispielseite enthält das Formular des Trackers mit einem Eingabefeld `#titel` und eine leere Liste `#aufgabenliste`.',
        '**Aufgabe:** Schreibe die Funktion `initialisiereFormular()`. Sie soll am Formular `#formular` einen `submit`-Handler anmelden, der:',
        '- das Standardverhalten verhindert (`preventDefault()`),',
        '- den Text aus dem Eingabefeld liest und, **falls er nicht leer ist**, einen neuen `<li>`-Eintrag mit diesem Text an die Liste anhängt,',
        '- das Eingabefeld danach leert.',
        '**Hinweis:** Das Eingabefeld hat die Eigenschaft `value`. Der Testcode setzt den Wert und löst das `submit`-Event per Code aus.',
      ].join('\n\n'),
      starter: 'function initialisiereFormular() {\n  // Dein Code\n}',
      solution: "function initialisiereFormular() {\n  const formular = document.getElementById('formular');\n  const eingabe = document.getElementById('titel');\n  const liste = document.getElementById('aufgabenliste');\n  formular.addEventListener('submit', (event) => {\n    event.preventDefault();\n    if (eingabe.value === '') {\n      return;\n    }\n    const eintrag = document.createElement('li');\n    eintrag.textContent = eingabe.value;\n    liste.appendChild(eintrag);\n    eingabe.value = '';\n  });\n}",
      tests: [
        { desc: 'Eine neue Aufgabe erscheint in der Liste', expr: "(() => { initialisiereFormular(); document.getElementById('titel').value = 'Events lernen'; document.getElementById('formular').dispatchEvent(new Event('submit', { cancelable: true })); return [...document.querySelectorAll('#aufgabenliste li')].map((li) => li.textContent); })()", expected: ['Events lernen'] },
        { desc: 'Das Eingabefeld wird danach geleert', expr: "document.getElementById('titel').value", expected: '' },
        { desc: 'Ein leerer Titel fügt nichts hinzu', expr: "(() => { document.getElementById('formular').dispatchEvent(new Event('submit', { cancelable: true })); return document.querySelectorAll('#aufgabenliste li').length; })()", expected: 1 },
        { desc: 'Das Standardverhalten wird verhindert', expr: "(() => { const e = new Event('submit', { cancelable: true }); document.getElementById('formular').dispatchEvent(e); return e.defaultPrevented; })()", expected: true },
      ],
    },
  ],
};
