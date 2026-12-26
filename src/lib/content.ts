// Astro-side data access: English entries merged with their Japanese overlays.
import { getCollection, render, type CollectionEntry } from 'astro:content';
import type { Era, GlossaryEntry, Guide, LogEntry, Method, Root, Trial } from '../schema';
import { applyOverlay, type Lang } from '../schema/i18n';
import stats from '../../content/data/repo-stats.json';
import type { RepoStats } from '../schema/stats';

type Base = 'methods' | 'roots' | 'history' | 'guides' | 'glossary' | 'log' | 'trials';
type DataOf = { methods: Method; roots: Root; history: Era; guides: Guide; glossary: GlossaryEntry; log: LogEntry; trials: Trial };

export interface Localized<T> {
  id: string;
  data: T;
  /** render the body in the requested language */
  render: () => ReturnType<typeof render>;
  /** path of the file that holds this language's prose (for "edit on GitHub") */
  file: string;
  /** the body rendered to HTML, for views that place sections separately */
  html: string;
}

/** split rendered body HTML at each h2: [{ title, html }] with the heading removed */
export function bodySections(html: string) {
  return html
    .split(/(?=<h2[\s>])/)
    .filter((part) => part.startsWith('<h2'))
    .map((part) => {
      const m = part.match(/^<h2[^>]*>([\s\S]*?)<\/h2>/)!;
      return { title: m[1].replace(/<[^>]+>/g, ''), html: part.slice(m[0].length) };
    });
}

async function localized<C extends Base>(col: C, lang: Lang): Promise<Localized<DataOf[C]>[]> {
  const base = (await getCollection(col)) as CollectionEntry<C>[];
  const ja = lang === 'ja' ? await getCollection(`${col}Ja` as `${C}Ja`) : [];
  return base.map((e) => {
    const o = ja.find((x) => x.id === e.id);
    const data = o ? applyOverlay(e.data as DataOf[C], o.data) : (e.data as DataOf[C]);
    return {
      id: e.id,
      data,
      render: () => render((o ?? e) as CollectionEntry<C>),
      file: o ? `content/${col}/ja/${e.id}.md` : `content/${col}/${e.id}.md`,
      html: ((o ?? e) as { rendered?: { html: string } }).rendered?.html ?? '',
    };
  });
}

export const getMethods = (lang: Lang) =>
  localized('methods', lang).then((xs) => xs.sort((a, b) => a.data.name.localeCompare(b.data.name)));
export const getRoots = (lang: Lang) =>
  localized('roots', lang).then((xs) =>
    xs.sort((a, b) => String(a.data.firstSeen.value).localeCompare(String(b.data.firstSeen.value))),
  );
export const getEras = (lang: Lang) => localized('history', lang).then((xs) => xs.sort((a, b) => a.data.order - b.data.order));
export const getGuides = (lang: Lang) => localized('guides', lang);
export const getGlossary = (lang: Lang) =>
  localized('glossary', lang).then((xs) => xs.sort((a, b) => a.data.term.localeCompare(b.data.term)));
export const getLog = (lang: Lang) => localized('log', lang).then((xs) => xs.sort((a, b) => b.data.date.localeCompare(a.data.date)));
export const getTrials = (lang: Lang) =>
  localized('trials', lang).then((xs) => xs.sort((a, b) => b.data.started.localeCompare(a.data.started) || a.id.localeCompare(b.id)));

/* ---------- repo stats ---------- */

export const repoStats = stats as RepoStats;

export function repoSummary(repos: string[]) {
  const rows = repos.map((r) => ({ repo: r, s: repoStats.repos[r] })).filter((x) => x.s);
  if (!rows.length) return null;
  const main = rows[0];
  return {
    repo: main.repo,
    stars: main.s.stars,
    pushedAt: main.s.pushedAt,
    release: main.s.latestRelease,
    archived: main.s.archived,
    delta30: starDelta(main.s.snapshots, 30),
    deltaSince: deltaSince(main.s.snapshots, 30),
  };
}

/** stars gained over roughly `days` days, from the stored weekly snapshots; null if no history yet */
export function starDelta(snaps: { date: string; stars: number }[], days: number): number | null {
  if (snaps.length < 2) return null;
  const last = snaps[snaps.length - 1];
  const cutoff = new Date(new Date(last.date).getTime() - days * 864e5).toISOString().slice(0, 10);
  const ref = [...snaps].reverse().find((s) => s.date <= cutoff) ?? snaps[0];
  if (ref === last) return null;
  return last.stars - ref.stars;
}

/** first date the star delta is measured from, as M/D */
export function deltaSince(snaps: { date: string; stars: number }[], days: number): string | null {
  if (snaps.length < 2) return null;
  const last = snaps[snaps.length - 1];
  const cutoff = new Date(new Date(last.date).getTime() - days * 864e5).toISOString().slice(0, 10);
  const ref = [...snaps].reverse().find((s) => s.date <= cutoff) ?? snaps[0];
  return `${Number(ref.date.slice(5, 7))}/${Number(ref.date.slice(8, 10))}`;
}

export function agoText(iso: string, ja: boolean) {
  const n = daysSince(iso);
  if (n === 0) return ja ? '当日' : 'same day';
  return ja ? `${n} 日前` : `${n} day${n === 1 ? '' : 's'} ago`;
}

/** days since an ISO timestamp, relative to the last sync (keeps builds reproducible) */
export function daysSince(iso: string) {
  const now = new Date(repoStats.generatedAt).getTime();
  return Math.max(0, Math.round((now - new Date(iso).getTime()) / 864e5));
}
