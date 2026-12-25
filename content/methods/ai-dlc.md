---
name: AI-DLC
aka: [AI-Driven Development Life Cycle, AI-DLC Workflows]
kind: methodology
summary: A development lifecycle defined by AWS. The AI proposes a plan and asks questions, and a human approves at the end of each stage.
sources:
  - id: paper
    url: https://prod.d13rzhkk8cj2z0.amplifyapp.com/aidlc.pdf
    title: "AI-Driven Development Lifecycle (AI-DLC) Method Definition (Raja SP, AWS)"
    kind: primary
    checked: 2026-12-14
  - id: blog-intro
    url: https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle/
    title: "AI-Driven Development Life Cycle: Reimagining Software Engineering (AWS DevOps Blog, 2025-07-31)"
    kind: primary
    checked: 2026-12-14
  - id: blog-oss
    url: https://aws.amazon.com/blogs/devops/open-sourcing-adaptive-workflows-for-ai-driven-development-life-cycle-ai-dlc/
    title: "Open-Sourcing Adaptive Workflows for AI-DLC (AWS DevOps Blog, 2025-11-29)"
    kind: primary
    checked: 2026-12-14
  - id: repo
    url: https://github.com/awslabs/aidlc-workflows
    title: awslabs/aidlc-workflows README
    kind: primary
    checked: 2026-12-14
  - id: rules-v015
    url: https://github.com/awslabs/aidlc-workflows/blob/v0.1.5/aidlc-rules/aws-aidlc-rules/core-workflow.md
    title: core-workflow.md (v0.1.5, rules version)
    kind: primary
    checked: 2026-12-14
  - id: glossary
    url: https://github.com/awslabs/aidlc-workflows/blob/main/docs/guide/glossary.md
    title: AI-DLC Glossary (v2)
    kind: primary
    checked: 2026-12-14
  - id: phases
    url: https://github.com/awslabs/aidlc-workflows/blob/main/docs/guide/04-phases-and-stages.md
    title: Phases and Stages (v2)
    kind: primary
    checked: 2026-12-14
  - id: artifacts
    url: https://github.com/awslabs/aidlc-workflows/blob/main/docs/guide/14-artifacts-reference.md
    title: Artifacts Reference (v2)
    kind: primary
    checked: 2026-12-14
  - id: releases
    url: https://github.com/awslabs/aidlc-workflows/releases
    title: aidlc-workflows releases
    kind: primary
    checked: 2026-12-14
  - id: adopt-connectiverx
    url: https://aws.amazon.com/blogs/publicsector/how-connectiverx-accelerated-innovation-with-ai-dlc/
    title: "How ConnectiveRx Accelerated Innovation with AI-DLC (AWS Public Sector Blog, co-written with ConnectiveRx)"
    kind: primary
    checked: 2026-12-15
  - id: adopt-benevity
    url: https://benevity.com/blog/ai-dlc-software-development-agile-unleashed
    title: "Agile was the last revolution: AI-DLC is the next one (Benevity blog)"
    kind: primary
    checked: 2026-12-15
  - id: adopt-zdnet-kr
    url: https://zdnet.co.kr/view/?no=20260716115241
    title: "[현장] \"개발 방식이 달라졌다\"…현대해상·LG유플러스·SK AX가 써본 'AI-DLC' (ZDNet Korea)"
    kind: secondary
    checked: 2026-12-15
  - id: adopt-kanly
    url: https://note.com/canly/n/n85ba9c85de57
    title: "AI-DLC workshop for 33 PdMs and engineers (Kanly official note)"
    kind: primary
    checked: 2026-12-15
  - id: adopt-dynata
    url: https://aws.amazon.com/blogs/architecture/how-dynata-scaled-ai-across-the-development-lifecycle-with-ai-dlc-and-kiro-ide/
    title: "How Dynata scaled AI across the development lifecycle with AI-DLC and Kiro IDE (AWS Architecture Blog)"
    kind: primary
    checked: 2026-12-15
