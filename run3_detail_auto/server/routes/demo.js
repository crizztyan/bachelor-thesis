import express from 'express';

// Übungsserver für die fetch()-Lektion. Lesen liefert echte Daten aus der Datenbank;
// schreibende Methoden (POST/PUT/PATCH/DELETE) werden nur simuliert und ändern nichts.
export function createDemoRouter(db) {
  const router = express.Router();

  router.use((req, res, next) => {
    res.set({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'no-store',
    });
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    next();
  });

  const todo = (r) => ({ id: r.id, title: r.title, done: r.done === 1, userId: r.user_id });

  router.get('/todos', (req, res) => {
    const userId = Number(req.query.userId);
    const rows = Number.isInteger(userId)
      ? db.prepare('SELECT * FROM demo_todos WHERE user_id = ? ORDER BY id').all(userId)
      : db.prepare('SELECT * FROM demo_todos ORDER BY id').all();
    res.json(rows.map(todo));
  });

  router.get('/todos/:id', (req, res) => {
    const row = db.prepare('SELECT * FROM demo_todos WHERE id = ?').get(Number(req.params.id));
    if (!row) return res.status(404).json({ fehler: 'Aufgabe nicht gefunden' });
    res.json(todo(row));
  });

  router.post('/todos', (req, res) => {
    const title = typeof req.body?.title === 'string' ? req.body.title.slice(0, 200) : '';
    if (!title) return res.status(400).json({ fehler: 'title fehlt' });
    res.status(201).json({ id: 9, title, done: false, userId: Number(req.body?.userId) || 1, hinweis: 'simuliert, nicht gespeichert' });
  });

  router.put('/todos/:id', (req, res) => {
    const row = db.prepare('SELECT * FROM demo_todos WHERE id = ?').get(Number(req.params.id));
    if (!row) return res.status(404).json({ fehler: 'Aufgabe nicht gefunden' });
    res.json({ ...todo(row), ...(typeof req.body === 'object' && req.body ? req.body : {}), id: row.id, hinweis: 'simuliert, nicht gespeichert' });
  });

  router.delete('/todos/:id', (req, res) => {
    const row = db.prepare('SELECT id FROM demo_todos WHERE id = ?').get(Number(req.params.id));
    if (!row) return res.status(404).json({ fehler: 'Aufgabe nicht gefunden' });
    res.json({ geloescht: row.id, hinweis: 'simuliert, nicht gespeichert' });
  });

  router.get('/users', (req, res) => {
    res.json(db.prepare('SELECT id, name, city, email FROM demo_users ORDER BY id').all());
  });

  router.get('/users/:id', (req, res) => {
    const row = db.prepare('SELECT id, name, city, email FROM demo_users WHERE id = ?').get(Number(req.params.id));
    if (!row) return res.status(404).json({ fehler: 'Person nicht gefunden' });
    res.json(row);
  });

  router.get('/text', (req, res) => {
    res.type('text/plain; charset=utf-8').send('Hallo aus dem Übungsserver! Das hier ist reiner Text.');
  });

  router.get('/bild', (req, res) => {
    res.type('image/svg+xml').send(
      '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">' +
      '<rect width="120" height="120" rx="16" fill="#0b5c8c"/><circle cx="60" cy="60" r="34" fill="#f7d44a"/>' +
      '<path d="M44 70q16 16 32 0" stroke="#1f2933" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<circle cx="48" cy="52" r="5" fill="#1f2933"/><circle cx="72" cy="52" r="5" fill="#1f2933"/></svg>',
    );
  });

  router.get('/langsam', (req, res) => {
    const ms = Math.min(Math.max(Number(req.query.ms) || 1000, 0), 3000);
    setTimeout(() => res.json({ nachricht: `Antwort nach ${ms} ms`, ms }), ms);
  });

  router.get('/fehler', (req, res) => {
    res.status(500).json({ fehler: 'Das ist ein absichtlicher Serverfehler' });
  });

  router.use((req, res) => res.status(404).json({ fehler: 'Unbekannter Demo-Endpunkt' }));
  return router;
}
