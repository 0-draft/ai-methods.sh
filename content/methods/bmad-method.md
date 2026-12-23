---
name: BMAD Method
aka: [BMad, Breakthrough Method for Agile AI-Driven Development]
kind: methodology
summary: A framework that assigns roles such as analyst, PM, architect and developer to AI personas and runs the work from planning to implementation like an agile team.
sources:
  - id: repo
    url: https://github.com/bmad-code-org/BMAD-METHOD
    title: bmad-code-org/BMAD-METHOD README
    kind: primary
    checked: 2026-12-24
  - id: how
    url: https://github.com/bmad-code-org/BMAD-METHOD/blob/main/docs/start/how-bmad-works.md
    title: How BMad works (v7)
    kind: primary
    checked: 2026-12-24
  - id: agents
    url: https://github.com/bmad-code-org/BMAD-METHOD/blob/main/docs/agents/agents.md
    title: BMad agents (v7)
    kind: primary
    checked: 2026-12-24
  - id: v4-readme
    url: https://github.com/bmad-code-org/BMAD-METHOD/blob/v4.39.0/README.md
    title: BMAD-METHOD README (v4.39.0)
    kind: primary
    checked: 2026-12-14
  - id: v4-guide
    url: https://github.com/bmad-code-org/BMAD-METHOD/blob/v4.39.0/docs/user-guide.md
    title: BMAD user guide (v4.39.0)
    kind: primary
    checked: 2026-12-14
  - id: v6-map
    url: https://github.com/bmad-code-org/BMAD-METHOD/blob/v6.0.1/docs/reference/workflow-map.md
    title: Workflow map (v6.0.1)
    kind: primary
    checked: 2026-12-14
  - id: first-commit
    url: https://github.com/bmad-code-org/BMAD-METHOD/commit/41a757706d4c3f5c494604709f222ce48539e3c6
    title: Initial Commit of the BMAaDd Workflow (2025-04-13)
    kind: primary
    checked: 2026-12-14
  - id: npm
    url: https://registry.npmjs.org/bmad-method
    title: npm registry metadata for bmad-method
    kind: primary
    checked: 2026-12-14
  - id: releases
    url: https://github.com/bmad-code-org/BMAD-METHOD/releases
    title: BMAD-METHOD releases
    kind: primary
    checked: 2026-12-24
  - id: v73
    url: https://github.com/bmad-code-org/BMAD-METHOD/releases/tag/v7.3.0
    title: BMAD-METHOD v7.3.0 release notes
    kind: primary
    checked: 2026-12-24
  - id: tw-vol35
    url: https://www.thoughtworks.com/content/dam/thoughtworks/documents/radar/2026/11/tr_technology_radar_vol_35_en.pdf
    title: "Thoughtworks Technology Radar Vol.35 (2026-11): AI-driven documentation sprawl"
    kind: secondary
    checked: 2026-12-14
  - id: adopt-extend
    url: https://techleadjournal.dev/episodes/255/
    title: "#255 Stop Vibe Coding: Spec-Driven Development with The BMad Method (Tech Lead Journal)"
    kind: primary
    checked: 2026-12-15
  - id: adopt-razoyo
    url: https://www.razoyo.com/posts/2026/12/04/what-is-the-bmad-method/
    title: "What Is the BMAD Method? A Buyer's Guide (Razoyo)"
    kind: primary
    checked: 2026-12-15
  - id: adopt-nearform
    url: https://nearform.com/insights/beyond-the-code-a-candid-chat-with-bmad-creator-brian-madison/
    title: "Beyond the code: A candid chat with BMad creator, Brian Madison (Nearform)"
    kind: primary
    checked: 2026-12-15
  - id: adopt-charter
    url: https://www.charterglobal.com/bmad-method-ai-driven-software-development/
    title: "What is the BMAD Method? (Charter Global)"
    kind: primary
    checked: 2026-12-15
