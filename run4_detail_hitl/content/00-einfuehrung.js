'use strict';

module.exports = {
  slug: 'einfuehrung',
  title: 'Einführung in JavaScript',
  summary: 'Was ist JavaScript, und wie arbeitet es mit HTML und CSS zusammen?',
  mdnUrl: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript',

  sections: [
    {
      title: 'Was ist JavaScript?',
      blocks: [
        ['text', 'Herzlich willkommen! Du musst **nichts** über Programmieren wissen, um diesen Kurs zu beginnen. Wir starten ganz am Anfang – bei der Frage, was JavaScript überhaupt ist.'],
        ['text', '**JavaScript** (kurz: **JS**) ist eine **Programmiersprache**. Mit einer Programmiersprache gibst du dem Computer genaue Anweisungen: „Rechne das aus“, „Zeige diesen Text“, „Reagiere, wenn jemand auf den Knopf klickt“. JavaScript wurde 1995 für den Webbrowser entwickelt und ist heute die Sprache, die fast jede interaktive Webseite antreibt.'],
        ['heading', 'Was kann man mit JavaScript machen?'],
        ['list', 'Webseiten **lebendig** machen: Menüs aufklappen, Bilder wechseln, Formulare prüfen.\nAuf **Eingaben reagieren**: Klicks, Tastendrücke, Mausbewegungen.\nDaten **nachladen**, ohne die Seite neu zu laden (z. B. neue Nachrichten oder Suchvorschläge).\nSpiele, Diagramme und Animationen im Browser programmieren.\nAußerhalb des Browsers: Server, Apps und Werkzeuge (mit Umgebungen wie Node.js).'],
        ['warning', 'Trotz des ähnlichen Namens hat JavaScript **nichts mit Java zu tun**. Das sind zwei völlig verschiedene Sprachen. Der Name war ein Marketing-Einfall aus den 1990er-Jahren.'],
        ['heading', 'Warum JavaScript lernen?'],
        ['text', 'JavaScript läuft in **jedem** Browser – ohne dass du etwas installieren musst. Genau deshalb kannst du in diesem Kurs den Code direkt auf der Seite ausprobieren. Außerdem gibt es eine riesige Community, unzählige Bibliotheken und Jobs, in denen JavaScript gefragt ist.'],
        ['note', 'Dieser Kurs folgt dem Lehrplan **„6. JavaScript fundamentals“** der Mozilla Developer Network (MDN) Web Docs – einer der bekanntesten und verlässlichsten Quellen für Webentwicklung.'],
      ],
    },
    {
      title: 'HTML, CSS und JavaScript: Das Dreamteam',
      blocks: [
        ['text', 'Eine Webseite besteht fast immer aus **drei Technologien**, die jeweils eine eigene Aufgabe haben. Am besten verstehst du das mit einem Haus als Bild:'],
        ['table', {
          head: ['Technologie', 'Aufgabe', 'Beim Haus entspricht das …'],
          rows: [
            ['**HTML** (HyperText Markup Language)', 'Struktur und Inhalt: Überschriften, Absätze, Bilder, Links', 'Mauern, Türen, Fenster'],
            ['**CSS** (Cascading Style Sheets)', 'Aussehen: Farben, Schriften, Abstände, Layout', 'Anstrich, Tapeten, Möbel'],
            ['**JavaScript**', 'Verhalten: Reaktionen, Berechnungen, Veränderungen', 'Strom, Klingel, Heizung'],
          ],
        }],
        ['text', 'Jede Technologie kann **für sich** existieren – aber erst zusammen ergeben sie moderne Webseiten. Die Reihenfolge, in der man sie lernt, ist meist HTML → CSS → JavaScript, weil JavaScript auf die beiden anderen aufbaut: Es verändert HTML und CSS im laufenden Betrieb.'],
        ['heading', 'Ein Beispiel mit allen drei'],
        ['text', 'Unten siehst du eine kleine Seite. Im Tab **HTML** steht der Inhalt (eine Überschrift und ein Knopf), im Tab **CSS** das Aussehen und im Tab **JS** das Verhalten. Klicke in der Vorschau auf den Knopf – und verändere danach etwas im Code, zum Beispiel eine Farbe oder den Text, und klicke auf **Ausführen**.'],
        ['demo', {
          html: '<h2 id="titel">Willkommen im Bücherwurm!</h2>\n<button id="knopf">Klick mich</button>',
          css: 'body { font-family: sans-serif; padding: 1rem; }\nh2 { color: #1d4e89; }\nbutton { font-size: 1rem; padding: .5rem 1rem; }',
          js: 'const knopf = document.querySelector("#knopf");\nconst titel = document.querySelector("#titel");\n\nknopf.addEventListener("click", () => {\n  titel.textContent = "Schön, dass du da bist!";\n});',
        }],
        ['text', 'Du musst den Code noch nicht verstehen – das kommt Schritt für Schritt. Wichtig ist die Rollenverteilung: **HTML sagt, was da ist. CSS sagt, wie es aussieht. JavaScript sagt, was passiert.**'],
        ['tip', 'Eine Faustregel: Willst du einen **Text oder ein Bild** hinzufügen, ist das HTML. Willst du etwas **schöner machen**, ist das CSS. Soll auf einen Klick **etwas passieren**, ist das JavaScript.'],
      ],
    },
    {
      title: 'Wo läuft JavaScript?',
      blocks: [
        ['text', 'Programme müssen irgendwo **ausgeführt** werden. Bei JavaScript im Web übernimmt das der **Browser** (Firefox, Chrome, Edge, Safari …). In jedem Browser steckt eine „JavaScript-Engine“, die den Code liest und ausführt – ganz ohne Installation.'],
        ['heading', 'JavaScript in eine Webseite einbinden'],
        ['text', 'Damit der Browser deinen Code findet, wird er mit dem HTML-Element `<script>` in die Seite eingebunden. Es gibt zwei Möglichkeiten:'],
        ['code', '<!-- 1) Direkt in der HTML-Datei (intern) -->\n<script>\n  console.log("Hallo aus der HTML-Datei!");\n</script>\n\n<!-- 2) In einer eigenen Datei (extern) -->\n<script src="skript.js" defer></script>', 'html'],
        ['text', 'Die **externe** Variante ist besser: Dein JavaScript liegt sauber getrennt von HTML und CSS, und mehrere Seiten können dieselbe Datei nutzen. Das Attribut `defer` sorgt dafür, dass der Browser das Skript erst ausführt, **nachdem** die Seite fertig geladen ist – so kann dein Code alle Elemente der Seite finden.'],
        ['warning', 'Schreibe JavaScript nicht direkt in HTML-Attribute wie `onclick="..."`. Das funktioniert zwar, macht den Code aber unübersichtlich. Im Modul „Events“ lernst du den besseren Weg.'],
        ['heading', 'Die Konsole: Dein Fenster in den Code'],
        ['text', 'Jeder Browser hat **Entwicklerwerkzeuge** (öffnen mit **F12** oder **Strg + Umschalt + I**, auf dem Mac **Cmd + Option + I**). Darin gibt es die **Konsole**: Dort erscheinen Ausgaben von `console.log()` und Fehlermeldungen. Du kannst dort sogar direkt JavaScript eintippen und sofort ausprobieren.'],
        ['example', 'console.log("Hallo Welt!");\nconsole.log(2 + 3);\nconsole.log("Heute lerne ich JavaScript");'],
        ['note', 'In diesem Kurs zeigen wir dir die Konsolenausgabe direkt unter den Beispielen. Wenn du später eigene Seiten baust, schaust du in die Konsole deines Browsers.'],
      ],
    },
    {
      title: 'Dein erstes Programm lesen und schreiben',
      blocks: [
        ['text', 'Ein JavaScript-Programm ist eine Liste von **Anweisungen** (englisch *statements*). Der Browser arbeitet sie von **oben nach unten** ab, Zeile für Zeile. Eine Anweisung endet üblicherweise mit einem **Semikolon** `;`.'],
        ['example', 'console.log("Erste Anweisung");\nconsole.log("Zweite Anweisung");\nconsole.log("Dritte Anweisung");'],
        ['text', 'Die Ausgabe erscheint in genau der Reihenfolge, in der die Anweisungen stehen. Diese Regel ist die Basis, um später zu verstehen, warum manche Fehler passieren: Der Computer macht **nur**, was du hinschreibst – und zwar in dieser Reihenfolge.'],
        ['heading', 'Kommentare: Notizen für Menschen'],
        ['text', 'Mit `//` beginnt ein **Kommentar**. Alles bis zum Zeilenende ignoriert der Computer. Kommentare erklären, **warum** etwas getan wird. Mehrzeilige Kommentare stehen zwischen `/*` und `*/`.'],
        ['example', '// Das ist ein Kommentar – er wird nicht ausgeführt\nconsole.log("Sichtbar"); // auch hier hinten ist ein Kommentar\n\n/* Ein Kommentar\n   über mehrere Zeilen */\n// console.log("Dieser Code ist auskommentiert und läuft nicht");'],
        ['heading', 'Groß- und Kleinschreibung zählt'],
        ['text', 'JavaScript unterscheidet streng zwischen Groß- und Kleinbuchstaben: `console.log` funktioniert, `Console.Log` nicht. Auch Klammern und Anführungszeichen müssen **paarweise** geschlossen werden. Fehler dieser Art sind am Anfang ganz normal – selbst Profis machen sie täglich. Die Fehlermeldung in der Konsole hilft dir, sie zu finden.'],
        ['example', 'try {\n  Console.log("Das klappt nicht");\n} catch (fehler) {\n  console.log("Fehler:", fehler.message);\n}'],
        ['tip', 'Lass dich von roten Fehlermeldungen nicht entmutigen. Sie sind keine Kritik, sondern **Wegweiser**: Sie sagen dir meist, in welcher Zeile und was nicht stimmt.'],
      ],
    },
    {
      title: 'So funktioniert dieser Kurs',
      blocks: [
        ['text', 'Der Kurs ist in **16 Einheiten** aufgeteilt: diese Einführung plus 15 Module aus dem MDN-Lehrplan. Jede Einheit besteht aus mehreren kurzen **Lektionen** und endet mit einem **Test**.'],
        ['table', {
          head: ['Nr.', 'Thema', 'Das lernst du'],
          rows: [
            ['1–4', 'Variablen, Math, Text, Arrays', 'Daten speichern, berechnen, bearbeiten und in Listen ordnen'],
            ['5–7', 'Bedingungen, Schleifen, Funktionen', 'Entscheidungen treffen, Abläufe wiederholen, Code bündeln'],
            ['8–10', 'Objekte, DOM, Events', 'Daten strukturieren, Webseiten verändern, auf Klicks reagieren'],
            ['11–13', 'Async, fetch, JSON', 'Daten aus dem Netz laden und verarbeiten'],
            ['14–15', 'Frameworks, Debugging', 'Werkzeuge nutzen und Fehler finden'],
          ],
        }],
        ['heading', 'Der rote Faden: Dein Online-Buchladen'],
        ['text', 'Damit alles zusammenhängt, baust du Stück für Stück die Logik für einen kleinen **Online-Buchladen namens „Bücherwurm“**. Du speicherst Bücher, rechnest Preise aus, filterst Listen, zeigst Bücher auf der Seite an und lädst Daten vom Server. Am Ende kennst du alle Bausteine einer echten Webanwendung.'],
        ['heading', 'Die Tests'],
        ['list', 'Jeder Test hat **5 bis 10 Fragen**: Einfachauswahl, Mehrfachauswahl, offene Fragen und Programmieraufgaben.\nEine Einheit gilt als **bestanden**, wenn du mindestens **80 %** richtig beantwortest.\nDu kannst jeden Test **beliebig oft wiederholen**. Dein bestes Ergebnis zählt.\nFalsch beantwortete Fragen kannst du im **Übungsmodus** gezielt wiederholen – mit sofortiger Erklärung.'],
        ['tip', 'Nimm dir für jede Einheit Zeit und probiere die Beispiele wirklich aus: Ändere Werte, lösche Zeilen, mache absichtlich Fehler. Programmieren lernt man durch **Machen**, nicht durch Lesen.'],
        ['note', 'Dein Fortschritt wird gespeichert, ohne dass du dich anmelden musst. Er gehört zu deinem Browser auf diesem Gerät. Auf der Startseite siehst du immer, wo du stehst.'],
      ],
    },
    {
      title: 'Zusammenfassung und Ausblick',
      blocks: [
        ['text', 'Du hast jetzt das Gesamtbild: Du weißt, was JavaScript ist, wozu es dient und wo es ausgeführt wird. Das ist das Fundament, auf dem alle weiteren Module aufbauen.'],
        ['heading', 'Das hast du gelernt'],
        ['list', '**JavaScript** ist eine Programmiersprache, die Webseiten Verhalten gibt – und hat nichts mit Java zu tun.\n**HTML** liefert Struktur und Inhalt, **CSS** das Aussehen, **JavaScript** das Verhalten.\nJavaScript wird mit dem `<script>`-Element eingebunden, am besten als externe Datei mit `defer`.\nDer Browser führt Anweisungen **von oben nach unten** aus; `//` leitet einen Kommentar ein.\n`console.log()` schreibt in die **Konsole** der Entwicklerwerkzeuge (F12).'],
        ['heading', 'Der Bücherwurm startet'],
        ['text', 'Dein erstes kleines Stück Buchladen-Code sieht so aus:'],
        ['example', '// Willkommensnachricht für den Online-Buchladen\nconsole.log("Willkommen im Bücherwurm!");\nconsole.log("Unser Sortiment wächst mit jedem Modul.");'],
        ['text', 'Im nächsten Modul **„Variablen“** lernst du, wie dein Programm sich Informationen merkt – zum Beispiel den Titel und den Preis eines Buches. Schließe vorher den kurzen Test zu dieser Einführung ab, um dein Wissen zu festigen. Wenn du eine Frage nicht auf Anhieb beantworten kannst, ist das kein Problem: Lies die Lektion noch einmal und starte den Test erneut.'],
      ],
    },
  ],

  questions: [
    {
      type: 'single',
      prompt: 'Welche Aufgabe hat JavaScript auf einer Webseite?',
      options: [
        ['Es legt die Struktur und den Inhalt der Seite fest.', false],
        ['Es bestimmt Farben und Schriften.', false],
        ['Es sorgt für Verhalten und Interaktion.', true],
        ['Es speichert die Webseite auf dem Server.', false],
      ],
      explanation: 'HTML liefert die Struktur, CSS das Aussehen und JavaScript das Verhalten – also Reaktionen auf Klicks, Berechnungen und Veränderungen der Seite.',
    },
    {
      type: 'single',
      prompt: 'Wie hängen JavaScript und Java zusammen?',
      options: [
        ['JavaScript ist eine vereinfachte Version von Java.', false],
        ['Java ist eine Erweiterung von JavaScript.', false],
        ['Sie sind zwei verschiedene Programmiersprachen.', true],
        ['Beide sind dieselbe Sprache mit unterschiedlichem Namen.', false],
      ],
      explanation: 'JavaScript und Java sind zwei völlig verschiedene Sprachen. Der ähnliche Name ist ein historischer Marketing-Zufall.',
    },
    {
      type: 'single',
      prompt: 'Mit welchem HTML-Element bindest du JavaScript in eine Webseite ein?',
      options: [['<js>', false], ['<script>', true], ['<code>', false], ['<javascript>', false]],
      explanation: 'Das Element `<script>` bindet JavaScript ein – entweder direkt zwischen den Tags oder per `src`-Attribut als externe Datei.',
    },
    {
      type: 'multiple',
      prompt: 'Welche der folgenden Aufgaben gehören zu **CSS**? (Mehrere Antworten möglich)',
      options: [
        ['Die Schriftfarbe einer Überschrift festlegen', true],
        ['Abstände zwischen Absätzen bestimmen', true],
        ['Auf einen Klick mit einer Berechnung reagieren', false],
        ['Einen Absatz mit Text in die Seite schreiben', false],
      ],
      explanation: 'CSS ist für das Aussehen zuständig: Farben, Schriften, Abstände. Berechnungen und Reaktionen auf Klicks übernimmt JavaScript, Texte und Absätze gehören ins HTML.',
    },
    {
      type: 'multiple',
      prompt: 'Welche Aussagen über JavaScript-Programme treffen zu? (Mehrere Antworten möglich)',
      options: [
        ['Anweisungen werden normalerweise von oben nach unten ausgeführt.', true],
        ['Mit `//` beginnt ein Kommentar, der nicht ausgeführt wird.', true],
        ['`Console.log` und `console.log` sind gleichwertig.', false],
        ['Mit `console.log()` kann man Ausgaben in der Konsole anzeigen.', true],
      ],
      explanation: 'JavaScript führt Anweisungen der Reihe nach aus, ignoriert Kommentare und unterscheidet streng zwischen Groß- und Kleinschreibung – `Console.log` würde einen Fehler auslösen.',
    },
    {
      type: 'open',
      prompt: 'Welche Funktion schreibt einen Wert in die Konsole der Entwicklerwerkzeuge? Gib den Funktionsnamen an (mit oder ohne Klammern).',
      accepted: [['regex', '^console\\.log(\\s*\\(\\s*\\))?$']],
      sample: 'console.log()',
      explanation: '`console.log()` gibt Werte in der Konsole aus. Sie ist das wichtigste Hilfsmittel, um zu sehen, was dein Programm gerade tut.',
      hint: 'Sie beginnt mit dem Objekt `console`.',
    },
    {
      type: 'open',
      prompt: 'Welches Attribut sorgt dafür, dass ein externes Skript erst ausgeführt wird, nachdem die Seite fertig geladen wurde? Gib nur den Attributnamen an.',
      accepted: [['exact', 'defer']],
      sample: 'defer',
      explanation: 'Das Attribut `defer` am `<script>`-Element verschiebt die Ausführung, bis das HTML vollständig gelesen wurde. So findet dein Code alle Elemente der Seite.',
    },
    {
      type: 'code',
      prompt: 'Schreibe eine Funktion `begruessung(name)`, die den Text `"Willkommen im Bücherwurm, <name>!"` zurückgibt. Für `"Mara"` soll also `"Willkommen im Bücherwurm, Mara!"` herauskommen. Tipp: Texte kannst du mit `+` aneinanderhängen.',
      starter: 'function begruessung(name) {\n  // Dein Code hier\n}',
      solution: 'function begruessung(name) {\n  return "Willkommen im Bücherwurm, " + name + "!";\n}',
      tests: [
        { description: 'Begrüßt Mara', call: 'begruessung("Mara")', expected: 'Willkommen im Bücherwurm, Mara!' },
        { description: 'Begrüßt Jonas', call: 'begruessung("Jonas")', expected: 'Willkommen im Bücherwurm, Jonas!' },
        { description: 'Funktioniert auch mit leerem Namen', call: 'begruessung("")', expected: 'Willkommen im Bücherwurm, !' },
      ],
      explanation: 'Mit `return` gibst du das Ergebnis aus der Funktion zurück. Der `+`-Operator verbindet die drei Teile (Anfang, Name, Ausrufezeichen) zu einem Text.',
      hint: 'Du brauchst `return` und zweimal `+`.',
    },
  ],
};
