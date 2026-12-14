export interface RepoStat {
  stars: number;
  forks: number;
  openIssues: number;
  pushedAt: string;
  createdAt: string;
  archived: boolean;
  license: string | null;
  latestRelease: { tag: string; publishedAt: string } | null;
  /** one snapshot per sync day, oldest first, capped */
  snapshots: { date: string; stars: number }[];
}

export interface RepoStats {
  generatedAt: string;
  repos: Record<string, RepoStat>;
}
