# AI Methods

Who's driving? A sourced field guide to AI-driven development methods: spec-driven development, AI-DLC, BMAD, Superpowers, context engineering and the rest, compared on the same axes.

[Site](https://0-draft.github.io/ai-methods.sh/) | [Methods](https://0-draft.github.io/ai-methods.sh/methods/) | [Compare](https://0-draft.github.io/ai-methods.sh/compare/) | [Radar](https://0-draft.github.io/ai-methods.sh/radar/) | [Adopt](https://0-draft.github.io/ai-methods.sh/adopt/) | [Practice](https://0-draft.github.io/ai-methods.sh/practice/) | [History](https://0-draft.github.io/ai-methods.sh/history/) | [Log (RSS)](https://0-draft.github.io/ai-methods.sh/log/rss.xml) | [日本語](README.ja.md)

[![Map of AI-driven development methods. Horizontal position shows who drives the work, from human on the left to AI on the right. Rows group umbrella terms, methodologies, practices and toolkits. Older ideas each method builds on sit at the bottom.](docs/map.svg)](https://0-draft.github.io/ai-methods.sh/)

New names for AI-assisted ways of building software show up every few weeks. Most pages about them are announcements, and they rarely say who approves what, what ends up in the repository, or which parts are older practice under a new label. This repository answers those questions for each method, with a source and a check date on every value.

## Methods

<!-- methods:start -->

| Method | Kind | Ring | In one line | Adopters | GitHub ★ |
| --- | --- | --- | --- | --- | --- |
| [Context Engineering](https://0-draft.github.io/ai-methods.sh/methods/context-engineering/) | Practice | Adopt | Designing everything passed to the LLM (instruction files, retrieved information, tools, compressed history) so that each inference gets the minimum it needs. | 4 |  |
| [Spec-Driven Development](https://0-draft.github.io/ai-methods.sh/methods/spec-driven-development/) | Methodology | Trial | Writing and reviewing the spec, plan and tasks in Markdown before the AI writes code, and keeping them as input for the AI. The best-known implementation is github/spec-kit. | 6 | [157k](https://github.com/github/spec-kit) |
| [Superpowers](https://0-draft.github.io/ai-methods.sh/methods/superpowers/) | Toolkit | Trial | A plugin that makes a coding agent follow a design → plan → TDD implementation → review procedure, written as skills. A human approves at design, plan and merge. | 0 | [345k](https://github.com/obra/superpowers) |
| [AI-DLC](https://0-draft.github.io/ai-methods.sh/methods/ai-dlc/) | Methodology | Assess | A development lifecycle defined by AWS. The AI proposes a plan and asks questions, and a human approves at the end of each stage. | 6 | [7.5k](https://github.com/awslabs/aidlc-workflows) |
| [BMAD Method](https://0-draft.github.io/ai-methods.sh/methods/bmad-method/) | Methodology | Assess | A framework that assigns roles such as analyst, PM, architect and developer to AI personas and runs the work from planning to implementation like an agile team. | 4 | [57k](https://github.com/bmad-code-org/BMAD-METHOD) |
| [Hyper-Agentic Engineering](https://0-draft.github.io/ai-methods.sh/methods/hyper-agentic-engineering/) | Methodology | Assess | Agents write all the code, tests and infrastructure. People set goals, judge outcomes, and improve the checks and context around the agents instead of fixing the output. | 0 |  |
| [Vibe Coding](https://0-draft.github.io/ai-methods.sh/methods/vibe-coding/) | Practice | Hold | Building by chatting with the AI, accepting all generated code without reading it, and checking only whether it seems to work. Named by Karpathy in February 2025. | 6 |  |
| [Agentic SDLC](https://0-draft.github.io/ai-methods.sh/methods/agentic-sdlc/) | Umbrella term | Not rated (umbrella term) | An umbrella term for a development lifecycle in which agents handle planning, implementation, testing, review, release and operations, while humans state the intent and oversee the results. | 1 |  |
| [Agentic SRE](https://0-draft.github.io/ai-methods.sh/methods/agentic-sre/) | Umbrella term | Not rated (umbrella term) | An umbrella term for running production with agents that start from an alert, investigate it and propose or apply a mitigation, within limits set by humans. | 1 |  |
| [AIDD](https://0-draft.github.io/ai-methods.sh/methods/aidd/) | Umbrella term | Not rated (umbrella term) | An umbrella term for making AI the main producer in development. There is no proposer and no standard definition, and its meaning ranges from "humans stay accountable" to "fully automated" depending on who uses it. | 0 |  |
| [Support](https://0-draft.github.io/ai-methods.sh/methods/support/) | Umbrella term | Not rated (umbrella term) | Finding out why someone is stuck, answering, and fixing the cause in the docs, the product or a process. KCS is the established method. No shared procedure was found for the part agents do. | 0 |  |
| [Verification](https://0-draft.github.io/ai-methods.sh/methods/verification/) | Umbrella term | Not rated (umbrella term) | Tests, conformance suites, evals and review used to check what an agent made. The techniques are established. No shared measure of "checked enough" was found. | 0 |  |

Adopters counts reports from named organizations that adopted or restricted the method; the sources are on each method page. Stars as of 2026-12-28.

<!-- methods:end -->

Each method page also has its approval gates, the older ideas it builds on, relations to the other methods, install commands and the smallest run that shows how it works.

## Axes

Every method is described on the same axes. The values live in the frontmatter of `content/methods/<id>.md`.

| Axis | What it records |
| --- | --- |
| Who starts the work | Whether the human or the AI proposes and starts work: `human`, `mixed` or `ai`. |
| Who decides | Who settles direction and accepts output. |
| Approval gates | For each gate: the phase, who approves, and what exactly is approved. |
| Artifacts kept | Files that stay in the repository and keep being updated (spec, plan, tasks, context, decision log and so on). |
| Lifecycle | Phases from requirements to operations that the method explicitly covers. |
| Team size | Solo, team or enterprise, as the primary sources describe it. |
| Autonomy | 1 completion, 2 chat, 3 delegated task, 4 gated autonomy (several steps between human gates), 5 unattended. |
| Verification | Human review, tests, AI review, CI, phase gates. |
| Origin | Proposers, organization and first appearance. |
| Maturity | Experimental, emerging, established or declining. |
| Ring | Adopt, Trial, Assess or Hold, with a reason and a dated history. |
| Novelty | What is new, and which existing practices it repackages. |
| Adoption reports | Named organizations that reported using or restricting it, each marked as their own report, the vendor's write-up, or independent reporting. |

The horizontal position on the map is the mean of "who starts", "who decides" (human 0, mixed 0.5, AI 1) and autonomy scaled to 0 to 1. Values marked unverified are left out of the mean.

Rings are an editorial call, in the style of the Thoughtworks Technology Radar:

- Adopt: use it when the conditions fit.
- Trial: worth a real project, with the risks understood.
- Assess: understand it; too early for production use.
- Hold: do not start new work with it.

Umbrella terms such as AIDD and Agentic SDLC have no procedure of their own, so they get no ring.

## What gets listed

An entry needs all of these:

- A primary source: the proposer's own writing, an official repository or official documentation.
- A concrete procedure, set of artifacts or roles. Widely used labels without one are listed as umbrella terms.
- More than the name of one product feature.
- Enough verified facts to fill the axes without copying marketing copy.

Left out: coined terms with no primary source, pages that only pitch a vendor's product, and methods with no updates or mentions for six months. An entry that goes quiet moves to Hold and keeps its history.

## How the data is checked

- Each value is `{value, src, note}`. A value with no source fails CI. A value nobody could confirm is written as `unknown` and shown as "Unverified".
- Each source has a `checked` date and is marked primary or secondary.
- Each ring change is a dated row in the method's history, with a reason.
- Stars and last-push dates come from the GitHub API through a weekly job, and the snapshots are kept for the 30-day trend.
- The Japanese pages are overlays on the English entries. CI checks that every overlay has the same shape as its English file.
- The prose follows [docs/style.md](docs/style.md): facts with sources, no hype words.

## Adding or fixing an entry

1. Copy a template from [`templates/`](templates/) into `content/<collection>/` and the Japanese overlay into `content/<collection>/ja/`.
2. Fill every axis from primary sources. Write `unknown` where you cannot confirm a value.
3. Run `npm run validate`, then `npm run export:map` if you touched methods or roots.
4. Open a pull request with the sources you read.

[CONTRIBUTING.md](CONTRIBUTING.md) has the details, and [docs/](docs/) covers the review and weekly catch-up routines. A correction with a source is the most useful contribution: use the [correction form](https://github.com/0-draft/ai-methods.sh/issues/new?template=correction.yml).

## Running it locally

Node 24 or later.

```sh
npm ci
npm run dev          # http://localhost:4321/ai-methods.sh/
npm run build        # validate content, then build to dist/
npm run validate     # content checks only
npm run export:map   # regenerate docs/map.svg and the tables in the READMEs
```

`GITHUB_TOKEN=... npm run sync:repos` refreshes `content/data/repo-stats.json`.

## Layout

```text
content/
  methods/    one file per method, English; ja/ holds the Japanese overlays
  roots/      older ideas the methods build on (TDD, DDD, Working Backwards ...)
  history/    eras from before AI to now
  guides/     how to adopt a method in a team
  trials/     methods used on real work: task, what happened, verdict
  glossary/   terms that get confused with each other
  log/        dated catch-up entries, also published as RSS
  data/       repo-stats.json, written by scripts/sync-repos.ts
templates/    starting points for each kind of entry
scripts/      validate, export-map, sync-repos
src/          the Astro site; it only renders content/
docs/         how the repository is run
```

The site is built with Astro and Tailwind CSS and deployed to GitHub Pages from `main`.

## License

The code is under the [MIT License](LICENSE). The content in [`content/`](content/) and the generated map image are under [CC BY 4.0](content/LICENSE): reuse them with credit to "AI Methods" and a link to this repository. Quoted passages from primary sources stay with their authors.
