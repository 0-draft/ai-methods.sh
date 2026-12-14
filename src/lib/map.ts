// "Who's driving?" map, rendered to an SVG string at build time.
// Used by the home page and by scripts/export-map.ts (README image), so it
// must stay free of Astro imports.
import type { Method, Root } from '../schema';
import { L } from './labels';
import type { Lang } from '../schema/i18n';
import { driverScore } from './driver';

export interface MapMethod {
  id: string;
  data: Pick<Method, 'name' | 'kind' | 'driving' | 'autonomy' | 'relations' | 'roots' | 'radar'>;
}
export interface MapRoot {
  id: string;
  data: Pick<Root, 'name' | 'aka'>;
}

export interface MapOptions {
  /** href prefix, e.g. "/ai-methods.sh/" */
  base: string;
  lang: Lang;
  /** standalone = self-contained colours for use as an <img> (README) */
  standalone?: boolean;
}

const W = 1120;
const X0 = 170;
const X1 = W - 60;
const BAND_H = 96;
const TOP = 70;
const BANDS = ['concept', 'methodology', 'practice', 'toolkit'] as const;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** rough text width: CJK glyphs are ~1em, latin ~0.58em */
export function textWidth(s: string, size: number) {
  let w = 0;
  for (const ch of s) w += /[　-鿿＀-￯]/.test(ch) ? size * 1.02 : /[A-Z]/.test(ch) ? size * 0.68 : size * 0.58;
  return w;
}

interface Placed {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  score: number | null;
  root: boolean;
  href: string;
  full?: string;
}

/** push overlapping boxes apart horizontally inside one band, keeping order */
function declutter(nodes: Placed[], gap = 14) {
  nodes.sort((a, b) => a.x - b.x);
  for (let pass = 0; pass < 40; pass++) {
    let moved = false;
    for (let i = 1; i < nodes.length; i++) {
      const a = nodes[i - 1];
      const b = nodes[i];
      const overlap = a.x + a.w / 2 + gap - (b.x - b.w / 2);
      if (overlap > 0) {
        a.x -= overlap / 2;
        b.x += overlap / 2;
        moved = true;
      }
    }
    // keep inside the plot
    for (const n of nodes) {
      n.x = Math.max(X0 + n.w / 2 - 40, Math.min(X1 - n.w / 2, n.x));
    }
    if (!moved) break;
  }
}

export function layoutMap(methods: MapMethod[], roots: MapRoot[]) {
  const placed: Placed[] = [];
  for (const [bi, kind] of BANDS.entries()) {
    const band = methods
      .filter((m) => m.data.kind === kind)
      .map((m): Placed => {
        const score = driverScore(m.data);
        const label = m.data.name;
        const w = textWidth(label, 15) + 40;
        return {
          id: m.id,
          label,
          x: X0 + (score ?? 0.5) * (X1 - X0),
          y: TOP + bi * BAND_H + BAND_H / 2,
          w,
          h: 34,
          score,
          root: false,
          href: `methods/${m.id}/`,
        };
      });
    declutter(band);
    placed.push(...band);
  }

  // roots sit under the methods that inherit them
  const rootY = TOP + BANDS.length * BAND_H + 70;
  const usedRoots = roots.filter((r) => methods.some((m) => m.data.roots.some((x) => x.target === r.id)));
  const rootNodes = usedRoots.map((r): Placed => {
    const heirs = methods.filter((m) => m.data.roots.some((x) => x.target === r.id));
    const xs = heirs.map((h) => placed.find((p) => p.id === h.id)!.x);
    // the shortest of name / aliases keeps the row readable (TDD, RAG, DDD...); the full name is in <title>
    const label = [r.data.name, ...r.data.aka].filter((x) => x.length >= 2).sort((a, b) => a.length - b.length)[0];
    return {
      id: r.id,
      label,
      x: xs.reduce((a, b) => a + b, 0) / xs.length,
      y: rootY,
      w: textWidth(label, 13) + 24,
      h: 28,
      score: null,
      root: true,
      full: r.data.name,
      href: `roots/#${r.id}`,
    };
  });
  // staggered rows so labels never collide
  rootNodes.sort((a, b) => a.x - b.x);
  const ROWS = 3;
  for (let r = 0; r < ROWS; r++) {
    const row = rootNodes.filter((_, i) => i % ROWS === r);
    row.forEach((n) => (n.y += r * 38));
    declutter(row, 16);
    placed.push(...row);
  }

  const height = rootNodes.length ? rootY + (ROWS - 1) * 38 + 70 : TOP + BANDS.length * BAND_H + 30;
  return { placed, height, rootY };
}

