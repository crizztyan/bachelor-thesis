import grundlagen from './01-grundlagen.js';
import funktionen from './02-funktionen.js';
import daten from './03-daten.js';
import fortgeschritten from './04-fortgeschritten.js';
import browserDom from './05-browser-dom.js';

// Ausgangsdaten: Sie werden nur zum Befüllen der Datenbank gelesen (npm run seed).
// Zur Laufzeit liest die Anwendung ausschließlich aus der Datenbank.
export const modules = [grundlagen, funktionen, daten, fortgeschritten, browserDom];
