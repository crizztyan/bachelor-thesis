// Minimaler Markdown-Renderer (Teilmenge) für die Lerninhalte aus der Datenbank.
// Unterstützt: ##/### Überschriften, Absätze, Listen (- / 1.), > Hinweise, ``` Codeblöcke,
// `Code`, **fett**, *kursiv*, [Link](https://...). Alles andere wird HTML-escaped.
// Codeblöcke mit der Sprache "js" sind ausführbar, alle anderen sind nur zur Ansicht.
const Markdown = (() => {
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ESC[c]);

  function inline(text) {
    const codes = [];
    let s = String(text).replace(/`([^`]+)`/g, (m, c) => {
      codes.push(c);
      return `\u0000${codes.length - 1}\u0000`;
    });
    s = esc(s);
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*\w])\*([^*\s][^*]*)\*(?!\*)/g, '$1<em>$2</em>');
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    return s.replace(/\u0000(\d+)\u0000/g, (m, i) => `<code>${esc(codes[Number(i)])}</code>`);
  }

  function codeBlock(lang, code) {
    const runnable = lang === 'js';
    const label = lang ? `<span class="code-lang">${esc(lang === 'js' ? 'JavaScript' : lang.toUpperCase())}</span>` : '';
    const controls = runnable
      ? '<div class="code-actions"><button type="button" class="btn btn-small" data-run-snippet>▶ Ausführen</button></div>' +
        '<pre class="output" data-output hidden aria-live="polite"></pre>'
      : '';
    return `<div class="codeblock">${label}<pre><code>${esc(code)}</code></pre>${controls}</div>`;
  }

  function render(src) {
    const lines = String(src).replace(/\r\n/g, '\n').split('\n');
    const out = [];
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) { i++; continue; }

      const fence = line.match(/^```(\w*)\s*$/);
      if (fence) {
        const buf = [];
        i++;
        while (i < lines.length && !/^```\s*$/.test(lines[i])) buf.push(lines[i++]);
        i++;
        out.push(codeBlock(fence[1], buf.join('\n')));
        continue;
      }

      const heading = line.match(/^(#{2,3})\s+(.*)$/);
      if (heading) {
        const level = heading[1].length + 1; // ## -> h3, ### -> h4 (h2 ist der Lektionstitel)
        out.push(`<h${level}>${inline(heading[2])}</h${level}>`);
        i++;
        continue;
      }

      if (/^>\s?/.test(line)) {
        const buf = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''));
        out.push(`<blockquote>${inline(buf.join(' '))}</blockquote>`);
        continue;
      }

      if (/^\|/.test(line)) {
        const cells = (row) => row.trim().replace(/^\||\|$/g, '').split('|').map((c) => inline(c.trim()));
        const rowsRaw = [];
        while (i < lines.length && /^\|/.test(lines[i])) rowsRaw.push(lines[i++]);
        const [head, , ...body] = rowsRaw;
        out.push(`<div class="table-wrap"><table><thead><tr>${cells(head).map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead>` +
          `<tbody>${body.map((r) => `<tr>${cells(r).map((c, n) => (n === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`)).join('')}</tr>`).join('')}</tbody></table></div>`);
        continue;
      }

      const ul = /^[-*]\s+/;
      const ol = /^\d+\.\s+/;
      if (ul.test(line) || ol.test(line)) {
        const ordered = ol.test(line);
        const re = ordered ? ol : ul;
        const items = [];
        while (i < lines.length && re.test(lines[i])) items.push(`<li>${inline(lines[i++].replace(re, ''))}</li>`);
        out.push(ordered ? `<ol>${items.join('')}</ol>` : `<ul>${items.join('')}</ul>`);
        continue;
      }

      const buf = [];
      while (i < lines.length && lines[i].trim() && !/^(```|#{2,3}\s|>|\||[-*]\s|\d+\.\s)/.test(lines[i])) buf.push(lines[i++]);
      out.push(`<p>${inline(buf.join(' '))}</p>`);
    }
    return out.join('\n');
  }

  return { render, inline, esc };
})();
