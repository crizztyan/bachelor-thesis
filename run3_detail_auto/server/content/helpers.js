// Hilfsfunktion fuer mehrzeiligen Code in Quiz-Dateien: L('zeile 1', 'zeile 2') -> "zeile 1\nzeile 2"
export const L = (...lines) => lines.join('\n');
