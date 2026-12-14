import { h } from './dom.js';
import { highlightJs } from './highlight.js';
import { createRunnableBlock } from './codeblock.js';

// Kleiner, sicherer Markdown-Dialekt für Lerninhalte (baut DOM-Knoten, kein innerHTML):
//   ### Überschrift, Absätze, - / 1. Listen, | Tabellen |, **fett**, *kursiv*, `code`, [Text](https://…)
//   ```js / ```html / ```css   statischer Code
//   ```js run / ```html run    ausführbares, editierbares Beispiel  (Zusatz "error": Fehler ist beabsichtigt)
//   :::tip Titel  …  :::       Hinweisbox (tip | info | warn)

const INLINE = /(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*\s](?:[^*]*[^*\s])?\*)|(\[[^\]]+\]\(https?:\/\/[^)\s]+\))/g;

export function inline(text) {
  const frag = document.createDocumentFragment();
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) frag.append(text.slice(last, m.index));
    const [token] = m;
    if (m[1]) frag.append(h('code', null, token.slice(1, -1)));
    else if (m[2]) frag.append(h('strong', null, inline(token.slice(2, -2))));
    else if (m[3]) frag.append(h('em', null, inline(token.slice(1, -1))));
    else {
      const [, label, url] = token.match(/^\[([^\]]+)\]\((.+)\)$/);
      frag.append(h('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, label,
        h('span', { class: 'visually-hidden' }, ' (öffnet in neuem Tab)')));
    }
    last = m.index + token.length;
  }
  if (last < text.length) frag.append(text.slice(last));
  return frag;
}

function codeBlock(lang, flags, code) {
  if (flags.includes('run') && (lang === 'js' || lang === 'html')) {
    return createRunnableBlock({ lang, code, expectError: flags.includes('error') });
  }
  const pre = h('pre', { tabindex: '0' }, h('code', null, lang === 'js' ? highlightJs(code) : code));
  return h('figure', { class: 'code-block' }, h('figcaption', null, lang === 'js' ? 'JavaScript' : lang.toUpperCase()), pre);
}

const isTableSep = (line) => /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/.test(line || '');
const splitRow = (line) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
const isBlockStart = (line) => /^(```|:::|###|\s*[-*]\s|\s*\d+\.\s|>\s?|\|)/.test(line);

export function renderMarkdown(source) {
  const root = document.createDocumentFragment();
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    const fence = line.match(/^```(\w*)\s*(.*)$/);
    if (fence) {
      const body = [];
      i++;
      while (i < lines.length && !/^```\s*$/.test(lines[i])) body.push(lines[i++]);
      i++;
      root.append(codeBlock(fence[1] || 'text', fence[2].split(/\s+/), body.join('\n')));
      continue;
    }

    const callout = line.match(/^:::(tip|info|warn)\s*(.*)$/);
    if (callout) {
      const body = [];
      i++;
      while (i < lines.length && !/^:::\s*$/.test(lines[i])) body.push(lines[i++]);
      i++;
      const label = { tip: 'Tipp', info: 'Info', warn: 'Achtung' }[callout[1]];
      root.append(h('aside', { class: `callout callout-${callout[1]}` },
        h('p', { class: 'callout-title' }, callout[2] || label),
        renderMarkdown(body.join('\n'))));
      continue;
    }

    const heading = line.match(/^(#{3,4})\s+(.*)$/);
    if (heading) {
      root.append(h(heading[1].length === 3 ? 'h3' : 'h4', null, inline(heading[2])));
      i++;
      continue;
    }

    if (line.startsWith('|') && isTableSep(lines[i + 1])) {
      const head = splitRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) rows.push(splitRow(lines[i++]));
      root.append(h('div', { class: 'table-wrap', role: 'region', 'aria-label': 'Tabelle', tabindex: '0' },
        h('table', null,
          h('thead', null, h('tr', null, head.map((c) => h('th', { scope: 'col' }, inline(c))))),
          h('tbody', null, rows.map((r) => h('tr', null, r.map((c) => h('td', null, inline(c)))))))));
      continue;
    }

    const listMatch = line.match(/^\s*([-*]|\d+\.)\s+(.*)$/);
    if (listMatch) {
      const ordered = /\d/.test(listMatch[1]);
      const items = [];
      while (i < lines.length) {
        const m = lines[i].match(/^\s*([-*]|\d+\.)\s+(.*)$/);
        if (m && /\d/.test(m[1]) === ordered) {
          items.push(m[2]);
          i++;
        } else if (items.length && /^\s{2,}\S/.test(lines[i])) {
          items[items.length - 1] += ` ${lines[i].trim()}`;
          i++;
        } else break;
      }
      root.append(h(ordered ? 'ol' : 'ul', null, items.map((t) => h('li', null, inline(t)))));
      continue;
    }

    if (line.startsWith('>')) {
      const body = [];
      while (i < lines.length && lines[i].startsWith('>')) body.push(lines[i++].replace(/^>\s?/, ''));
      root.append(h('blockquote', null, renderMarkdown(body.join('\n'))));
      continue;
    }

    const para = [line.trim()];
    i++;
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) para.push(lines[i++].trim());
    root.append(h('p', null, inline(para.join(' '))));
  }
  return root;
}
