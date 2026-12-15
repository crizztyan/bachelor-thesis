import { L } from '../helpers.js';

export default [
  {
    type: 'single',
    prompt: 'Was ist das DOM?',
    options: [
      ['Eine Programmiersprache für Webseiten.'],
      ['Die Darstellung der Webseite als Baum von Objekten im Speicher des Browsers, den JavaScript lesen und verändern kann.', true],
      ['Eine Datei, in der das HTML der Seite auf dem Server liegt.'],
      ['Ein CSS-Befehl, der das Aussehen von Elementen festlegt.'],
    ],
    explanation: 'Der Browser liest das HTML und baut daraus das DOM (Document Object Model). Dein JavaScript ändert das DOM, und der Browser aktualisiert die Anzeige. Das HTML in der Datei bleibt unverändert.',
  },
  {
    type: 'single',
    prompt: 'Über welches Objekt greifst du auf die geladene Webseite und damit auf den DOM-Baum zu?',
    options: [
      ['`navigator`'],
      ['`document`', true],
      ['`console`'],
      ['`Math`'],
    ],
    explanation: '`document` ist der Einstieg in das DOM. `window` ist das Browserfenster und `navigator` liefert Informationen über den Browser (zum Beispiel die Sprache). `console` ist für Ausgaben da und `Math` für Rechenfunktionen.',
  },
  {
    type: 'single',
    prompt: 'Welche Anweisung liefert **alle** Elemente mit der CSS-Klasse `aufgabe`?',
    options: [
      ['`document.querySelector(\'.aufgabe\')`'],
      ['`document.getElementById(\'aufgabe\')`'],
      ['`document.querySelectorAll(\'.aufgabe\')`', true],
      ['`document.querySelectorAll(\'#aufgabe\')`'],
    ],
    explanation: '`querySelectorAll()` liefert alle passenden Elemente. `querySelector()` liefert nur das erste. `getElementById()` sucht nach einer ID und `#aufgabe` ist ebenfalls ein ID-Selektor. Klassen schreibst du mit einem Punkt.',
  },
  {
    type: 'multiple',
    prompt: L(
      'Gegeben ist dieser Ausschnitt des DOMs:',
      '',
      '```html',
      '<body>',
      '  <ul id="liste">',
      '    <li>Einkaufen</li>',
      '    <li>Sport</li>',
      '  </ul>',
      '</body>',
      '```',
      '',
      'Welche Aussagen sind richtig? (Mehrere Antworten möglich)',
    ),
    options: [
      ['Das `<ul>` ist der Elternknoten der beiden `<li>`.', true],
      ['Die beiden `<li>` sind Geschwister.', true],
      ['Die beiden `<li>` sind direkte Kinder des `<body>`.'],
      ['Das `<body>` ist ein Nachfahre der `<li>`.'],
    ],
    explanation: 'Die `<li>` haben dasselbe Elternelement `<ul>` und sind damit Geschwister. Für das `<body>` sind sie Nachfahren (Enkel), aber keine direkten Kinder. Umgekehrt ist das `<body>` ein Vorfahre der `<li>`, nicht ihr Nachfahre.',
  },
  {
    type: 'multiple',
    prompt: 'Welche Aussagen über `textContent` und `innerHTML` stimmen? (Mehrere Antworten möglich)',
    options: [
      ['`innerHTML` wandelt HTML-Tags im Text in echte Elemente um.', true],
      ['`textContent` behandelt den Inhalt immer als reinen Text. Deshalb ist es für Eingaben von Benutzern die sichere Wahl.', true],
      ['`innerHTML` ist die beste Wahl, um Eingaben von Benutzern anzuzeigen.'],
      ['`textContent` erzeugt aus `<strong>` ein fettes Element.'],
    ],
    explanation: 'Mit `innerHTML` kann fremder Text Skripte oder HTML einschleusen (XSS). Mit `textContent` werden Zeichen wie `<` nur angezeigt und nicht ausgewertet.',
  },
  {
    type: 'open',
    prompt: 'Welche Methode rufst du **direkt an einem Element** auf, um es aus der Seite zu entfernen (zum Beispiel `eintrag.___()`)? Gib den Methodennamen an.',
    accepted: ['remove', 'remove()', '.remove()'],
    regex: ['^(\\w+\\.)*remove(\\(\\))?$'],
    solution: 'remove',
    explanation: '`element.remove()` entfernt das Element direkt. Alternativ geht `elternteil.removeChild(element)`. Dort rufst du die Methode aber am Elternelement auf.',
  },
  {
    type: 'code',
    prompt: L(
      'Im HTML gibt es eine leere Liste `<ul id="liste">`.',
      'Schreibe eine Funktion `aufgabeHinzufuegen(titel)`. Sie soll ein neues `<li>`-Element erzeugen, dessen Text auf `titel` setzen und es **am Ende** der Liste einfügen.',
      '',
      'Rufe die Funktion nicht selbst auf, das übernehmen die Tests.',
    ),
    html: '<ul id="liste"></ul>',
    starter: L('function aufgabeHinzufuegen(titel) {', '  // dein Code', '}'),
    solution: L(
      'function aufgabeHinzufuegen(titel) {',
      "  const liste = document.querySelector('#liste');",
      "  const eintrag = document.createElement('li');",
      '  eintrag.textContent = titel;',
      '  liste.appendChild(eintrag);',
      '}',
    ),
    tests: [
      ['Ein Aufruf erzeugt genau ein `<li>` mit dem Titel', "aufgabeHinzufuegen('Sport'); const eintraege = document.querySelectorAll('#liste li'); return eintraege.length === 1 && eintraege[0].textContent === 'Sport';"],
      ['Zwei Aufrufe erzeugen zwei Einträge in der richtigen Reihenfolge', "aufgabeHinzufuegen('Einkaufen'); aufgabeHinzufuegen('Lernen'); const eintraege = document.querySelectorAll('#liste li'); return eintraege.length === 2 && eintraege[0].textContent === 'Einkaufen' && eintraege[1].textContent === 'Lernen';"],
      ['Titel mit Tags werden als Text angezeigt', "aufgabeHinzufuegen('<b>x</b>'); const eintrag = document.querySelector('#liste li'); return eintrag.textContent === '<b>x</b>' && eintrag.children.length === 0;"],
    ],
    explanation: 'Mit `createElement(\'li\')` erzeugst du das Element, mit `textContent` setzt du den Text sicher als reinen Text, und `appendChild()` hängt es ans Ende der Liste. Erst dadurch erscheint es auf der Seite.',
  },
  {
    type: 'code',
    prompt: L(
      'Im HTML gibt es mehrere Listeneinträge. Zwei davon haben die CSS-Klasse `aufgabe`, einer nicht.',
      'Schreibe Code, der **allen** Elementen mit der Klasse `aufgabe` die zusätzliche Klasse `erledigt` gibt. Der Eintrag ohne die Klasse `aufgabe` bleibt unverändert.',
    ),
    html: '<ul><li class="aufgabe">Einkaufen</li><li class="aufgabe">Sport</li><li id="notiz">Notiz</li></ul>',
    starter: L('// dein Code', ''),
    solution: L(
      "const aufgaben = document.querySelectorAll('.aufgabe');",
      "aufgaben.forEach((eintrag) => eintrag.classList.add('erledigt'));",
    ),
    tests: [
      ['Alle Einträge mit der Klasse „aufgabe“ haben jetzt die Klasse „erledigt“', "const alle = document.querySelectorAll('.aufgabe'); return alle.length === 2 && [...alle].every((e) => e.classList.contains('erledigt'));"],
      ['Die Klasse „aufgabe“ bleibt erhalten', "return document.querySelectorAll('li.aufgabe.erledigt').length === 2;"],
      ['Der Eintrag „Notiz“ hat die Klasse „erledigt“ nicht', "return !document.querySelector('#notiz').classList.contains('erledigt');"],
    ],
    explanation: 'Mit `querySelectorAll(\'.aufgabe\')` holst du alle passenden Elemente, mit `forEach()` gehst du sie durch und `classList.add()` fügt die Klasse hinzu, ohne die vorhandene zu überschreiben.',
  },
];
