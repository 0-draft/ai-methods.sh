// Translation overlays.
//
// content/<collection>/<id>.md      English, canonical: every structured value lives here.
// content/<collection>/ja/<id>.md   Japanese: only translatable strings, same shape, plus the body.
//
// A ja overlay may only contain string leaves under TRANSLATABLE keys, at
// paths that exist in the English entry. Arrays merge by index.

export const LANGS = ['en', 'ja'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

/** keys whose string values (or string arrays) are prose and get translated */
export const TRANSLATABLE = new Set([
  'name',
  'aka',
  'summary',
  'note',
  'what',
  'outcome',
  'gatesNote',
  'newElements',
  'rebundledFrom',
  'rationale',
  'how',
  'label',
  'minimal',
  'title',
  'term',
  'full',
  'difference',
  'org',
  'proposers',
  'task',
  'timeSpent',
  'now',
  'worked',
  'heavy',
]);

/** subtrees that are never translated (source titles stay in their original language) */
const FROZEN = new Set(['sources']);

type Json = unknown;

/** Pull the translatable strings out of an entry, keeping their shape. */
export function extractOverlay(data: Json, key = ''): Json {
  if (FROZEN.has(key)) return undefined;
  if (Array.isArray(data)) {
    if (TRANSLATABLE.has(key) && data.every((x) => typeof x === 'string')) return data;
    const out = data.map((x) => extractOverlay(x));
    return out.some((x) => x !== undefined) ? out.map((x) => (x === undefined ? {} : x)) : undefined;
  }
  if (data && typeof data === 'object') {
    const out: Record<string, Json> = {};
    for (const [k, v] of Object.entries(data)) {
      if (FROZEN.has(k)) continue;
      if (typeof v === 'string') {
        if (TRANSLATABLE.has(k)) out[k] = v;
      } else {
        const sub = extractOverlay(v, k);
        if (sub !== undefined) out[k] = sub;
      }
    }
    return Object.keys(out).length ? out : undefined;
  }
  return undefined;
}

/** Problems with an overlay relative to its English base. Empty = fine. */
export function checkOverlay(base: Json, overlay: Json, path = ''): string[] {
  const errs: string[] = [];
  const here = path || '(root)';
  if (Array.isArray(overlay)) {
    if (!Array.isArray(base)) return [`${here}: array in ja, not in en`];
    if (overlay.length !== base.length) errs.push(`${here}: ${overlay.length} items in ja, ${base.length} in en`);
    overlay.forEach((o, i) => errs.push(...checkOverlay(base[i], o, `${path}[${i}]`)));
    return errs;
  }
  if (overlay && typeof overlay === 'object') {
    if (!base || typeof base !== 'object' || Array.isArray(base)) return [`${here}: object in ja, not in en`];
    for (const [k, v] of Object.entries(overlay)) {
      const p = path ? `${path}.${k}` : k;
      const b = (base as Record<string, Json>)[k];
      if (b === undefined) errs.push(`${p}: not present in en`);
      else if (typeof v === 'string') {
        if (!TRANSLATABLE.has(k)) errs.push(`${p}: "${k}" is not a translatable key`);
        else if (typeof b !== 'string') errs.push(`${p}: string in ja, ${typeof b} in en`);
      } else errs.push(...checkOverlay(b, v, p));
    }
    return errs;
  }
  if (typeof overlay === 'string') return [];
  return [`${here}: only strings may be translated`];
}

/** Deep-merge an overlay onto its base. Arrays merge by index. */
export function applyOverlay<T>(base: T, overlay: Json): T {
  if (overlay === undefined || overlay === null) return base;
  if (Array.isArray(base) && Array.isArray(overlay)) {
    return base.map((b, i) => (i < overlay.length ? applyOverlay(b, overlay[i]) : b)) as T;
  }
  if (base && typeof base === 'object' && !Array.isArray(base) && overlay && typeof overlay === 'object') {
    const out: Record<string, Json> = { ...(base as Record<string, Json>) };
    for (const [k, v] of Object.entries(overlay as Record<string, Json>)) {
      out[k] = k in out ? applyOverlay(out[k], v) : out[k];
    }
    return out as T;
  }
  return (typeof overlay === typeof base ? overlay : base) as T;
}
