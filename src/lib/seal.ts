// The marks used in every sign-off box: a round vermilion seal when a human
// approves, a square ink stamp when the AI does. Shape and letter carry the
// meaning as well as colour. Returns HTML so client-built tables can use it too.
import type { Lang } from '../schema/i18n';

export type Approver = 'human' | 'ai' | 'mixed';

const TILT = [-7, 4, -3, 8, -5, 3, 6];

export function sealHtml(who: Approver, lang: Lang, i = 0): string {
  const human = `<span class="seal seal-human" style="--tilt:${TILT[i % TILT.length]}deg">${lang === 'ja' ? '人' : 'H'}</span>`;
  const ai = '<span class="seal seal-ai">AI</span>';
  return who === 'human' ? human : who === 'ai' ? ai : human + ai;
}