driving:
  initiation:
    value: mixed
    src: [paper]
    note: A human states the Intent. From then on the AI leads the conversation and asks the questions (the paper calls this "reverse the conversation direction").
  decision:
    value: human
    src: [paper, phases]
    note: The paper says "Humans serve as approvers". In v2 the reviewer agents' verdicts are also advisory, and the human decides.
  gates:
    - phase: requirements
      approver: human
      what: Approval of each Inception stage (requirements, user stories, splitting into Units)
      src: [rules-v015, phases]
    - phase: design
      approver: human
      what: Approval of the Construction design stages (functional, NFR and infrastructure design)
      src: [rules-v015, phases]
    - phase: implementation
      approver: human
      what: In v2, a verified Unit checkpoint per Unit and approval of the verification commands
      src: [phases, glossary]
    - phase: operations
      approver: human
      what: Approval before running runbook actions the AI proposes in Operations
      src: [paper]
  gatesNote: In v2, choosing "Continue automatically" skips the regular checkpoints, but plan approval and failures still go back to the human.
artifacts:
  value: [requirements, design, plan, tasks, code, tests, decision-log]
  src: [rules-v015, artifacts]
  note: v0.1 writes them under aidlc-docs/, v2 under aidlc/spaces/<space>/intents/<date>-<label>/. Human responses are recorded verbatim in audit.md (audit/ in v2).
lifecycle:
  value: [requirements, design, implementation, testing, review, deploy, operations]
  src: [paper, phases]
  note: In the v0.1 implementation, Operations was a placeholder. v2 added stages for deploy, observability and incident response.
teamScale:
  value: [solo, team, enterprise]
  src: [paper, repo]
  note: The paper assumes a team in one room. The tool runs for one person by default and extends to several teams through enterprise scope and workshop mode.
autonomy:
  value: 3
  src: [rules-v015, phases]
  note: By default every stage needs approval. Setting Construction to continue automatically makes it roughly a 4. AIDLC_UNATTENDED=1 exists but is treated as an exception.
verification:
  value: [human-review, phase-gates, ai-review, tests, ci]
  src: [glossary, phases]
  note: READY / NOT-READY from two reviewer agents, Sensors (linters, type checks), verification commands pinned by SHA-256, and an audit log.
origin:
  proposers: [Raja SP]
  org: AWS
  firstSeen:
    value: 2025-07
    src: [paper, blog-intro]
    note: The paper PDF was created on 2025-07-24. The introductory blog post is dated 2025-07-31.
maturity:
  value: growing
  src: [releases]
  note: 24 stable releases in 2026, with previews almost daily in December. The method itself is defined by a single 8-page vendor document with no peer review.
novelty:
  verdict: mixed
  newElements:
    - Reversing the conversation direction, so the AI asks and the human answers and approves
    - An adaptive workflow that changes the depth of each stage to fit the size of the work
    - Tooling that enforces approval and audit gates across several agent runtimes
  rebundledFrom:
    - "Scrum (the paper itself says it renamed Sprint to Bolt)"
    - DDD subdomains and tactical patterns
    - Mob programming and Event Storming style workshops
    - Amazon's Working Backwards (PRFAQ)
    - ADRs and stage-gate approval
  src: [paper]
radar:
  ring: assess
  rationale: The approval gates and audit trail are more developed than in the other methods here. But the structure was replaced wholesale between v0.1 and v2, and previews still ship almost daily. Reported results come from AWS write-ups and adopters' own posts (ConnectiveRx, Benevity), and none of them say how the numbers were measured. Worth understanding how it works for now.
  history:
    - date: 2026-12-14
      ring: assess
      movement: new
      note: First listed
