'use strict';
/**
 * Baut eine eigenständige ausführbare Datei (Node.js Single Executable Application) für das
 * aktuelle System. Die Datei enthält Node.js, den Server, das Frontend und alle Lerninhalte –
 * Anwender:innen brauchen keine Installation.
 *
 *   node scripts/build-sea.js        →  dist/js-lernkurs-<plattform>-<arch>
 */
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const buildDir = path.join(root, 'build');
const distDir = path.join(root, 'dist');
fs.rmSync(buildDir, { recursive: true, force: true });
fs.mkdirSync(buildDir, { recursive: true });
fs.mkdirSync(distDir, { recursive: true });

// 1) Server-Module zu einer Datei bündeln (SEA kann nur eine Skriptdatei laden)
const serverDir = path.join(root, 'server');
const defs = fs.readdirSync(serverDir).filter((f) => f.endsWith('.js')).map((f) => {
  const src = fs.readFileSync(path.join(serverDir, f), 'utf8');
  return `${JSON.stringify('server/' + f)}: function (module, exports, require) {\n${src}\n}`;
});
const bundle = `'use strict';
const __path = require('node:path');
const __defs = {\n${defs.join(',\n')}\n};
const __cache = {};
function __makeRequire(from) {
  return (name) => {
    if (!name.startsWith('.')) return require(name);
    const id = __path.posix.join(__path.posix.dirname(from), name.endsWith('.js') ? name : name + '.js');
    return __load(id);
  };
}
function __load(id) {
  if (__cache[id]) return __cache[id].exports;
  if (!__defs[id]) throw new Error('Modul nicht gefunden: ' + id);
  const module = { exports: {} };
  __cache[id] = module;
  __defs[id](module, module.exports, __makeRequire(id));
  return module.exports;
}
__load('server/index.js');
`;
const bundlePath = path.join(buildDir, 'bundle.js');
fs.writeFileSync(bundlePath, bundle);

// 2) Lerninhalte als JSON einbetten
const contentDir = path.join(root, 'content');
const modules = fs.readdirSync(contentDir).filter((f) => /^\d{2}-.+\.js$/.test(f)).sort()
  .map((f, i) => ({ ...require(path.join(contentDir, f)), position: i }));
const contentPath = path.join(buildDir, 'content.json');
fs.writeFileSync(contentPath, JSON.stringify(modules));

// 3) Frontend-Dateien als Assets
const assets = { 'content.json': contentPath };
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else assets[path.relative(root, full).split(path.sep).join('/')] = full;
  }
})(path.join(root, 'public'));

const target = `${process.platform}-${process.arch}`;
const output = path.join(distDir, `js-lernkurs-${target}${process.platform === 'win32' ? '.exe' : ''}`);
const config = {
  main: bundlePath,
  output,
  disableExperimentalSEAWarning: true,
  useCodeCache: false,
  assets,
};
const configPath = path.join(buildDir, 'sea-config.json');
fs.writeFileSync(configPath, JSON.stringify(config, null, 2));

execFileSync(process.execPath, ['--build-sea', configPath], { stdio: 'inherit' });
fs.chmodSync(output, 0o755);
console.log(`\nFertig: ${path.relative(root, output)} (${(fs.statSync(output).size / 1e6).toFixed(0)} MB, ${Object.keys(assets).length} eingebettete Dateien, ${modules.length} Lerneinheiten)`);
