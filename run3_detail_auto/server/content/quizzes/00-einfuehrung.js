import { L } from '../helpers.js';

export default [
  {
    type: 'single',
    prompt: 'Welche Aufgabe hat JavaScript auf einer Webseite?',
    options: [
      ['Es beschreibt die Struktur und den Inhalt der Seite.'],
      ['Es legt Farben, Schriften und Abstände fest.'],
      ['Es sorgt für Verhalten und Interaktion, zum Beispiel Reaktionen auf Klicks.', true],
      ['Es speichert die Webseite auf dem Server.'],
    ],
    explanation: 'HTML beschreibt die Struktur, CSS das Aussehen und JavaScript das Verhalten der Seite.',
  },
  {
    type: 'multiple',
    prompt: 'Welche Aussagen über JavaScript sind richtig? (Mehrere Antworten möglich)',
    options: [
      ['Alle modernen Webbrowser können JavaScript ausführen.', true],
      ['JavaScript ist eine Variante der Programmiersprache Java.'],
      ['JavaScript-Code wird im Browser direkt ausgeführt, ohne dass du ihn vorher übersetzen musst.', true],
      ['Für JavaScript im Browser musst du zuerst eine Entwicklungsumgebung installieren.'],
    ],
    explanation: 'JavaScript ist in jedem Browser eingebaut. Mit Java hat die Sprache nur den ähnlichen Namen gemeinsam.',
  },
  {
    type: 'single',
    prompt: 'Wie bindest du eine externe Datei `skript.js` am besten in eine HTML-Seite ein?',
    options: [
      ['`<script src="skript.js" defer></script>`', true],
      ['`<javascript src="skript.js"></javascript>`'],
      ['`<link rel="script" href="skript.js">`'],
      ['`<style src="skript.js"></style>`'],
    ],
    explanation: 'Das Element `<script>` mit dem Attribut `src` lädt die Datei. `defer` sorgt dafür, dass der Code erst nach dem Einlesen der Seite läuft.',
  },
  {
    type: 'open',
    prompt: 'Welches HTML-Element wird verwendet, um JavaScript in eine Webseite einzubinden? Gib nur den Elementnamen an (ohne spitze Klammern).',
    accepted: ['script'],
    regex: ['^<?script>?$'],
    solution: 'script',
    explanation: 'Das Element heißt `<script>`.',
  },
  {
    type: 'code',
    prompt: 'Schreibe ein Programm, das mit `console.log()` genau den Text `Hallo JavaScript` ausgibt.',
    starter: L('// Schreibe deinen Code hier', ''),
    solution: "console.log('Hallo JavaScript');",
    tests: [
      ['Der Text „Hallo JavaScript“ wird ausgegeben', "return __logs.includes('Hallo JavaScript');"],
      ['Es gibt genau eine Ausgabe', 'return __logs.length === 1;'],
    ],
    explanation: 'Mit `console.log(\'Hallo JavaScript\');` gibst du den Text in der Konsole aus. Der Text steht in Anführungszeichen.',
  },
];
