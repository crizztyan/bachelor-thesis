import { h } from './dom.js';

export const STATUS = {
  passed: { icon: '✓', label: 'Bestanden' },
  in_progress: { icon: '●', label: 'In Arbeit' },
  open: { icon: '○', label: 'Noch offen' },
};

export const shortTitle = (title) => title.replace(/ – .*/, '');

export function progressBar(percent, label) {
  const fill = h('div', { class: 'bar-fill' });
  fill.style.width = `${percent}%`; // CSSOM-Zugriff ist mit der CSP vereinbar (kein style-Attribut)
  return h('div', {
    class: 'bar', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100',
    'aria-valuenow': String(percent), 'aria-label': label,
  }, fill);
}
