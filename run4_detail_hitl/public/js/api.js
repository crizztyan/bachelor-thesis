const KEY = 'jslernkurs.userId';
let memoryId = null;

function storedId() {
  try { return localStorage.getItem(KEY) || memoryId; } catch { return memoryId; }
}
function storeId(id) {
  memoryId = id;
  try { localStorage.setItem(KEY, id); } catch { /* Privater Modus: nur im Speicher */ }
}

async function raw(method, url, body, userId) {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json', ...(userId ? { 'X-User-Id': userId } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  let data = null;
  try { data = await res.json(); } catch { /* leere Antwort */ }
  if (!res.ok) {
    const err = new Error((data && data.error) || `Fehler ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return data;
}

async function ensureUser() {
  const id = storedId();
  if (id) return id;
  const { id: created } = await raw('POST', '/api/users');
  storeId(created);
  return created;
}

async function request(method, url, body) {
  let id = await ensureUser();
  try {
    return await raw(method, url, body, id);
  } catch (err) {
    if (err.status !== 401) throw err;
    const { id: fresh } = await raw('POST', '/api/users');
    storeId(fresh);
    return raw(method, url, body, fresh);
  }
}

export const api = {
  overview: () => request('GET', '/api/overview'),
  module: (slug) => request('GET', `/api/modules/${slug}`),
  section: (slug, pos) => request('GET', `/api/modules/${slug}/sections/${pos}`),
  completeSection: (slug, pos) => request('POST', `/api/modules/${slug}/sections/${pos}/complete`, {}),
  startQuiz: (slug) => request('POST', `/api/modules/${slug}/quiz/start`, {}),
  submitQuiz: (attemptId, answers) => request('POST', `/api/attempts/${attemptId}/submit`, { answers }),
  practice: (slug, mode) => request('GET', `/api/modules/${slug}/practice?mode=${mode}`),
  checkPractice: (answer) => request('POST', '/api/practice/check', answer),
  reset: () => request('POST', '/api/reset', {}),
};
