// Turn claim values into display text.
import type { Lang } from '../schema/i18n';
import { L } from './labels';

type Dict = Record<string, string>;

export function claimText(lang: Lang, axis: string, value: unknown): string {
  const t = L(lang);
  if (value === 'unknown' || value === undefined || value === null) return t.ui.unknown;
  const map: Record<string, Dict> = {
    initiation: t.driver,
    decision: t.driver,
    artifacts: t.artifact,
    lifecycle: t.phase,
    teamScale: t.scale,
    verification: t.verify,
    maturity: t.maturity,
  };
  if (axis === 'autonomy') return `${value} / 5`;
  const d = map[axis];
  const sep = lang === 'ja' ? '、' : ', ';
  if (Array.isArray(value)) return value.map((v) => (d ? d[v] ?? v : v)).join(sep);
  return d ? d[String(value)] ?? String(value) : String(value);
}
