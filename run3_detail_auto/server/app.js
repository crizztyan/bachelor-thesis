import express from 'express';
import { PUBLIC_DIR } from './config.js';
import { createApiRouter, HttpError } from './routes/api.js';
import { createDemoRouter } from './routes/demo.js';

const APP_CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "connect-src 'self'",
  "worker-src 'self'",
  "frame-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join('; ');

// Der Code-Runner führt Lernenden-Code aus (eval) und bekommt daher eine eigene, gekapselte Richtlinie.
// Er läuft entweder in einem Web Worker oder in einem iframe mit sandbox="allow-scripts" (ohne Zugriff
// auf die Hauptseite, Cookies oder localStorage).
const RUNNER_CSP = [
  "default-src 'none'",
  "script-src 'self' 'unsafe-eval' 'unsafe-inline'",
  "style-src 'unsafe-inline'",
  "img-src data: blob: 'self'",
  "connect-src 'self'",
  "form-action 'none'",
  "frame-ancestors 'self'",
].join('; ');

export function createApp(db) {
  const app = express();
  app.disable('x-powered-by');

  app.use((req, res, next) => {
    res.set({
      'Content-Security-Policy': req.path.startsWith('/runner/') ? RUNNER_CSP : APP_CSP,
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
    });
    next();
  });

  app.use('/api', express.json({ limit: '64kb' }));
  app.use('/api/demo', createDemoRouter(db));
  app.use('/api', (req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
  });
  app.use('/api', createApiRouter(db));

  app.use(express.static(PUBLIC_DIR, { extensions: ['html'], maxAge: 0, etag: true }));

  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (err instanceof HttpError) {
      return res.status(err.status).json({ error: { code: err.code, message: err.message } });
    }
    if (err.type === 'entity.parse.failed') {
      return res.status(400).json({ error: { code: 'BAD_JSON', message: 'Ungültiges JSON.' } });
    }
    if (err.type === 'entity.too.large') {
      return res.status(413).json({ error: { code: 'TOO_LARGE', message: 'Anfrage zu groß.' } });
    }
    console.error(err);
    res.status(500).json({ error: { code: 'INTERNAL', message: 'Interner Serverfehler.' } });
  });

  return app;
}
