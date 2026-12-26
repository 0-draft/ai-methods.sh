// CI gate: schema, cross references, sourcing rules, body structure,
// translation overlays, placeholder leftovers.
// Run: npm run validate
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { z } from 'astro/zod';
import { eraSchema, glossarySchema, guideSchema, logSchema, methodSchema, rootSchema, trialSchema, SECTIONS, UNKNOWN } from '../src/schema';
import { applyOverlay, checkOverlay } from '../src/schema/i18n';
import { parse as parseYaml } from 'yaml';
import { CONTENT, ROOT, readCollection, type RawEntry } from './lib/load';

const errors: string[] = [];
const err = (file: string, msg: string) => errors.push(`${file}: ${msg}`);

// Leftover markers that must never ship.
const FORBIDDEN = [/\bTODO\b/, /\bTBD\b/, /\bFIXME\b/, /lorem ipsum/i, /example\.(com|org)/, /\bXXX\b/];
// Style rule (docs/style.md): no em dashes in English prose.
const EM_DASH = /—/;

function checkText(file: string, raw: string, lang: 'en' | 'ja') {
  for (const re of FORBIDDEN) if (re.test(raw)) err(file, `contains placeholder marker ${re}`);
  if (lang === 'en') {
    const prose = raw.replace(/^\s*title: .*$/gm, ''); // source titles are quoted as published
    if (EM_DASH.test(prose)) err(file, 'em dash in English prose (see docs/style.md)');
  }
}

