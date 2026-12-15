// Brücke zwischen Hauptseite und Code-Runner:
//  - reines JavaScript -> Web Worker (kann bei Endlosschleifen hart beendet werden)
//  - DOM-Code          -> iframe mit sandbox="allow-scripts" (eigener Origin, kein Zugriff auf die App)

const WORKER_URL = '/runner/worker.js';
const FRAME_URL = '/runner/frame.html';

export function runInWorker(code, { onLog = () => {}, timeoutMs = 9000 } = {}) {
  return new Promise((resolve) => {
    const worker = new Worker(WORKER_URL);
    const finish = (value) => { clearTimeout(timer); worker.terminate(); resolve(value); };
    const timer = setTimeout(() => {
      onLog({ level: 'error', text: 'Zeitüberschreitung: Das Programm wurde beendet (Endlosschleife?).' });
      finish({ error: 'Zeitüberschreitung', timedOut: true });
    }, timeoutMs);
    worker.onmessage = ({ data }) => {
      if (data.type === 'log') onLog(data);
      else if (data.type === 'done') finish({ error: data.error });
    };
    worker.onerror = (e) => {
      onLog({ level: 'error', text: `Fehler: ${e.message}` });
      finish({ error: e.message });
    };
    worker.postMessage({ type: 'run', code });
  });
}

export function testInWorker(code, tests, timeoutMs = 7000) {
  return new Promise((resolve) => {
    const worker = new Worker(WORKER_URL);
    const finish = (value) => { clearTimeout(timer); worker.terminate(); resolve(value); };
    const timer = setTimeout(() => finish({
      results: tests.map(() => ({ pass: false, message: 'Zeitüberschreitung (Endlosschleife?)' })),
      error: 'Zeitüberschreitung',
      timedOut: true,
    }), timeoutMs);
    worker.onmessage = ({ data }) => {
      if (data.type === 'done') finish({ results: data.results, error: data.error });
    };
    worker.onerror = (e) => finish({ results: tests.map(() => ({ pass: false, message: e.message })), error: e.message });
    worker.postMessage({ type: 'test', code, tests: tests.map((t) => ({ code: t.code })) });
  });
}

// Erzeugt einen Sandbox-iframe in `container` und wartet, bis er bereit ist.
function createFrame(container, title, visible) {
  const frame = document.createElement('iframe');
  // allow-forms: submit-Ereignisse müssen feuern; die CSP (form-action 'none') verhindert das tatsächliche Absenden.
  frame.setAttribute('sandbox', 'allow-scripts allow-forms');
  frame.setAttribute('title', title);
  frame.className = visible ? 'preview-frame' : 'hidden-frame';
  if (!visible) frame.setAttribute('aria-hidden', 'true');
  const ready = new Promise((resolve) => {
    const onMessage = (e) => {
      if (e.source === frame.contentWindow && e.data?.type === 'ready') {
        window.removeEventListener('message', onMessage);
        resolve();
      }
    };
    window.addEventListener('message', onMessage);
  });
  frame.src = FRAME_URL;
  container.append(frame);
  return { frame, ready };
}

function talk(frame, message, { onLog = () => {}, timeoutMs }) {
  return new Promise((resolve) => {
    const finish = (value) => {
      clearTimeout(timer);
      window.removeEventListener('message', onMessage);
      resolve(value);
    };
    const timer = setTimeout(() => finish({ timedOut: true, error: 'Zeitüberschreitung' }), timeoutMs);
    const onMessage = (e) => {
      if (e.source !== frame.contentWindow) return;
      if (e.data?.type === 'log') onLog(e.data);
      else if (e.data?.type === 'done') finish(e.data);
    };
    window.addEventListener('message', onMessage);
    frame.contentWindow.postMessage(message, '*');
  });
}

// Führt HTML + JavaScript in einem sichtbaren Vorschau-iframe aus.
export async function runInFrame(container, { html, code = '', onLog }) {
  container.replaceChildren();
  const { frame, ready } = createFrame(container, 'Vorschau des Beispiels', true);
  await ready;
  const result = await talk(frame, { type: 'run', html, code }, { onLog, timeoutMs: 9000 });
  if (result.timedOut) {
    frame.remove();
    onLog?.({ level: 'error', text: 'Zeitüberschreitung: Die Vorschau wurde beendet (Endlosschleife?).' });
  }
  return result;
}

// Führt Tests für DOM-Aufgaben aus. Jeder Test bekommt einen frischen iframe.
export async function testInFrame(container, html, code, tests) {
  const results = [];
  let error = null;
  for (const test of tests) {
    const { frame, ready } = createFrame(container, 'Testumgebung', false);
    await ready;
    const res = await talk(frame, { type: 'test', html, code, tests: [{ code: test.code }] }, { timeoutMs: 6000 });
    frame.remove();
    if (res.timedOut) results.push({ pass: false, message: 'Zeitüberschreitung (Endlosschleife?)' });
    else {
      results.push(res.results?.[0] ?? { pass: false, message: res.error || 'Unbekannter Fehler' });
      error ||= res.error;
    }
  }
  return { results, error };
}
