// Checks every internal href/src in the built site (dist/) points at a file
// that exists. Run after `astro build`; the base path comes from BASE.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './lib/load';

const DIST = join(ROOT, 'dist');
const BASE = (process.env.BASE ?? '/ai-methods.sh').replace(/\/$/, '') + '/';

function* walk(dir: string): Generator<string> {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (f.endsWith('.html') || f.endsWith('.xml')) yield p;
  }
}

function resolves(path: string) {
  const rel = decodeURIComponent(path.slice(BASE.length));
  const target = join(DIST, rel);
  if (rel === '' || rel.endsWith('/')) return existsSync(join(target, 'index.html'));
  return existsSync(target) || existsSync(join(target, 'index.html'));
}

const broken: string[] = [];
let checked = 0;
for (const file of walk(DIST)) {
  const html = readFileSync(file, 'utf8');
  for (const m of html.matchAll(/\b(?:href|src)="([^"#?]+)[^"]*"/g)) {
    let url = m[1];
    const abs = url.match(/^https?:\/\/[^/]+(\/.*)$/);
    if (abs && /0-draft\.github\.io|ai-methods\.sh/.test(url)) url = abs[1];
    if (!url.startsWith(BASE)) continue;
    checked++;
    if (!resolves(url)) broken.push(`${file.slice(DIST.length + 1)} -> ${url}`);
  }
}

if (broken.length) {
  console.error(`✗ ${broken.length} broken internal link(s):\n` + [...new Set(broken)].map((b) => `  - ${b}`).join('\n'));
  process.exit(1);
}
console.log(`✓ ${checked} internal links resolve`);
