import type { APIContext } from 'astro';
import { logFeed } from '../../../lib/rss';

export const GET = (ctx: APIContext) => logFeed(ctx, 'ja');
