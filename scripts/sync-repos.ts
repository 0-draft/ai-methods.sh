// Fetch star count / last push / latest release for every repo listed in
// content/methods/*.md `repos:` and append a dated snapshot.
// Run: GITHUB_TOKEN=... npm run sync:repos   (weekly in .github/workflows/weekly.yml)
// With SYNC_SUMMARY=<file>, also writes a Markdown summary of what moved since
// the previous run (new releases, archived repos, star changes) for the weekly issue.
import { appendFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { methodSchema } from '../src/schema';
import type { RepoStats } from '../src/schema/stats';
import { CONTENT, parseCollection } from './lib/load';

const FILE = join(CONTENT, 'data', 'repo-stats.json');
const MAX_SNAPSHOTS = 104; // two years of weekly runs

const token = process.env.GITHUB_TOKEN;
if (!token) {
  console.error('GITHUB_TOKEN is required');
  process.exit(1);
}

async function gh(path: string) {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'ai-methods-sync',
      'X-GitHub-Api-Version': '2022-11-28',
    },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`${path}: ${res.status} ${await res.text()}`);
  return res.json();
}

const today = new Date().toISOString().slice(0, 10);
const prev: RepoStats = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : { generatedAt: '', repos: {} };

const wanted = [...new Set(parseCollection('methods', methodSchema).flatMap((m) => m.data.repos))].sort();
const next: RepoStats = { generatedAt: new Date().toISOString(), repos: {} };

for (const full of wanted) {
  const r = await gh(`/repos/${full}`);
  if (!r) throw new Error(`repo not found: ${full}`);
  const rel = await gh(`/repos/${full}/releases/latest`);
  const snapshots = (prev.repos[full]?.snapshots ?? []).filter((s) => s.date !== today);
  snapshots.push({ date: today, stars: r.stargazers_count });
  next.repos[full] = {
    stars: r.stargazers_count,
    forks: r.forks_count,
    openIssues: r.open_issues_count,
    pushedAt: r.pushed_at,
    createdAt: r.created_at,
    archived: r.archived,
    license: r.license?.spdx_id ?? null,
    latestRelease: rel ? { tag: rel.tag_name, publishedAt: rel.published_at } : null,
    snapshots: snapshots.slice(-MAX_SNAPSHOTS),
  };
  console.log(`${full}: ★${r.stargazers_count} pushed ${r.pushed_at}`);
}

writeFileSync(FILE, JSON.stringify(next, null, 2) + '\n');
console.log(`wrote ${Object.keys(next.repos).length} repos to content/data/repo-stats.json`);

const summaryFile = process.env.SYNC_SUMMARY;
if (summaryFile) {
  const lines: string[] = [];
  const releases = wanted.filter((r) => {
    const now = next.repos[r].latestRelease;
    return now && now.tag !== prev.repos[r]?.latestRelease?.tag;
  });
  lines.push('### New releases since the last sync', '');
  if (releases.length)
    for (const r of releases) {
      const rel = next.repos[r].latestRelease!;
      lines.push(`- [${r} ${rel.tag}](https://github.com/${r}/releases/tag/${encodeURIComponent(rel.tag)}) (${rel.publishedAt.slice(0, 10)})`);
    }
  else lines.push('None.');
  lines.push('', '### Stars', '', '| Repo | Stars | Change |', '| --- | --- | --- |');
  for (const r of wanted) {
    const before = prev.repos[r]?.stars;
    const now = next.repos[r].stars;
    const diff = before === undefined ? 'new' : `${now - before >= 0 ? '+' : ''}${now - before}`;
    lines.push(`| ${r} | ${now} | ${diff} |`);
  }
  const archived = wanted.filter((r) => next.repos[r].archived);
  if (archived.length) lines.push('', '### Archived', '', ...archived.map((r) => `- ${r}`));
  appendFileSync(summaryFile, lines.join('\n') + '\n');
}
