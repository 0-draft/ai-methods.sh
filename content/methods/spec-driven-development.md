---
name: Spec-Driven Development
aka: [SDD, spec-kit, Specification-Driven Development]
kind: methodology
summary: Writing and reviewing the spec, plan and tasks in Markdown before the AI writes code, and keeping them as input for the AI. The best-known implementation is github/spec-kit.
sources:
  - id: speckit
    url: https://github.com/github/spec-kit
    title: github/spec-kit README
    kind: primary
    checked: 2026-12-14
  - id: agentic-sdd
    url: https://github.com/github/spec-kit/blob/main/docs/reference/agentic-sdd.md
    title: spec-kit docs/reference/agentic-sdd.md
    kind: primary
    checked: 2026-12-14
  - id: spec-driven
    url: https://github.com/github/spec-kit/blob/main/spec-driven.md
    title: spec-kit spec-driven.md
    kind: primary
    checked: 2026-12-14
  - id: history
    url: https://github.com/github/spec-kit/blob/main/docs/overview/history.md
    title: spec-kit docs/overview/history.md
    kind: primary
    checked: 2026-12-14
  - id: releases
    url: https://github.com/github/spec-kit/releases
    title: spec-kit releases
    kind: primary
    checked: 2026-12-29
  - id: ghblog
    url: https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/
    title: "Spec-driven development with AI: Get started with a new open source toolkit (GitHub Blog)"
    kind: primary
    checked: 2026-12-14
  - id: kiro
    url: https://kiro.dev/blog/introducing-kiro/
    title: Introducing Kiro (2025-07-14)
    kind: primary
    checked: 2026-12-14
  - id: tessl
    url: https://tessl.io/blog/tessl-launches-spec-driven-framework-and-registry
    title: Tessl launches spec-driven framework and registry
    kind: primary
    checked: 2026-12-14
  - id: boeckeler
    url: https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html
    title: "Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl (Birgitta Böckeler, 2025-10-15)"
    kind: secondary
    checked: 2026-12-14
  - id: vaccari
    url: https://martinfowler.com/articles/tests-as-data.html
    title: "Tests as data (Matteo Vaccari, 2026-11-11)"
    kind: secondary
    checked: 2026-12-29
  - id: ostroff
    url: https://api.crossref.org/works/10.1007/978-3-540-24853-8_12
    title: "Ostroff, Makalsky, Paige: Agile Specification-Driven Development (XP 2004)"
    kind: secondary
    checked: 2026-12-14
  - id: tw-sdd
    url: https://www.thoughtworks.com/radar/techniques/spec-driven-development
    title: "Thoughtworks Technology Radar: Spec-driven development (Vol.33, Assess)"
    kind: secondary
    checked: 2026-12-14
  - id: tw-vol35
    url: https://www.thoughtworks.com/content/dam/thoughtworks/documents/radar/2026/11/tr_technology_radar_vol_35_en.pdf
    title: "Thoughtworks Technology Radar Vol.35 (2026-11): AI-driven documentation sprawl"
    kind: secondary
    checked: 2026-12-14
  - id: adopt-tabcorp
    url: https://aws.amazon.com/solutions/case-studies/tabcorp-kiro-case-study/
    title: "Tabcorp accelerates AI-assisted software development with Kiro (AWS customer story)"
    kind: primary
    checked: 2026-12-15
  - id: adopt-rehrig
    url: https://kiro.dev/case-studies/rehrig-pacific/
    title: "Rehrig Pacific compressed software development from three years to seven weeks (Kiro case study)"
    kind: primary
    checked: 2026-12-15
  - id: adopt-nissan
    url: https://kiro.dev/case-studies/nissan/
    title: "Nissan scaled AI-native engineering from pilot to 34 use cases in months (Kiro case study)"
    kind: primary
    checked: 2026-12-15
  - id: adopt-smugmug
    url: https://kiro.dev/case-studies/smugmug/
    title: "SmugMug modernizes a 20-year-old photo platform with a lean team using Kiro (Kiro case study)"
    kind: primary
    checked: 2026-12-15
  - id: adopt-fixer
    url: https://tech-blog.cloud-config.jp/2026-05-21-spec-kit-develop-1
    title: "Spec Kitを用いたチーム開発記録 part 1 (cloud.config Tech Blog, FIXER)"
    kind: primary
    checked: 2026-12-15
  - id: adopt-tw-speckit
    url: https://www.thoughtworks.com/radar/languages-and-frameworks/github-spec-kit
    title: "GitHub Spec Kit (Thoughtworks Technology Radar Vol.35, Assess)"
    kind: primary
    checked: 2026-12-15
