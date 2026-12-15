import { L } from '../helpers.js';

export default [
  {
    type: 'single',
    prompt: 'Was versteht man unter „Code von Drittanbietern“ (*third-party code*)?',
    options: [
      ['Code, den jemand anderes geschrieben hat und den du in deinem Projekt verwenden kannst.', true],
      ['Funktionen, die du selbst geschrieben hast und in mehreren Dateien benutzt.'],
      ['Code, der nur auf dem Server und nie im Browser läuft.'],
      ['Fehlerhafter Code, der vom Browser ignoriert wird.'],
    ],
    explanation: 'Code von Drittanbietern ist Funktionalität, die andere geschrieben haben und die du in dein Projekt einbinden darfst, zum Beispiel eine Bibliothek für Diagramme.',
  },
  {
    type: 'single',
    prompt: 'Was ist der wichtigste Unterschied zwischen einer Bibliothek und einem Framework?',
    options: [
      ['Eine Bibliothek ruft deinen Code auf, bei einem Framework rufst du den Code auf.'],
      ['Bei einer Bibliothek rufst du die Funktionen auf, ein Framework gibt den Ablauf vor und ruft deinen Code auf.', true],
      ['Bibliotheken funktionieren nur im Browser, Frameworks nur auf dem Server.'],
      ['Frameworks sind immer kleiner als Bibliotheken.'],
    ],
    explanation: 'Bei einer Bibliothek behältst du die Kontrolle und rufst sie auf, wann du willst. Bei einem Framework gibst du die Kontrolle ab: Es steuert den Ablauf und ruft die Teile auf, die du geschrieben hast. Mit Browser oder Server hat der Unterschied nichts zu tun, und Frameworks sind in der Regel größer.',
  },
  {
    type: 'multiple',
    prompt: 'Welche Gründe sprechen dafür, Code von Drittanbietern zu verwenden? (Mehrere Antworten möglich)',
    options: [
      ['Man spart Zeit, weil Standardprobleme schon gelöst sind.', true],
      ['Bekannte Bibliotheken sind auf vielen Browsern und Geräten getestet.', true],
      ['Es gibt eine Community mit Dokumentation, Antworten und Erweiterungen.', true],
      ['Fremder Code ist immer fehlerfrei und muss nie aktualisiert werden.'],
    ],
    explanation: 'Effizienz, Kompatibilität und die Unterstützung durch eine Community sind die drei Hauptgründe. Fremder Code ist nicht fehlerfrei: Er muss gepflegt und aktualisiert werden, sonst drohen Fehler und Sicherheitslücken.',
  },
  {
    type: 'multiple',
    prompt: 'Welche Nachteile können Frameworks haben? (Mehrere Antworten möglich)',
    options: [
      ['Für kleine Projekte sind sie oft übertrieben.', true],
      ['Sie bringen viel zusätzliches JavaScript mit, das beim ersten Besuch geladen werden muss.', true],
      ['Man muss ihre eigenen Schreibweisen und Regeln zusätzlich lernen.', true],
      ['Sie verhindern, dass man JavaScript verwenden kann.'],
      ['Sie machen eine Seite automatisch barrierefrei, sodass man nichts mehr beachten muss.'],
    ],
    explanation: 'Frameworks sind für kleine Projekte oft zu groß, erhöhen die Ladezeit und verlangen Lernaufwand. Sie sind selbst in JavaScript geschrieben und machen eine Seite nicht automatisch barrierefrei. Im Gegenteil: Barrierefreiheit kann sogar leiden, wenn das Framework Seitenwechsel selbst übernimmt.',
  },
  {
    type: 'open',
    prompt: 'Wie heißt das Prinzip, bei dem nicht mehr du den Ablauf steuerst, sondern ein Framework deinen Code aufruft? Gib den englischen Fachbegriff an (drei Wörter).',
    accepted: ['Inversion of Control', 'Inversion of Control (IoC)'],
    regex: ['^inversion\\s+of\\s+control(\\s*\\(ioc\\))?$'],
    solution: 'Inversion of Control',
    explanation: '„Inversion of Control“ (Umkehrung der Kontrolle) bedeutet: Das Framework ruft deinen Code auf, nicht umgekehrt. Man nennt es auch Hollywood-Prinzip („Don\'t call us, we\'ll call you“).',
  },
  {
    type: 'single',
    prompt: 'Du suchst eine Bibliothek für dein Projekt und findest vier Kandidaten. Bei welchem solltest du am vorsichtigsten sein?',
    options: [
      ['Sie löst dein Problem und wird regelmäßig aktualisiert.'],
      ['Sie hat eine aktive Community und eine gute Dokumentation.'],
      ['Sie wurde seit über einem Jahr nicht mehr aktualisiert.', true],
      ['Sie hat eine Lizenz, die deinen Einsatz erlaubt.'],
    ],
    explanation: 'Wird eine Bibliothek schon lange nicht mehr gepflegt, bekommst du keine Fehlerbehebungen und keine Sicherheitsupdates mehr. Das ist ein Warnsignal. Die anderen Merkmale sprechen für eine Bibliothek.',
  },
  {
    type: 'code',
    prompt: 'Schreibe eine Hilfsfunktion `kuerzen(text, maxLaenge)`. Ist der Text höchstens `maxLaenge` Zeichen lang, gibt sie ihn unverändert zurück. Sonst gibt sie die ersten `maxLaenge` Zeichen des Textes zurück, gefolgt von `...` (drei Punkte).',
    starter: L('function kuerzen(text, maxLaenge) {', '  // dein Code', '}'),
    solution: L(
      'function kuerzen(text, maxLaenge) {',
      '  if (text.length <= maxLaenge) {',
      '    return text;',
      '  }',
      "  return text.slice(0, maxLaenge) + '...';",
      '}',
    ),
    tests: [
      ['Kurzer Text bleibt unverändert', "return kuerzen('Quiz', 10) === 'Quiz';"],
      ['Langer Text wird gekürzt und bekommt drei Punkte', "return kuerzen('Einkaufen gehen', 5) === 'Einka...';"],
      ['Text mit genau maxLaenge Zeichen bleibt unverändert', "return kuerzen('Hallo', 5) === 'Hallo';"],
    ],
    explanation: 'Zuerst prüfst du mit `text.length <= maxLaenge`, ob gekürzt werden muss. Wenn ja, schneidest du mit `slice(0, maxLaenge)` den Anfang ab und hängst `...` an. So eine Funktion kannst du in jedem Projekt wiederverwenden.',
  },
  {
    type: 'code',
    prompt: L(
      'Baue ein winziges „Framework“ nach dem Prinzip *Inversion of Control*. Schreibe eine Funktion `fuerJede(liste, aktion)`.',
      'Sie soll für **jedes** Element der Liste die Funktion `aktion` aufrufen und dabei das Element als erstes und seinen Index als zweites Argument übergeben.',
      'Die Funktion `aktion` wird von außen übergeben, `fuerJede` entscheidet, wann sie aufgerufen wird.',
    ),
    starter: L('function fuerJede(liste, aktion) {', '  // dein Code', '}'),
    solution: L(
      'function fuerJede(liste, aktion) {',
      '  for (let i = 0; i < liste.length; i++) {',
      '    aktion(liste[i], i);',
      '  }',
      '}',
    ),
    tests: [
      ['Die Aktion wird für jedes Element aufgerufen', 'const gesehen = []; fuerJede(["a", "b", "c"], (x) => gesehen.push(x)); return gesehen.join(",") === "a,b,c";'],
      ['Der Index wird als zweites Argument übergeben', 'const indizes = []; fuerJede(["a", "b"], (x, i) => indizes.push(i)); return indizes.join(",") === "0,1";'],
      ['Bei einer leeren Liste wird die Aktion nie aufgerufen', 'let aufrufe = 0; fuerJede([], () => { aufrufe++; }); return aufrufe === 0;'],
    ],
    explanation: 'Du übergibst deinen Code als Funktion (Callback), und `fuerJede` ruft ihn für jedes Element auf. Die Kontrolle über den Ablauf liegt also bei `fuerJede`, genau wie bei einem Framework. Du kannst `aktion` in einer `for`-Schleife oder mit `liste.forEach()` aufrufen.',
  },
];
