# Frameworks bewerten: Wann lohnen sie sich?

**Rückblick:** Du kennst den Unterschied zwischen Bibliothek und Framework und weißt, warum man fremden Code nutzt. Heißt das, du solltest für jedes Projekt ein Framework einsetzen? Nein. Gute Entwicklerinnen und Entwickler wägen ab. Hier lernst du die wichtigsten Kriterien.

## Warum Frameworks verbreitet sind

- Sie bieten **viel Funktionalität** und sparen damit Zeit.
- Viele Unternehmen setzen **bekannte Frameworks** wie React oder Angular ein. Entsprechend häufig werden Kenntnisse in Stellenanzeigen verlangt.
- Sie sorgen für **einheitliche Strukturen**, besonders in großen Teams und bei langlebigen Projekten.

## Warum ein Framework nicht immer die richtige Wahl ist

- **Zu groß für kleine Projekte:** Für ein paar Dutzend Zeilen Code ist ein Framework „Overkill“. Der Lern-Tracker aus diesem Kurs braucht ungefähr hundert Zeilen. Mit Vanilla JavaScript ist er schneller fertig als allein die Einrichtung eines Frameworks.
- **Leistung beim Start:** Frameworks bringen oft viel JavaScript mit, das beim ersten Laden zuerst heruntergeladen werden muss. Das kann die Seite verlangsamen.
- **Eigene Regeln und Lernaufwand:** Jedes Framework hat seine eigene Syntax und Konventionen, die du zusätzlich lernen musst.
- **Passt nicht zu bestehendem Code:** Ein vorhandenes Projekt lässt sich nicht immer einfach auf ein Framework umstellen.
- **Pflegeaufwand:** Frameworks entwickeln sich weiter. Du musst Updates einspielen und mit Änderungen zurechtkommen.
- **Barrierefreiheit:** Manche Architekturen, etwa clientseitiges Routing in Single-Page-Apps (Einheit 6.12), können Menschen mit Hilfstechnologien ausschließen, wenn man nicht sorgfältig arbeitet.

## Wie wählt man gut aus?

Eine gute Bibliothek oder ein gutes Framework sollte:

1. **Dein Problem lösen** und dabei Vorteile bringen, die die Nachteile deutlich überwiegen.
2. **Gut unterstützt** sein und eine freundliche, aktive Community haben.
3. **Aktiv gepflegt** werden. Meide Projekte, die seit über einem Jahr nicht aktualisiert wurden oder die niemand nutzt.

## Eine Entscheidungshilfe für den Lern-Tracker

Wende die Fragen auf den Tracker an:

| Frage | Antwort beim Lern-Tracker |
|---|---|
| Wie groß ist das Projekt? | Klein, rund hundert Zeilen. |
| Gibt es ein Team, das einheitlichen Code braucht? | Nein, du arbeitest allein. |
| Gibt es Funktionen, die schwer selbst zu bauen wären? | Nein, mit Vanilla JavaScript machbar. |
| Wäre ein Diagramm sinnvoll? | Eventuell: dafür wäre eine **Bibliothek** wie Chart.js eine gute Wahl, nicht gleich ein Framework. |

**Ergebnis:** Für den Tracker wäre ein Framework übertrieben. Wächst er später zu einer großen Anwendung mit vielen Ansichten, mehreren Entwicklern und komplexem Zustand, kann sich die Entscheidung ändern.

> Merke: Die Frage lautet nie „Welches Framework ist das beste?“, sondern „Brauche ich überhaupt eines, und wenn ja, welches passt zu meinem Projekt?“

## Typische Fehler

> **Framework aus Gewohnheit:** „Das macht man heute so“ ist kein Grund. Begründe die Entscheidung mit den Anforderungen des Projekts.

> **Auf ein totes Projekt setzen:** Ein Framework ohne aktive Pflege wird zum Sicherheits- und Wartungsrisiko.

> **Grundlagen überspringen:** Wer JavaScript nicht versteht, versteht auch ein Framework nur oberflächlich. Fehler sind dann kaum zu finden.

## Begriffe in Kürze

- **Overkill** – eine Lösung, die für das Problem zu groß ist.
- **Community** – Menschen, die ein Projekt nutzen, pflegen und unterstützen.
- **Wartung (Maintenance)** – laufende Pflege und Aktualisierung von Software.
- **Abhängigkeit (Dependency)** – ein Stück fremder Code, auf das dein Projekt angewiesen ist.

## Ausblick

Zum Abschluss der Einheit 6 geht es um etwas, das jeder Programmierer täglich macht: **Fehler finden und beheben**. Dort setzt du auch den fertigen Lern-Tracker zusammen.
