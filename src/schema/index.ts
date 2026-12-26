// Single source of truth for every frontmatter shape.
// Imported by src/content.config.ts (Astro) and scripts/* (CI / tooling).
import { z } from 'astro/zod';

/* ---------- enums ---------- */

export const KINDS = ['concept', 'methodology', 'practice', 'toolkit'] as const;
export const DRIVERS = ['human', 'mixed', 'ai'] as const;
export const ARTIFACTS = [
  'requirements',
  'spec',
  'design',
  'plan',
  'tasks',
  'code',
  'tests',
  'context',
  'decision-log',
] as const;
export const PHASES = [
  'requirements',
  'design',
  'implementation',
  'testing',
  'review',
  'deploy',
  'operations',
] as const;
export const SCALES = ['solo', 'team', 'enterprise'] as const;
export const VERIFICATION = [
  'human-review',
  'tests',
  'ai-review',
  'ci',
  'phase-gates',
] as const;
export const MATURITY = ['emerging', 'growing', 'established', 'declining'] as const;
export const NOVELTY = ['new', 'mixed', 'rebundle'] as const;
export const RINGS = ['adopt', 'trial', 'assess', 'hold'] as const;
export const MOVEMENTS = ['new', 'in', 'out', 'unchanged'] as const;
export const STANCES = ['adopted', 'restricted'] as const;
export const EVIDENCE = ['self', 'vendor', 'independent'] as const;
export const RELATIONS = [
  'includes',
  'derives-from',
  'implements',
  'competes',
  'complements',
] as const;
export const LOG_CHANGES = ['new', 'update', 'release', 'deprecation', 'analysis'] as const;

/** kinds of work a trial can be about */
export const LAYERS = ['development', 'spec', 'craft', 'operations', 'support', 'verification'] as const;
/** trial = in use on recurring work, not proven; in-progress = one task, not finished; finished = has a verdict */
export const TRIAL_STATUS = ['trial', 'in-progress', 'finished'] as const;
export const VERDICTS = ['keep', 'limited', 'drop'] as const;

export const UNKNOWN = 'unknown' as const;

/* ---------- primitives ---------- */

/** YYYY, YYYY-MM or YYYY-MM-DD. Precision is kept, never invented. */
// YAML parsers turn `2004` into a number and `2025-07-14` into a Date
// (Astro's frontmatter parser does the latter). Normalise both back to text.
const asDateText = (v: unknown) =>
  v instanceof Date ? v.toISOString().slice(0, 10) : typeof v === 'number' ? String(v) : v;
export const fuzzyDate = z.preprocess(
  asDateText,
  z.string().regex(/^\d{4}(-\d{2}(-\d{2})?)?$/, 'date must be YYYY, YYYY-MM or YYYY-MM-DD'),
);
export const isoDate = z.preprocess(
  asDateText,
  z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'date must be YYYY-MM-DD'),
);

/** ids of entries in this file's `sources` list */
const srcIds = z.array(z.string()).default([]);

export const source = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  url: z.url(),
  title: z.string().min(1),
  /** primary = the proposer / vendor / repo itself; secondary = reporting or analysis */
  kind: z.enum(['primary', 'secondary']),
  checked: isoDate,
});

/** A claim: a value plus the sources that support it. `unknown` renders as 「未確認」. */
const claim = <T extends z.ZodTypeAny>(value: T) =>
  z.object({
    value: z.union([value, z.literal(UNKNOWN)]),
    src: srcIds,
    note: z.string().optional(),
  });

/* ---------- methods ---------- */

