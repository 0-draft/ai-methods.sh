// CI gate: schema, cross references, sourcing rules, body structure, leftovers.
// Run: npm run validate
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  glossarySchema,
  LOG_SECTIONS,
  logSchema,
  METHOD_SECTIONS,
  methodSchema,
  UNKNOWN,
} from '../src/schema';
import { CONTENT, readCollection } from './lib/load';

const errors: string[] = [];
const err = (file: string, msg: string) => errors.push(`${file}: ${msg}`);

// Leftover markers that must never ship. Checked case-sensitively on word boundaries.
const FORBIDDEN = [/\bTODO\b/, /\bTBD\b/, /\bFIXME\b/, /lorem ipsum/i, /example\.(com|org)/, /\bXXX\b/];

function checkForbidden(file: string, text: string) {
  for (const re of FORBIDDEN) if (re.test(text)) err(file, `contains placeholder marker ${re}`);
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

/** Collect every `src: [...]` list anywhere in an object, with the claim's value when present. */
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

function checkSources(file: string, data: { sources: { id: string; url: string }[] }) {
  const ids = data.sources.map((s) => s.id);
  const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dup.length) err(file, `duplicate source ids: ${dup.join(', ')}`);
  const urls = data.sources.map((s) => s.url);
  const dupUrl = urls.filter((u, i) => urls.indexOf(u) !== i);
  if (dupUrl.length) err(file, `duplicate source urls: ${dupUrl.join(', ')}`);
  const used = new Set<string>();
  walkClaims(data, '', (path, src, value, hasValue) => {
    for (const s of src) {
      used.add(s);
      if (!ids.includes(s)) err(file, `${path}: unknown source id "${s}"`);
    }
    // A known value needs a source; `unknown` is the honest alternative.
    if (hasValue && value !== UNKNOWN && src.length === 0) err(file, `${path}: value without src (use "unknown" if unverified)`);
  });
  return used;
}

/* ---------- methods ---------- */

const methodEntries = readCollection('methods');
const methodIds = new Set(methodEntries.map((e) => e.id));
const parsedMethods: { id: string; file: string; data: ReturnType<typeof methodSchema.parse> }[] = [];

for (const e of methodEntries) {
  const raw = readFileSync(join(CONTENT, '..', e.file), 'utf8');
  checkForbidden(e.file, raw);
  const r = methodSchema.safeParse(e.data);
  if (!r.success) {
    for (const i of r.error.issues) err(e.file, `${i.path.join('.')}: ${i.message}`);
    continue;
  }
  const d = r.data;
  parsedMethods.push({ id: e.id, file: e.file, data: d });
  if (!/^[a-z0-9-]+$/.test(e.id)) err(e.file, 'file name must be kebab-case');
  checkSections(e.file, e.body, METHOD_SECTIONS);

  const used = checkSources(e.file, d);
  for (const s of d.sources) if (!used.has(s.id)) err(e.file, `source "${s.id}" is never cited`);
  if (!d.sources.some((s) => s.kind === 'primary')) err(e.file, 'needs at least one primary source');

  for (const rel of d.relations) {
    if (!methodIds.has(rel.target)) err(e.file, `relation target "${rel.target}" does not exist`);
    if (rel.target === e.id) err(e.file, 'relation points to itself');
  }

  if (d.kind === 'concept' && d.radar) err(e.file, 'umbrella concepts are not rated: set radar: null');
  if (d.kind !== 'concept' && !d.radar) err(e.file, 'non-concept entries need a radar ring');
  if (d.radar) {
    const h = d.radar.history;
    for (let i = 1; i < h.length; i++) if (h[i].date < h[i - 1].date) err(e.file, 'radar.history must be in date order');
    const lastRing = h[h.length - 1].ring;
    if (lastRing !== d.radar.ring) err(e.file, `radar.ring (${d.radar.ring}) differs from last history ring (${lastRing})`);
    if (h[0].movement !== 'new') err(e.file, 'first radar.history entry must be movement: new');
  }

  if (d.kind !== 'concept' && d.tryIt.install.length === 0)
    err(e.file, 'methodologies, practices and toolkits need at least one install command');
}

/* ---------- glossary ---------- */

for (const e of readCollection('glossary')) {
  checkForbidden(e.file, readFileSync(join(CONTENT, '..', e.file), 'utf8'));
  const r = glossarySchema.safeParse(e.data);
  if (!r.success) {
    for (const i of r.error.issues) err(e.file, `${i.path.join('.')}: ${i.message}`);
    continue;
  }
  for (const m of r.data.methods) if (!methodIds.has(m)) err(e.file, `method "${m}" does not exist`);
  const ids = r.data.sources.map((s) => s.id);
  if (new Set(ids).size !== ids.length) err(e.file, 'duplicate source ids');
}

/* ---------- log ---------- */

for (const e of readCollection('log')) {
  checkForbidden(e.file, readFileSync(join(CONTENT, '..', e.file), 'utf8'));
  const r = logSchema.safeParse(e.data);
  if (!r.success) {
    for (const i of r.error.issues) err(e.file, `${i.path.join('.')}: ${i.message}`);
    continue;
  }
  if (!e.id.startsWith(r.data.date)) err(e.file, `file name must start with the entry date ${r.data.date}`);
  for (const m of r.data.methods) if (!methodIds.has(m)) err(e.file, `method "${m}" does not exist`);
  checkSections(e.file, e.body, LOG_SECTIONS);
}

/* ---------- repo stats coverage ---------- */

const statsFile = join(CONTENT, 'data', 'repo-stats.json');
if (existsSync(statsFile)) {
  const stats = JSON.parse(readFileSync(statsFile, 'utf8')) as { repos: Record<string, unknown> };
  for (const m of parsedMethods)
    for (const r of m.data.repos) if (!stats.repos[r]) err(m.file, `repo "${r}" missing from repo-stats.json (run npm run sync:repos)`);
}

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log(`✓ content valid (${methodEntries.length} methods)`);
