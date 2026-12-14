import type { Lang } from '../schema/i18n';

const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Build a site URL for a language. `p` is relative, e.g. "methods/ai-dlc/". */
export function href(lang: Lang, p = '') {
  return BASE + (lang === 'ja' ? 'ja/' : '') + p.replace(/^\//, '');
}

/** Same page in the other language */
export function switchLang(pathname: string, to: Lang) {
  const rest = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname.replace(/^\//, '');
  const bare = rest.replace(/^ja\/?/, '');
  return href(to, bare);
}

export const REPO_URL = 'https://github.com/0-draft/ai-methods.sh';
export const editUrl = (file: string) => `${REPO_URL}/edit/main/${file}`;

/** "2025-07" → "Jul 2025" / "2025年7月" keeping the stored precision */
export function fmtDate(d: string, lang: Lang) {
  const [y, m, day] = d.split('-');
  if (lang === 'ja') return `${y}年${m ? `${Number(m)}月` : ''}${day ? `${Number(day)}日` : ''}`;
  if (!m) return y;
  const mon = new Date(Date.UTC(2000, Number(m) - 1, 1)).toLocaleString('en', { month: 'short', timeZone: 'UTC' });
  return day ? `${Number(day)} ${mon} ${y}` : `${mon} ${y}`;
}

export const fmtNum = (n: number, lang: Lang) => n.toLocaleString(lang === 'ja' ? 'ja-JP' : 'en-US');
