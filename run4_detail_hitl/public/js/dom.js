// Kleine Hilfsfunktionen zum sicheren Aufbau von DOM-Knoten (kein innerHTML mit Inhalten aus der DB).

export function h(tag, attrs, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs || {})) {
    if (value === false || value == null) continue;
    if (key === 'class') el.className = value;
    else if (key === 'text') el.textContent = value;
    else if (key.startsWith('on') && typeof value === 'function') el.addEventListener(key.slice(2), value);
    else if (value === true) el.setAttribute(key, '');
    else el.setAttribute(key, value);
  }
  append(el, children);
  return el;
}

export function append(el, children) {
  for (const child of children.flat(Infinity)) {
    if (child == null || child === false) continue;
    el.append(child.nodeType ? child : document.createTextNode(String(child)));
  }
  return el;
}

const INLINE = /(`[^`]+`)|(\*\*[^*]+?\*\*)|(\*[^*\s][^*]*?\*)|(\[[^\]]+\]\(https:\/\/[^)\s]+\))/g;

/** Wandelt das einfache Inline-Markup (`code`, **fett**, *kursiv*, [Text](https://…)) in DOM-Knoten um. */
export function inline(text) {
  const frag = document.createDocumentFragment();
  let last = 0;
  for (const m of String(text).matchAll(INLINE)) {
    if (m.index > last) frag.append(text.slice(last, m.index));
    const [token] = m;
    if (m[1]) frag.append(h('code', { text: token.slice(1, -1) }));
    else if (m[2]) frag.append(h('strong', {}, inline(token.slice(2, -2))));
    else if (m[3]) frag.append(h('em', {}, inline(token.slice(1, -1))));
    else {
      const [, label, url] = /^\[([^\]]+)\]\((.+)\)$/.exec(token);
      frag.append(h('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, inline(label),
        h('span', { class: 'visually-hidden', text: ' (öffnet in neuem Tab)' })));
    }
    last = m.index + token.length;
  }
  if (last < text.length) frag.append(text.slice(last));
  return frag;
}

export const clear = (el) => { el.replaceChildren(); return el; };

export function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso.replace(' ', 'T') + 'Z');
  return d.toLocaleString('de-DE', { dateStyle: 'medium', timeStyle: 'short' });
}
