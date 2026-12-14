module.exports = {
  code: '6.13',
  title: 'Arbeiten mit JSON',
  summary: 'Der Tracker speichert und tauscht Daten: JSON verstehen, JSON.parse(), JSON.stringify() und Werte aus JSON lesen.',
  outcomes: [
    'Verstehen, was JSON ist: ein verbreitetes Datenformat, das auf der JavaScript-Objektschreibweise beruht und auch Arrays enthalten kann.',
    'JSON als JavaScript-Objekt abrufen, zum Beispiel mit `Response.json()` der Fetch-API.',
    'Werte in JSON-Daten mit Klammer- und Punktschreibweise lesen.',
    'Zwischen Objekten und Text mit `JSON.parse()` und `JSON.stringify()` umwandeln.',
  ],
  questions: [
    {
      q: 'Wofür steht JSON?',
      explanation: 'JSON bedeutet JavaScript Object Notation: ein Textformat, das an die Schreibweise von JavaScript-Objekten angelehnt ist.',
      answers: [['JavaScript Object Notation', true], ['Java Standard Object Network', false], ['JavaScript Online Node', false], ['Joint Syntax Of Numbers', false]],
    },
    {
      q: 'Welcher Text ist **gültiges JSON**?',
      explanation: 'In JSON stehen Schlüssel und Texte in doppelten Anführungszeichen. Einfache Anführungszeichen, Schlüssel ohne Anführungszeichen und ein Komma am Ende sind nicht erlaubt.',
      answers: [['`{"titel": "Mathe", "erledigt": true}`', true], ['`{\'titel\': \'Mathe\'}`', false], ['`{titel: "Mathe"}`', false], ['`{"titel": "Mathe",}`', false]],
    },
    {
      q: 'Was liefert `JSON.parse(\'{"a":1}\')`?',
      explanation: '`JSON.parse()` wandelt einen JSON-Text in ein JavaScript-Objekt um. Hier entsteht das Objekt `{ a: 1 }`.',
      answers: [['Das Objekt `{ a: 1 }`', true], ['Den Text `\'{"a":1}\'`', false], ['Die Zahl `1`', false], ['Einen Fehler', false]],
    },
    {
      q: 'Was liefert `JSON.stringify({ a: 1 })`?',
      explanation: '`JSON.stringify()` wandelt ein Objekt in einen JSON-**Text** um: `\'{"a":1}\'`.',
      answers: [['Den Text `\'{"a":1}\'`', true], ['Das Objekt `{ a: 1 }`', false], ['Die Zahl `1`', false], ['Ein Array `[\'a\', 1]`', false]],
    },
    {
      q: 'Was passiert bei `JSON.parse("{\'a\': 1}")`?',
      explanation: 'JSON erlaubt nur doppelte Anführungszeichen. Der Text mit einfachen Anführungszeichen ist ungültig, `JSON.parse` wirft einen `SyntaxError`.',
      answers: [['Es wird ein `SyntaxError` ausgelöst.', true], ['Es entsteht das Objekt `{ a: 1 }`.', false], ['Es entsteht `null`.', false], ['Es entsteht der Text `"a"`.', false]],
    },
    {
      q: 'Was liefert `antwort.json()` bei einer `fetch()`-Antwort?',
      explanation: '`antwort.json()` liest den Body und wandelt ihn um. Das passiert asynchron, daher ist das Ergebnis ein Promise, das mit dem Objekt (oder Array) erfüllt wird.',
      answers: [['Ein Promise, das mit dem geparsten Objekt erfüllt wird.', true], ['Direkt den JSON-Text.', false], ['Immer ein Array.', false], ['Den Statuscode.', false]],
    },
  ],
  exercises: [
    {
      title: 'Daten als schönen JSON-Text ausgeben',
      description: [
        '**Ausgangslage:** Zum Speichern oder Debuggen möchtest du die Tracker-Daten als gut lesbaren JSON-Text haben.',
        '**Aufgabe:** Schreibe die Funktion `zuText(daten)`, die die Daten in einen JSON-Text umwandelt, und zwar **mit zwei Leerzeichen Einrückung**.',
        '**Beispiel:** `zuText({ a: 1 })` ergibt den Text `{` + Zeilenumbruch + `  "a": 1` + Zeilenumbruch + `}`.',
        '**Hinweis:** `JSON.stringify(wert, null, 2)`.',
      ].join('\n\n'),
      starter: 'function zuText(daten) {\n  // Dein Code\n}',
      solution: 'function zuText(daten) {\n  return JSON.stringify(daten, null, 2);\n}',
      tests: [
        { desc: 'Objekt mit einer Eigenschaft', expr: 'zuText({ a: 1 })', expected: '{\n  "a": 1\n}' },
        { desc: 'Array von Zahlen', expr: 'zuText([1, 2])', expected: '[\n  1,\n  2\n]' },
      ],
    },
    {
      title: 'Gespeicherte Daten sicher laden',
      description: [
        '**Ausgangslage:** Der Tracker lädt seine Aufgaben als JSON-Text aus dem Speicher. Der Text kann leer oder beschädigt sein, und das darf den Tracker nicht abstürzen lassen.',
        '**Aufgabe:** Schreibe die Funktion `sicheresParse(text)`. Sie wandelt den JSON-Text mit `JSON.parse` in Daten um und gibt sie zurück. Ist der Text **kein gültiges JSON**, gibt sie `null` zurück (statt einen Fehler zu werfen).',
        '**Hinweis:** `try … catch`.',
      ].join('\n\n'),
      starter: 'function sicheresParse(text) {\n  // Dein Code\n}',
      solution: 'function sicheresParse(text) {\n  try {\n    return JSON.parse(text);\n  } catch (fehler) {\n    return null;\n  }\n}',
      tests: [
        { desc: 'Gültiges JSON wird umgewandelt', expr: 'sicheresParse(\'{"titel":"Mathe","erledigt":false}\')', expected: { titel: 'Mathe', erledigt: false } },
        { desc: 'Gültiges JSON-Array', expr: 'sicheresParse("[1,2,3]")', expected: [1, 2, 3] },
        { desc: 'Ungültiges JSON ergibt null', expr: 'sicheresParse("{\'a\': 1}")', expected: null },
        { desc: 'Leerer Text ergibt null', expr: 'sicheresParse("")', expected: null },
      ],
    },
    {
      title: 'Titel aus JSON lesen',
      description: [
        '**Ausgangslage:** Vom Server kommen die Tracker-Daten als JSON-Text, etwa `{"titel":"Mein Tracker","aufgaben":[{"titel":"A"},{"titel":"B"}]}`.',
        '**Aufgabe:** Schreibe die Funktion `aufgabenTitel(jsonText)`. Sie wandelt den Text in Daten um und gibt ein Array mit den **Titeln aller Aufgaben** zurück, im Beispiel `["A", "B"]`.',
        '**Hinweis:** `JSON.parse(...)`, dann die Eigenschaft `aufgaben` lesen und mit `map()` die Titel einsammeln.',
      ].join('\n\n'),
      starter: 'function aufgabenTitel(jsonText) {\n  // Dein Code\n}',
      solution: 'function aufgabenTitel(jsonText) {\n  const daten = JSON.parse(jsonText);\n  return daten.aufgaben.map((aufgabe) => aufgabe.titel);\n}',
      tests: [
        { desc: 'Zwei Aufgaben', expr: 'aufgabenTitel(\'{"titel":"Mein Tracker","aufgaben":[{"titel":"A"},{"titel":"B"}]}\')', expected: ['A', 'B'] },
        { desc: 'Keine Aufgaben', expr: 'aufgabenTitel(\'{"aufgaben":[]}\')', expected: [] },
      ],
    },
  ],
};
