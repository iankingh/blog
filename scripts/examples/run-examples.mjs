// Keep generated Vite projects and Angular fixtures outside the checkout.
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const suites = ['web', 'angular', 'additional'];
const selected = process.argv.slice(2);
if (selected.some(name => !suites.includes(name))) {
  console.error('Choose web, angular or additional.');
  process.exit(2);
}

const source = import.meta.dirname;
const lab = mkdtempSync(join(tmpdir(), 'blog-examples-'));
const env = {
  ...process.env,
  BLOG_NOTES_ROOT: resolve(process.env.BLOG_NOTES_ROOT || join(source, '../..')),
  BLOG_RESULTS: resolve(process.env.BLOG_RESULTS || join(lab, 'results.json')),
};
console.log('Evidence:', lab);
console.log('Results:', env.BLOG_RESULTS);
symlinkSync(join(source, 'node_modules'), join(lab, 'node_modules'), 'junction');
copyFileSync(join(source, 'package.json'), join(lab, 'package.json'));
for (const name of selected.length ? selected : suites) {
  const script = 'check-' + name + '-examples.mjs';
  copyFileSync(join(source, script), join(lab, script));
  const run = spawnSync(process.execPath, [script], { cwd: lab, env, stdio: 'inherit' });
  if (run.error) throw run.error;
  if (run.status !== 0) process.exit(run.status ?? 1);
}
