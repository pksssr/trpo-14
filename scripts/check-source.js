import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = new URL('../src/', import.meta.url);
const files = [];
async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (entry.name.endsWith('.js') || entry.name.endsWith('.vue')) files.push(full);
  }
}
await walk(new URL(root).pathname);
let errors = 0;
for (const file of files) {
  const source = await readFile(file, 'utf8');
  const blocks = file.endsWith('.vue') ? [...source.matchAll(/<script(?:\s+setup)?[^>]*>([\s\S]*?)<\/script>/g)].map((match) => match[1]) : [source];
  for (const block of blocks) {
    const result = spawnSync(process.execPath, ['--check', '--input-type=module'], { input: block, encoding: 'utf8' });
    if (result.status !== 0) {
      errors += 1;
      process.stderr.write(`${file}: ${result.stderr}`);
    }
  }
  if (file.endsWith('.vue')) {
    if (/v-for=["'][^"']+["'](?![^>]*:key=)/s.test(source)) {
      errors += 1;
      console.error(`${file}: v-for without an explicit key`);
    }
    if (/props\.[A-Za-z_$][\w$]*\s*=/.test(source)) {
      errors += 1;
      console.error(`${file}: direct props mutation`);
    }
  }
}
if (errors) process.exit(1);
console.log(`Static checks passed for ${files.length} source files.`);