export const methodSchema = z.object({
  name: z.string(),
  aka: z.array(z.string()).default([]),
  kind: z.enum(KINDS),
  /** one sentence, plain, no marketing */
  summary: z.string().min(10).max(240),
  sources: z.array(source).min(1),

  driving: z.object({
    initiation: claim(z.enum(DRIVERS)),
    decision: claim(z.enum(DRIVERS)),
    gates: z
      .array(
        z.object({
          phase: z.enum(PHASES),
          approver: z.enum(DRIVERS),
          what: z.string(),
          src: srcIds,
        }),
      )
      .default([]),
    gatesNote: z.string().optional(),
  }),
  artifacts: claim(z.array(z.enum(ARTIFACTS)).min(1)),
  lifecycle: claim(z.array(z.enum(PHASES)).min(1)),
  teamScale: claim(z.array(z.enum(SCALES)).min(1)),
  /** 1 = completion, 2 = chat/pair, 3 = task agent under review, 4 = multi-step agent with gates, 5 = unattended */
  autonomy: claim(z.number().int().min(1).max(5)),
  verification: claim(z.array(z.enum(VERIFICATION)).min(1)),
  origin: z.object({
    proposers: z.array(z.string()).default([]),
    org: z.string().optional(),
    firstSeen: claim(fuzzyDate),
  }),
  maturity: claim(z.enum(MATURITY)),
  novelty: z.object({
    verdict: z.enum(NOVELTY),
    newElements: z.array(z.string()).default([]),
    rebundledFrom: z.array(z.string()).default([]),
    src: srcIds,
  }),

  /** Editorial judgement. `null` for umbrella concepts, which are not rated. */
  radar: z
    .object({
      ring: z.enum(RINGS),
      rationale: z.string().min(10),
      history: z
        .array(
          z.object({
            date: isoDate,
            ring: z.enum(RINGS),
            movement: z.enum(MOVEMENTS),
            note: z.string(),
          }),
        )
        .min(1),
    })
    .nullable(),

  relations: z
    .array(
      z.object({
        type: z.enum(RELATIONS),
        target: z.string(),
        note: z.string().optional(),
        src: srcIds,
      }),
    )
    .default([]),

  tryIt: z.object({
    install: z
      .array(z.object({ label: z.string(), cmd: z.string(), src: srcIds }))
      .default([]),
    minimal: z.array(z.string()).min(1).max(5),
  }),

  /** Pre-existing ideas this method builds on (content/roots/). */
  roots: z
    .array(
      z.object({
        target: z.string(),
        how: z.string(),
        /** true = the method's own docs name it; false = editorial inference */
        named: z.boolean(),
        src: srcIds,
      }),
    )
    .default([]),

  /**
   * Named organizations that reported using (or restricting) the method.
   * evidence: self = the organization's own publication or talk;
   * vendor = the method's owner wrote it up; independent = third-party reporting.
   */
  adoption: z
    .array(
      z.object({
        org: z.string(),
        date: fuzzyDate,
        stance: z.enum(STANCES).default('adopted'),
        what: z.string(),
        outcome: z.string().optional(),
        evidence: z.enum(EVIDENCE),
        src: z.array(z.string()).min(1),
      }),
    )
    .default([]),

  repos: z.array(z.string().regex(/^[\w.-]+\/[\w.-]+$/)).default([]),

  events: z
    .array(z.object({ date: fuzzyDate, label: z.string(), src: srcIds }))
    .default([]),

  updated: isoDate,
});

export type Method = z.infer<typeof methodSchema>;

/* ---------- roots: the ideas the methods are built from ---------- */

export const ROOT_KINDS = ['process', 'practice', 'principle', 'technique'] as const;

export const rootSchema = z.object({
  name: z.string(),
  aka: z.array(z.string()).default([]),
  kind: z.enum(ROOT_KINDS),
  summary: z.string().min(10).max(200),
  proposers: z.array(z.string()).default([]),
  firstSeen: claim(fuzzyDate),
  sources: z.array(source).min(1),
  updated: isoDate,
});

export type Root = z.infer<typeof rootSchema>;

/* ---------- history: eras ---------- */

export const eraSchema = z.object({
  title: z.string(),
  order: z.number().int(),
  from: fuzzyDate,
  to: fuzzyDate.nullable(),
  /** who was driving in this era */
  driver: z.enum(DRIVERS),
  summary: z.string().min(10).max(240),
  events: z
    .array(
      z.object({
        date: fuzzyDate,
        label: z.string(),
        src: srcIds,
        methods: z.array(z.string()).default([]),
        roots: z.array(z.string()).default([]),
      }),
    )
    .min(1),
  sources: z.array(source).min(1),
  updated: isoDate,
});

