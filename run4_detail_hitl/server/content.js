'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { isSea, ROOT } = require('./config');
const assets = require('./assets');

/** Lädt die Kursinhalte: aus dem eingebetteten Bundle (SEA) oder aus ./content/*.js. */
function loadModules() {
  if (isSea) return JSON.parse(assets.read('content.json').toString('utf8'));
  const dir = path.join(ROOT, 'content');
  return fs.readdirSync(dir)
    .filter((f) => /^\d{2}-.+\.js$/.test(f))
    .sort()
    .map((f, i) => {
      const mod = require(path.join(dir, f));
      return { ...mod, position: i };
    });
}

module.exports = { loadModules };
