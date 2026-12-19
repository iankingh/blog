/* Copy the locked npm distribution for Hugo; deployment needs no npm or CDN. */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const scripts = path.resolve(__dirname, '..');
const installed = path.join(scripts, 'node_modules/pele');
const manifest = path.join(installed, 'package.json');
const installHint = 'Run npm ci --prefix scripts --ignore-scripts from the repository root';
if (!fs.existsSync(manifest)) throw new Error(installHint);
const pkg = JSON.parse(fs.readFileSync(manifest, 'utf8'));
const expected = JSON.parse(fs.readFileSync(path.join(scripts, 'package.json'), 'utf8')).dependencies.pele;
if (pkg.version !== expected) throw new Error(installHint);
const output = path.join(scripts, '../static/lib/pele');
fs.mkdirSync(output, { recursive: true });
for (const [source, destination] of [['dist/pele.global.js', 'pele.global.js'], ['LICENSE', 'LICENSE']]) {
  fs.copyFileSync(path.join(installed, source), path.join(output, destination));
}
const bundle = fs.readFileSync(path.join(output, 'pele.global.js'));
fs.writeFileSync(path.join(output, 'version.json'), JSON.stringify({
  package: 'pele', version: pkg.version, license: pkg.license,
  source: 'https://github.com/obsidianmd/pele',
  sha256: crypto.createHash('sha256').update(bundle).digest('hex')
}, null, 2) + '\n');
console.log(`Vendored Pele ${pkg.version}: ${bundle.length} bytes`);
