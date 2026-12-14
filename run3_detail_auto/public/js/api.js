const STORAGE_KEY = 'lernkurs.learnerId';
let memoryId = null;

function newId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');
}

// Anonyme Lernenden-ID: bleibt im Browser gespeichert, damit der Fortschritt erhalten bleibt.
export function learnerId() {
  try {
    let id = localStorage.getItem(STORAGE_KEY);
    if (!id) {
      id = newId();
      localStorage.setItem(STORAGE_KEY, id);
    }
    return id;
  } catch {
    memoryId ||= newId();
    return memoryId;
  }
}

export class ApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

async function request(method, path, body) {
  let res;
  try {
    res = await fetch(`/api${path}`, {
      method,
      headers: { 'X-Learner-Id': learnerId(), ...(body ? { 'Content-Type': 'application/json' } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(0, 'NETWORK', 'Der Server ist nicht erreichbar. Prüfe deine Verbindung und versuche es erneut.');
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ApiError(res.status, data?.error?.code ?? 'ERROR', data?.error?.message ?? 'Unbekannter Fehler.');
  }
  return data;
}

export const api = {
  modules: () => request('GET', '/modules'),
  module: (slug) => request('GET', `/modules/${encodeURIComponent(slug)}`),
  markRead: (slug, position) => request('POST', `/modules/${encodeURIComponent(slug)}/sections/${position}/read`),
  history: (slug) => request('GET', `/modules/${encodeURIComponent(slug)}/attempts`),
  startAttempt: (slug, mode, scope) => request('POST', `/modules/${encodeURIComponent(slug)}/attempts`, { mode, scope }),
  saveAnswer: (attemptId, questionId, answer) => request('POST', `/attempts/${attemptId}/answers`, { questionId, answer }),
  finish: (attemptId) => request('POST', `/attempts/${attemptId}/finish`),
  result: (attemptId) => request('GET', `/attempts/${attemptId}`),
  resetProgress: () => request('DELETE', '/progress'),
};
