import { h } from './dom.js';

const KEYWORDS = 'const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|default|new|this|class|extends|try|catch|finally|throw|async|await|of|in|typeof|instanceof|null|undefined|true|false|delete|void';
const TOKEN = new RegExp(
  [
    '(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)',
    '(`(?:\\\\[\\s\\S]|[^`\\\\])*`|\'(?:\\\\.|[^\'\\\\\\n])*\'|"(?:\\\\.|[^"\\\\\\n])*")',
    '(\\b\\d+(?:\\.\\d+)?\\b)',
    `(\\b(?:${KEYWORDS})\\b)`,
  ].join('|'),
  'g',
);
const CLASSES = ['tok-comment', 'tok-string', 'tok-number', 'tok-keyword'];

// Sehr einfache Syntaxhervorhebung für JavaScript (nur Darstellung, kein Parser).
export function highlightJs(code) {
  const frag = document.createDocumentFragment();
  let last = 0;
  for (const m of code.matchAll(TOKEN)) {
    if (m.index > last) frag.append(code.slice(last, m.index));
    const type = CLASSES[m.slice(1).findIndex((g) => g !== undefined)];
    frag.append(h('span', { class: type }, m[0]));
    last = m.index + m[0].length;
  }
  if (last < code.length) frag.append(code.slice(last));
  return frag;
}
