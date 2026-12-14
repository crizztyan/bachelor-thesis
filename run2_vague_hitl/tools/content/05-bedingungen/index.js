module.exports = {
  code: '6.5',
  title: 'Bedingungen',
  summary: 'Der Tracker entscheidet: if, else, else if, logische Operatoren, switch und der Ternäroperator.',
  outcomes: [
    'Verstehen, was eine Bedingung ist: eine Code-Struktur, die je nach Testergebnis verschiedene Wege geht.',
    '`if … else if … else` anwenden.',
    'Vergleichsoperatoren verwenden, um Tests zu formulieren.',
    'UND (`&&`), ODER (`||`) und NICHT (`!`) in Tests einsetzen.',
    '`switch`-Anweisungen verwenden.',
    'Den Ternäroperator verwenden.',
  ],
  questions: [
    {
      q: 'Für welchen Wert von `zahl` läuft der Block in `if (zahl > 0 && zahl < 10) { … }`?',
      explanation: '`&&` verlangt, dass **beide** Teile wahr sind. Nur `5` ist größer als 0 **und** kleiner als 10.',
      answers: [['`5`', true], ['`0`', false], ['`10`', false], ['`-3`', false]],
    },
    {
      q: 'Was ergibt `!true`?',
      explanation: 'Der Operator `!` (NICHT) dreht den Wahrheitswert um: aus `true` wird `false`.',
      answers: [['`false`', true], ['`true`', false], ['`undefined`', false], ['`null`', false]],
    },
    {
      q: 'Was passiert in einer `switch`-Anweisung, wenn bei einem `case` das `break` fehlt?',
      explanation: 'Ohne `break` läuft JavaScript einfach mit dem Code des nächsten Falls weiter (Fall-through), auch wenn dessen Wert nicht passt.',
      answers: [['Der Code der folgenden Fälle wird ebenfalls ausgeführt.', true], ['Der `switch` bricht mit einem Fehler ab.', false], ['Nur der erste Fall wird ausgeführt.', false], ['Der `default`-Fall wird übersprungen.', false]],
    },
    {
      q: 'Was ergibt `const r = 5 > 3 ? \'ja\' : \'nein\';` für `r`?',
      explanation: 'Die Bedingung `5 > 3` ist wahr, also liefert der Ternäroperator den Wert vor dem Doppelpunkt: `\'ja\'`.',
      answers: [['`\'ja\'`', true], ['`\'nein\'`', false], ['`true`', false], ['`undefined`', false]],
    },
    {
      q: 'Welcher dieser Werte gilt in einer Bedingung als „falsy“?',
      explanation: 'Falsy sind `false`, `0`, `\'\'` (leerer Text), `null`, `undefined` und `NaN`. Der Text `\'0\'`, `\'false\'` und eine leere Liste `[]` sind dagegen truthy.',
      answers: [['`\'\'` (leerer Text)', true], ['`\'0\'` (Text mit einer Null)', false], ['`[]` (leere Liste)', false], ['`\'false\'` (Text)', false]],
    },
    {
      q: 'Was liefert `false || \'Standard\'`?',
      explanation: '`||` liefert den ersten Wert, der truthy ist. Da `false` falsy ist, kommt `\'Standard\'` heraus.',
      answers: [['`\'Standard\'`', true], ['`false`', false], ['`true`', false], ['`undefined`', false]],
    },
  ],
  exercises: [
    {
      title: 'Motivierende Fortschrittsmeldung',
      description: [
        '**Ausgangslage:** Der Tracker soll abhängig vom Fortschritt (in Prozent) eine passende Meldung anzeigen.',
        '**Aufgabe:** Schreibe die Funktion `fortschrittsMeldung(prozent)`. Sie gibt zurück:',
        '- bei `100` oder mehr: `Alles geschafft!`',
        '- ab `50`: `Mehr als die Hälfte, weiter so!`',
        '- ab `1`: `Ein Anfang ist gemacht.`',
        '- sonst: `Noch nichts erledigt, leg los!`',
        '**Hinweis:** Verwende `if … else if … else`. Prüfe zuerst den größten Wert. Denke an die Reihenfolge!',
      ].join('\n\n'),
      starter: 'function fortschrittsMeldung(prozent) {\n  // Dein Code\n}',
      solution: "function fortschrittsMeldung(prozent) {\n  if (prozent >= 100) {\n    return 'Alles geschafft!';\n  } else if (prozent >= 50) {\n    return 'Mehr als die Hälfte, weiter so!';\n  } else if (prozent > 0) {\n    return 'Ein Anfang ist gemacht.';\n  } else {\n    return 'Noch nichts erledigt, leg los!';\n  }\n}",
      tests: [
        { desc: '100 %', expr: 'fortschrittsMeldung(100)', expected: 'Alles geschafft!' },
        { desc: '60 %', expr: 'fortschrittsMeldung(60)', expected: 'Mehr als die Hälfte, weiter so!' },
        { desc: 'genau 50 %', expr: 'fortschrittsMeldung(50)', expected: 'Mehr als die Hälfte, weiter so!' },
        { desc: '20 %', expr: 'fortschrittsMeldung(20)', expected: 'Ein Anfang ist gemacht.' },
        { desc: '0 %', expr: 'fortschrittsMeldung(0)', expected: 'Noch nichts erledigt, leg los!' },
      ],
    },
    {
      title: 'Priorität erklären',
      description: [
        '**Ausgangslage:** Jede Aufgabe hat eine Priorität als Text. Der Tracker soll dazu einen kurzen Hinweis anzeigen.',
        '**Aufgabe:** Schreibe die Funktion `prioritaetsText(prioritaet)` mit einer `switch`-Anweisung. Sie gibt zurück:',
        '- bei `"hoch"`: `Zuerst erledigen`',
        '- bei `"mittel"`: `Bald erledigen`',
        '- bei `"niedrig"`: `Wenn Zeit ist`',
        '- bei allem anderen: `Unbekannt`',
        '**Hinweis:** Mit `return` in einem `case` brauchst du kein `break`, weil die Funktion sofort endet.',
      ].join('\n\n'),
      starter: 'function prioritaetsText(prioritaet) {\n  // Dein Code\n}',
      solution: "function prioritaetsText(prioritaet) {\n  switch (prioritaet) {\n    case 'hoch':\n      return 'Zuerst erledigen';\n    case 'mittel':\n      return 'Bald erledigen';\n    case 'niedrig':\n      return 'Wenn Zeit ist';\n    default:\n      return 'Unbekannt';\n  }\n}",
      tests: [
        { desc: '"hoch"', expr: 'prioritaetsText("hoch")', expected: 'Zuerst erledigen' },
        { desc: '"mittel"', expr: 'prioritaetsText("mittel")', expected: 'Bald erledigen' },
        { desc: '"niedrig"', expr: 'prioritaetsText("niedrig")', expected: 'Wenn Zeit ist' },
        { desc: 'Unbekannter Wert', expr: 'prioritaetsText("dringend")', expected: 'Unbekannt' },
      ],
    },
    {
      title: 'Einzahl oder Mehrzahl',
      description: [
        '**Ausgangslage:** Der Tracker soll „1 Aufgabe“, aber „0 Aufgaben“ und „3 Aufgaben“ schreiben.',
        '**Aufgabe:** Schreibe die Funktion `aufgabenText(anzahl)`, die mit dem **Ternäroperator** den Text `1 Aufgabe` bzw. `<anzahl> Aufgaben` zurückgibt.',
        '**Beispiel:** `aufgabenText(1)` ergibt `1 Aufgabe`, `aufgabenText(3)` ergibt `3 Aufgaben`.',
      ].join('\n\n'),
      starter: 'function aufgabenText(anzahl) {\n  // Dein Code\n}',
      solution: "function aufgabenText(anzahl) {\n  return `${anzahl} ${anzahl === 1 ? 'Aufgabe' : 'Aufgaben'}`;\n}",
      tests: [
        { desc: 'aufgabenText(1)', expr: 'aufgabenText(1)', expected: '1 Aufgabe' },
        { desc: 'aufgabenText(3)', expr: 'aufgabenText(3)', expected: '3 Aufgaben' },
        { desc: 'aufgabenText(0)', expr: 'aufgabenText(0)', expected: '0 Aufgaben' },
      ],
    },
  ],
};
