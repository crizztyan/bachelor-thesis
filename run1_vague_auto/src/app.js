import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRepository } from './repository.js';

const PUBLIC_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function sendJson(res, status, body) {
  const data = JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(data);
}

async function readJson(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 64 * 1024) throw new HttpError(413, 'Anfrage zu groß.');
    chunks.push(chunk);
  }
  if (size === 0) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new HttpError(400, 'Ungültiges JSON.');
  }
}

async function serveStatic(pathname, res) {
  const relative = pathname === '/' ? 'index.html' : decodeURIComponent(pathname).replace(/^\/+/, '');
  const file = normalize(join(PUBLIC_DIR, relative));
  if (!file.startsWith(PUBLIC_DIR + sep)) throw new HttpError(403, 'Zugriff verweigert.');
  try {
    const content = await readFile(file);
    res.writeHead(200, { 'Content-Type': MIME[extname(file)] ?? 'application/octet-stream' });
    res.end(content);
  } catch {
    throw new HttpError(404, 'Nicht gefunden.');
  }
}

export function createApp(db) {
  const repo = createRepository(db);

  async function handleApi(req, res, url) {
    const { pathname, searchParams } = url;
    const method = req.method;
    let m;

    if (method === 'GET' && pathname === '/api/course') return sendJson(res, 200, repo.listCourse());

    if (method === 'GET' && (m = pathname.match(/^\/api\/lessons\/([\w-]+)$/))) {
      const lesson = repo.getLesson(m[1]);
      if (!lesson) throw new HttpError(404, 'Lektion nicht gefunden.');
      return sendJson(res, 200, lesson);
    }

    if (method === 'GET' && (m = pathname.match(/^\/api\/lessons\/([\w-]+)\/questions$/))) {
      const questions = repo.getLessonQuestions(m[1]);
      if (!questions) throw new HttpError(404, 'Lektion nicht gefunden.');
      return sendJson(res, 200, questions);
    }

    if (method === 'POST' && (m = pathname.match(/^\/api\/lessons\/([\w-]+)\/complete$/))) {
      const body = await readJson(req);
      const result = repo.setLessonCompleted(m[1], body.completed !== false);
      if (!result) throw new HttpError(404, 'Lektion nicht gefunden.');
      return sendJson(res, 200, result);
    }

    if (method === 'GET' && pathname === '/api/quiz') {
      const mode = searchParams.get('mode') ?? 'random';
      if (!['random', 'module', 'review'].includes(mode)) throw new HttpError(400, 'Unbekannter Modus.');
      return sendJson(
        res,
        200,
        repo.getQuiz({ mode, module: searchParams.get('module'), count: searchParams.get('count') ?? 10 }),
      );
    }

    if (method === 'POST' && (m = pathname.match(/^\/api\/questions\/(\d+)\/answer$/))) {
      const result = repo.checkAnswer(Number(m[1]), await readJson(req));
      if (!result) throw new HttpError(404, 'Frage nicht gefunden.');
      return sendJson(res, 200, result);
    }

    if (method === 'GET' && pathname === '/api/progress') return sendJson(res, 200, repo.getProgress());

    if (method === 'DELETE' && pathname === '/api/progress') {
      repo.resetProgress();
      return sendJson(res, 200, { ok: true });
    }

    throw new HttpError(404, 'Unbekannter API-Endpunkt.');
  }

  return createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      if (url.pathname.startsWith('/api/')) return await handleApi(req, res, url);
      if (req.method !== 'GET' && req.method !== 'HEAD') throw new HttpError(405, 'Methode nicht erlaubt.');
      return await serveStatic(url.pathname, res);
    } catch (err) {
      const status = err instanceof HttpError ? err.status : 500;
      if (status === 500) console.error(err);
      sendJson(res, status, { error: status === 500 ? 'Interner Serverfehler.' : err.message });
    }
  });
}
