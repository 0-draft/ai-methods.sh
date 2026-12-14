import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { eraSchema, glossarySchema, logSchema, methodSchema, rootSchema } from './schema';

// Content lives at the repo root (content/), not under src/:
// the Markdown is the product, the site only renders it.
const md = (dir: string) => glob({ pattern: '*.md', base: `./content/${dir}` });

export const collections = {
  methods: defineCollection({ loader: md('methods'), schema: methodSchema }),
  roots: defineCollection({ loader: md('roots'), schema: rootSchema }),
  history: defineCollection({ loader: md('history'), schema: eraSchema }),
  glossary: defineCollection({ loader: md('glossary'), schema: glossarySchema }),
  log: defineCollection({ loader: md('log'), schema: logSchema }),
};
