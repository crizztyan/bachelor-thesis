// Führt Lernenden-Code isoliert aus: reines JS im Web Worker, DOM-Code im sandboxed Iframe.
const TIMEOUT_MS = 5000;

function runInWorker(message) {
  return new Promise((resolve) => {
    const worker = new Worker('/sandbox/worker.js');
    const timer = setTimeout(() => {
      worker.terminate();
      resolve({ error: 'Zeitüberschreitung: Der Code läuft zu lange (Endlosschleife?).', timeout: true, lines: [], results: [], passed: false });
    }, TIMEOUT_MS);
    worker.onmessage = (ev) => { clearTimeout(timer); worker.terminate(); resolve(ev.data); };
    worker.onerror = (ev) => {
      clearTimeout(timer);
      worker.terminate();
      resolve({ error: ev.message || 'Unbekannter Fehler', lines: [], results: [], passed: false });
    };
    worker.postMessage(message);
  });
}

/** Führt einen Beispielcode aus und liefert die Konsolenausgaben. */
export function runExample(code) {
  return runInWorker({ kind: 'example', code });
}

/** Erzeugt einen Sandbox-Iframe. Rückgabe: { frame, ready } */
export function createFrame(onMessage) {
  const frame = document.createElement('iframe');
  frame.setAttribute('sandbox', 'allow-scripts');
  frame.setAttribute('title', 'Vorschau');
  frame.src = '/sandbox/frame.html';
  const ready = new Promise((resolve) => {
    const listener = (ev) => {
      if (ev.source !== frame.contentWindow) return;
      if (ev.data && ev.data.type === 'ready') resolve();
      if (onMessage) onMessage(ev.data);
    };
    window.addEventListener('message', listener);
    frame.addEventListener('remove-listener', () => window.removeEventListener('message', listener));
  });
  return { frame, ready };
}

let counter = 0;

/** Führt die Tests einer Programmieraufgabe aus. */
export async function runTests(code, exercise) {
  const tests = exercise.tests.map(({ description, call, expected }) => ({ description, call, expected }));
  if (exercise.environment !== 'dom') {
    const res = await runInWorker({ kind: 'tests', code, tests });
    return { results: [], passed: false, ...res };
  }
  return new Promise((resolve) => {
    const id = ++counter;
    const holder = document.createElement('div');
    holder.className = 'sandbox-holder';
    holder.hidden = true;
    const done = (value) => { clearTimeout(timer); frame.dispatchEvent(new Event('remove-listener')); holder.remove(); resolve(value); };
    const { frame, ready } = createFrame((msg) => {
      if (msg && msg.type === 'result' && msg.id === id) done(msg);
    });
    const timer = setTimeout(() => done({ error: 'Zeitüberschreitung', results: [], passed: false }), TIMEOUT_MS);
    holder.append(frame);
    document.body.append(holder);
    ready.then(() => frame.contentWindow.postMessage({ type: 'tests', id, html: exercise.setupHtml || '', code, tests }, '*'));
  });
}
