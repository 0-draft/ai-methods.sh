---
name: Context Engineering
aka: [context engineering for AI agents]
kind: practice
summary: Designing everything passed to the LLM (instruction files, retrieved information, tools, compressed history) so that each inference gets the minimum it needs.
sources:
  - id: tobi
    url: https://x.com/tobi/status/1935533422589399127
    title: Tobi Lütke's post on X (2025-06-19)
    kind: primary
    checked: 2026-12-14
  - id: karpathy
    url: https://x.com/karpathy/status/1937902205765607626
    title: Andrej Karpathy's post on X (2025-06-25)
    kind: primary
    checked: 2026-12-14
  - id: willison
    url: https://simonwillison.net/2025/jun/27/context-engineering/
    title: "Simon Willison: Context engineering (2025-06-27)"
    kind: secondary
    checked: 2026-12-14
  - id: langchain-rise
    url: https://www.langchain.com/blog/the-rise-of-context-engineering
    title: "LangChain: The Rise of Context Engineering (2025-06-23)"
    kind: primary
    checked: 2026-12-14
  - id: langchain-agents
    url: https://www.langchain.com/blog/context-engineering-for-agents
    title: "LangChain: Context Engineering for Agents (2025-07-02)"
    kind: primary
    checked: 2026-12-14
  - id: anthropic
    url: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
    title: "Anthropic: Effective context engineering for AI agents (2025-09-29)"
    kind: primary
    checked: 2026-12-14
  - id: cc-memory
    url: https://code.claude.com/docs/en/memory
    title: "Claude Code docs: memory (CLAUDE.md, /init)"
    kind: primary
    checked: 2026-12-14
  - id: agentsmd
    url: https://agents.md/
    title: AGENTS.md
    kind: primary
    checked: 2026-12-14
  - id: aaif
    url: https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation
    title: Linux Foundation announces the formation of the Agentic AI Foundation (2025-12-09)
    kind: primary
    checked: 2026-12-14
  - id: tw-ce
    url: https://www.thoughtworks.com/radar/techniques/context-engineering
    title: "Thoughtworks Technology Radar: Context engineering"
    kind: secondary
    checked: 2026-12-14
  - id: tw-vol34
    url: https://www.thoughtworks.com/content/dam/thoughtworks/documents/radar/2026/04/tr_technology_radar_vol_34_en.pdf
    title: Thoughtworks Technology Radar Vol.34 (2026-04)
    kind: secondary
    checked: 2026-12-14
  - id: tw-vol35
    url: https://www.thoughtworks.com/content/dam/thoughtworks/documents/radar/2026/11/tr_technology_radar_vol_35_en.pdf
    title: Thoughtworks Technology Radar Vol.35 (2026-11)
    kind: secondary
    checked: 2026-12-14
  - id: twelve-factor
    url: https://github.com/humanlayer/12-factor-agents
    title: "HumanLayer: 12-factor agents (Factor 3: Own your context window)"
    kind: primary
    checked: 2026-12-14
  - id: adopt-spotify
    url: https://engineering.atspotify.com/2025/11/context-engineering-background-coding-agents-part-2
    title: "Background Coding Agents: Context Engineering (Honk, Part 2) (Spotify Engineering)"
    kind: primary
    checked: 2026-12-15
  - id: adopt-vercel
    url: https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals
    title: "AGENTS.md outperforms skills in our agent evals (Vercel)"
    kind: primary
    checked: 2026-12-15
  - id: adopt-openai-harness
    url: https://openai.com/index/harness-engineering/
    title: "Harness engineering: leveraging Codex in an agent-first world (OpenAI)"
    kind: primary
    checked: 2026-12-15
  - id: adopt-humanlayer
    url: https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md
    title: "Getting AI to Work in Complex Codebases (HumanLayer)"
    kind: primary
    checked: 2026-12-15
driving:
  initiation:
    value: human
    src: [cc-memory]
    note: It does not start work. It is a practice in which humans shape the input to the agent.
  decision:
    value: human
    src: [cc-memory, anthropic]
    note: Humans write the instruction files and review them in PRs. At run time the agent decides what to fetch (just-in-time retrieval).
  gates: []
  gatesNote: No approval gates of its own. Changes to instruction files go through normal code review.
artifacts:
  value: [context]
  src: [cc-memory, agentsmd]
  note: CLAUDE.md / AGENTS.md, path-scoped rules, skills, memory notes, tool definitions, MCP configuration.
lifecycle:
  value: [implementation, review]
  src: [anthropic]
  note: Applies across every phase. It has no lifecycle of its own.
teamScale:
  value: [solo, team, enterprise]
  src: [cc-memory]
  note: Claude Code keeps memory at three scopes, project, user and organization.
autonomy:
  value: unknown
  src: []
  note: It is input design, not a method, so autonomy levels do not apply. It decides whether running at levels 2 to 4 stays stable.
verification:
  value: [human-review]
  src: [tw-vol35]
  note: Mostly informal. Thoughtworks recommends replacing instructions with deterministic hooks or checks, and retesting whenever a new model ships.
origin:
  proposers: [Tobi Lütke, Andrej Karpathy]
  firstSeen:
    value: 2025-06-19
    src: [tobi]
    note: The term spread from this post. HumanLayer's 12-factor agents ("Own your context window") is older, but the date it started using the term has not been confirmed.
maturity:
  value: established
  src: [tw-vol34]
  note: Thoughtworks put it in Assess in 2025-11 (Vol.33) and in Adopt in 2026-04 (Vol.34).