driving:
  initiation:
    value: mixed
    src: [how]
    note: A human states the goal. In v7 the bmad agent (Chief of Staff) proposes the next step.
  decision:
    value: human
    src: [how]
    note: '"A build always stops at built; only you, or a script or agent session you explicitly direct, mark a story done."'
  gates:
    - phase: requirements
      approver: human
      what: Approval of the PRD and the split of epics into stories (story files are written after approval)
      src: [how]
    - phase: design
      approver: human
      what: In v6, a readiness gate before implementation starts (PASS / CONCERNS / FAIL)
      src: [v6-map]
    - phase: implementation
      approver: human
      what: A build stops at "built". A human, or a script or agent session they explicitly direct, marks the story done
      src: [how]
    - phase: review
      approver: human
      what: Five formal sign-offs when used in an organization
      src: [how]
artifacts:
  value: [requirements, design, plan, tasks, code, tests, decision-log]
  src: [how, v4-guide]
  note: v4 sharded docs/prd.md and docs/architecture.md into epics/ and stories/. In v7 "the ticket is the spec", with a Program → Initiative → Epic → Story tree under _bmad-output/.
lifecycle:
  value: [requirements, design, implementation, testing, review]
  src: [how, v6-map]
  note: Covers planning and the business case through retrospectives. Deployment is handled only inside stories that need it, and there is no tooling for operations.
teamScale:
  value: [solo, team, enterprise]
  src: [repo, how]
  note: The README says "solo builders and real teams". It defines units up to a multi-team Program.
autonomy:
  value: 3
  src: [how, repo, v73]
  note: 3 by default. Amelia's auto mode or BMad Loop (unattended builds per epic) make it roughly a 4, but builds still stop short of done.
verification:
  value: [human-review, phase-gates, ai-review, tests]
  src: [how, v6-map, v73]
  note: A code review skill with low, medium and high effort (medium by default), gates in the QA / TEA modules, and party mode where several personas debate.
origin:
  proposers: [Brian Madison]
  org: BMad Code, LLC
  firstSeen:
    value: 2025-04-13
    src: [first-commit]
    note: First commit of the public repository. Where V1 to V3 were published before that has not been confirmed.
maturity:
  value: growing
  src: [releases, npm]
  note: Rebuilt twice, as v6 and v7, in about 14 months. The README asks users to back up _bmad/ before upgrading.
novelty:
  verdict: mixed
  newElements:
    - A persona setup where the LLM plays the roles of an agile team
    - Packing the context from earlier phases into story files handed to the implementing agent (v4 called this Context-Engineered Development)
    - Party mode, where several personas debate at once
  rebundledFrom:
    - Scrum roles and events (PO, SM, epics, stories, retrospectives)
    - Amazon's Working Backwards (PRFAQ)
    - ADRs
    - Risk-based testing and the Definition of Done
  src: [v4-readme, how, agents]
radar:
  ring: assess
  rationale: It covers the widest span of any method here, from planning to testing, and defines how teams use it. On the other hand it was rewritten from scratch twice in about 14 months, and migration is costly. Thoughtworks also cites it as an example of generated documents piling up. Worth understanding and picking the parts to adopt.
  history:
    - date: 2026-12-14
      ring: assess
      movement: new
      note: First listed
relations:
  - type: competes
    target: spec-driven-development
    note: Both produce requirements and design documents before implementation and feed them to the AI.
    src: [tw-vol35]
  - type: competes
    target: ai-dlc
    note: Both are fairly heavy processes that define phases, roles and approvals.
  - type: complements
    target: context-engineering
    note: v4 called its development stage "Context-Engineered Development".
    src: [v4-readme]
roots:
  - target: scrum
    how: v4 mapped PO, Scrum Master, epics and stories to AI personas and tasks. v7 dropped the SM, but epics, stories and retrospectives remain.
    named: true
    src: [v4-guide, how]
  - target: agile-manifesto
    how: The name itself is Agile AI-Driven Development.
    named: true
    src: [repo]
  - target: working-backwards
    how: The planning stage outputs include a PRFAQ.
    named: true
    src: [how]
  - target: architecture-decision-records
    how: The v6 architecture document includes ADRs.
    named: true
    src: [v6-map]
tryIt:
  install:
    - label: Interactive install (needs Node 22+, uv and Git)
      cmd: npx bmad-method
      src: [repo]
    - label: Non-interactive install for Claude Code
      cmd: npx bmad-method install -m method -t claude-code -y
      src: [repo]
  minimal:
    - After installing, ask the agent to run `bmad setup`
    - "Tell the `bmad` agent what you want to build and follow the next steps it proposes (Clarify → Plan → Build and verify)"
    - Use the fast lane (/bmad-agent-dev) for a small change to see how it differs from the heavy flow
    - Read the ticket tree and story files left in _bmad-output/
