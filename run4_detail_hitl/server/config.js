'use strict';
const path = require('node:path');
const fs = require('node:fs');
const os = require('node:os');

let isSea = false;
try { isSea = require('node:sea').isSea(); } catch { /* ältere Node-Versionen */ }

const ROOT = path.resolve(__dirname, '..');

function resolveDataDir() {
  if (process.env.LERNAPP_DATA) return path.resolve(process.env.LERNAPP_DATA);
  const preferred = isSea ? path.join(path.dirname(process.execPath), 'data') : path.join(ROOT, 'data');
  try {
    fs.mkdirSync(preferred, { recursive: true });
    fs.accessSync(preferred, fs.constants.W_OK);
    return preferred;
  } catch {
    const fallback = path.join(os.homedir(), '.js-selbstlernkurs');
    fs.mkdirSync(fallback, { recursive: true });
    return fallback;
  }
}

module.exports = {
  isSea,
  ROOT,
  PORT: Number(process.env.PORT) || 3100,
  HOST: process.env.HOST || '127.0.0.1',
  PASS_THRESHOLD: 80,
  dataDir: resolveDataDir,
};
