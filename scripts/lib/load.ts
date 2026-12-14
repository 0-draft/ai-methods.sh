// Filesystem loader for scripts (CI validation, map export, repo sync).
// The site itself loads through Astro content collections; both use src/schema.
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parse } from 'yaml';
import type { z } from 'astro/zod';

export const ROOT = resolve(import.meta.dirname, '../..');
export const CONTENT = join(ROOT, 'content');

export interface RawEntry {
  id: string;
  file: string;
  data: unknown;
  body: string;
}

export function readCollection(dir: string): RawEntry[] {
  const abs = join(CONTENT, dir);
  return readdirSync(abs)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((f) => {
      const file = join(abs, f);
      const text = readFileSync(file, 'utf8');
      const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
      if (!m) throw new Error(`${dir}/${f}: missing frontmatter`);
      return { id: f.replace(/\.md$/, ''), file: `content/${dir}/${f}`, data: parse(m[1]), body: m[2] };
    });
}

export function parseCollection<S extends z.ZodTypeAny>(
  dir: string,
  schema: S,
): { id: string; file: string; data: z.infer<S>; body: string }[] {
  return readCollection(dir).map((e) => {
    const r = schema.safeParse(e.data);
    if (!r.success) {
      const msg = r.error.issues.map((i) => `  ${i.path.join('.')}: ${i.message}`).join('\n');
      throw new Error(`${e.file}: schema error\n${msg}`);
    }
    return { ...e, data: r.data };
  });
}
