import type { Method } from '../schema';

const D = { human: 0, mixed: 0.5, ai: 1 } as const;

/**
 * 0 = human drives, 1 = AI drives. Mean of initiation, decision and autonomy
 * (rescaled), skipping unknowns. null when nothing is known.
 */
export function driverScore(m: Pick<Method, 'driving' | 'autonomy'>): number | null {
  const parts: number[] = [];
  const i = m.driving.initiation.value;
  const d = m.driving.decision.value;
  const a = m.autonomy.value;
  if (i !== 'unknown') parts.push(D[i]);
  if (d !== 'unknown') parts.push(D[d]);
  if (a !== 'unknown') parts.push((a - 1) / 4);
  if (!parts.length) return null;
  return parts.reduce((x, y) => x + y, 0) / parts.length;
}