relations:
  - type: competes
    target: spec-driven-development
    note: Both fix requirements and design in documents for a human to approve before the AI writes code. AI-DLC also covers operations and has its own rituals and gates.
  - type: competes
    target: bmad-method
    note: Both are fairly heavy processes with defined phases and roles.
  - type: complements
    target: context-engineering
    note: v0.1 was distributed as core-workflow.md, loaded as a rules file such as CLAUDE.md.
    src: [repo]
roots:
  - target: scrum
    how: The paper itself maps Bolt to Sprint and Unit of Work to Epic.
    named: true
    src: [paper]
  - target: domain-driven-design
    how: Units are treated as subdomains, and Domain Design in Construction uses aggregates and entities.
    named: true
    src: [paper]
  - target: mob-programming
    how: In Mob Elaboration and Mob Construction the whole team works through the AI's proposals in one room on one screen.
    named: true
    src: [paper]
  - target: working-backwards
    how: The Inception outputs include a PRFAQ.
    named: true
    src: [paper]
  - target: architecture-decision-records
    how: Logical Design produces ADRs.
    named: true
    src: [paper]
  - target: human-in-the-loop
    how: Every stage ends by waiting for explicit human approval.
    named: true
    src: [blog-intro, rules-v015]
tryIt:
  install:
    - label: Install the CLI (macOS / Linux)
      cmd: curl -fsSL https://github.com/awslabs/aidlc-workflows/releases/latest/download/install.sh | sh
      src: [repo]
    - label: Configure the project for Claude Code and run diagnostics
      cmd: aidlc config --harness claude && aidlc doctor
      src: [repo]
  minimal:
    - Run the two commands above in a small existing repository
    - "Start Claude Code and pass a one-line Intent, such as `/aidlc Build a REST API for inventory management`"
    - Answer the AI's questions, and approve or send back each stage when it ends
    - Read the outputs under intents/ and the audit log to see where a human made the call
adoption:
  - org: "ConnectiveRx"
    date: 2026-09-20
    what: "Rolled AI-DLC out in phases with AWS, starting with small teams running bolt sessions in Kiro, then ran a two-day company-wide hackathon with 11 teams."
    outcome: "Reported \"68-87% effort reduction per use case\" and work of \"approximately 180 hours\" done in \"approximately 24 hours\"."
    evidence: vendor
    src: [adopt-connectiverx]
  - org: "Benevity"
    date: 2026-05-22
    what: "Started exploring AI-DLC in December 2025, moved half of engineering to it by April 2026, and planned to move the whole development organization in June 2026."
    outcome: "The best team reached \"roughly six times the normalized velocity of a comparable traditional sprint\". How velocity was measured is not given."
    evidence: self
    src: [adopt-benevity]
  - org: "Hyundai Marine & Fire Insurance"
    date: 2026-07-16
    what: "A data science team built an internal collaboration-matching platform with AI-DLC as a winning entry in the AWS Summit Seoul 2026 AI-DLC challenge."
    outcome: "Requirements through development took about six hours (\"약 6시간 만에 완료할 수 있었다\"). A challenge entry, not an organization-wide rollout."
    evidence: independent
    src: [adopt-zdnet-kr]
  - org: "SK AX"
    date: 2026-07-16
    what: "An AI architect team built a tool that turns RFPs of up to 200 pages into requirements, risks, a WBS and a staffing plan, in the same AWS Summit Seoul challenge."
    evidence: independent
    src: [adopt-zdnet-kr]
  - org: "Kanly"
    date: 2026-05-15
    what: "After four staff attended AWS's AI-DLC Unicorn Gym, ran a two-day internal AI-DLC workshop for 33 people (7 PdMs, 26 engineers) in 7 teams."
    outcome: "Only a participant survey is reported (4.12 out of 5 overall). No delivery result."
    evidence: self
    src: [adopt-kanly]
  - org: "Dynata"
    date: 2026-10-15
    what: "Piloted AI-DLC with Kiro internally, then scaled it across requirements, design, planning and implementation for cross-functional teams."
    outcome: "\"Dynata reduced the development phase of features that typically spanned 3–4 sprints to approximately one sprint's worth of time.\""
    evidence: vendor
    src: [adopt-dynata]
