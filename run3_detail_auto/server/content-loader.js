import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { CONTENT_DIR } from './config.js';

export function parseFrontmatter(text, file = '') {
  const m = text.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${file}: Frontmatter fehlt`);
  const meta = { goals: [] };
  let inGoals = false;
  for (const line of m[1].split('\n')) {
    if (/^goals:\s*$/.test(line)) { inGoals = true; continue; }
    const item = line.match(/^\s+-\s+(.*)$/);
    if (inGoals && item) { meta.goals.push(item[1].trim()); continue; }
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) { inGoals = false; meta[kv[1]] = kv[2].trim(); }
  }
  return { meta, body: m[2] };
}

// Zerlegt den Lektionstext an "## "-Ueberschriften (ausserhalb von Codebloecken) in Abschnitte.
export function splitSections(body) {
  const sections = [];
  let current = null;
  let fence = false;
  for (const line of body.split('\n')) {
    if (/^```/.test(line)) fence = !fence;
    const h = !fence && line.match(/^##\s+(.+?)\s*$/);
    if (h) {
      current = { title: h[1], lines: [] };
      sections.push(current);
    } else if (current) {
      current.lines.push(line);
    }
  }
  return sections.map((s) => ({ title: s.title, body: s.lines.join('\n').trim() }));
}

export function validateModule(mod) {
  const fail = (msg) => { throw new Error(`[${mod.slug}] ${msg}`); };
  if (!mod.slug || !mod.title || !mod.summary) fail('slug/title/summary fehlen');
  if (!Number.isInteger(mod.position)) fail('position fehlt');
  if (mod.sections.length < 1) fail('keine Abschnitte');
  if (mod.questions.length < 5 || mod.questions.length > 10) {
    fail(`Quiz braucht 5-10 Fragen, hat ${mod.questions.length}`);
  }
  mod.questions.forEach((q, i) => {
    const at = (msg) => fail(`Frage ${i + 1}: ${msg}`);
    if (!['single', 'multiple', 'open', 'code'].includes(q.type)) at('unbekannter Typ');
    if (!q.prompt || !q.explanation) at('prompt/explanation fehlen');
    if (q.type === 'single' || q.type === 'multiple') {
      const correct = q.options.filter((o) => o.correct).length;
      if (q.options.length < 3) at('mind. 3 Optionen');
      if (q.type === 'single' && correct !== 1) at('genau 1 richtige Option noetig');
      if (q.type === 'multiple' && (correct < 2 || correct === q.options.length)) at('mind. 2 richtige, aber nicht alle Optionen');
    }
    if (q.type === 'open' && (!q.accepted.length && !q.regex.length)) at('keine akzeptierten Antworten');
    if (q.type === 'open' && !q.solution) at('solution fehlt');
    if (q.type === 'code') {
      if (!q.starter && q.starter !== '') at('starter fehlt');
      if (!q.solution) at('solution fehlt');
      if (q.tests.length < 2) at('mind. 2 Tests');
    }
  });
}

function normalizeQuestion(raw, slug, index) {
  const q = {
    key: raw.key || `${slug}-q${index + 1}`,
    type: raw.type,
    prompt: raw.prompt,
    explanation: raw.explanation,
    solution: raw.solution ?? null,
    starter: raw.starter ?? null,
    html: raw.html ?? null,
    options: [],
    accepted: [],
    regex: [],
    tests: [],
  };
  if (raw.options) q.options = raw.options.map(([text, correct]) => ({ text, correct: Boolean(correct) }));
  if (raw.accepted) q.accepted = [...raw.accepted];
  if (raw.regex) q.regex = [...raw.regex];
  if (raw.tests) q.tests = raw.tests.map(([description, code]) => ({ description, code }));
  return q;
}

export async function loadContent(dir = CONTENT_DIR, { only = null } = {}) {
  const lessonDir = path.join(dir, 'lessons');
  const files = fs.readdirSync(lessonDir).filter((f) => f.endsWith('.md')).sort();
  const modules = [];
  for (const file of files) {
    if (only && !only.some((slug) => file.replace(/^\d+-/, '').replace(/\.md$/, '') === slug)) continue;
    const { meta, body } = parseFrontmatter(fs.readFileSync(path.join(lessonDir, file), 'utf8'), file);
    const quizFile = path.join(dir, 'quizzes', file.replace(/\.md$/, '.js'));
    if (!fs.existsSync(quizFile)) throw new Error(`Quiz-Datei fehlt fuer ${file}`);
    const raw = (await import(pathToFileURL(quizFile).href)).default;
    const mod = {
      slug: meta.slug,
      position: Number(meta.position),
      title: meta.title,
      summary: meta.summary,
      minutes: Number(meta.minutes) || 20,
      mdnUrl: meta.mdn || null,
      goals: meta.goals,
      sections: splitSections(body),
      questions: raw.map((q, i) => normalizeQuestion(q, meta.slug, i)),
    };
    validateModule(mod);
    modules.push(mod);
  }
  modules.sort((a, b) => a.position - b.position);
  const slugs = new Set(modules.map((m) => m.slug));
  if (slugs.size !== modules.length) throw new Error('doppelte slugs');
  return modules;
}