novelty:
  verdict: mixed
  newElements:
    - Treating the token budget of a whole multi-turn agent loop as something to design (compaction, isolation in subagents, progressive disclosure)
    - Making agent instruction files committed to the repository a shared convention (AGENTS.md)
  rebundledFrom:
    - Prompt engineering
    - RAG
    - Few-shot
    - Summarization and memory
    - HumanLayer's 12-factor agents ("Own your context window")
  src: [karpathy, anthropic, twelve-factor]
radar:
  ring: adopt
  rationale: The foundation every method needs once agents are involved. Thoughtworks also moved it to Adopt in 2026-04. Instruction files tend to grow, though, and Vol.34 and 35 warn about agent instruction bloat. Keep them thin and hand over only what is needed, in stages.
  history:
    - date: 2026-12-14
      ring: adopt
      movement: new
      note: First listed
relations:
  - type: complements
    target: spec-driven-development
  - type: complements
    target: superpowers
roots:
  - target: prompt-engineering
    how: Lütke and Karpathy both proposed it as a replacement term for prompt engineering.
    named: true
    src: [tobi, karpathy]
  - target: retrieval-augmented-generation
    how: Karpathy lists RAG among the things that go into the context.
    named: true
    src: [karpathy]
tryIt:
  install:
    - label: Generate CLAUDE.md in Claude Code
      cmd: /init
      src: [cc-memory]
  minimal:
    - Start Claude Code in a repository and run /init
    - Read the generated CLAUDE.md and cut everything except build and test commands and repository-specific conventions (aim for under 200 lines)
    - Move detailed conventions into path-scoped rules or separate files that are read only when needed
    - Compare the same task with and without the instruction file
adoption:
  - org: "Spotify"
    date: 2025-11-24
    what: "Runs a background coding agent for fleet-wide migrations with few tools on purpose, packing the context into the prompt up front and defining the end state as tests with examples."
    outcome: "Used for \"about 50 migrations\", with \"the majority of the background agent PRs merged into production\"."
    evidence: self
    src: [adopt-spotify]
  - org: "Vercel"
    date: 2026-01-27
    what: "Compared AGENTS.md with skills for giving agents the Next.js docs, then shipped an 8KB docs index for AGENTS.md in the official @next/codemod package."
    outcome: "In their evals the AGENTS.md index \"achieved a 100% pass rate\" while \"skills maxed out at 79%\"."
    evidence: self
    src: [adopt-vercel]
  - org: "OpenAI"
    date: 2026-02-11
    what: "An internal team of 3 growing to 7 engineers built a product where Codex wrote all the code, with a roughly 100-line AGENTS.md used as a map into a structured docs/ directory."
    outcome: "About 1,500 PRs merged over five months; \"We estimate that we built this in about 1/10th the time it would have taken to write the code by hand.\""
    evidence: self
    src: [adopt-openai-harness]
  - org: "HumanLayer"
    date: 2025-08-29
    what: "A three-person company built its coding workflow around research, plan and implement steps that keep the context window 40 to 60 percent full, and applied it to a 300k-line Rust codebase."
    outcome: "\"Our intern shipped 2 PRs on his first day, and 10 on his 8th day.\""
    evidence: self
    src: [adopt-humanlayer]
repos: []
events:
  - date: 2025-06-19
    label: Tobi Lütke prefers the term context engineering over prompt engineering
    src: [tobi, willison]
  - date: 2025-06-23
    label: LangChain "The Rise of Context Engineering"
    src: [langchain-rise]
  - date: 2025-06-25
    label: Karpathy agrees and adds to the definition
    src: [karpathy]
  - date: 2025-07-02
    label: LangChain groups it into Write / Select / Compress / Isolate
    src: [langchain-agents]
  - date: 2025-08
    label: AGENTS.md published
    src: [agentsmd]
  - date: 2025-09-29
    label: Anthropic "Effective context engineering for AI agents"
    src: [anthropic]
  - date: 2025-11
    label: Assess in Thoughtworks Radar Vol.33
    src: [tw-ce]
  - date: 2025-12-09
    label: AGENTS.md moves to the Linux Foundation's Agentic AI Foundation
    src: [aaif]
  - date: 2026-04
    label: Adopt in Thoughtworks Radar Vol.34
    src: [tw-vol34]
updated: 2026-12-15
---

## In one line

Designing what the agent sees, when, and how much. In Karpathy's words, "the delicate art and science of filling the context window with just the right information for the next step". Concretely it covers the following.

- Instruction files (CLAUDE.md, AGENTS.md)
- Rules and skills loaded only when needed
- Retrieval at run time
- Compaction of long histories
- Splitting work out to subagents

## What's new and what's rebundled

The parts already existed: prompt engineering, RAG, few-shot, summarization and memory. Karpathy lists them himself.

Two things are **new**.

- The design target is the token budget of an agent loop that runs for dozens of turns, not a single prompt. Anthropic names compaction, structured notes, subagents and retrieval on demand
- Agent instruction files became a shared convention kept in the repository

AGENTS.md moved under the Agentic AI Foundation, part of the Linux Foundation, in 2025-12.

## Where it fits and where it doesn't

**Fits**

- Any situation where agents are used day to day
- Several people or several agents working in the same repository

**Needs care**

- Adding everything to the instruction file makes performance worse. Thoughtworks puts agent instruction bloat in Caution
- Rules that must be followed are enforced more reliably by hooks or CI checks than by asking in prose

## Try it

In Claude Code, `/init` produces a first draft of CLAUDE.md. If you share it with agents that read AGENTS.md (Codex, Cursor, Copilot coding agent and others), one setup keeps AGENTS.md as the source of truth and imports it from CLAUDE.md with `@AGENTS.md`.