adoption:
  - org: "Extend"
    date: 2026-04-20
    what: "BMAD's creator works at Extend and leads its AI SDLC transformation using BMAD, including a two-week sprint with no hand-typed code. Conflict of interest: the speaker is the method's author."
    outcome: "Qualitative only: it \"has spread across the organization\"."
    evidence: vendor
    src: [adopt-extend]
  - org: "Razoyo"
    date: 2026-12-04
    what: "A small software firm uses BMAD in its fixed-price spec step to produce a brief and PRD for client projects."
    outcome: "On one anonymized client: \"Nine contradictions had become decision points for the client before day one of development\"."
    evidence: self
    src: [adopt-razoyo]
  - org: "Nearform"
    date: 2026-06-03
    what: "Says BMAD is \"one of several tools driving SDD inside Nearform\". No project or scope is given."
    evidence: self
    src: [adopt-nearform]
  - org: "Charter Global"
    date: 2026-06-29
    what: "An IT services firm says BMAD is the basis of its delivery teams. The page markets its own services."
    outcome: "Claims its own product \"went from concept to production in 90 days\", without supporting detail."
    evidence: self
    src: [adopt-charter]
repos: [bmad-code-org/BMAD-METHOD]
events:
  - date: 2025-04-13
    label: First commit to the BMAD-METHOD repository
    src: [first-commit]
  - date: 2025-06-15
    label: bmad-method first published on npm
    src: [npm]
  - date: 2025-09-29
    label: 6.0.0-alpha.0
    src: [npm]
  - date: 2026-02-17
    label: 6.0.1, the first stable v6
    src: [npm]
  - date: 2026-11-29
    label: v7.0.0 (rebuilt on Agent Skills)
    src: [releases]
  - date: 2026-11
    label: Thoughtworks Radar Vol.35 cites it as an example of documentation sprawl
    src: [tw-vol35]
  - date: 2026-12-23
    label: v7.3.0 (one developer agent replaces bmad-build, review effort levels)
    src: [v73]
updated: 2026-12-24
---

## In one line

A framework started by Brian Madison. Each role on an agile team is set up as an AI persona, and that team carries the work from planning to implementation. The v7 lineup is as follows.

| Name | Role |
| --- | --- |
| bmad | Chief of Staff (coordinates the whole) |
| Mary | Analyst |
| John | PM |
| Sofia | PO |
| Sally | UX |
| Winston | Architect |
| Amelia | Developer |

A human approves the outputs of each stage. A build stops at "built", and the human, or a script or session they explicitly direct, marks the story done.

## What's new and what's rebundled

The skeleton is Scrum's roles and events, and the outputs are the familiar ones.

- Epics and stories
- PRD and PRFAQ
- Architecture documents including ADRs
- Retrospectives

Two things are **new**.

- Each role gets its own LLM persona, so the PM and the developer behave as separate characters
- Decisions from earlier stages are packed into story files handed to the implementing agent, so the hand-off of context is designed

Versions differ a lot, so always check which version a description refers to.

- **v4**: two parts. Plan in a web UI, develop in the IDE
- **v6**: four phases
- **v7**: four "activities", Clarify / Plan / Build and verify / Learn and adjust. The docs state they are not meant to run in sequence

In v7 the Scrum Master and QA were removed from the core personas, and testing moved to the optional TEA module. Since v7.3, `bmad-build` and `bmad-build-auto` are deprecated in favor of the developer agent Amelia (`/bmad-agent-dev`).

## Where it fits and where it doesn't

**Fits**

- New products where you want to work through the planning stage (research, PRD, UX) with the AI
- When a team wants a shared view of how roles are divided

**Doesn't fit**

- Small changes to a large existing codebase. v7 has a fast lane, but the method is heavy by design
- Teams that cannot keep up with a rebuild at every major version
- Teams that dislike documents piling up

## Try it

1. Install with `npx bmad-method` (interactive) or `npx bmad-method install -m method -t claude-code -y`
2. Ask the agent to run `bmad setup`
3. Tell the `bmad` agent what you want to build

To use the old v6, run `npx bmad-method@6 install`.
