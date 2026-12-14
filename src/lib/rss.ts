import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import type { Lang } from '../schema/i18n';
import { getLog } from './content';
import { L } from './labels';
import { href } from './paths';

export async function logFeed(ctx: APIContext, lang: Lang) {
  const t = L(lang);
  const logs = await getLog(lang);
  return rss({
    title: `${t.ui.siteName}: ${t.ui.nav.log}`,
    description: t.ui.tagline,
    site: ctx.site!,
    items: logs.map((l) => ({
      title: l.data.title,
      pubDate: new Date(`${l.data.date}T00:00:00Z`),
      link: href(lang, `log/${l.id}/`),
      categories: [t.change[l.data.change], ...l.data.methods],
    })),
    customData: `<language>${lang}</language>`,
  });
}
