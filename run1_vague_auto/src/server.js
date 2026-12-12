import { openDatabase, DEFAULT_DB_PATH } from './db.js';
import { createApp } from './app.js';
import { seedDatabase } from './seed.js';

// Port 3000 ist auf diesem System bereits belegt, daher Standard 3001.
const PORT = Number(process.env.PORT) || 3001;
const HOST = process.env.HOST || '127.0.0.1';
const DB_PATH = process.env.DB_PATH || DEFAULT_DB_PATH;

const db = openDatabase(DB_PATH);
const seeded = seedDatabase(db);
if (seeded) console.log(`Datenbank mit Kursinhalten befüllt: ${seeded.lessons} Lektionen, ${seeded.questions} Fragen.`);

const server = createApp(db);
server.on('error', (err) => {
  console.error(err.code === 'EADDRINUSE' ? `Port ${PORT} ist belegt. Setze PORT=<andere Nummer>.` : err);
  process.exit(1);
});
server.listen(PORT, HOST, () => {
  console.log(`JavaScript-Selbstlernkurs läuft auf http://${HOST}:${PORT}`);
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    server.close(() => {
      db.close();
      process.exit(0);
    });
  });
}
