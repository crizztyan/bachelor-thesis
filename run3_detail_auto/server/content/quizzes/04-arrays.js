import { L } from '../helpers.js';

export default [
  {
    type: 'single',
    prompt: L(
      'Gegeben ist dieses Array:',
      '',
      '```js',
      "const aufgaben = ['Einkaufen', 'Lernen', 'Sport'];",
      '```',
      '',
      'Was liefert `aufgaben[1]`?',
    ),
    options: [
      ["`'Einkaufen'`"],
      ["`'Lernen'`", true],
      ["`'Sport'`"],
      ['`undefined`'],
    ],
    explanation: 'Der Index beginnt bei 0. `aufgaben[0]` ist `\'Einkaufen\'`, `aufgaben[1]` ist `\'Lernen\'` und `aufgaben[2]` ist `\'Sport\'`. `undefined` gäbe es nur für einen Index, der nicht existiert, zum Beispiel `aufgaben[3]`.',
  },
  {
    type: 'single',
    prompt: 'Welcher Ausdruck liefert das **letzte** Element des Arrays `aufgaben`, egal wie viele Elemente es hat?',
    options: [
      ['`aufgaben[aufgaben.length]`'],
      ['`aufgaben[aufgaben.length - 1]`', true],
      ['`aufgaben[-1]`'],
      ['`aufgaben.length - 1`'],
    ],
    explanation: 'Weil die Zählung bei 0 beginnt, ist `length - 1` der letzte Index. `aufgaben[aufgaben.length]` und `aufgaben[-1]` ergeben `undefined`. `aufgaben.length - 1` ist nur die Zahl des letzten Index, nicht das Element selbst.',
  },
  {
    type: 'single',
    prompt: 'Welche Methode entfernt das **letzte** Element eines Arrays und gibt es zurück?',
    options: [
      ['`push()`'],
      ['`shift()`'],
      ['`pop()`', true],
      ['`unshift()`'],
    ],
    explanation: '`pop()` entfernt das letzte Element. `shift()` entfernt das erste, `push()` fügt hinten etwas an und `unshift()` fügt vorne etwas ein.',
  },
  {
    type: 'multiple',
    prompt: 'Welche Aussagen über Arrays sind richtig? (Mehrere Antworten möglich)',
    options: [
      ['Das erste Element eines Arrays hat den Index 0.', true],
      ['Bei einem mit `const` angelegten Array kannst du mit `push()` weitere Elemente hinzufügen.', true],
      ['`indexOf()` liefert `0`, wenn der gesuchte Wert nicht im Array vorkommt.'],
      ['`length` ist der Index des letzten Elements.'],
    ],
    explanation: '`const` schützt nur davor, der Variable ein anderes Array zuzuweisen, die Elemente darfst du ändern. Wird ein Wert nicht gefunden, liefert `indexOf()` die Zahl `-1`, denn `0` wäre die erste Position. `length` ist die Anzahl der Elemente, der letzte Index ist `length - 1`.',
  },
  {
    type: 'multiple',
    prompt: 'Welche der folgenden Methoden **verändern das ursprüngliche Array**? (Mehrere Antworten möglich)',
    options: [
      ['`push()`', true],
      ['`unshift()`', true],
      ['`map()`'],
      ['`filter()`'],
      ['`join()`'],
    ],
    explanation: '`push()` und `unshift()` verändern das Array selbst. `map()` und `filter()` liefern ein neues Array, `join()` liefert einen Text. Das Original bleibt dabei unverändert.',
  },
  {
    type: 'open',
    prompt: "Welche Zahl gibt `console.log(['A', 'B', 'C'].indexOf('D'))` aus? Antworte mit der Zahl.",
    accepted: ['-1'],
    regex: [],
    solution: '-1',
    explanation: '`indexOf()` liefert `-1`, wenn der Wert nicht im Array vorkommt. Das ist das Zeichen für „nicht gefunden“.',
  },
  {
    type: 'code',
    prompt: L(
      'Gegeben ist die Liste `aufgaben`. Ändere sie mit Array-Methoden so, dass sie am Ende genau diese Elemente enthält: `[\'Putzen\', \'Lernen\']`.',
      '',
      '1. Füge hinten die Aufgabe `\'Lernen\'` hinzu.',
      '2. Entferne das erste Element (`\'Einkaufen\'`).',
    ),
    starter: L(
      "const aufgaben = ['Einkaufen', 'Putzen'];",
      '',
      '// dein Code',
    ),
    solution: L(
      "const aufgaben = ['Einkaufen', 'Putzen'];",
      '',
      "aufgaben.push('Lernen');",
      'aufgaben.shift();',
    ),
    tests: [
      ['Die Liste hat genau 2 Elemente', 'return aufgaben.length === 2;'],
      ['Das erste Element ist „Putzen“', "return aufgaben[0] === 'Putzen';"],
      ['Das letzte Element ist „Lernen“', "return aufgaben[aufgaben.length - 1] === 'Lernen';"],
    ],
    explanation: '`push(\'Lernen\')` fügt hinten an, `shift()` entfernt vorn das erste Element. Beide Methoden verändern das Array direkt, du brauchst keine neue Variable.',
  },
  {
    type: 'code',
    prompt: L(
      'Gegeben ist das Array `lernzeiten` mit Minuten. Erzeuge mit `filter()` ein **neues** Array namens `lange`, das nur die Zeiten enthält, die **mindestens 30 Minuten** lang sind. Das Array `lernzeiten` soll unverändert bleiben.',
    ),
    starter: L(
      'const lernzeiten = [20, 45, 10, 60, 30];',
      '',
      '// dein Code',
      'const lange = [];',
    ),
    solution: L(
      'const lernzeiten = [20, 45, 10, 60, 30];',
      '',
      'const lange = lernzeiten.filter((minuten) => minuten >= 30);',
    ),
    tests: [
      ['`lange` enthält 45, 60 und 30 in dieser Reihenfolge', "return JSON.stringify(lange) === '[45,60,30]';"],
      ['`lernzeiten` ist unverändert und hat noch 5 Elemente', "return JSON.stringify(lernzeiten) === '[20,45,10,60,30]';"],
    ],
    explanation: '`filter()` behält alle Elemente, für die die Funktion `true` liefert. Die Bedingung `minuten >= 30` schließt die 30 mit ein. Das Original bleibt unverändert, weil `filter()` ein neues Array erzeugt.',
  },
];
