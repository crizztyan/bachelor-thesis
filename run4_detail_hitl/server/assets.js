'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { isSea, ROOT } = require('./config');

const sea = isSea ? require('node:sea') : null;

function read(key) {
  if (sea) {
    try { return Buffer.from(sea.getAsset(key)); } catch { return null; }
  }
  const file = path.normalize(path.join(ROOT, key));
  if (!file.startsWith(ROOT + path.sep)) return null;
  try { return fs.readFileSync(file); } catch { return null; }
}

module.exports = { read };
