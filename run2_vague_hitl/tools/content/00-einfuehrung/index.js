module.exports = {
  code: '0',
  title: 'Einführung: JavaScript, HTML und CSS',
  summary: 'Was ist JavaScript, wie arbeitet es mit HTML und CSS zusammen, und wie sieht ein erstes kleines Programm aus?',
  outcomes: [
    'Erklären, was JavaScript ist und wofür es im Web verwendet wird.',
    'Die Rollen von HTML (Struktur), CSS (Darstellung) und JavaScript (Verhalten) unterscheiden.',
    'Wissen, wie ein Skript in eine Webseite eingebunden wird.',
    'Das Kursprojekt „Lern-Tracker“ und seine Bausteine kennen.',
    'Ein erstes Programm mit `console.log()` schreiben und ausführen.'
  ],
  questions: [
    {
      q: 'Welche Aufgabe hat JavaScript im Zusammenspiel mit HTML und CSS?',
      explanation: 'HTML liefert Struktur und Inhalt, CSS die Darstellung, JavaScript das Verhalten und die Interaktion einer Seite.',
      answers: [
        [ 'Es steuert das Verhalten und die Interaktion der Seite.', true ],
        [ 'Es beschreibt die Struktur und den Inhalt der Seite.', false ],
        [ 'Es legt Farben und Schriftarten fest.', false ],
        [ 'Es speichert die Webseite auf dem Server.', false ]
      ]
    },
    {
      q: 'Wofür steht HTML in der Dreiteilung aus Struktur, Darstellung und Verhalten?',
      explanation: 'HTML ist die Auszeichnungssprache für die Struktur und den Inhalt von Webseiten.',
      answers: [
        [ 'Für die Struktur und den Inhalt.', true ],
        [ 'Für die Darstellung.', false ],
        [ 'Für das Verhalten.', false ],
        [ 'Für die Datenbank.', false ]
      ]
    },
    {
      q: 'Welche Aussage über JavaScript und Java ist richtig?',
      explanation: 'Trotz ähnlicher Namen sind JavaScript und Java zwei völlig verschiedene Programmiersprachen.',
      answers: [
        [ 'Es sind zwei verschiedene Sprachen.', true ],
        [ 'JavaScript ist eine abgespeckte Version von Java.', false ],
        [ 'Java ist die Browser-Variante von JavaScript.', false ],
        [ 'Beide Sprachen sind identisch, nur anders geschrieben.', false ]
      ]
    },
    {
      q: 'Wie bindest du eine externe JavaScript-Datei in HTML ein?',
      explanation: 'Externe Skripte werden mit dem `<script>`-Element und dem Attribut `src` eingebunden.',
      answers: [
        [ '`<script src="skript.js"></script>`', true ],
        [ '`<javascript href="skript.js">`', false ],
        [ '`<link rel="script" src="skript.js">`', false ],
        [ '`<style src="skript.js"></style>`', false ]
      ]
    },
    {
      q: 'Was bewirkt `console.log("Hallo")`?',
      explanation: '`console.log()` schreibt Werte in die Konsole der Entwicklerwerkzeuge. Es verändert die Seite nicht sichtbar.',
      answers: [
        [ 'Es gibt den Text „Hallo“ in der Konsole aus.', true ],
        [ 'Es zeigt den Text „Hallo“ groß auf der Webseite an.', false ],
        [ 'Es speichert „Hallo“ in einer Datei.', false ],
        [ 'Es löscht die Konsole.', false ]
      ]
    },
    {
      q: 'Warum funktioniert `Console.log("Hi")` nicht?',
      explanation: 'JavaScript unterscheidet zwischen Groß- und Kleinschreibung. Das Objekt heißt `console`, nicht `Console`.',
      answers: [
        [ 'JavaScript unterscheidet Groß- und Kleinschreibung.', true ],
        [ 'Der Text „Hi“ ist zu kurz.', false ],
        [ 'Es fehlt ein Leerzeichen nach dem Punkt.', false ],
        [ '`log` ist ein veraltetes Wort.', false ]
      ]
    }
  ],
  exercises: [
    {
      title: 'Begrüßung ausgeben',
      description: '**Ausgangslage:** Dein Lern-Tracker soll beim Start eine Begrüßung zeigen. Dafür brauchst du zuerst einen Text, den du später anzeigen kannst.\n' +
        '\n' +
        'Schreibe die Funktion `begruessung()`, die den Text `Hallo JavaScript!` **zurückgibt** (mit `return`).\n' +
        '\n' +
        'Du kannst vorher mit `console.log()` experimentieren – die Ausgabe erscheint unter dem Testergebnis.\n',
      starter: '\nfunction begruessung() {\n  // Gib den Text "Hallo JavaScript!" zurück\n}\n',
      solution: "\nfunction begruessung() {\n  return 'Hallo JavaScript!';\n}\n",
      tests: [
        {
          desc: 'begruessung() liefert "Hallo JavaScript!"',
          expr: 'begruessung()',
          expected: 'Hallo JavaScript!'
        }
      ]
    },
    {
      title: 'Rechnen in der Konsole',
      description: '**Ausgangslage:** Der Tracker soll später anzeigen, wie viele Aufgaben es insgesamt gibt (offene plus erledigte). Hier übst du erst einmal das Rechnen mit zwei beliebigen Zahlen.\n' +
        '\n' +
        'Schreibe die Funktion `summe(a, b)`, die die Summe der beiden Zahlen zurückgibt.\n' +
        '\n' +
        '**Beispiel:** `summe(2, 3)` ergibt `5`. Zahlen addierst du mit dem Pluszeichen `+`.\n',
      starter: '\nfunction summe(a, b) {\n  // Dein Code\n}\n',
      solution: '\nfunction summe(a, b) {\n  return a + b;\n}\n',
      tests: [
        { desc: 'summe(2, 3) ergibt 5', expr: 'summe(2, 3)', expected: 5 },
        { desc: 'summe(-1, 1) ergibt 0', expr: 'summe(-1, 1)', expected: 0 },
        { desc: 'summe(0.5, 0.25) ergibt 0.75', expr: 'summe(0.5, 0.25)', expected: 0.75 }
      ]
    }
  ]
};
