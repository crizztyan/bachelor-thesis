'use strict';

module.exports = {
  slug: 'debugging',
  title: 'JavaScript debuggen',
  summary: 'Fehler verstehen, finden und behandeln: Fehlerarten, Meldungen, Konsole, Debugger, try…catch und throw.',
  mdnUrl: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_went_wrong',

  sections: [
    {
      title: 'Was ist schiefgegangen? Fehlerarten',
      blocks: [
        ['text', 'Du hast im Kurs bereits Daten geladen, mit JSON gearbeitet und gesehen, wie Fremdcode dir Arbeit abnimmt. Aber auch erfahrene Programmierer schreiben Code, der beim ersten Versuch **nicht** funktioniert. Das ist völlig normal! Im Bücherwurm sorgt ein kleiner Fehler dafür, dass ein Kunde statt 30 € nur 13 € bezahlt oder dass auf der Seite „NaN €“ steht. Die Kunst besteht darin, den Fehler zu **finden** und zu **beheben**. Dieses Vorgehen nennt man **Debugging** (deutsch: Fehlersuche; *bug* heißt „Käfer“, im Programmierjargon ein Fehler).'],
        ['text', 'Es gibt drei große Gruppen von Fehlern. Wenn du sie unterscheiden kannst, weißt du sofort, wo du suchen musst:'],
        ['table', {
          head: ['Fehlerart', 'Was passiert?', 'Wie fällt es auf?'],
          rows: [
            ['Syntaxfehler', 'Der Code ist grammatikalisch falsch (z. B. fehlende Klammer). Das Programm startet gar nicht.', 'Sofort beim Laden; die Konsole nennt Datei und Zeile.'],
            ['Laufzeitfehler', 'Der Code ist grammatikalisch richtig, aber beim Ausführen passiert etwas Unmögliches (z. B. Zugriff auf `undefined`).', 'Das Programm bricht an dieser Stelle mit einer Fehlermeldung ab.'],
            ['Logikfehler', 'Der Code läuft ohne Meldung, tut aber das Falsche (z. B. `+` statt `*`).', 'Gar nicht automatisch – du bemerkst falsche Ergebnisse selbst.'],
          ],
        }],
        ['heading', 'Syntaxfehler'],
        ['text', 'Ein Syntaxfehler ist wie ein Satz mit fehlendem Satzzeichen: Der Computer kann ihn nicht lesen. Weil JavaScript den **ganzen** Code vor dem Start prüft, läuft bei einem Syntaxfehler **keine einzige Zeile**. Hier fehlt am Ende der zweiten Zeile eine schließende Klammer:'],
        ['code', 'const preis = 12.9;\nconsole.log("Preis: " + preis;   // SyntaxError: fehlende )'],
        ['heading', 'Laufzeitfehler'],
        ['text', 'Bei einem Laufzeitfehler (englisch: *runtime error*) ist die Syntax in Ordnung, aber ein Befehl lässt sich nicht ausführen. Alle Zeilen **davor** wurden bereits ausgeführt. Das siehst du hier: Die erste Ausgabe erscheint noch, danach schlägt der Zugriff auf `undefined` fehl. Mit `try…catch` fangen wir den Fehler ab, damit das Beispiel nicht abbricht (Details dazu in der letzten Lektion):'],
        ['example', `const titel = undefined;
console.log("Vor dem Fehler");

try {
  console.log(titel.length); // undefined hat keine Eigenschaft length
} catch (fehler) {
  console.log("Laufzeitfehler:", fehler.name);
}`],
        ['heading', 'Logikfehler'],
        ['text', 'Der gemeine Fehler! Das Programm läuft ohne jede Meldung durch, liefert aber ein falsches Ergebnis. Der Computer tut genau das, was du **geschrieben** hast – nur nicht das, was du **gemeint** hast.'],
        ['example', `const anzahl = 3;
const preis = 10;

const falsch = anzahl + preis;   // Logikfehler: addiert statt multipliziert
const richtig = anzahl * preis;

console.log("Falsch:", falsch);
console.log("Richtig:", richtig);`],
        ['warning', 'Logikfehler sind am schwersten zu finden, weil es keine Fehlermeldung gibt. Prüfe deshalb deine Ergebnisse immer mit Werten, bei denen du die richtige Antwort kennst (zum Beispiel 3 Bücher à 10 € = 30 €).'],
      ],
    },
    {
      title: 'Fehlermeldungen lesen und verstehen',
      blocks: [
        ['text', 'Wenn JavaScript auf einen Fehler stößt, erzeugt es ein **Fehlerobjekt** (englisch: *Error*). Es hat zwei wichtige Eigenschaften: `name` (die Art des Fehlers) und `message` (eine Beschreibung). In der Konsole des Browsers erscheint beides, dazu die Datei und die **Zeilennummer**, z. B. `script.js:12`. Diese Angabe ist dein Wegweiser: Gehe zuerst dorthin!'],
        ['table', {
          head: ['Fehlerart (name)', 'Bedeutung', 'Typisches Beispiel'],
          rows: [
            ['`SyntaxError`', 'Der Code ist grammatikalisch falsch; auch bei ungültigem JSON', 'Fehlende Klammer; `JSON.parse("{titel: 1}")`'],
            ['`ReferenceError`', 'Ein Name (Variable, Funktion) existiert nicht', 'Tippfehler im Variablennamen, `buchTitel` statt `Buchtitel`'],
            ['`TypeError`', 'Ein Wert hat nicht den richtigen Typ für die Operation', 'Eigenschaft von `undefined` lesen; Text wie eine Funktion aufrufen; `const` neu zuweisen'],
            ['`RangeError`', 'Eine Zahl liegt außerhalb des erlaubten Bereichs', '`(12.9).toFixed(101)`, `"ab".repeat(-1)`'],
          ],
        }],
        ['text', 'Das folgende Beispiel löst jeden Fehler absichtlich aus. Die Hilfsfunktion `pruefe()` führt eine Aktion in einem `try`-Block aus und meldet den Namen des Fehlers. Du erkennst das Prinzip: Alles, was im `try`-Block schiefgeht, landet im `catch`-Block.'],
        ['example', `function pruefe(beschreibung, aktion) {
  try {
    aktion();
    console.log(beschreibung + " → kein Fehler");
  } catch (fehler) {
    console.log(beschreibung + " → " + fehler.name);
  }
}

pruefe("Ungültiges JSON", () => JSON.parse("{titel: 'Momo'}"));
pruefe("Unbekannte Variable", () => console.log(gibtEsNicht));
pruefe("Eigenschaft von undefined", () => { const buch = undefined; return buch.titel; });
pruefe("Konstante ändern", () => { const preis = 5; preis = 6; });
pruefe("Ungültige Stellenzahl", () => (12.9).toFixed(101));
pruefe("Alles in Ordnung", () => (12.9).toFixed(2));`],
        ['heading', 'Die Meldung (message) lesen'],
        ['text', 'Der `name` verrät die Art des Fehlers, die `message` den Grund. Beispiele aus Chrome: `gibtEsNicht is not defined`, `Cannot read properties of undefined (reading \'titel\')`, `Assignment to constant variable.` Der genaue Wortlaut unterscheidet sich zwischen Browsern (Firefox und Safari formulieren manches anders), die Bedeutung bleibt aber gleich. Lies die Meldung **in Ruhe von vorn bis hinten** – meistens steht dort schon, was los ist.'],
        ['tip', 'Googeln hilft! Kopiere die Fehlermeldung (ohne Variablennamen aus deinem Code) in eine Suchmaschine. Viele andere hatten genau denselben Fehler.'],
        ['warning', 'Anfängerfalle: Ein `ReferenceError` entsteht oft durch **Groß- und Kleinschreibung** oder einen Tippfehler (`preis` vs. `Preis`). Und: Das Neuzuweisen einer `const`-Variablen ist ein `TypeError`, kein `ReferenceError`.'],
      ],
    },
    {
      title: 'Ausgaben mit console',
      blocks: [
        ['text', 'Das einfachste Werkzeug zur Fehlersuche kennst du schon: `console.log()`. Mit ihm lässt du dein Programm „laut denken“ und siehst, welche Werte eine Variable an einer bestimmten Stelle hat. Es gibt mehrere Varianten, die sich in der Browser-Konsole durch Symbole und Hintergrundfarbe unterscheiden – damit du sie nicht nur an der Farbe erkennst, steht davor oft ein Symbol oder die Stufe.'],
        ['table', {
          head: ['Methode', 'Zweck', 'Darstellung in der Browser-Konsole'],
          rows: [
            ['`console.log()`', 'Normale Ausgabe, Werte beobachten', 'Einfacher Text'],
            ['`console.info()`', 'Informationen', 'Wie `log`, teilweise mit Symbol'],
            ['`console.warn()`', 'Warnung: etwas ist verdächtig, aber nicht kaputt', 'Gelb markiert, mit Warnsymbol'],
            ['`console.error()`', 'Fehler melden, ohne das Programm zu stoppen', 'Rot markiert, mit Fehlersymbol'],
            ['`console.table()`', 'Arrays und Objekte als Tabelle anzeigen', 'Tabelle mit Spalten'],
          ],
        }],
        ['example', `const lagerbestand = 2;

console.log("Lagerbestand:", lagerbestand);
console.info("Info: Inventur läuft");

if (lagerbestand < 5) {
  console.warn("Wenig Bestand: nur noch " + lagerbestand + " Stück");
}
if (lagerbestand === 0) {
  console.error("Ausverkauft!");
}`],
        ['heading', 'console.table() für Listen'],
        ['text', 'Bei einem Array voller Objekte, wie unserer Bücherliste, wird `console.log()` schnell unübersichtlich. `console.table()` zeigt die Daten als Tabelle: pro Eintrag eine Zeile, pro Eigenschaft eine Spalte. Der Aufruf funktioniert in den Entwicklerwerkzeugen deines Browsers – öffne sie im nächsten Abschnitt und probiere ihn dort aus.'],
        ['code', 'const buecher = [\n  { titel: "Momo", preis: 12.9 },\n  { titel: "Krabat", preis: 9.5 },\n];\nconsole.table(buecher);'],
        ['text', 'Die Konsole zeigt dazu eine Tabelle mit den Spalten `(index)`, `titel` und `preis`, ungefähr so:'],
        ['table', {
          head: ['(index)', 'titel', 'preis'],
          rows: [['0', 'Momo', '12.9'], ['1', 'Krabat', '9.5']],
        }],
        ['heading', 'Wertnamen sichtbar machen'],
        ['text', 'Ein nützlicher Trick: Packe mehrere Variablen in geschweifte Klammern. So steht neben jedem Wert auch sein **Name**, und du siehst auf einen Blick, was was ist. Das Beispiel zeigt gleich noch, wie ein typischer Logikfehler entlarvt wird, wenn man Zwischenwerte und ihren Typ ausgibt:'],
        ['example', `function summeBestellung(preise) {
  let summe = 0;
  for (const p of preise) {
    summe += p;
    console.log({ p, typ: typeof p, summe });
  }
  return summe;
}

// Preise kamen versehentlich als Text an:
console.log(summeBestellung(["12.9", "9.5"]));`],
        ['text', 'Die Ausgabe zeigt: `p` ist ein **string**, deshalb hängt `+=` die Texte aneinander (`"012.99.5"`), statt zu addieren. Du hättest ohne die Zwischenausgabe lange gesucht. Die Lösung wäre, die Texte vorher mit `Number()` umzuwandeln.'],
        ['warning', 'Vergiss nicht, `console.log()`-Zeilen nach der Fehlersuche wieder zu entfernen. Und gib niemals Passwörter oder persönliche Daten aus: Die Konsole kann jeder öffnen, der deine Seite besucht.'],
      ],
    },
    {
      title: 'Die Entwicklerwerkzeuge des Browsers',
      blocks: [
        ['text', 'Alle modernen Browser (Chrome, Edge, Firefox, Safari) haben **Entwicklerwerkzeuge** (englisch: *developer tools* oder *DevTools*) eingebaut. Du öffnest sie mit der Taste **F12** (oder mit Strg + Umschalt + I, am Mac Cmd + Option + I). Alternativ: Rechtsklick auf die Seite und „Untersuchen“.'],
        ['table', {
          head: ['Bereich', 'Wofür brauchst du ihn?'],
          rows: [
            ['Konsole (*Console*)', 'Fehlermeldungen mit Datei und Zeile ansehen, `console.log()`-Ausgaben lesen, Code direkt ausprobieren'],
            ['Elemente (*Elements*)', 'Das DOM und die Stile der Seite ansehen und testweise ändern'],
            ['Quelltext (Chrome: *Sources*, Firefox: *Debugger*)', 'Den Code ansehen, **Breakpoints** setzen und Schritt für Schritt ausführen'],
            ['Netzwerk (*Network*)', 'Anfragen von `fetch()` samt Antworten und Statuscodes prüfen'],
          ],
        }],
        ['text', 'Klicke in der Konsole auf den Dateinamen neben einer Fehlermeldung (z. B. `script.js:12`): Du landest direkt an der betroffenen Zeile im Quelltext.'],
        ['heading', 'Breakpoints, Schritte, Watch-Ausdrücke'],
        ['text', 'Das mächtigste Werkzeug ist der **Debugger**. Statt mit `console.log()` Ausgaben zu streuen, hältst du dein Programm an und schaust hinein – wie bei einem Film, den du pausierst. Dafür setzt du einen **Breakpoint** (Haltepunkt): Im Quelltext-Bereich klickst du auf die Zeilennummer, bis eine Markierung erscheint. Lädst du die Seite neu oder löst die Funktion aus, pausiert JavaScript **vor** dieser Zeile.'],
        ['list', '**Variablen ansehen:** Im Bereich „Scope“ siehst du die aktuellen Werte aller Variablen. Fährst du mit der Maus über einen Namen, zeigt ein Tooltip den Wert.\n**Watch-Ausdrücke:** Du trägst einen Ausdruck ein, z. B. `anzahl * einzelpreis`, und der Debugger zeigt dessen Wert bei jedem Halt an.\n**Schrittweise ausführen:** *Weiter* (F8) läuft bis zum nächsten Breakpoint; *Schritt über* (F10) führt die nächste Zeile aus; *Schritt hinein* (F11) springt in eine aufgerufene Funktion; *Schritt hinaus* (Umschalt + F11) verlässt die Funktion.\n**Die Anweisung `debugger;`:** Schreibst du sie in deinen Code, hält der Browser dort an, solange die Entwicklerwerkzeuge offen sind.'],
        ['text', 'Nimm diese Funktion als Beispiel. Du würdest einen Breakpoint auf die erste Zeile im Funktionskörper setzen und mit F10 Zeile für Zeile weitergehen. Das `console.log({ … })` unten simuliert, was du im Scope-Bereich oder als Watch-Ausdruck sehen würdest:'],
        ['example', `function gesamt(anzahl, einzelpreis) {
  const zwischensumme = anzahl * einzelpreis;
  const versand = zwischensumme > 20 ? 0 : 3.5;
  console.log({ anzahl, einzelpreis, zwischensumme, versand });
  return zwischensumme + versand;
}

console.log(gesamt(3, 10));
console.log(gesamt(1, 10));`],
        ['heading', 'Systematisch vorgehen'],
        ['olist', '**Reproduzieren:** Finde heraus, wann der Fehler genau auftritt.\n**Eingrenzen:** Setze Breakpoints oder Ausgaben, um die Stelle zu finden, an der Erwartung und Wirklichkeit auseinanderlaufen.\n**Vermuten und prüfen:** Überlege eine Ursache und teste sie – ändere dabei immer nur **eine** Sache auf einmal.\n**Beheben und testen:** Prüfe danach auch Randfälle (leere Liste, 0, falsche Eingabe).'],
        ['tip', 'Manchmal hilft es, dem Problem laut zu erklären – sogar einer Gummiente („Rubber-Duck-Debugging“). Beim Erklären fällt dir oft die Lösung von selbst ein.'],
      ],
    },
    {
      title: 'Fehler vorbeugen: Bedingungen prüfen',
      blocks: [
        ['text', 'Der beste Fehler ist der, der gar nicht erst entsteht. Viele Laufzeitfehler kannst du **vermeiden**, indem du Eingaben prüfst, bevor du damit arbeitest. Du kennst dafür schon die passenden Werkzeuge aus dem Modul „Bedingungen“: `if`, `typeof` und Vergleiche. Im Buchladen kommen Daten ständig von außen: aus Formularen, vom Server, aus JSON. Dort ist nie sicher, dass alles vorhanden und richtig ist.'],
        ['list', 'Prüfe mit `typeof`, ob ein Wert den erwarteten Typ hat (`typeof preis === "number"`).\nPrüfe, ob ein Wert überhaupt vorhanden ist (`buch === undefined || buch === null`).\nPrüfe Wertebereiche (`anzahl < 1` ist im Warenkorb ungültig).\nPrüfe bei Arrays, ob sie Einträge haben (`liste.length === 0`).\nAchtung bei Zahlen aus Text: `Number("abc")` ergibt `NaN` („Not a Number“). Mit `Number.isNaN(wert)` kannst du das erkennen.'],
        ['text', 'Das Beispiel zeigt eine Funktion, die alle ungültigen Eingaben **abfängt**, bevor gerechnet wird. Sie gibt in diesem Fall einen Hinweistext zurück:'],
        ['example', `function gesamtpreis(anzahl, preis) {
  if (typeof anzahl !== "number" || typeof preis !== "number") {
    return "Bitte Zahlen angeben";
  }
  if (Number.isNaN(anzahl) || Number.isNaN(preis)) {
    return "Ungültige Zahl";
  }
  if (anzahl < 1) {
    return "Mindestens ein Buch bestellen";
  }
  return anzahl * preis;
}

console.log(gesamtpreis(3, 10));
console.log(gesamtpreis("drei", 10));
console.log(gesamtpreis(Number("abc"), 10));
console.log(gesamtpreis(0, 10));`],
        ['heading', 'Sichere Zugriffe auf Daten'],
        ['text', 'Auch beim Lesen verschachtelter Daten helfen Bedingungen: Wenn `buch` fehlen könnte, prüfst du zuerst, ob es existiert, und greifst erst dann auf `buch.titel` zu. So wird aus einem Absturz ein sauber behandelter Sonderfall.'],
        ['example', `function titelAnzeigen(buch) {
  if (buch === undefined || buch === null) {
    return "Unbekanntes Buch";
  }
  return buch.titel;
}

console.log(titelAnzeigen({ titel: "Momo" }));
console.log(titelAnzeigen(undefined));`],
        ['warning', 'Bedingungen sind keine Wunderwaffe. Wenn du jeden Fehler mit einem stillen Ersatzwert zudeckst (z. B. immer `0` zurückgibst), merkst du nicht mehr, dass etwas schiefläuft – und der Fehler taucht später an einer ganz anderen Stelle auf. Entscheide bewusst: Ist der Sonderfall normal (leere Liste), oder ist es ein echter Fehler, den du melden solltest?'],
      ],
    },
    {
      title: 'try…catch…finally und throw',
      blocks: [
        ['text', 'Manche Fehler lassen sich nicht vorhersehen: JSON vom Server ist plötzlich kaputt, oder eine Verbindung bricht ab. Für solche Fälle gibt es `try…catch`. Du „versuchst“ (*try*) Code auszuführen und „fängst“ (*catch*) einen Fehler ab, falls einer auftritt. Das Programm stürzt dann nicht ab, sondern läuft im `catch`-Block weiter. Optional folgt `finally`: Dieser Block läuft **immer**, egal ob ein Fehler auftrat oder nicht – ideal zum Aufräumen, etwa um eine Lade-Anzeige auszublenden.'],
        ['example', `function ladeBuch(jsonText) {
  try {
    const buch = JSON.parse(jsonText);
    console.log("Geladen:", buch.titel);
    return buch;
  } catch (fehler) {
    console.error("Konnte nicht laden:", fehler.name);
    return null;
  } finally {
    console.log("Ladevorgang beendet");
  }
}

ladeBuch('{"titel": "Momo"}');
ladeBuch("{kaputt");`],
        ['text', 'Beachte die Reihenfolge der Ausgaben: Der `finally`-Block läuft sogar dann, wenn im `try`- oder `catch`-Block schon ein `return` stand. Das gleiche Muster nutzt du auch mit `async`/`await`: Ein `try…catch` fängt dort Fehler aus einem abgelehnten Promise ab.'],
        ['heading', 'Fehler selbst auslösen mit throw'],
        ['text', 'Manchmal bist **du** diejenige, die einen Fehler erkennt – zum Beispiel wenn jemand eine Funktion mit unsinnigen Werten aufruft. Dann löst du mit `throw` selbst einen Fehler aus. Das bricht die Funktion sofort ab und springt zum nächsten passenden `catch`. Verwende dazu ein `Error`-Objekt mit einer verständlichen Meldung:'],
        ['example', `function setzeLagerbestand(menge) {
  if (typeof menge !== "number" || menge < 0) {
    throw new Error("Lagerbestand muss eine Zahl ab 0 sein");
  }
  return menge;
}

try {
  console.log(setzeLagerbestand(5));
  console.log(setzeLagerbestand(-1)); // löst den Fehler aus
  console.log("Das wird nicht mehr ausgeführt");
} catch (fehler) {
  console.log("Gefangen:", fehler.message);
}`],
        ['table', {
          head: ['Ansatz', 'Wann sinnvoll?'],
          rows: [
            ['Bedingung (`if`)', 'Der Sonderfall ist erwartbar und hat eine klare Antwort (z. B. leere Liste → „Keine Bücher“).'],
            ['`throw`', 'Die Eingabe ist ungültig, und die aufrufende Stelle soll entscheiden, was passiert.'],
            ['`try…catch`', 'Der Fehler kommt von außen oder ist nicht vorhersehbar (kaputtes JSON, Netzwerk).'],
            ['`finally`', 'Aufräumarbeiten, die in jedem Fall nötig sind.'],
          ],
        }],
        ['warning', 'Fange Fehler nicht „einfach so“ ab, nur damit die rote Meldung verschwindet. Ein leerer `catch`-Block versteckt Probleme. Gib mindestens eine Meldung aus oder behandle den Fehler sinnvoll. Und wirf immer `new Error("…")` statt nur Text (`throw "Fehler"`), denn ein Error-Objekt enthält auch den Aufrufweg (*stack*) zur Fehlerquelle.'],
      ],
    },
    {
      title: 'Zusammenfassung und Ausblick',
      blocks: [
        ['text', 'Herzlichen Glückwunsch, du hast das letzte Modul erreicht! Fehler gehören zum Programmieren dazu – jetzt kannst du ihnen systematisch begegnen.'],
        ['heading', 'Das hast du gelernt'],
        ['list', 'Es gibt **Syntaxfehler** (Code nicht lesbar), **Laufzeitfehler** (Absturz beim Ausführen) und **Logikfehler** (falsches Ergebnis ohne Meldung).\nTypische Meldungen: `SyntaxError`, `ReferenceError` (Name unbekannt), `TypeError` (falscher Typ) und `RangeError` (Zahl außerhalb des Bereichs).\n`console.log()`, `info()`, `warn()`, `error()` und `table()` machen sichtbar, was dein Programm tut.\nDie **Entwicklerwerkzeuge** (F12) bieten Konsole, Breakpoints, Watch-Ausdrücke und schrittweise Ausführung.\nMit **Bedingungen** beugst du Fehlern vor; mit **`try…catch…finally`** fängst du sie ab; mit **`throw new Error(…)`** meldest du ungültige Eingaben.'],
        ['heading', 'Unser Buchladen-Projekt'],
        ['text', 'Der Bücherwurm ist jetzt auch gegen Fehleingaben gewappnet. Diese Funktion prüft eine Bestellmenge: Ungültige Werte lösen einen Fehler aus, und ein Aufrufer wandelt ihn mit `try…catch` in eine freundliche Meldung um.'],
        ['example', `function pruefeMenge(menge) {
  if (typeof menge !== "number" || menge < 1) {
    throw new Error("Menge muss eine Zahl ab 1 sein");
  }
  return menge;
}

function bestellen(menge) {
  try {
    return "Bestellt: " + pruefeMenge(menge) + " Buch/Bücher";
  } catch (fehler) {
    return "Fehler: " + fehler.message;
  }
}

console.log(bestellen(2));
console.log(bestellen(0));
console.log(bestellen("viele"));`],
        ['text', 'Damit schließt du die Einheiten des Kurses ab: Du kennst Variablen, Bedingungen, Schleifen, Funktionen, Objekte, das DOM, Events, asynchrones JavaScript, fetch, JSON, Bibliotheken und Debugging. Mach noch den Test – und dann baue deinen Buchladen weiter aus. Der MDN-Link oben führt dich zu vertiefenden Artikeln. Viel Erfolg!'],
      ],
    },
  ],

  questions: [
    {
      type: 'single',
      prompt: 'Dein Programm läuft ohne jede Fehlermeldung, aber der Gesamtpreis für 3 Bücher à 10 € ist 13 € statt 30 €. Um welche Fehlerart handelt es sich am wahrscheinlichsten?',
      options: [
        ['Syntaxfehler', false],
        ['Logikfehler', true],
        ['ReferenceError', false],
        ['RangeError', false],
      ],
      explanation: 'Ein Logikfehler liegt vor, wenn der Code fehlerfrei läuft, aber etwas Falsches berechnet (hier vermutlich `+` statt `*`). Syntax- und Laufzeitfehler (z. B. `ReferenceError`, `RangeError`) erzeugen dagegen eine Fehlermeldung.',
      hint: 'Es gibt keine Fehlermeldung – der Code tut nur nicht das, was gemeint war.',
    },
    {
      type: 'single',
      prompt: 'Welcher Fehler wird ausgelöst, wenn du `console.log(gibtEsNicht);` ausführst, ohne dass es eine Variable `gibtEsNicht` gibt?',
      options: [
        ['SyntaxError', false],
        ['TypeError', false],
        ['ReferenceError', true],
        ['RangeError', false],
      ],
      explanation: 'Ein `ReferenceError` entsteht, wenn du einen Namen benutzt, der nicht existiert (Tippfehler, falsche Groß-/Kleinschreibung, nicht deklarierte Variable). Syntaktisch ist die Zeile in Ordnung.',
    },
    {
      type: 'single',
      prompt: 'Was gibt `try { null.x; } catch (e) { console.log(e.name); } finally { console.log("fertig"); }` aus?',
      options: [
        ['`TypeError` und danach `fertig`', true],
        ['`ReferenceError` und danach `fertig`', false],
        ['Nur `TypeError`', false],
        ['Nur `fertig`', false],
      ],
      explanation: 'Der Zugriff auf eine Eigenschaft von `null` ist ein `TypeError`. Der `catch`-Block gibt den Namen aus, und der `finally`-Block läuft danach in jedem Fall.',
    },
    {
      type: 'multiple',
      prompt: 'Welche Aussagen über `try…catch…finally` und `throw` sind richtig? (Mehrere Antworten möglich)',
      options: [
        ['Der `finally`-Block läuft sowohl mit als auch ohne aufgetretenen Fehler.', true],
        ['Mit `throw new Error("…")` löst du selbst einen Fehler aus.', true],
        ['Der `catch`-Block läuft immer, auch wenn kein Fehler auftrat.', false],
        ['Ein `try`-Block fängt Syntaxfehler im ganzen Skript ab.', false],
      ],
      explanation: '`finally` läuft immer; `throw` löst einen Fehler aus. `catch` läuft nur, wenn im `try`-Block ein Fehler auftrat. Syntaxfehler verhindern, dass das Skript überhaupt startet – ein `try` kann sie nicht abfangen.',
    },
    {
      type: 'multiple',
      prompt: 'Welche dieser Aktionen lösen einen **TypeError** aus? (Mehrere Antworten möglich)',
      options: [
        ['`const preis = 1; preis = 2;`', true],
        ['`const titel = undefined; titel.length;`', true],
        ['`const name = "Momo"; name();`', true],
        ['`console.log(unbekannteVariable);`', false],
        ['`JSON.parse("{kaputt");`', false],
      ],
      explanation: 'Eine `const`-Variable neu zuweisen, eine Eigenschaft von `undefined` lesen und einen Text wie eine Funktion aufrufen sind alles `TypeError`. Eine unbekannte Variable ergibt einen `ReferenceError`, ungültiges JSON einen `SyntaxError`.',
    },
    {
      type: 'open',
      prompt: 'Welche Taste öffnet in den meisten Browsern die Entwicklerwerkzeuge? Gib nur die Taste an.',
      accepted: [['regex', '^f\\s?12$']],
      sample: 'F12',
      explanation: 'Mit **F12** öffnest du die Entwicklerwerkzeuge mit Konsole, Quelltext-Debugger und weiteren Bereichen. Alternativ geht auch Strg + Umschalt + I.',
      hint: 'Es ist eine Funktionstaste oben auf der Tastatur.',
    },
    {
      type: 'open',
      prompt: 'Mit welchem Schlüsselwort löst du in JavaScript selbst einen Fehler aus? Gib nur das Schlüsselwort an.',
      accepted: [['regex', '^throw$']],
      sample: 'throw',
      explanation: '`throw` („werfen“) löst einen Fehler aus und bricht die aktuelle Funktion ab. Üblich ist `throw new Error("Meldung")`.',
      hint: 'Das englische Wort für „werfen“.',
    },
    {
      type: 'code',
      prompt: '**Bug finden und beheben:** Die Funktion `durchschnittspreis(preise)` soll den Durchschnitt aller Preise im Array berechnen, liefert aber `NaN`. Finde den Fehler in der Schleife und behebe ihn. Bei einer leeren Liste soll `0` zurückgegeben werden.',
      starter: 'function durchschnittspreis(preise) {\n  // Dein Code hier: Der Fehler steckt in der Schleife\n  let summe = 0;\n  for (let i = 0; i <= preise.length; i++) {\n    summe += preise[i];\n  }\n  return summe / preise.length;\n}',
      solution: 'function durchschnittspreis(preise) {\n  if (preise.length === 0) {\n    return 0;\n  }\n  let summe = 0;\n  for (let i = 0; i < preise.length; i++) {\n    summe += preise[i];\n  }\n  return summe / preise.length;\n}',
      tests: [
        { description: 'Durchschnitt von drei Preisen', call: 'durchschnittspreis([10, 20, 30])', expected: 20 },
        { description: 'Ein einzelner Preis', call: 'durchschnittspreis([9.5])', expected: 9.5 },
        { description: 'Zwei Preise', call: 'durchschnittspreis([12, 8])', expected: 10 },
        { description: 'Leere Liste ergibt 0', call: 'durchschnittspreis([])', expected: 0 },
      ],
      explanation: 'Die Bedingung `i <= preise.length` läuft einen Schritt zu weit: `preise[preise.length]` ist `undefined`, und `summe += undefined` ergibt `NaN`. Richtig ist `i < preise.length`. Für die leere Liste fängst du vorher mit `if (preise.length === 0)` ab, damit nicht durch 0 geteilt wird.',
      hint: 'Ein Array mit 3 Einträgen hat die Indizes 0, 1 und 2 – nicht 3.',
    },
    {
      type: 'code',
      prompt: '**Fehler auslösen und abfangen:** Ergänze `pruefeMenge(menge)`: Ist `menge` keine Zahl oder kleiner als 1, wirf per `throw` einen `Error` mit der Meldung `"Menge muss eine Zahl ab 1 sein"`, sonst gib `menge` zurück. Ergänze dann `sichereMenge(menge)`: Sie ruft `pruefeMenge` in einem `try…catch` auf und gibt bei Erfolg `"OK: "` plus die Menge zurück, bei einem Fehler `"Fehler: "` plus die Fehlermeldung.',
      starter: 'function pruefeMenge(menge) {\n  // Dein Code hier\n  return menge;\n}\n\nfunction sichereMenge(menge) {\n  // Dein Code hier\n  return "OK: " + pruefeMenge(menge);\n}',
      solution: 'function pruefeMenge(menge) {\n  if (typeof menge !== "number" || menge < 1) {\n    throw new Error("Menge muss eine Zahl ab 1 sein");\n  }\n  return menge;\n}\n\nfunction sichereMenge(menge) {\n  try {\n    return "OK: " + pruefeMenge(menge);\n  } catch (fehler) {\n    return "Fehler: " + fehler.message;\n  }\n}',
      tests: [
        { description: 'Gültige Menge wird als OK gemeldet', call: 'sichereMenge(3)', expected: 'OK: 3' },
        { description: 'Menge 0 ist ungültig', call: 'sichereMenge(0)', expected: 'Fehler: Menge muss eine Zahl ab 1 sein' },
        { description: 'Text statt Zahl ist ungültig', call: 'sichereMenge("drei")', expected: 'Fehler: Menge muss eine Zahl ab 1 sein' },
        { description: 'pruefeMenge wirft bei ungültiger Eingabe einen Error', call: '(() => { try { pruefeMenge(-5); return "kein Fehler"; } catch (e) { return e instanceof Error ? e.message : "kein Error"; } })()', expected: 'Menge muss eine Zahl ab 1 sein' },
      ],
      explanation: '`throw new Error("…")` bricht `pruefeMenge` bei ungültiger Eingabe ab. `sichereMenge` fängt den Fehler mit `try…catch` und wandelt `fehler.message` in einen Text um, den du anzeigen kannst – so stürzt das Programm nicht ab.',
      hint: 'Prüfe mit `typeof menge !== "number" || menge < 1`. Die Meldung eines gefangenen Fehlers steht in `fehler.message`.',
    },
  ],
};