repos: [awslabs/aidlc-workflows]
events:
  - date: 2025-07-24
    label: AI-DLC Method Definition paper (PDF creation date)
    src: [paper]
  - date: 2025-07-31
    label: AI-DLC introduced on the AWS DevOps Blog
    src: [blog-intro]
  - date: 2025-11-13
    label: awslabs/aidlc-workflows repository created
    src: [repo]
  - date: 2025-11-29
    label: Workflows announced as open source
    src: [blog-oss]
  - date: 2026-01-22
    label: GitHub Release v0.1.0 (rules file version)
    src: [releases]
  - date: 2026-06-19
    label: GitHub Release v1.0.0
    src: [releases]
  - date: 2026-12-09
    label: v2.12.0 (5 phases, 33 stages, 14 agents)
    src: [releases, glossary]
updated: 2026-12-26
---

## In one line

A lifecycle definition from requirements through operations, written up by Raja SP and others at AWS. Usually a human instructs the AI. In AI-DLC **the AI produces the plan and asks questions, and the human answers and approves**. Each stage ends by waiting for human approval.

It uses three terms.

| Term | Meaning | Existing equivalent |
| --- | --- | --- |
| Intent | Statement of the goal that starts the work | (none) |
| Unit of Work | A piece the Intent is broken into | Epic / subdomain |
| Bolt | An iteration of a few hours to a few days | Sprint |

## What's new and what's rebundled

The paper admits the **rebundled** parts itself. It states that Bolt is a renamed Sprint and Unit a renamed Epic. The rest is also a combination of existing practices.

- Mob Elaboration / Mob Construction: mob programming
- Domain Design: DDD tactical patterns
- PRFAQ in Inception: Amazon's Working Backwards
- Approval between phases: stage gates

Three things are **new**.

- The conversation direction is reversed. The AI proposes a breakdown and asks questions, and the human answers and approves
- An adaptive workflow that skips or deepens stages to fit the size of the work
- Approval and audit are enforced by tooling, not only written as rules. v2 has a check that a human is present, reviewer agents, and pinned verification commands

Note that the 2025 paper, blog posts and v0.1 line (3 phases, `aidlc-docs/`) are close to a different product from the v2 line of late 2026 (5 phases, 33 stages, `aidlc/spaces/`). In v2, "mob" is no longer a human ritual either. `mode: mob` means several agents generating in parallel without seeing each other's output. Most third-party write-ups describe the older version.

## Where it fits and where it doesn't

**Fits**

- Teams that need an audit trail of who approved what and when
- Fairly large new projects that want one framework from requirements to operations
- Organizations already on AWS / Kiro

**Doesn't fit**

- Fixes of a few lines or exploratory prototypes. There is a path that skips stages, but it is still heavy
- Setups where an approver cannot stay available the whole time
- Teams that cannot keep up with large changes between versions

## Try it

1. Install the `aidlc` CLI with the install command above
2. Run `aidlc config --harness claude` in the target repository
3. In Claude Code, enter `/aidlc <what you want to build>`
4. Answer the questions and approve each stage

We ran steps 1 and 2 in an empty repository on 2026-12-26, with v2.12.0 on an Apple Silicon Mac:

- The installer took 38 seconds. It downloads the release and its checksums.
- `aidlc config` took under a second and added 412 files, in `.claude/`, `aidlc/`, `.gitattributes` and `.gitignore`. It asks you to commit them so that teammates get the same setup. Try it on a branch.
- `aidlc doctor` reported no problems and 4 warnings. One says the hooks have not run yet, which is expected before the first chat.

We have not run steps 3 and 4, so we cannot say how long a first Intent takes.

The old v0.1.5 rules file version can be tried by copying `core-workflow.md` as `CLAUDE.md`. The steps are in the v0.1.5 README.