export type Era = z.infer<typeof eraSchema>;

/* ---------- guides ---------- */

export const guideSchema = z.object({
  title: z.string(),
  summary: z.string().min(10).max(240),
  sources: z.array(source).min(1),
  updated: isoDate,
});

export type Guide = z.infer<typeof guideSchema>;

/* ---------- glossary ---------- */

export const glossarySchema = z.object({
  term: z.string(),
  full: z.string().optional(),
  aliases: z.array(z.string()).default([]),
  summary: z.string().min(10).max(200),
  confusedWith: z
    .array(z.object({ term: z.string(), difference: z.string() }))
    .default([]),
  methods: z.array(z.string()).default([]),
  sources: z.array(source).min(1),
  updated: isoDate,
});

export type GlossaryEntry = z.infer<typeof glossarySchema>;

/* ---------- log ---------- */

export const logSchema = z.object({
  date: isoDate,
  title: z.string(),
  change: z.enum(LOG_CHANGES),
  methods: z.array(z.string()).default([]),
  sources: z.array(source).min(1),
});

export type LogEntry = z.infer<typeof logSchema>;

/* ---------- trials: methods used on real work ---------- */

export const trialSchema = z
  .object({
    method: z.object({
      name: z.string(),
      url: z.url(),
      /** id in content/methods, when the method is listed there */
      id: z.string().optional(),
      /** true = a draft by one author, not an established method */
      prototype: z.boolean(),
    }),
    layer: z.enum(LAYERS),
    status: z.enum(TRIAL_STATUS),
    /** the real task it was used on */
    task: z.string().min(10),
    taskUrl: z.url().optional(),
    started: isoDate,
    ended: isoDate.nullable(),
    /** rough, e.g. "about 3 hours"; `unknown` when nobody kept track */
    timeSpent: z.string(),
    /** where it stands today, in one or two sentences */
    now: z.string().min(10),
    log: z.array(z.object({ date: isoDate, what: z.string(), src: srcIds })).min(1),
    worked: z.array(z.string()).default([]),
    heavy: z.array(z.string()).default([]),
    verdict: z.object({ value: z.enum(VERDICTS), note: z.string().min(10) }).nullable(),
    sources: z.array(source).min(1),
    updated: isoDate,
  })
  .refine((d) => (d.status === 'finished') === (d.verdict !== null), {
    path: ['verdict'],
    message: 'a finished trial needs a verdict, and only a finished trial has one',
  })
  .refine((d) => (d.status === 'finished') === (d.ended !== null), {
    path: ['ended'],
    message: 'a finished trial needs an end date, and only a finished trial has one',
  });

export type Trial = z.infer<typeof trialSchema>;

/* ---------- body structure ---------- */

export const SECTIONS = {
  methods: {
    en: ['In one line', "What's new and what's rebundled", "Where it fits and where it doesn't", 'Try it'],
    ja: ['概要', '新しい点と既存の実践の再構成', '向いている場面・向いていない場面', '試し方'],
  },
  roots: {
    en: ['The idea', 'How it carried into the AI era'],
    ja: ['考え方', 'AI 時代への継承'],
  },
  history: {
    en: ['What happened', 'Who was driving'],
    ja: ['経緯', '誰が運転していたか'],
  },
  guides: {
    en: ['What four companies did', '1. List the work', '2. Pick a method', '3. Try it on one piece of work', '4. Measure', '5. Widen it or stop'],
    ja: ['4 社が行ったこと', '1. 仕事を洗い出す', '2. 手法を選ぶ', '3. 1 件の仕事で試す', '4. 測る', '5. 広げるか、やめる'],
  },
  log: {
    en: ['What changed', 'Why it matters', 'What it overlaps with'],
    ja: ['何が変わったか', '変更の意義', '既存の何と重なるか'],
  },
} as const;
