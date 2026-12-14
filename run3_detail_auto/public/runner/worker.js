// Web Worker: führt reines JavaScript ohne DOM aus. Der Hauptthread kann den Worker
// jederzeit beenden (Endlosschleifen), ohne dass die Seite einfriert.
importScripts('/runner/exec.js');

self.onmessage = (event) => {
  const { type, code, tests } = event.data;
  const send = (msg) => self.postMessage(msg);
  if (type === 'run') self.Runner.run(code, send);
  else if (type === 'test') self.Runner.test(code, tests, send);
};
self.postMessage({ type: 'ready' });