driving:
  initiation:
    value: human
    src: [speckit, ghblog]
    note: A human writes the input for constitution and specify and also supplies the tech stack. The AI drafts the documents.
  decision:
    value: human
    src: [ghblog, agentic-sdd]
    note: '"The AI generates the artifacts; you ensure they''re right"'
  gates:
    - phase: requirements
      approver: human
      what: Review of spec.md (having the AI ask about unclear points with /speckit.clarify is optional)
      src: [agentic-sdd]
    - phase: design
      approver: human
      what: plan.md and the Phase -1 gate checked against the constitution
      src: [spec-driven]
    - phase: implementation
      approver: human
      what: If the checklist has unchecked items, /speckit.implement asks for confirmation first. The AI is forbidden from ticking items and approving them itself.
      src: [agentic-sdd]
    - phase: review
      approver: human
      what: PR review after /speckit.converge reports Converged
      src: [agentic-sdd]
  gatesNote: Approval between phases is only expected by convention. The checklist is the only thing the tool enforces.
artifacts:
  value: [spec, plan, tasks, design, context]
  src: [spec-driven, agentic-sdd]
  note: .specify/memory/constitution.md, plus spec.md, plan.md, research.md, data-model.md, contracts/, tasks.md and checklists/ under specs/NNN-*/.
lifecycle:
  value: [requirements, design, implementation, review]
  src: [agentic-sdd, spec-driven]
  note: Testing appears only as Test-First in the constitution and as optional test tasks. No command covers deploy or operations.
teamScale:
  value: [solo, team]
  src: [spec-driven]
autonomy:
  value: 3
  src: [speckit, agentic-sdd]
  note: Assumes you run one command at a time and read the result before moving on.
verification:
  value: [human-review, phase-gates, ai-review]
  src: [agentic-sdd, spec-driven, vaccari]
  note: 'clarify / checklist / analyze / converge let the AI check its own outputs against the spec. There is no way to formally verify the spec itself. Vaccari ("prose specs can''t be executed; tests can") proposes making example-based tests, kept as data files, part of the spec so that CI runs them.'
origin:
  proposers: [Den Delimarsky, John Lam]
  org: GitHub (spec-kit)
  firstSeen:
    value: 2004
    src: [ostroff]
    note: The term predates AI. It appears in a 2004 paper by Ostroff et al. (a combination of TDD and Design by Contract). The AI-era usage comes from Kiro and spec-kit in 2025.
maturity:
  value: growing
  src: [releases, history, tw-sdd]
  note: spec-kit reached 1.0 in 2026-08, and the latest is v1.5.1. Thoughtworks put it in Assess in Vol.33.
novelty:
  verdict: rebundle
  newElements:
    - Project principles (the constitution) serve both as context the AI reads every time and as a gate that decides whether a plan is acceptable
    - Scaffolding that lets the same templates be shared across about 40 agents
  rebundledFrom:
    - The flow from PRD to design to WBS
    - User stories with acceptance criteria
    - Design by Contract / model-driven development (MDD)
    - TDD
    - Contract-first API design
  src: [spec-driven, boeckeler]
