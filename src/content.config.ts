import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { glossarySchema, logSchema, methodSchema } from './schema';

// Content lives at the repo root (content/), not under src/:
// the Markdown is the product, the site only renders it.
const methods = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/methods' }),
  schema: methodSchema,
});

const glossary = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/glossary' }),
  schema: glossarySchema,
});

const log = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/log' }),
  schema: logSchema,
});

export const collections = { methods, glossary, log };
