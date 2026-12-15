// Regenerates the parts of the README that come from content/:
//   docs/map.svg              the map image (same renderer as the home page)
//   README.md / README.ja.md  the methods table between the "methods" markers
// CI runs this and fails if the working tree changes, so the README never drifts.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { methodSchema, rootSchema, type Method } from '../src/schema';
import { applyOverlay } from '../src/schema/i18n';
import { renderMap } from '../src/lib/map';
import { L, RING_ORDER } from '../src/lib/labels';
import { parseCollection, readCollection, ROOT } from './lib/load';
import type { RepoStats } from '../src/schema/stats';

const SITE = 'https://0-draft.github.io/ai-methods.sh/';

const methods = parseCollection('methods', methodSchema);
const roots = parseCollection('roots', rootSchema);
const stats = JSON.parse(readFileSync(join(ROOT, 'content/data/repo-stats.json'), 'utf8')) as RepoStats;

mkdirSync(join(ROOT, 'docs'), { recursive: true });
writeFileSync(join(ROOT, 'docs/map.svg'), renderMap(methods, roots, { base: SITE, lang: 'en', standalone: true }) + '\n');

const jaOverlay = new Map(readCollection('methods/ja').map((e) => [e.id, e.data]));
const fmtStars = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : String(n));
const rank = (m: Method) => (m.radar ? RING_ORDER[m.radar.ring] : 9);

function table(lang: 'en' | 'ja') {
  const t = L(lang);
  const head =
    lang === 'ja'
      ? ['手法', '種類', '推奨度', '一言でいうと', '採用報告', 'GitHub ★']
      : ['Method', 'Kind', 'Ring', 'In one line', 'Adopters', 'GitHub ★'];
  const rows = [...methods]
    .sort((a, b) => rank(a.data) - rank(b.data) || a.data.name.localeCompare(b.data.name))
    .map((m) => {
      const d = (lang === 'ja' ? applyOverlay(m.data, jaOverlay.get(m.id) ?? {}) : m.data) as Method;
      const url = `${SITE}${lang === 'ja' ? 'ja/' : ''}methods/${m.id}/`;
      const ring = d.radar ? t.ring[d.radar.ring] : lang === 'ja' ? '対象外 (傘概念)' : 'Not rated (umbrella term)';
      const repo = d.repos[0];
      const s = repo ? stats.repos[repo] : undefined;
      const star = s ? `[${fmtStars(s.stars)}](https://github.com/${repo})` : '';
      const cell = (x: string) => x.replace(/\|/g, '\\|');
      return `| [${cell(d.name)}](${url}) | ${t.kind[d.kind]} | ${ring} | ${cell(d.summary)} | ${d.adoption.length} | ${star} |`;
    });
  const asOf = stats.generatedAt.slice(0, 10);
  const note =
    lang === 'ja'
      ? `採用報告は、名前の出ている組織が採用または制限を報告した件数 (出典は各手法のページ)。★ は ${asOf} 時点。`
      : `Adopters counts reports from named organizations that adopted or restricted the method; the sources are on each method page. Stars as of ${asOf}.`;
  return [`| ${head.join(' | ')} |`, `| ${head.map(() => '---').join(' | ')} |`, ...rows, '', note].join('\n');
}

const START = '<!-- methods:start -->';
const END = '<!-- methods:end -->';
for (const [file, lang] of [['README.md', 'en'], ['README.ja.md', 'ja']] as const) {
  const path = join(ROOT, file);
  if (!existsSync(path)) continue;
  const text = readFileSync(path, 'utf8');
  const a = text.indexOf(START);
  const b = text.indexOf(END);
  if (a === -1 || b === -1) throw new Error(`${file}: missing ${START} / ${END}`);
  writeFileSync(path, text.slice(0, a + START.length) + '\n\n' + table(lang) + '\n\n' + text.slice(b));
}
console.log(`✓ docs/map.svg and README tables (${methods.length} methods, ${roots.length} roots)`);
