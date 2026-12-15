'use strict';
const http = require('node:http');
const path = require('node:path');
const { spawn } = require('node:child_process');
const config = require('./config');
const assets = require('./assets');
const { openDefault, syncContent } = require('./db');
const { loadModules } = require('./content');
const { createApi, HttpError } = require('./api');

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.png': 'image/png', '.txt': 'text/plain; charset=utf-8',
};

const BASE_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'SAMEORIGIN',
};
const CSP_APP = "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; " +
  "connect-src 'self'; frame-src 'self'; worker-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'";
// Die Sandbox darf Code auswerten, hat aber keinerlei Netzwerkzugriff.
const CSP_SANDBOX = "default-src 'none'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; " +
  "style-src 'unsafe-inline'; img-src data:; connect-src 'none'; frame-src 'none'; worker-src 'none'";

function send(res, status, body, headers = {}) {
  res.writeHead(status, { ...BASE_HEADERS, ...headers });
  res.end(body);
}

function sendJson(res, status, data) {
  send(res, status, JSON.stringify(data), { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size > 256 * 1024) { reject(new HttpError(413, 'Anfrage zu groß')); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => {
      if (!chunks.length) return resolve({});
      try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8'))); }
      catch { reject(new HttpError(400, 'Ungültiges JSON')); }
    });
    req.on('error', reject);
  });
}

function serveStatic(req, res, pathname) {
  let rel = decodeURIComponent(pathname);
  if (rel === '/') rel = '/index.html';
  if (rel.includes('..') || rel.includes('\0')) return send(res, 400, 'Bad request');
  const file = assets.read('public' + rel);
  if (!file) {
    // SPA-Fallback nur für Seiten, nicht für Dateien mit Endung
    if (!path.extname(rel)) return serveStatic(req, res, '/');
    return send(res, 404, 'Nicht gefunden', { 'Content-Type': MIME['.txt'] });
  }
  const sandbox = rel.startsWith('/sandbox/');
  send(res, 200, req.method === 'HEAD' ? undefined : file, {
    'Content-Type': MIME[path.extname(rel)] || 'application/octet-stream',
    'Content-Security-Policy': sandbox ? CSP_SANDBOX : CSP_APP,
    'Cache-Control': 'no-cache',
  });
}

function createServer(db) {
  const api = createApi(db);
  return http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      if (url.pathname.startsWith('/api/')) {
        const body = req.method === 'POST' ? await readBody(req) : {};
        const result = api.handle(req.method, url.pathname, req.headers, url.searchParams, body);
        if (result === undefined) return sendJson(res, 404, { error: 'Unbekannter Endpunkt' });
        return sendJson(res, 200, result);
      }
      if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed');
      serveStatic(req, res, url.pathname);
    } catch (err) {
      if (err instanceof HttpError) return sendJson(res, err.status, { error: err.message });
      console.error(err);
      sendJson(res, 500, { error: 'Interner Serverfehler' });
    }
  });
}

function openBrowser(url) {
  const cmd = process.platform === 'win32' ? ['cmd', ['/c', 'start', '""', url]]
    : process.platform === 'darwin' ? ['open', [url]] : ['xdg-open', [url]];
  try {
    const child = spawn(cmd[0], cmd[1], { stdio: 'ignore', detached: true });
    child.on('error', () => {});
    child.unref();
  } catch { /* Browser muss dann manuell geöffnet werden */ }
}

function listen(server, port, attempts) {
  return new Promise((resolve, reject) => {
    server.once('error', (err) => {
      if (err.code === 'EADDRINUSE' && attempts > 0 && !process.env.PORT) {
        resolve(listen(server, port + 1, attempts - 1));
      } else reject(err);
    });
    server.listen(port, config.HOST, () => resolve(port));
  });
}

async function main() {
  const { db, dir } = openDefault();
  const stats = syncContent(db, loadModules());
  const server = createServer(db);
  const port = await listen(server, config.PORT, 20);
  const url = `http://localhost:${port}`;
  console.log(`JavaScript-Selbstlernkurs läuft auf ${url}`);
  console.log(`Datenbank: ${path.join(dir, 'lernapp.db')} (Inhalte: ${stats.updated} aktualisiert, ${stats.unchanged} unverändert)`);
  console.log('Zum Beenden: Strg+C');
  const wantOpen = config.isSea || process.argv.includes('--open');
  if (wantOpen && !process.argv.includes('--no-open') && !process.env.NO_BROWSER) openBrowser(url);
  const stop = () => { server.close(); db.close(); process.exit(0); };
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
}

if (require.main === module || config.isSea) {
  main().catch((err) => {
    console.error('Start fehlgeschlagen:', err.message);
    process.exit(1);
  });
}

module.exports = { createServer };