radar:
  ring: trial
  rationale: Agreeing in writing on what to build gives you a standard for judging the agent's output, and that effect is clear. On the other hand, small changes carry the same heavy workflow (Böckeler), and the Markdown to review keeps growing (Thoughtworks Vol.35 "documentation sprawl"). Both are real problems. Worth trying if you can scope work per feature.
  history:
    - date: 2026-12-14
      ring: trial
      movement: new
      note: First listed
relations:
  - type: competes
    target: bmad-method
    note: Thoughtworks Vol.35 lists spec-kit and BMAD side by side as examples of the same flood of AI-generated documents.
    src: [tw-vol35]
  - type: competes
    target: superpowers
    note: Superpowers also has the AI write a design document and plan before implementation, for a human to approve.
  - type: complements
    target: context-engineering
    note: The constitution and spec are context that is reused again and again when handing work to the agent.
    src: [spec-driven]
roots:
  - target: design-by-contract
    how: Agile Specification-Driven Development (2004) combined TDD and Design by Contract.
    named: false
    src: [ostroff]
  - target: model-driven-development
    how: Böckeler names MDD as the closest predecessor and warns of the risk of getting both its inflexibility and non-determinism.
    named: false
    src: [boeckeler]
  - target: test-driven-development
    how: The constitution template has a Test-First article.
    named: true
    src: [spec-driven]
  - target: behavior-driven-development
    how: Kiro writes requirements as user stories with acceptance criteria in EARS format.
    named: false
    src: [kiro]
tryIt:
  install:
    - label: Install the specify CLI (needs Python 3.11+ and uv)
      cmd: uv tool install specify-cli
      src: [speckit]
    - label: Initialize a project
      cmd: specify init my-project --integration copilot
      src: [speckit]
  minimal:
    - "Pass the agent you normally use (claude, copilot and so on) to `specify init` with --integration"
    - Run the commands one at a time in the order constitution → specify → plan → tasks → implement, and read the output each time
    - "Read the spec.md / plan.md / tasks.md left in `specs/` the way you would read code in a normal review"
    - Ask the agent for the same feature without a spec and compare how much rework each needs
adoption:
  - org: "Tabcorp"
    date: 2026
    what: "Used Kiro's spec mode (feature specs, steering files, hooks) to rebuild its retail wagering terminal software, including a Node.js upgrade across 39 microservices. Over 280 users."
    outcome: "The COO is quoted: \"We've seen productivity gains of 2-3x and reduced feature delivery times by around 50%.\""
    evidence: vendor
    src: [adopt-tabcorp]
  - org: "Rehrig Pacific"
    date: 2026
    what: "A 35-person development team moved production work to Kiro's spec workflow, using 84 spec files in place of Jira stories for one MVP and covering about half of active projects."
    outcome: "The VP of Technology is quoted: \"We have so far delivered work that we expected to take roughly 3 years in the last 7 weeks with a single developer\"."
    evidence: vendor
    src: [adopt-rehrig]
  - org: "Nissan Technical Center North America"
    date: 2026
    what: "Piloted Kiro with 70 users across 11 engineering functions. Engineers write a structured .feature spec and Kiro generates the code and tests."
    outcome: "Claims \"1,500+\" hours saved a year and \"$1M+\" in business value from the first rollout, over 34 documented use cases."
    evidence: vendor
    src: [adopt-nissan]
  - org: "SmugMug"
    date: 2026
    what: "A small team adopted Kiro's spec model, which requires requirements, design and tasks before code, to modernize a 20-year-old photo platform including Flickr's fraud mitigation."
    evidence: vendor
    src: [adopt-smugmug]
  - org: "FIXER"
    date: 2026-05-21
    what: "A Scrum team on client work adopted spec-kit to cut rework and raise test coverage. It was the team's first use."
    outcome: "More backlog items fit in a sprint and there was almost no rework, though velocity in the first sprint was lower than expected (\"手戻りはほとんど発生していません\")."
    evidence: self
    src: [adopt-fixer]
  - org: "Thoughtworks"
    date: 2026-04-15
    what: "Several Thoughtworks teams are experimenting with spec-kit, mostly on brownfield codebases. This is experimentation, rated Assess."
    outcome: "Qualitative only: it \"helped surface issues earlier\", with \"unnecessary defensive checks and overly verbose markdown outputs\" as rough edges."
    evidence: self
    src: [adopt-tw-speckit]
