import { DEFAULT_PORT } from './config.js';
import { openDatabase } from './db.js';
import { seedContent } from './seed.js';
import { createApp } from './app.js';

const db = openDatabase();
const count = await seedContent(db);
const app = createApp(db);

// Ist PORT gesetzt, wird genau dieser Port verwendet. Sonst wird ab DEFAULT_PORT der
// erste freie Port gesucht (z. B. falls 3000 oder 3100 schon belegt sind).
const explicitPort = process.env.PORT ? Number(process.env.PORT) : null;

function listen(port, attemptsLeft) {
  const server = app.listen(port, () => {
    console.log(`${count} Lerneinheiten geladen.`);
    console.log(`JavaScript-Selbstlernkurs läuft auf http://localhost:${port}`);
  });
  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE' && !explicitPort && attemptsLeft > 0) {
      listen(port + 1, attemptsLeft - 1);
    } else {
      console.error(err.code === 'EADDRINUSE' ? `Port ${port} ist belegt. Setze PORT=<Nummer>.` : err);
      process.exit(1);
    }
  });
  server.on('listening', () => {
    const shutdown = () => server.close(() => { db.close(); process.exit(0); });
    process.once('SIGINT', shutdown);
    process.once('SIGTERM', shutdown);
  });
}

listen(explicitPort ?? DEFAULT_PORT, 20);
