import test from 'node:test';
import assert from 'node:assert/strict';
import { loadContent } from '../server/content-loader.js';
import { gradeAnswer } from '../server/grading.js';

// ONLY=slug1,slug2 prüft nur einzelne Einheiten (praktisch beim Schreiben neuer Inhalte).
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
const modules = (await loadContent()).filter((m) => !only || only.includes(m.slug));
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;

// Simuliert die Test-Umgebung des Browsers (public/runner/exec.js) in Node.
async function runTest(code, testCode) {
  const logs = [];
  const fake = Object.fromEntries(['log', 'info', 'warn', 'error', 'debug'].map((k) => [k, (...a) => logs.push(a.map(String).join(' '))]));
  const fn = new AsyncFunction('__logs', 'console', `${code}\n;\nreturn (async () => {\n${testCode}\n})();`);
  return (await fn(logs, fake)) === true;
}

function runnableBlocks(md) {
  const blocks = [];
  const re = /^```(js|html) run([^\n]*)\n([\s\S]*?)^```/gm;
  for (const m of md.matchAll(re)) blocks.push({ lang: m[1], flags: m[2], code: m[3] });
  return blocks;
}

test('alle 16 Einheiten (Einführung + MDN 6.1–6.15) sind vorhanden', { skip: Boolean(only) }, () => {
  assert.deepEqual(modules.map((m) => m.position), Array.from({ length: 16 }, (_, i) => i));
});

for (const mod of modules) {
  test(`${mod.slug}: Aufbau von Lektion und Quiz`, () => {
    assert.ok(mod.sections.length >= 4, 'mindestens 4 Abschnitte');
    assert.ok(mod.goals.length >= 3, 'mindestens 3 Lernziele');
    assert.ok(mod.questions.length >= 5 && mod.questions.length <= 10);
    const types = new Set(mod.questions.map((q) => q.type));
    for (const t of ['single', 'multiple', 'open', 'code']) assert.ok(types.has(t), `Fragetyp ${t} fehlt`);
    const words = mod.sections.map((s) => s.body).join(' ').split(/\s+/).length;
    assert.ok(words >= (mod.position === 0 ? 600 : 1400), `Lektion zu kurz (${words} Wörter)`);
    const prompts = mod.questions.map((q) => q.prompt);
    assert.equal(new Set(prompts).size, prompts.length, 'doppelte Fragen');
    for (const s of mod.sections) assert.ok(s.body.length > 80, `Abschnitt "${s.title}" ist leer`);
  });

  test(`${mod.slug}: Lösungen der Fragen werden akzeptiert`, async () => {
    for (const q of mod.questions) {
      if (q.type === 'open') {
        const accepted = q.accepted.map((answer) => ({ answer, is_regex: 0 })).concat(q.regex.map((answer) => ({ answer, is_regex: 1 })));
        assert.equal(gradeAnswer({ type: 'open', accepted }, q.solution), true, `Musterantwort wird nicht akzeptiert: ${q.solution}`);
        assert.equal(gradeAnswer({ type: 'open', accepted }, 'xyz-falsch'), false);
      }
      if (q.type === 'code' && q.html === null) {
        for (const t of q.tests) {
          assert.equal(await runTest(q.solution, t.code), true, `${q.key}: Musterlösung besteht Test nicht: ${t.description}`);
        }
        let allStarterPass = true;
        for (const t of q.tests) {
          try { allStarterPass = allStarterPass && (await runTest(q.starter, t.code)); } catch { allStarterPass = false; }
        }
        assert.equal(allStarterPass, false, `${q.key}: Startcode besteht bereits alle Tests`);
      }
    }
  });

  test(`${mod.slug}: ausführbare Beispiele sind syntaktisch korrekt`, () => {
    const md = mod.sections.map((s) => `## ${s.title}\n${s.body}`).join('\n');
    for (const b of runnableBlocks(md)) {
      if (b.flags.includes('error')) continue;
      if (b.lang === 'js') assert.doesNotThrow(() => new AsyncFunction(b.code), `Syntaxfehler in Beispiel:\n${b.code}`);
      else assert.ok(/<script>/.test(b.code) || /<\w+/.test(b.code));
    }
  });
}
