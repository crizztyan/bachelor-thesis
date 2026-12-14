# Code von anderen nutzen: Bibliotheken und Frameworks

**Rückblick:** Du hast den Lern-Tracker bisher komplett selbst geschrieben, nur mit dem, was JavaScript und der Browser von Haus aus mitbringen. Das nennt man **„Vanilla JavaScript“** (also „pures“ JavaScript ohne Zusätze). In der Praxis schreibt aber fast niemand alles selbst. In dieser Einheit lernst du, welche Hilfen es gibt und wie du entscheidest, ob du sie brauchst.

## Was ist Drittanbieter-Code?

**Drittanbieter-Code** (*third-party code*) ist Programmcode, den **jemand anderes** geschrieben hat und den du in deinem eigenen Projekt verwendest. Du musst nicht jedes Problem von Grund auf lösen, sondern greifst auf fertige, erprobte Lösungen zurück.

Ein Beispiel: Du möchtest im Tracker den Fortschritt als Kreisdiagramm zeigen. Ein Diagramm selbst zu zeichnen (Winkel berechnen, Beschriftungen, Animationen …) wäre aufwendig. Die Bibliothek *Chart.js* erledigt das für dich:

```javascript
new Chart(document.getElementById('fortschritt'), {
  type: 'doughnut',
  data: {
    labels: ['Erledigt', 'Offen'],
    datasets: [{ data: [3, 2] }],
  },
});
```

**So liest du den Code:** Du übergibst der Bibliothek das Element, in das gezeichnet werden soll, die Art des Diagramms und die Daten. Den Rest übernimmt sie. Dieser Code funktioniert natürlich nur, wenn die Bibliothek zuvor mit einem `<script>`-Element in die Seite eingebunden wurde.

## Warum nutzt man fremden Code?

- **Effizienz und Produktivität:** Sehr viel Funktionalität ist bereits geschrieben. Das spart enorm viel Zeit. Gute Bibliotheken sind außerdem sauber in Module gegliedert.
- **Kompatibilität:** Seriöse Bibliotheken sind bereits für verschiedene Browser und Geräte optimiert und getestet. Manche können sogar für verschiedene Plattformen (z. B. Android und iOS) „übersetzen“.
- **Unterstützung und Ökosystem:** Beliebte Projekte haben große Communities, Anleitungen, Foren und viele Erweiterungen (Plug-ins).

## Bibliothek oder Framework?

Beide Begriffe werden oft vermischt, haben aber einen klaren Unterschied:

- Eine **Bibliothek** (*library*) löst **ein bestimmtes Problem**. Du rufst sie bei Bedarf auf, wie ein Werkzeug aus dem Werkzeugkasten. Beispiele: *Chart.js* (Diagramme), *three.js* (3D-Grafik). Sie ist in der Regel **nicht festgelegt**, wie du dein Programm aufbaust.
- Ein **Framework** ist ein **umfassendes Grundgerüst** für ganze Anwendungen, aus mehreren Bausteinen bestehend. Es gibt vor, wie dein Code aufgebaut und organisiert sein soll, und **ruft deinen Code auf**, nicht umgekehrt. Beispiele: *React*, *Angular*, *Vue*. (Streng genommen gilt React als Bibliothek, wird aber im Alltag meist wie ein Framework verwendet.)

Ein Vergleich: Eine Bibliothek ist wie ein **Werkzeug**, das du für eine bestimmte Arbeit zur Hand nimmst. Ein Framework ist wie ein **Bausatz für ein Fertighaus**: Es erleichtert das Bauen sehr, aber du richtest dich nach seinem Bauplan.

## Typische Fehler

> **Bibliothek und Framework gleichsetzen:** Sie unterscheiden sich darin, wer die Kontrolle hat. Bei einer Bibliothek bestimmst du den Ablauf, bei einem Framework das Framework.

> **Fremden Code blind einbinden:** Binde nur Code aus vertrauenswürdigen Quellen ein. Ein fremdes Skript darf auf deine Seite zugreifen, ein schadhaftes kann Daten stehlen.

> **Pures JavaScript für „veraltet“ halten:** Vanilla JavaScript ist die Grundlage von allem. Wer es versteht, lernt jedes Framework deutlich leichter. Genau das hast du in diesem Kurs getan.

## Begriffe in Kürze

- **Vanilla JavaScript** – JavaScript ohne Bibliotheken und Frameworks.
- **Drittanbieter-Code** – von anderen geschriebener Code, den du verwendest.
- **Bibliothek** – Werkzeug für ein bestimmtes Problem; du rufst sie auf.
- **Framework** – Grundgerüst für ganze Anwendungen; es gibt die Struktur vor.
- **Ökosystem** – Community, Erweiterungen und Anleitungen rund um ein Projekt.