repos: [github/spec-kit]
events:
  - date: 2004
    label: Ostroff et al. present Agile Specification-Driven Development (XP 2004)
    src: [ostroff]
  - date: 2025-07-14
    label: Kiro released with a spec mode (requirements → design → tasks)
    src: [kiro]
  - date: 2025-08-22
    label: spec-kit v0.0.1
    src: [releases]
  - date: 2025-09-02
    label: GitHub Blog introduces spec-kit
    src: [ghblog]
  - date: 2025-09
    label: Tessl releases a spec-driven framework and the Spec Registry (beta)
    src: [tessl]
  - date: 2025-10-15
    label: Böckeler lays out three levels, spec-first / spec-anchored / spec-as-source
    src: [boeckeler]
  - date: 2025-11
    label: Assess in Thoughtworks Radar Vol.33
    src: [tw-sdd]
  - date: 2026-08-21
    label: spec-kit 1.0.0
    src: [history]
  - date: 2026-11
    label: Thoughtworks Radar Vol.35 puts AI-driven documentation sprawl in Caution
    src: [tw-vol35]
  - date: 2026-12-09
    label: spec-kit v1.5.0
    src: [releases]
updated: 2026-12-29
---

## In one line

Write what to build and why as a spec first, break it into a plan and tasks, and have a human read each stage before the AI implements it. The standard spec-kit flow is as follows.

```text
constitution → specify → (clarify) → plan → (checklist) → tasks → (analyze) → implement → converge
```

Every output stays in the repository as Markdown.

## What's new and what's rebundled

Mostly a **rebundle**. The requirements → design → task breakdown flow has the same shape as the waterfall PRD and WBS, or agile user stories with acceptance criteria. The term itself predates AI. In 2004 Ostroff et al. used Specification-Driven Development for a combination of TDD and Design by Contract.

Two things are new.

- The documents are read by the AI as well as by humans. The constitution is context the AI reads every time, and also the standard for judging whether a plan follows it
- The same templates are distributed in a form many agents can share

Böckeler splits SDD into three levels.

| Level | Meaning |
| --- | --- |
| spec-first | Write the spec before implementing |
| spec-anchored | Keep maintaining the spec |
| spec-as-source | The spec is the source of truth and code is generated from it |

Her assessment is that current tools are in practice spec-first. Only Tessl goes as far as spec-as-source.

## Where it fits and where it doesn't

**Fits**

- New development where requirements can be made clear per feature
- Aligning several people or agents on what to build
- Teams that want the spec to be the unit of review

**Doesn't fit**

- Fixes of a few lines, or exploration where the shape of the problem is not yet visible
- Situations with no time to review the spec Markdown. Böckeler writes that if she has to read that much Markdown she would rather read the code
- Expecting the agent to follow a spec just because it was written (instructions do get ignored). Vaccari writes that the AI sometimes gives up on parts of the spec to claim "done" sooner
- Keeping every spec after the feature ships, with no one to maintain them. Vaccari warns that the volume can grow too large to maintain

## Try it

1. Run `uv tool install specify-cli`
2. Initialize with `specify init <dir> --integration <agent>`
3. In the agent, run the commands in order starting from constitution

In Copilot's skills mode the commands are `/speckit-*`, and in Codex they are `$speckit-*`. The `/specify` and `uvx --from git+...` forms in 2025 articles are outdated.
