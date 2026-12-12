export default {
  slug: 'browser-dom',
  title: 'Browser und DOM',
  description: 'JavaScript im Browser: Webseiten per DOM verändern und auf Benutzeraktionen reagieren.',
  lessons: [
    {
      slug: 'dom',
      title: 'Das DOM',
      summary: 'Elemente finden, verändern, erzeugen und entfernen.',
      blocks: [
        ['heading', 'Was ist das DOM?'],
        [
          'text',
          'Der Browser verwandelt eine HTML-Seite in einen Baum aus Objekten, das **Document Object Model (DOM)**. Mit JavaScript kannst du diesen Baum lesen und verändern. Die Seite aktualisiert sich dann sofort. Der Einstiegspunkt ist das globale Objekt `document`.',
        ],
        ['heading', 'Elemente auswählen'],
        [
          'code',
          `const titel = document.querySelector('h1');          // erstes passendes Element oder null
const eintraege = document.querySelectorAll('.eintrag'); // NodeList aller passenden Elemente
const box = document.getElementById('box');           // Element mit der id "box"`,
        ],
        ['text', '`querySelector` und `querySelectorAll` akzeptieren beliebige **CSS-Selektoren**. `querySelectorAll` liefert eine leere Liste, wenn nichts passt.'],
        ['heading', 'Inhalte und Attribute ändern'],
        [
          'code',
          `titel.textContent = 'Neuer Titel';        // reiner Text
box.classList.add('aktiv');               // CSS-Klasse hinzufügen
box.classList.remove('aktiv');
box.classList.toggle('versteckt');        // an/aus schalten
box.setAttribute('title', 'Hinweis');
box.style.backgroundColor = 'gold';`,
        ],
        [
          'warning',
          'Setze Texte von Benutzern niemals mit `innerHTML` ein! Darüber lässt sich fremder HTML- und Script-Code einschleusen (**Cross-Site-Scripting, XSS**). Verwende `textContent`.',
        ],
        ['heading', 'Elemente erzeugen und entfernen'],
        [
          'code',
          `const li = document.createElement('li');
li.textContent = 'Neuer Punkt';
document.querySelector('ul').append(li);  // am Ende anfügen

li.remove();                              // wieder entfernen`,
        ],
        ['note', 'Dein Script muss ausgeführt werden, nachdem die Elemente existieren. Platziere es am Ende des `<body>` oder verwende `<script defer>`.'],
      ],
      questions: [
        {
          type: 'single',
          prompt: 'Welche Methode liefert das erste Element, das zu einem CSS-Selektor passt?',
          options: ['document.getElement()', 'document.querySelector()', 'document.findAll()', 'document.select()'],
          correct: 1,
          explanation: '`document.querySelector(selektor)` gibt das erste passende Element oder `null` zurück.',
        },
        {
          type: 'single',
          prompt: 'Warum solltest du Benutzereingaben nicht mit `innerHTML` in die Seite einfügen?',
          options: [
            'Weil innerHTML sehr langsam ist',
            'Weil dadurch fremder HTML- und Script-Code eingeschleust werden kann (XSS)',
            'Weil innerHTML nur für Zahlen funktioniert',
            'Weil innerHTML veraltet ist und nicht mehr existiert',
          ],
          correct: 1,
          explanation: 'Mit `innerHTML` wird der Text als HTML interpretiert. Verwende `textContent`, das den Inhalt immer als reinen Text behandelt.',
        },
        {
          type: 'single',
          prompt: 'Was bewirkt dieser Code?',
          code: `const li = document.createElement('li');
li.textContent = 'Neu';
document.querySelector('ul').append(li);`,
          options: [
            'Er ersetzt den Inhalt der ersten Liste durch „Neu“',
            'Er fügt am Ende der ersten Liste einen neuen Eintrag „Neu“ hinzu',
            'Er fügt einen Eintrag in jede Liste der Seite ein',
            'Er löst einen Fehler aus, weil li nicht existiert',
          ],
          correct: 1,
          explanation: '`createElement` erzeugt ein neues Element, `textContent` setzt den Text, `append` hängt es an das Ende des ausgewählten `<ul>`.',
        },
        {
          type: 'single',
          prompt: 'Was liefert `document.querySelectorAll(\'.eintrag\')`, wenn kein Element passt?',
          options: ['null', 'undefined', 'Eine leere NodeList', 'Einen Fehler'],
          correct: 2,
          explanation: '`querySelectorAll` liefert immer eine Liste, bei keinem Treffer eine leere. `querySelector` dagegen gibt dann `null` zurück.',
        },
        {
          type: 'text',
          prompt: 'Welche Element-Eigenschaft bietet die Methoden add, remove und toggle für CSS-Klassen?',
          accepted: ['classList', '.classList'],
          explanation: 'Über `element.classList` verwaltest du die CSS-Klassen eines Elements.',
        },
      ],
    },

    {
      slug: 'events',
      title: 'Events',
      summary: 'Auf Klicks, Eingaben und andere Ereignisse reagieren.',
      blocks: [
        ['heading', 'Event-Listener'],
        [
          'text',
          'Ereignisse (Events) entstehen, wenn Nutzer etwas tun, etwa klicken, tippen oder ein Formular absenden. Mit `addEventListener` registrierst du eine Funktion, die dann aufgerufen wird.',
        ],
        [
          'code',
          `const knopf = document.querySelector('#knopf');

knopf.addEventListener('click', (event) => {
  console.log('Geklickt auf', event.target);
});`,
        ],
        [
          'text',
          'Häufige Events: `click`, `input`, `change`, `submit`, `keydown`, `mouseover`, `DOMContentLoaded`. Der Funktion wird ein **Event-Objekt** übergeben: `event.target` ist das Element, an dem das Ereignis entstand, `event.currentTarget` das Element, an dem der Listener hängt.',
        ],
        ['heading', 'Standardverhalten verhindern'],
        [
          'code',
          `const formular = document.querySelector('form');

formular.addEventListener('submit', (event) => {
  event.preventDefault();   // verhindert das Neuladen der Seite
  const eingabe = new FormData(formular).get('name');
  console.log(eingabe);
});`,
        ],
        ['heading', 'Bubbling und Event Delegation'],
        [
          'text',
          'Events „blubbern“ (bubbling) vom auslösenden Element nach oben durch alle Elternelemente. Das nutzt du bei der **Event Delegation**: Statt an jedes Kind einen Listener zu hängen, registrierst du einen einzigen am Elternelement. Das funktioniert auch für später hinzugefügte Kinder.',
        ],
        [
          'code',
          `document.querySelector('ul').addEventListener('click', (event) => {
  const eintrag = event.target.closest('li');
  if (eintrag) {
    eintrag.classList.toggle('erledigt');
  }
});`,
        ],
        ['heading', 'Listener entfernen'],
        [
          'text',
          'Zum Entfernen mit `removeEventListener` musst du **dieselbe Funktionsreferenz** übergeben, die du beim Hinzufügen verwendet hast. Eine neue, identisch aussehende Funktion funktioniert nicht. Soll ein Listener nur einmal laufen, nutze die Option `{ once: true }`.',
        ],
        [
          'code',
          `function beiKlick() {
  console.log('Klick');
}
knopf.addEventListener('click', beiKlick);
knopf.removeEventListener('click', beiKlick);

knopf.addEventListener('click', () => console.log('einmalig'), { once: true });`,
        ],
      ],
      questions: [
        {
          type: 'single',
          prompt: 'Was bewirkt `event.preventDefault()` bei einem `submit`-Event eines Formulars?',
          options: [
            'Es löscht das Formular',
            'Es verhindert das Standardverhalten, also das Absenden und Neuladen der Seite',
            'Es stoppt alle weiteren Event-Listener',
            'Es sendet das Formular doppelt ab',
          ],
          correct: 1,
          explanation: 'Mit `preventDefault()` unterdrückst du die Standardaktion des Browsers und kannst die Eingaben selbst per JavaScript verarbeiten.',
        },
        {
          type: 'single',
          prompt: 'Was ist Event Delegation?',
          options: [
            'Ein einzelner Listener am Elternelement behandelt Events seiner Kinder',
            'Das Weiterleiten eines Events an einen anderen Browser-Tab',
            'Das automatische Löschen von Listenern',
            'Das Auslösen eines Events per Code',
          ],
          correct: 0,
          explanation: 'Durch das Bubbling erreichen Events auch die Eltern. So brauchst du nur einen Listener, der auch für später hinzugefügte Kinder funktioniert.',
        },
        {
          type: 'single',
          prompt: 'Warum funktioniert dieser Code nicht wie erwartet?',
          code: `knopf.addEventListener('click', () => beiKlick());
knopf.removeEventListener('click', () => beiKlick());`,
          options: [
            'removeEventListener existiert nicht',
            'Es sind zwei verschiedene Funktionsobjekte, der Listener wird nicht entfernt',
            'Arrow-Funktionen dürfen nicht als Listener verwendet werden',
            'Das Event heißt nicht click',
          ],
          correct: 1,
          explanation: 'Beide Arrow-Funktionen sind getrennte Objekte. Zum Entfernen musst du die Referenz der ursprünglich registrierten Funktion übergeben.',
        },
        {
          type: 'single',
          prompt: 'Worauf verweist `event.currentTarget` in einem Listener?',
          options: [
            'Auf das Element, das den Klick ausgelöst hat',
            'Auf das Element, an dem der Listener registriert ist',
            'Auf das window-Objekt',
            'Auf das Elternelement des Listeners',
          ],
          correct: 1,
          explanation: '`event.target` ist das auslösende Element (z. B. ein Kind), `event.currentTarget` das Element, an dem `addEventListener` aufgerufen wurde.',
        },
        {
          type: 'multiple',
          prompt: 'Welche dieser Namen sind gültige DOM-Events?',
          options: ['click', 'keydown', 'submit', 'press'],
          correct: [0, 1, 2],
          explanation: '`click`, `keydown` und `submit` sind echte Events. „press“ gibt es nicht, die Tastenereignisse heißen `keydown` und `keyup`.',
        },
        {
          type: 'text',
          prompt: 'Wie heißt die Methode zum Registrieren eines Event-Listeners? (Nur der Name)',
          accepted: ['addEventListener', 'addEventListener()', '.addEventListener', '.addEventListener()'],
          explanation: 'Mit `element.addEventListener(typ, funktion)`.',
        },
      ],
    },
  ],
};
