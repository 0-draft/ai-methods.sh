<img src="assets/logo.png" alt="A sea otter on its back holding a red pocket knife with its tools fanned out" width="150" align="right">

# AI Methods

A guide to AI-driven development methods such as spec-driven development, AI-DLC, BMAD and Superpowers, compared on the same axes. Every value has a source and the date it was checked.

[Site](https://0-draft.github.io/ai-methods.sh/) | [Compare](https://0-draft.github.io/ai-methods.sh/compare/) | [日本語](README.ja.md)

[![Map of AI-driven development methods. Horizontal position shows who drives the work, from human on the left to AI on the right. Rows group umbrella terms, methodologies, practices and toolkits. Older ideas each method builds on sit at the bottom.](docs/map.svg)](https://0-draft.github.io/ai-methods.sh/)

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

Each method page also has its approval gates, the older ideas it builds on, install commands and a small example to run.

The position on the map and the axes are explained in [docs/axes.md](docs/axes.md). The rings (Adopt, Trial, Assess, Hold) are an editorial call; [docs/radar.md](docs/radar.md) says what each one means.

## What gets listed

An entry needs all of these:

- A primary source: the proposer's own writing, an official repository or official documentation.
- A concrete procedure, set of artifacts or roles. Widely used labels without one are listed as umbrella terms.
- More than the name of one product feature.
- Enough verified facts to fill the axes without copying marketing copy.

Left out: coined terms with no primary source, pages that only pitch a vendor's product, and methods with no updates or mentions for six months. An entry that goes quiet moves to Hold and keeps its history.

## Corrections and new entries

A correction with a source is the most useful contribution: use the [correction form](https://github.com/0-draft/ai-methods.sh/issues/new?template=correction.yml). [CONTRIBUTING.md](CONTRIBUTING.md) explains how to add or edit an entry.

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

## License

The code is under the [MIT License](LICENSE). The content in [`content/`](content/) and the generated map image are under [CC BY 4.0](content/LICENSE): reuse them with credit to "AI Methods" and a link to this repository. Quoted passages from primary sources stay with their authors.