function curve(a: Placed, b: Placed) {
  const dy = b.y - a.y;
  if (Math.abs(dy) < 4) {
    // same band: arc above
    const mx = (a.x + b.x) / 2;
    const lift = Math.min(60, Math.abs(b.x - a.x) / 3);
    return `M${a.x},${a.y - a.h / 2} Q${mx},${a.y - a.h / 2 - lift} ${b.x},${b.y - b.h / 2}`;
  }
  const sy = a.y + (dy > 0 ? a.h / 2 : -a.h / 2);
  const ey = b.y + (dy > 0 ? -b.h / 2 : b.h / 2);
  const my = (sy + ey) / 2;
  return `M${a.x},${sy} C${a.x},${my} ${b.x},${my} ${b.x},${ey}`;
}

export function renderMap(methods: MapMethod[], roots: MapRoot[], opts: MapOptions): string {
  const { placed, height, rootY } = layoutMap(methods, roots);
  const t = L(opts.lang);
  const ja = opts.lang === 'ja';
  const byId = new Map(placed.filter((p) => !p.root).map((p) => [p.id, p]));
  const rootById = new Map(placed.filter((p) => p.root).map((p) => [p.id, p]));
  const out: string[] = [];

  out.push(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${height}" class="aim-map" role="img" aria-labelledby="aim-map-title aim-map-desc" font-family="ui-sans-serif, system-ui, -apple-system, 'Hiragino Sans', 'Noto Sans JP', sans-serif">`,
    `<title id="aim-map-title">${ja ? '誰が運転しているか: AI 駆動開発の手法マップ' : "Who's driving: a map of AI-driven development methods"}</title>`,
    `<desc id="aim-map-desc">${
      ja
        ? '横軸は作業を誰が運転するか (左が人間、右が AI)。縦は手法の種類。線は手法同士の関係、下段はもとになった考え方。'
        : 'Horizontal: who drives the work, human on the left, AI on the right. Vertical: kind of method. Lines show relations between methods; the bottom row shows the older ideas they build on.'
    }</desc>`,
  );

  if (opts.standalone) {
    out.push(`<style>
      .aim-map{--ink:#1b1f27;--muted:#5d6472;--line:#d3d8e0;--paper:#f5f7fa;--human:#2e4fd6;--ai:#b8236f;--compete:#a4361b}
      @media (prefers-color-scheme: dark){.aim-map{--ink:#e6e9ef;--muted:#9aa3b2;--line:#353c48;--paper:#141820;--human:#7d97ff;--ai:#f06aae;--compete:#f08a6b}}
    </style>`);
    out.push(`<rect width="${W}" height="${height}" fill="var(--paper)"/>`);
  }

  out.push(`<defs>
    <marker id="aim-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--muted)"/></marker>
    <linearGradient id="aim-axis" x1="0" x2="1"><stop offset="0" stop-color="var(--human)"/><stop offset="1" stop-color="var(--ai)"/></linearGradient>
  </defs>`);

  // axis
  const axisY = 34;
  out.push(
    `<g class="aim-axis">`,
    `<rect x="${X0 - 40}" y="${axisY - 3}" width="${X1 - X0 + 40}" height="6" rx="3" fill="url(#aim-axis)"/>`,
    `<text x="${X0 - 40}" y="${axisY - 12}" font-size="13" fill="var(--human)" font-weight="600">${t.ui.humanDrives}</text>`,
    `<text x="${X1}" y="${axisY - 12}" font-size="13" fill="var(--ai)" font-weight="600" text-anchor="end">${t.ui.aiDrives}</text>`,
    `</g>`,
  );

  // bands
  for (const [bi, kind] of BANDS.entries()) {
    const y = TOP + bi * BAND_H;
    out.push(
      `<line x1="20" x2="${W - 20}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-width="1"/>`,
      `<text x="24" y="${y + BAND_H / 2 + 5}" font-size="13" fill="var(--muted)" >${t.kind[kind]}</text>`,
    );
  }
  if (placed.some((p) => p.root)) {
    const y = rootY - 40;
    out.push(
      `<line x1="20" x2="${W - 20}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-width="1" stroke-dasharray="2 4"/>`,
      `<text x="24" y="${rootY + 22}" font-size="13" fill="var(--muted)">${ja ? 'もとになった' : 'Built on'}</text>`,
      `<text x="24" y="${rootY + 40}" font-size="13" fill="var(--muted)">${ja ? '考え方' : 'older ideas'}</text>`,
    );
  }

  // lineage edges (faint)
  out.push(`<g class="aim-edges-roots" fill="none">`);
  for (const m of methods) {
    const a = byId.get(m.id)!;
    for (const r of m.data.roots) {
      const b = rootById.get(r.target);
      if (!b) continue;
      out.push(
        `<path d="${curve(a, b)}" stroke="var(--line)" stroke-width="1" opacity="0.55" data-from="${m.id}" data-to="${r.target}" class="aim-edge aim-edge-root"/>`,
      );
    }
  }
  out.push(`</g>`);

  // method relations
  out.push(`<g class="aim-edges" fill="none">`);
  const seen = new Set<string>();
  for (const m of methods) {
    for (const rel of m.data.relations) {
      const a = byId.get(m.id);
      const b = byId.get(rel.target);
      if (!a || !b) continue;
      // competes / complements are symmetric: draw once
      if (rel.type === 'competes' || rel.type === 'complements') {
        const key = [m.id, rel.target].sort().join('|') + rel.type;
        if (seen.has(key)) continue;
        seen.add(key);
      }
      const style =
        rel.type === 'includes'
          ? `stroke="var(--muted)" stroke-width="1.6" marker-end="url(#aim-arrow)"`
          : rel.type === 'competes'
            ? `stroke="var(--compete)" stroke-width="1.6" stroke-dasharray="6 5"`
            : rel.type === 'complements'
              ? `stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="1 4" stroke-linecap="round"`
              : `stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="7 4" marker-end="url(#aim-arrow)"`;
      out.push(
        `<path d="${curve(a, b)}" ${style} data-from="${m.id}" data-to="${rel.target}" class="aim-edge"><title>${esc(a.label)} ${t.relation[rel.type]} ${esc(b.label)}</title></path>`,
      );
    }
  }
  out.push(`</g>`);

  // nodes
  out.push(`<g class="aim-nodes">`);
  for (const p of placed) {
    const x = p.x - p.w / 2;
    const y = p.y - p.h / 2;
    const pct = p.score === null ? 50 : Math.round(p.score * 100);
    const stroke = p.root ? 'var(--muted)' : `color-mix(in oklab, var(--human), var(--ai) ${pct}%)`;
    const href = opts.base + p.href;
    out.push(
      `<a href="${esc(href)}" class="aim-node${p.root ? ' aim-node-root' : ''}" data-node="${p.id}"${p.root ? ' data-root="1"' : ''}>`,
      p.full && p.full !== p.label ? `<title>${esc(p.full)}</title>` : '',
      `<rect x="${x}" y="${y}" width="${p.w}" height="${p.h}" rx="${p.h / 2}" fill="var(--paper)" stroke="${stroke}" stroke-width="${p.root ? 1 : 2}"${p.score === null && !p.root ? ' stroke-dasharray="4 3"' : ''}/>`,
      p.root
        ? ''
        : `<circle cx="${x + 14}" cy="${p.y}" r="4" fill="${stroke}"/>`,
      `<text x="${p.root ? p.x : p.x + 5}" y="${p.y + (p.root ? 4.5 : 5)}" font-size="${p.root ? 13 : 15}" text-anchor="middle" fill="var(--ink)" font-weight="${p.root ? 400 : 600}">${esc(p.label)}</text>`,
      `</a>`,
    );
  }
  out.push(`</g>`);

  // legend
  const ly = height - 18;
  const lg = ja
    ? ['包含', '派生・実装', '競合', '補完', '受け継いだ考え方', '位置が未確認']
    : ['includes', 'derives / implements', 'competes', 'complements', 'built on', 'position unverified'];
  let lx = X0;
  const item = (svg: string, label: string) => {
    const g = `<g transform="translate(${lx},0)">${svg}<text x="42" y="${ly}">${label}</text></g>`;
    lx += 50 + textWidth(label, 12) + 18;
    return g;
  };
  out.push(
    `<g font-size="12" fill="var(--muted)" class="aim-legend">`,
    item(`<line x1="0" x2="34" y1="${ly - 4}" y2="${ly - 4}" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#aim-arrow)"/>`, lg[0]),
    item(`<line x1="0" x2="34" y1="${ly - 4}" y2="${ly - 4}" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="7 4" marker-end="url(#aim-arrow)"/>`, lg[1]),
    item(`<line x1="0" x2="34" y1="${ly - 4}" y2="${ly - 4}" stroke="var(--compete)" stroke-width="1.6" stroke-dasharray="6 5"/>`, lg[2]),
    item(`<line x1="0" x2="34" y1="${ly - 4}" y2="${ly - 4}" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="1 4" stroke-linecap="round"/>`, lg[3]),
    item(`<line x1="0" x2="34" y1="${ly - 4}" y2="${ly - 4}" stroke="var(--line)" stroke-width="1.2"/>`, lg[4]),
    item(`<rect x="2" y="${ly - 12}" width="30" height="14" rx="7" fill="none" stroke="var(--muted)" stroke-dasharray="4 3"/>`, lg[5]),
    `</g>`,
  );

  out.push(`</svg>`);
  return out.join('\n');
}
