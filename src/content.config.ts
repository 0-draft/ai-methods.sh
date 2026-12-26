import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { eraSchema, glossarySchema, guideSchema, logSchema, methodSchema, rootSchema, trialSchema } from './schema';

// Content lives at the repo root (content/), not under src/:
// the Markdown is the product, the site only renders it.
//   content/<col>/<id>.md     English, canonical (all structured data)
//   content/<col>/ja/<id>.md  Japanese overlay (translated strings + body)
// The overlay shape is checked by scripts/validate.ts; here it is loaded as-is.
const en = (dir: string) => glob({ pattern: '*.md', base: `./content/${dir}` });
const ja = (dir: string) => glob({ pattern: '*.md', base: `./content/${dir}/ja` });
const overlay = z.record(z.string(), z.unknown()).nullable().default({});

export const collections = {
  methods: defineCollection({ loader: en('methods'), schema: methodSchema }),
  roots: defineCollection({ loader: en('roots'), schema: rootSchema }),
  history: defineCollection({ loader: en('history'), schema: eraSchema }),
  guides: defineCollection({ loader: en('guides'), schema: guideSchema }),
  glossary: defineCollection({ loader: en('glossary'), schema: glossarySchema }),
  log: defineCollection({ loader: en('log'), schema: logSchema }),
  trials: defineCollection({ loader: en('trials'), schema: trialSchema }),
  methodsJa: defineCollection({ loader: ja('methods'), schema: overlay }),
  rootsJa: defineCollection({ loader: ja('roots'), schema: overlay }),
  historyJa: defineCollection({ loader: ja('history'), schema: overlay }),
  guidesJa: defineCollection({ loader: ja('guides'), schema: overlay }),
  glossaryJa: defineCollection({ loader: ja('glossary'), schema: overlay }),
  logJa: defineCollection({ loader: ja('log'), schema: overlay }),
  trialsJa: defineCollection({ loader: ja('trials'), schema: overlay }),
};
