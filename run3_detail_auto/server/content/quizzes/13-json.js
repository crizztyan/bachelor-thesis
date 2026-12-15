import { L } from '../helpers.js';

export default [
  {
    type: 'single',
    prompt: 'Was ist JSON?',
    options: [
      ['Ein Textformat für Daten, dessen Schreibweise von JavaScript-Objekten abgeleitet ist.', true],
      ['Eine eigene Programmiersprache, die nur in Browsern läuft.'],
      ['Ein spezieller Datentyp in JavaScript, der Objekte und Arrays ersetzt.'],
      ['Eine Bibliothek, die man erst installieren muss.'],
    ],
    explanation: 'JSON ist ein Textformat (ein String), das aussieht wie ein JavaScript-Objekt. Es ist keine Programmiersprache und kein eigener Datentyp. Fast jede Programmiersprache kann JSON lesen und schreiben.',
  },
  {
    type: 'multiple',
    prompt: 'Welche Regeln gelten für gültiges JSON? (Mehrere Antworten möglich)',
    options: [
      ['Schlüssel und Texte stehen in doppelten Anführungszeichen.', true],
      ['Nach dem letzten Element darf kein Komma stehen.', true],
      ['Texte dürfen auch in einfachen Anführungszeichen stehen.'],
      ['Kommentare mit `//` sind erlaubt.'],
      ['Funktionen dürfen als Werte verwendet werden.'],
    ],
    explanation: 'In JSON gehören Schlüssel und Texte in doppelte Anführungszeichen, und ein Komma nach dem letzten Element ist ein Fehler. Einfache Anführungszeichen, Kommentare und Funktionen gibt es in JSON nicht.',
  },
  {
    type: 'single',
    prompt: L(
      'Was steht in der Variable `aufgaben`, wenn die Antwort `antwort` eine JSON-Liste enthält?',
      '',
      '```js',
      'const aufgaben = await antwort.json();',
      '```',
    ),
    options: [
      ['Ein Text (String), den du erst mit `JSON.parse()` umwandeln musst.'],
      ['Ein JavaScript-Array (bzw. -Objekt), mit dem du direkt arbeiten kannst.', true],
      ['Ein Promise, das noch nicht abgeschlossen ist.'],
      ['Immer `undefined`.'],
    ],
    explanation: '`antwort.json()` gibt ein Promise zurück. Mit `await` wartest du darauf und erhältst direkt das fertig umgewandelte Array oder Objekt. Ein zusätzliches `JSON.parse()` ist nicht nötig.',
  },
  {
    type: 'single',
    prompt: L(
      'Was gibt dieser Code aus?',
      '',
      '```js',
      'const daten = JSON.parse(\'{"titel": "Quiz", "tags": ["js", "json"]}\');',
      'console.log(daten.tags[1]);',
      '```',
    ),
    options: [
      ['js'],
      ['json', true],
      ['Quiz'],
      ['undefined'],
    ],
    explanation: '`JSON.parse()` macht aus dem Text ein Objekt. `daten.tags` ist das Array `["js", "json"]`, und Index 1 ist das zweite Element: `json` (gezählt wird ab 0).',
  },
  {
    type: 'open',
    prompt: 'Welche Methode wandelt ein JavaScript-Objekt in einen JSON-Text um? Gib den Namen mit Objekt davor an, also in der Form `Objekt.methode`.',
    accepted: ['JSON.stringify', 'JSON.stringify()'],
    regex: ['^JSON\\.stringify(\\(.*\\))?$'],
    solution: 'JSON.stringify',
    explanation: '`JSON.stringify(objekt)` macht aus einem Objekt Text. Das Gegenstück ist `JSON.parse(text)`, das aus Text wieder ein Objekt macht.',
  },
  {
    type: 'multiple',
    prompt: 'Welche Aussagen über `JSON.parse()` und `JSON.stringify()` sind richtig? (Mehrere Antworten möglich)',
    options: [
      ['`JSON.parse()` wirft einen `SyntaxError`, wenn der Text kein gültiges JSON ist.', true],
      ['`JSON.stringify()` lässt Eigenschaften weg, deren Wert eine Funktion ist.', true],
      ['`JSON.stringify()` verändert das ursprüngliche Objekt.'],
      ['`JSON.parse()` akzeptiert auch Text mit einfachen Anführungszeichen, zum Beispiel `{\'a\': 1}`.'],
    ],
    explanation: 'Ungültiger Text führt bei `JSON.parse()` zu einem `SyntaxError`, den du mit `try…catch` abfangen kannst. Funktionen und `undefined` passen nicht in JSON und werden von `JSON.stringify()` weggelassen. Das Original-Objekt bleibt unverändert, und einfache Anführungszeichen sind in JSON ungültig.',
  },
  {
    type: 'code',
    prompt: 'Schreibe eine Funktion `aufgabeAlsText(aufgabe)`, die ein Aufgaben-Objekt als **JSON-Text** zurückgibt. Beispiel: Für `{ titel: \'Quiz\', erledigt: false }` soll `{"titel":"Quiz","erledigt":false}` herauskommen.',
    starter: L('function aufgabeAlsText(aufgabe) {', '  // dein Code', '}'),
    solution: L('function aufgabeAlsText(aufgabe) {', '  return JSON.stringify(aufgabe);', '}'),
    tests: [
      ['Gibt für { titel: "Quiz", erledigt: false } den passenden JSON-Text zurück', 'return aufgabeAlsText({ titel: "Quiz", erledigt: false }) === \'{"titel":"Quiz","erledigt":false}\';'],
      ['Das Ergebnis ist ein String', 'return typeof aufgabeAlsText({ titel: "x" }) === "string";'],
      ['Der Text lässt sich wieder in das Objekt zurückverwandeln', 'return JSON.parse(aufgabeAlsText({ titel: "A", erledigt: true })).erledigt === true;'],
    ],
    explanation: 'Mit `JSON.stringify(aufgabe)` wird das Objekt in einen JSON-Text umgewandelt. Der Text enthält doppelte Anführungszeichen und keine Leerzeichen.',
  },
  {
    type: 'code',
    prompt: 'Schreibe eine Funktion `aufgabenLesen(text)`, die einen JSON-Text mit `JSON.parse()` in ein Array umwandelt und zurückgibt. Ist der Text **kein gültiges JSON**, soll sie stattdessen ein **leeres Array** `[]` zurückgeben (und das Programm darf nicht abstürzen).',
    starter: L('function aufgabenLesen(text) {', '  // dein Code', '}'),
    solution: L(
      'function aufgabenLesen(text) {',
      '  try {',
      '    return JSON.parse(text);',
      '  } catch (fehler) {',
      '    return [];',
      '  }',
      '}',
    ),
    tests: [
      ['Gültiger Text wird in ein Array umgewandelt', 'const r = aufgabenLesen(\'[{"titel":"A"},{"titel":"B"}]\'); return Array.isArray(r) && r.length === 2 && r[1].titel === "B";'],
      ['Ungültiger Text ergibt ein leeres Array', 'const r = aufgabenLesen("{kaputt"); return Array.isArray(r) && r.length === 0;'],
      ['Ein leerer Text ergibt ein leeres Array', 'const r = aufgabenLesen(""); return Array.isArray(r) && r.length === 0;'],
    ],
    explanation: '`JSON.parse()` wirft bei ungültigem Text einen Fehler. Packst du den Aufruf in `try`, kannst du im `catch`-Block ein leeres Array zurückgeben, statt das Programm abstürzen zu lassen.',
  },
];
