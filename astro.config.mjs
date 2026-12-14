// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// SITE / BASE let the same build serve a project page (kanywst.github.io/...)
// today and the custom domain (https://ai-methods.sh) once it resolves.
const site = process.env.SITE ?? 'https://0-draft.github.io';
const base = process.env.BASE ?? '/ai-methods.sh';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
