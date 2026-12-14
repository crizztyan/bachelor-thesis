module.exports = {
  code: '6.14',
  title: 'Bibliotheken und Frameworks',
  summary: 'Wann nutzt man Code von anderen? Drittanbieter-Code, Bibliothek und Framework im Vergleich sowie Kriterien für die Auswahl.',
  outcomes: [
    'Verstehen, was Drittanbieter-Code ist und warum Entwickler ihn nutzen.',
    'Den Unterschied zwischen Bibliotheken und Frameworks erklären.',
    'Gründe für und gegen den Einsatz von Frameworks nennen.',
    'Kriterien kennen, nach denen man eine Bibliothek oder ein Framework auswählt.',
  ],
  questions: [
    {
      q: 'Was ist „Drittanbieter-Code“ (Third-Party-Code)?',
      explanation: 'Drittanbieter-Code ist Code, den jemand anderes geschrieben hat und den du in deinem Projekt verwendest, damit du nicht alles selbst schreiben musst.',
      answers: [['Von anderen geschriebener Code, den man im eigenen Projekt nutzt.', true], ['Code, der nur auf dem Server läuft.', false], ['Code mit besonders vielen Kommentaren.', false], ['Der Code der Browser-Entwicklerwerkzeuge.', false]],
    },
    {
      q: 'Worin besteht der Hauptunterschied zwischen Bibliothek und Framework?',
      explanation: 'Eine Bibliothek ist ein Werkzeug für ein bestimmtes Problem, das du aufrufst. Ein Framework gibt dagegen die Struktur der ganzen Anwendung vor und steuert den Ablauf.',
      answers: [['Ein Framework gibt Struktur und Ablauf einer Anwendung vor, eine Bibliothek löst ein bestimmtes Problem und wird von dir aufgerufen.', true], ['Bibliotheken sind kostenpflichtig, Frameworks nicht.', false], ['Frameworks laufen nur auf Servern.', false], ['Es gibt keinen Unterschied.', false]],
    },
    {
      q: 'Welches ist ein typischer Vorteil beim Einsatz bekannter Frameworks?',
      explanation: 'Bekannte Frameworks bieten viel fertige Funktionalität, sind getestet und haben große Communities mit Unterstützung und Erweiterungen.',
      answers: [['Viel fertige Funktionalität und eine große Community mit Unterstützung.', true], ['Der Code wird automatisch fehlerfrei.', false], ['Man muss kein JavaScript mehr verstehen.', false], ['Die Seite lädt immer schneller.', false]],
    },
    {
      q: 'Warum kann ein Framework für ein sehr kleines Projekt die falsche Wahl sein?',
      explanation: 'Für kleine Projekte ist ein Framework oft Overkill: Es erhöht die Datenmenge beim ersten Laden und bringt zusätzlichen Lernaufwand, ohne dass sich der Vorteil lohnt.',
      answers: [['Es kann Overkill sein: mehr Code und Lernaufwand als nötig.', true], ['Frameworks funktionieren nicht mit kleinen Dateien.', false], ['Kleine Projekte dürfen keine Bibliotheken nutzen.', false], ['Weil Frameworks keine Texte anzeigen können.', false]],
    },
    {
      q: 'Welches Kriterium spricht **gegen** die Wahl einer Bibliothek?',
      explanation: 'Ein Projekt, das seit über einem Jahr nicht aktualisiert wurde oder kaum Nutzer hat, ist ein Risiko, denn Fehler und Sicherheitslücken werden nicht mehr behoben.',
      answers: [['Sie wird seit über einem Jahr nicht mehr gepflegt.', true], ['Sie hat eine aktive Community.', false], ['Sie löst genau mein Problem.', false], ['Sie wird von vielen Unternehmen eingesetzt.', false]],
    },
    {
      q: 'Wie wird ein Framework meist im Vergleich zu einer Bibliothek beschrieben?',
      explanation: 'Ein Framework ist meist „opinionated“: Es erzwingt einen bestimmten Programmierstil und Ablauf. Bibliotheken sind in der Regel unabhängig davon, wie du dein Projekt aufbaust.',
      answers: [['Es erzwingt einen bestimmten Programmierstil und Kontrollfluss.', true], ['Es ist immer kleiner als eine Bibliothek.', false], ['Es lässt sich nicht erweitern.', false], ['Es besteht nur aus einer einzigen Funktion.', false]],
    },
  ],
  exercises: [],
};
