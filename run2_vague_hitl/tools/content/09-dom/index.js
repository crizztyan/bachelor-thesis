module.exports = {
  code: '6.9',
  title: 'DOM-Scripting',
  summary: 'Die Aufgaben erscheinen auf der Seite: das DOM, Elemente finden, erzeugen, einfügen, entfernen sowie Stile und Klassen.',
  outcomes: [
    'Verstehen, was das DOM ist: die Struktur des HTML-Dokuments als Hierarchie von Objekten.',
    'Die wichtigen Browser-Objekte `window`, `navigator` und `document` kennen.',
    'Beziehungen im DOM-Baum benennen: Wurzel, Eltern, Kinder, Geschwister, Nachfahren.',
    'Elemente mit `querySelector()` und `getElementById()` finden.',
    'Neue Knoten mit `innerHTML` und `createElement()` erzeugen.',
    'Knoten mit `appendChild()` und `removeChild()` hinzufügen und entfernen.',
    'Attribute mit `setAttribute()` setzen und Stile mit `style` und `classList` verändern.',
  ],
  questions: [
    {
      q: 'Was ist das DOM?',
      explanation: 'Das Document Object Model ist die Darstellung des HTML-Dokuments als Baum von Objekten, den JavaScript lesen und verändern kann.',
      answers: [['Die Darstellung der Seite als Baum von Objekten, die JavaScript verändern kann.', true], ['Eine Datenbank im Browser.', false], ['Eine CSS-Datei mit allen Stilen der Seite.', false], ['Ein Programm, das JavaScript übersetzt.', false]],
    },
    {
      q: 'Was liefert `document.querySelector(\'.box\')`?',
      explanation: '`querySelector` sucht mit einem CSS-Selektor und liefert das **erste** passende Element (oder `null`, wenn es keines gibt). `.box` bedeutet: Klasse `box`.',
      answers: [['Das erste Element mit der Klasse `box`.', true], ['Alle Elemente mit der Klasse `box`.', false], ['Das Element mit der id `box`.', false], ['Den Text des Elements `box`.', false]],
    },
    {
      q: 'Du hast mit `document.createElement(\'li\')` ein Element erzeugt und ihm einen Text gegeben. Warum ist es noch nicht sichtbar?',
      explanation: 'Ein neu erzeugtes Element existiert nur im Speicher. Erst wenn du es z. B. mit `appendChild()` in den DOM-Baum einfügst, erscheint es auf der Seite.',
      answers: [['Es wurde noch nicht in den DOM-Baum eingefügt.', true], ['Die Seite muss erst neu geladen werden.', false], ['`createElement` erzeugt nur unsichtbare Elemente.', false], ['Der Text wurde mit `textContent` falsch gesetzt.', false]],
    },
    {
      q: 'Was bewirkt `element.classList.add(\'erledigt\')`?',
      explanation: 'Die CSS-Klasse `erledigt` wird dem Element hinzugefügt. Dadurch greifen alle CSS-Regeln, die für diese Klasse definiert sind.',
      answers: [['Dem Element wird die CSS-Klasse `erledigt` hinzugefügt.', true], ['Das Element wird gelöscht.', false], ['Das Element bekommt den Text `erledigt`.', false], ['Die Klasse wird für alle Elemente der Seite entfernt.', false]],
    },
    {
      q: 'In `<ul><li>A</li><li>B</li></ul>`: In welcher Beziehung stehen die beiden `li`-Elemente zueinander?',
      explanation: 'Beide haben dasselbe Elternelement (`ul`) und sind daher Geschwister. Die `ul` ist ihr Elternelement.',
      answers: [['Sie sind Geschwister.', true], ['Das erste ist das Elternelement des zweiten.', false], ['Das zweite ist ein Nachfahre des ersten.', false], ['Sie sind nicht miteinander verwandt.', false]],
    },
    {
      q: 'Warum sollte man Nutzereingaben nicht per `innerHTML` auf der Seite anzeigen?',
      explanation: 'Mit `innerHTML` wird Text als HTML interpretiert. Enthält die Eingabe Skriptcode, würde er ausgeführt (Cross-Site-Scripting). `textContent` stellt Eingaben dagegen immer nur als Text dar.',
      answers: [['Weil darin enthaltener HTML- oder Skriptcode ausgeführt würde (Sicherheitsrisiko).', true], ['Weil `innerHTML` keine Zahlen anzeigen kann.', false], ['Weil `innerHTML` nur in alten Browsern funktioniert.', false], ['Weil `innerHTML` die Seite immer neu lädt.', false]],
    },
  ],
  exercises: [
    {
      title: 'Neue Aufgabe zur Liste hinzufügen',
      html: '<ul id="aufgabenliste">\n  <li>Variablen verstehen</li>\n  <li>Schleifen üben</li>\n</ul>',
      description: [
        '**Ausgangslage:** Die Beispielseite unten enthält bereits die Liste des Trackers (`#aufgabenliste`). Wenn jemand eine neue Aufgabe anlegt, soll ein neuer Eintrag erscheinen.',
        '**Aufgabe:** Schreibe die Funktion `fuegeHinzu(titel)`. Sie soll ein neues `<li>`-Element erzeugen, dessen Text auf `titel` setzen, ihm das Attribut `data-neu="ja"` geben und es **am Ende** der Liste `#aufgabenliste` einfügen.',
        '**Hinweis:** `document.createElement`, `textContent`, `setAttribute` und `appendChild`.',
      ].join('\n\n'),
      starter: 'function fuegeHinzu(titel) {\n  // Dein Code\n}',
      solution: "function fuegeHinzu(titel) {\n  const liste = document.getElementById('aufgabenliste');\n  const eintrag = document.createElement('li');\n  eintrag.textContent = titel;\n  eintrag.setAttribute('data-neu', 'ja');\n  liste.appendChild(eintrag);\n}",
      tests: [
        { desc: 'Die Liste enthält danach 3 Einträge', expr: "(fuegeHinzu('DOM lernen'), document.querySelectorAll('#aufgabenliste li').length)", expected: 3 },
        { desc: 'Der neue Eintrag steht am Ende und hat den richtigen Text', expr: "(fuegeHinzu('Events'), document.querySelector('#aufgabenliste li:last-child').textContent)", expected: 'Events' },
        { desc: 'Der neue Eintrag hat das Attribut data-neu="ja"', expr: "document.querySelector('#aufgabenliste li:last-child').getAttribute('data-neu')", expected: 'ja' },
      ],
    },
    {
      title: 'Statusanzeige aktualisieren',
      html: '<p id="status">0 von 2 Aufgaben erledigt</p>',
      description: [
        '**Ausgangslage:** Auf der Beispielseite steht der Statusabsatz des Trackers (`#status`).',
        '**Aufgabe:** Schreibe die Funktion `setzeStatus(erledigt, gesamt)`. Sie soll:',
        '- den Text des Elements `#status` auf `<erledigt> von <gesamt> Aufgaben erledigt` setzen,',
        '- dem Element die CSS-Klasse `fertig` hinzufügen, **wenn** `erledigt` gleich `gesamt` ist, und sie sonst **entfernen**.',
        '**Hinweis:** `textContent`, `classList.add()` und `classList.remove()` (oder `classList.toggle()` mit zweitem Argument) und eine Bedingung.',
      ].join('\n\n'),
      starter: 'function setzeStatus(erledigt, gesamt) {\n  // Dein Code\n}',
      solution: "function setzeStatus(erledigt, gesamt) {\n  const status = document.getElementById('status');\n  status.textContent = `${erledigt} von ${gesamt} Aufgaben erledigt`;\n  if (erledigt === gesamt) {\n    status.classList.add('fertig');\n  } else {\n    status.classList.remove('fertig');\n  }\n}",
      tests: [
        { desc: 'Text bei 1 von 2', expr: "(setzeStatus(1, 2), document.getElementById('status').textContent)", expected: '1 von 2 Aufgaben erledigt' },
        { desc: 'Keine Klasse "fertig" bei 1 von 2', expr: "document.getElementById('status').classList.contains('fertig')", expected: false },
        { desc: 'Klasse "fertig" bei 2 von 2', expr: "(setzeStatus(2, 2), document.getElementById('status').classList.contains('fertig'))", expected: true },
        { desc: 'Klasse "fertig" wird wieder entfernt', expr: "(setzeStatus(1, 2), document.getElementById('status').classList.contains('fertig'))", expected: false },
      ],
    },
    {
      title: 'Aufgabe aus der Liste entfernen',
      html: '<ul id="aufgabenliste">\n  <li>Variablen</li>\n  <li>Mathe</li>\n  <li>Text</li>\n</ul>',
      description: [
        '**Ausgangslage:** Der Nutzer kann eine Aufgabe löschen. Die Beispielseite enthält drei Einträge.',
        '**Aufgabe:** Schreibe die Funktion `entferneAufgabe(titel)`. Sie soll in `#aufgabenliste` den ersten `<li>`-Eintrag suchen, dessen Text genau `titel` ist, und ihn aus der Liste **entfernen**. Gibt es keinen solchen Eintrag, passiert nichts.',
        '**Hinweis:** `document.querySelectorAll` liefert alle Einträge, die du mit `for…of` durchgehen kannst. Entfernen kannst du mit `liste.removeChild(eintrag)`.',
      ].join('\n\n'),
      starter: 'function entferneAufgabe(titel) {\n  // Dein Code\n}',
      solution: "function entferneAufgabe(titel) {\n  const liste = document.getElementById('aufgabenliste');\n  for (const eintrag of document.querySelectorAll('#aufgabenliste li')) {\n    if (eintrag.textContent === titel) {\n      liste.removeChild(eintrag);\n      return;\n    }\n  }\n}",
      tests: [
        { desc: 'Nach dem Entfernen von "Mathe" bleiben 2 Einträge', expr: "(entferneAufgabe('Mathe'), document.querySelectorAll('#aufgabenliste li').length)", expected: 2 },
        { desc: 'Die übrigen Einträge sind "Variablen" und "Text"', expr: "[...document.querySelectorAll('#aufgabenliste li')].map((li) => li.textContent)", expected: ['Variablen', 'Text'] },
        { desc: 'Unbekannter Titel ändert nichts', expr: "(entferneAufgabe('Gibt es nicht'), document.querySelectorAll('#aufgabenliste li').length)", expected: 2 },
      ],
    },
  ],
};