function checkSections(file: string, body: string, sections: readonly string[]) {
  const headings = [...body.matchAll(/^##\s+(.+?)\s*$/gm)].map((m) => m[1]);
  let last = -1;
  for (const s of sections) {
    const i = headings.indexOf(s);
    if (i === -1) err(file, `missing section "## ${s}"`);
    else if (i < last) err(file, `section "## ${s}" is out of order`);
    else last = i;
  }
}

/** Visit every `src: [...]` list anywhere in an object, with the claim's value when present. */
function walkClaims(
  node: unknown,
  path: string,
  visit: (path: string, src: string[], value: unknown, hasValue: boolean) => void,
) {
  if (Array.isArray(node)) node.forEach((n, i) => walkClaims(n, `${path}[${i}]`, visit));
  else if (node && typeof node === 'object') {
    const o = node as Record<string, unknown>;
    if (Array.isArray(o.src)) visit(path, o.src as string[], o.value, 'value' in o);
    for (const [k, v] of Object.entries(o)) if (k !== 'sources') walkClaims(v, path ? `${path}.${k}` : k, visit);
  }
}

function checkSources(file: string, data: { sources: { id: string; url: string; kind: string }[] }, requireAllCited: boolean) {
  const ids = data.sources.map((s) => s.id);
  const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dup.length) err(file, `duplicate source ids: ${dup.join(', ')}`);
  const urls = data.sources.map((s) => s.url);
  const dupUrl = urls.filter((u, i) => urls.indexOf(u) !== i);
  if (dupUrl.length) err(file, `duplicate source urls: ${dupUrl.join(', ')}`);
  if (!data.sources.some((s) => s.kind === 'primary')) err(file, 'needs at least one primary source');
  const used = new Set<string>();
  walkClaims(data, '', (path, src, value, hasValue) => {
    for (const s of src) {
      used.add(s);
      if (!ids.includes(s)) err(file, `${path}: unknown source id "${s}"`);
    }
    // A known value needs a source; `unknown` is the honest alternative.
    if (hasValue && value !== UNKNOWN && src.length === 0) err(file, `${path}: value without src (use "unknown" if unverified)`);
  });
  if (requireAllCited) for (const s of data.sources) if (!used.has(s.id)) err(file, `source "${s.id}" is never cited`);
}

/** order key: a month-only or year-only date sorts at the end of its period */
const dateKey = (d: string) => (d + '-99-99').slice(0, 10);

type Col = keyof typeof SECTIONS | 'glossary' | 'trials';
/** collections whose body has no fixed sections */
const hasSections = (col: Col): col is keyof typeof SECTIONS => col in SECTIONS;

/** Parse the English base entries, then check and merge their ja overlays. */
function load<S extends z.ZodTypeAny>(col: Col, schema: S) {
  const dir = join(CONTENT, col);
  if (!existsSync(dir)) return [];
  const base = readCollection(col);
  const ok: { id: string; file: string; data: z.infer<S>; body: string }[] = [];
  for (const e of base) {
    checkText(e.file, readFileSync(join(CONTENT, '..', e.file), 'utf8'), 'en');
    if (!/^[a-z0-9-]+$/.test(e.id)) err(e.file, 'file name must be kebab-case');
    const r = schema.safeParse(e.data);
    if (!r.success) {
      for (const i of r.error.issues) err(e.file, `${i.path.join('.')}: ${i.message}`);
      continue;
    }
    if (hasSections(col)) checkSections(e.file, e.body, SECTIONS[col].en);
    ok.push({ ...e, data: r.data });
  }

  // ja overlays
  const jaDir = join(dir, 'ja');
  const ja: RawEntry[] = existsSync(jaDir) ? readCollection(`${col}/ja`) : [];
  const baseIds = new Set(base.map((e) => e.id));
  for (const o of ja) if (!baseIds.has(o.id)) err(o.file, `no English base content/${col}/${o.id}.md`);
  for (const e of ok) {
    const o = ja.find((x) => x.id === e.id);
    if (!o) {
      err(e.file, `missing Japanese overlay content/${col}/ja/${e.id}.md`);
      continue;
    }
    checkText(o.file, readFileSync(join(CONTENT, '..', o.file), 'utf8'), 'ja');
    for (const p of checkOverlay(e.data, o.data ?? {})) err(o.file, p);
    const merged = schema.safeParse(applyOverlay(e.data, o.data ?? {}));
    if (!merged.success) for (const i of merged.error.issues) err(o.file, `merged ${i.path.join('.')}: ${i.message}`);
    if (hasSections(col)) checkSections(o.file, o.body, SECTIONS[col].ja);
  }
  return ok;
}

/* ---------- load everything ---------- */

const methods = load('methods', methodSchema);
const roots = load('roots', rootSchema);
const eras = load('history', eraSchema);
const guides = load('guides', guideSchema);
const glossary = load('glossary', glossarySchema);
const logs = load('log', logSchema);
const trials = load('trials', trialSchema);

const methodIds = new Set(methods.map((m) => m.id));
const rootIds = new Set(roots.map((r) => r.id));

/* ---------- methods ---------- */

for (const { file, id, data: d } of methods) {
  checkSources(file, d, true);
  for (const rel of d.relations) {
    if (!methodIds.has(rel.target)) err(file, `relation target "${rel.target}" does not exist`);
    if (rel.target === id) err(file, 'relation points to itself');
  }
  for (const r of d.roots) if (!rootIds.has(r.target)) err(file, `root "${r.target}" does not exist in content/roots`);

  if (d.kind === 'concept' && d.radar) err(file, 'umbrella concepts are not rated: set radar: null');
  if (d.kind !== 'concept' && !d.radar) err(file, 'non-concept entries need a radar ring');
  if (d.radar) {
    const h = d.radar.history;
    for (let i = 1; i < h.length; i++) if (h[i].date < h[i - 1].date) err(file, 'radar.history must be in date order');
    if (h[h.length - 1].ring !== d.radar.ring) err(file, 'radar.ring differs from the last history ring');
    if (h[0].movement !== 'new') err(file, 'first radar.history entry must be movement: new');
  }
  if (d.kind !== 'concept' && d.tryIt.install.length === 0)
    err(file, 'methodologies, practices and toolkits need at least one install command');
  for (let i = 1; i < d.events.length; i++)
    if (dateKey(d.events[i].date) < dateKey(d.events[i - 1].date)) err(file, `events must be in date order ("${d.events[i].label}")`);
}

/* ---------- roots ---------- */

// roots cite their sources from the prose body, so unused ids are allowed
for (const { file, data } of roots) checkSources(file, data, false);

/* ---------- history ---------- */

const orders = new Set<number>();
for (const { file, data: d } of eras) {
  if (orders.has(d.order)) err(file, `duplicate era order ${d.order}`);
  orders.add(d.order);
  checkSources(file, d, true);
  for (const ev of d.events) {
    if (ev.src.length === 0) err(file, `event "${ev.label}" has no src`);
    for (const m of ev.methods) if (!methodIds.has(m)) err(file, `event "${ev.label}": method "${m}" does not exist`);
    for (const m of ev.roots) if (!rootIds.has(m)) err(file, `event "${ev.label}": root "${m}" does not exist`);
  }
  for (let i = 1; i < d.events.length; i++)
    if (dateKey(d.events[i].date) < dateKey(d.events[i - 1].date)) err(file, `events must be in date order ("${d.events[i].label}")`);
}

/* ---------- guides ---------- */

for (const { file, data } of guides) checkSources(file, data, false);

/* ---------- glossary ---------- */

for (const { file, data } of glossary) {
  for (const m of data.methods) if (!methodIds.has(m)) err(file, `method "${m}" does not exist`);
  checkSources(file, data, false);
}

/* ---------- log ---------- */

for (const { file, id, data } of logs) {
  if (!id.startsWith(data.date)) err(file, `file name must start with the entry date ${data.date}`);
  for (const m of data.methods) if (!methodIds.has(m)) err(file, `method "${m}" does not exist`);
  checkSources(file, data, false);
}

/* ---------- trials ---------- */

for (const { file, id, data: d } of trials) {
  if (!id.startsWith(d.started)) err(file, `file name must start with the start date ${d.started}`);
  if (d.method.id && !methodIds.has(d.method.id)) err(file, `method "${d.method.id}" does not exist`);
  if (d.ended && d.ended < d.started) err(file, 'ended is before started');
  for (let i = 1; i < d.log.length; i++) if (d.log[i].date < d.log[i - 1].date) err(file, 'log must be in date order');
  checkSources(file, d, true);
}

/* ---------- repo stats coverage ---------- */

const statsFile = join(CONTENT, 'data', 'repo-stats.json');
if (existsSync(statsFile)) {
  const stats = JSON.parse(readFileSync(statsFile, 'utf8')) as { repos: Record<string, unknown> };
  for (const m of methods)
    for (const r of m.data.repos) if (!stats.repos[r]) err(m.file, `repo "${r}" missing from repo-stats.json (run npm run sync:repos)`);
}

/* ---------- templates stay in step with the schema ---------- */

const TEMPLATES: [string, z.ZodTypeAny, keyof typeof SECTIONS | null][] = [
  ['method', methodSchema, 'methods'],
  ['root', rootSchema, 'roots'],
  ['era', eraSchema, 'history'],
  ['guide', guideSchema, 'guides'],
  ['glossary', glossarySchema, null],
  ['log', logSchema, 'log'],
  ['trial', trialSchema, null],
];
for (const [name, schema, col] of TEMPLATES) {
  for (const lang of ['en', 'ja'] as const) {
    const file = `templates/${lang === 'ja' ? 'ja/' : ''}${name}.md`;
    const path = join(ROOT, file);
    if (!existsSync(path)) {
      err(file, 'missing template');
      continue;
    }
    const m = readFileSync(path, 'utf8').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    if (!m) {
      err(file, 'missing frontmatter');
      continue;
    }
    const data = parseYaml(m[1]);
    if (lang === 'en') {
      const r = schema.safeParse(data);
      if (!r.success) for (const i of r.error.issues) err(file, `${i.path.join('.')}: ${i.message}`);
    }
    if (col) checkSections(file, m[2], SECTIONS[col][lang]);
  }
}

/* ---------- stray files ---------- */

for (const col of ['methods', 'roots', 'history', 'guides', 'glossary', 'log', 'trials']) {
  const dir = join(CONTENT, col);
  if (!existsSync(dir)) continue;
  for (const f of readdirSync(dir)) if (f !== 'ja' && !f.endsWith('.md')) err(`content/${col}/${f}`, 'unexpected file');
}

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log(
  `✓ content valid: ${methods.length} methods, ${roots.length} roots, ${eras.length} eras, ${guides.length} guides, ${glossary.length} glossary, ${logs.length} log, ${trials.length} trials (en + ja)`,
);
