// Läuft in einem iframe mit sandbox="allow-scripts" (eigener, undurchsichtiger Origin).
// Stellt eine echte DOM-Umgebung für DOM- und Event-Beispiele bereit.
(function () {
  'use strict';

  const send = (msg) => parent.postMessage(msg, '*');

  // Zerlegt ein HTML-Fragment in Markup (-> Dokument) und Skripte (-> werden ausgeführt).
  function mount(html) {
    const doc = new DOMParser().parseFromString(html || '', 'text/html');
    const scripts = [...doc.querySelectorAll('script')].map((s) => s.textContent);
    doc.querySelectorAll('script').forEach((s) => s.remove());
    document.head.querySelectorAll('[data-lernkurs]').forEach((n) => n.remove());
    for (const style of doc.head.querySelectorAll('style, link[rel=stylesheet]')) {
      style.setAttribute('data-lernkurs', '');
      document.head.appendChild(document.importNode(style, true));
    }
    document.body.innerHTML = doc.body.innerHTML;
    return scripts.join('\n');
  }

  window.addEventListener('message', (event) => {
    if (event.source !== parent) return;
    const { type, html, code, tests } = event.data || {};
    if (type === 'run') {
      const inline = mount(html);
      window.Runner.run(`${inline}\n${code || ''}`, send);
    } else if (type === 'test') {
      window.Runner.test(code, tests, send, () => mount(html));
    }
  });

  send({ type: 'ready' });
})();
