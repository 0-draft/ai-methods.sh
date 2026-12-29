---
name: Hyper-Agentic Engineering
aka: []
kind: methodology
summary: Agents write all the code, tests and infrastructure. People set goals, judge outcomes, and improve the checks and context around the agents instead of fixing the output.
sources:
  - id: site
    url: https://hyperagentic.org/
    title: "Hyper-Agentic Engineering: principles, values, origin and glossary"
    kind: primary
    checked: 2026-12-29
  - id: merge-gate
    url: https://hyperagentic.org/practices/gate-every-merge-on-automated-checks/
    title: "Practice: Gate every merge on automated checks"
    kind: primary
    checked: 2026-12-29
  - id: decisions
    url: https://hyperagentic.org/practices/decide-small-decide-independently/
    title: "Practice: When coding takes minutes, decisions shouldn't take weeks"
    kind: primary
    checked: 2026-12-29
  - id: adr
    url: https://hyperagentic.org/practices/recording-architectural-decisions/
    title: "Practice: Record architectural decisions made by agents in a way that works with agents"
    kind: primary
    checked: 2026-12-29
  - id: tests
    url: https://hyperagentic.org/practices/tests-must-be-non-vacuous/
    title: "Practice: Machinery should ensure that tests are non-vacuous"
    kind: primary
    checked: 2026-12-29
  - id: fitness
    url: https://hyperagentic.org/practices/executable-fitness-functions/
    title: "Practice: Build executable fitness functions to hold architectural constraints"
    kind: primary
    checked: 2026-12-29
  - id: formal
    url: https://hyperagentic.org/practices/model-complexity-formally/
    title: "Practice: Use formal models for complex parts of systems"
    kind: primary
    checked: 2026-12-29
  - id: fowler
    url: https://martinfowler.com/fragments/2026-12-21.html
    title: "Martin Fowler: Fragments, December 21 (2026-12-21)"
    kind: secondary
    checked: 2026-12-29
driving:
  initiation:
    value: human
    src: [site]
    note: 'People hand over goals, not tasks, "as big as you can assess".'
  decision:
    value: human
    src: [site, decisions]
    note: People judge outcomes. The agent proposes how hard a decision is to reverse and a person confirms the rating. Cheap ones are decided by the expert closest to the work.
  gates:
    - phase: design
      approver: human
      what: Decisions that are hard to reverse, such as a schema holding user data or an API used by outside teams
      src: [decisions]
    - phase: review
      approver: human
      what: The outcome and the evidence the agent collected, after every required check has passed. The code itself is not read
      src: [merge-gate, site]
  gatesNote: The repository refuses a merge until all required checks pass on that commit. The site does not say whether the merge also waits for the human review.
artifacts:
  value: [spec, tests, context, decision-log]
  src: [site, adr]
  note: 'The site calls the checks, limits, specification and context "machinery". Each team builds its own next to the software. Decisions are one short paragraph per file, rewritten in place.'
lifecycle:
  value: [design, implementation, testing, review, operations]
  src: [site, decisions, merge-gate]
  note: Operations is described only in outline (agents monitor the software and make some fixes unattended). None of the six practices covers requirements or operations.
teamScale:
  value: [team]
  src: [site]
  note: The site accepts working alone with agents but says the method describes a team doing it together.
autonomy:
  value: 4
  src: [site]
  note: The agent runs from a goal to passing checks without supervision, overnight if possible, and a person then assesses the result. The stated aim is to keep growing the unattended part.
verification:
  value: [tests, ci]
  src: [merge-gate, tests, fitness, formal]
  note: Tests must be seen to fail before implementation. Architectural constraints become build-breaking tests, and formal models such as TLA+ are suggested for complex state machines.
origin:
  proposers: [Giles Edwards-Alexander, Chris Ford, Shweta Justice, Beatrice Kern, Lucy Kurian, James Lewis, Kief Morris]
  org: Thoughtworks
  firstSeen:
    value: 2026-10
    src: [site]
    note: The month the authors give for writing the values and principles. The date the site went public was not found.
maturity:
  value: emerging
  src: [site, fowler]
  note: Six practices are published. The authors expect the approach "to continue to evolve".
novelty:
  verdict: mixed
  newElements:
    - Reading the code is treated as a bug in the checks, to be fixed at its cause
    - The checks and context are built for one system and are not meant to be reused on another
  rebundledFrom:
    - Continuous integration with required checks before merge
    - Architecture decision records
    - Fitness functions from evolutionary architecture
    - Formal methods, property testing and mutation testing
  src: [site, merge-gate, adr, fitness, formal]
radar:
  ring: assess
  rationale: The principles come with self-check questions and six worked practices, so a team can try parts of it now. The only reported use is by Thoughtworks, which proposed it, and the site gives no measurements of quality or cost. Not reading the code depends on checks each team has to build first.
  history:
    - date: 2026-12-29
      ring: assess
      movement: new
      note: First listed
relations:
  - type: competes
    target: spec-driven-development
    note: The glossary says each team builds its own machinery "rather than relying on a predefined harness, spec-driven toolkit or skills framework".
    src: [site]
  - type: competes
    target: superpowers
    note: Superpowers is a ready-made skills framework built around TDD. This method advises against relying on such a framework and finds TDD "not particularly valuable when working with agents".
    src: [site, tests]
  - type: complements
    target: context-engineering
    note: The value "Explicit before implicit" asks teams to write down whatever the agent would otherwise have to guess.
    src: [site]
roots:
  - target: architecture-decision-records
    how: An early project started with ADRs and changed them. Decisions are rewritten in place instead of superseded, and the history stays in source control.
    named: true
    src: [adr]
  - target: test-driven-development
    how: It drops TDD as a design aid but keeps the rule that a test must be seen to fail before the implementation is written.
    named: true
    src: [tests]
tryIt:
  install:
    - label: Get the site as Markdown for an agent to read (nothing to install)
      cmd: curl https://hyperagentic.org/index.md
      src: [site]
  minimal:
    - Assume that no human reads or writes the code, and list the checks you would need to be comfortable with that
    - Have an agent add those checks and make them required for merging
    - Hand over one goal whose result you could demo and review in one sitting
    - When the result is wrong, change the check or context that let it through, not the output
adoption: []
repos: []
events:
  - date: 2026-10
    label: Seven Thoughtworks authors write the values and principles
    src: [site]
  - date: 2026-12-21
    label: Martin Fowler introduces the term on his site
    src: [fowler]
updated: 2026-12-29
---

## In one line

Agents do all the technical work and people stay at the level of goals and outcomes. When something comes out wrong, the team fixes the checks, limits or context that produced it, which the authors call the machinery.

## What's new and what's rebundled

Most of the practices are known ones: required checks before merge, decision records, architectural fitness functions, formal models and mutation testing. The site names ADRs and TDD and says what it changed in each.

Two things are new.

- "No human reads or writes code" is a principle. Its test asks when someone last opened the code, and says to treat each time as a bug in the machinery
- The machinery is built for one system and is not reused across systems. The listed toolkits do the opposite and ship the same templates or skills to everyone

The authors place it between two camps: teams that check every change by hand, and vibe coders who accept whatever the agent decides.

## Where it fits and where it doesn't

**Fits**

- A team that owns a system long enough to repay the work of building its checks
- Systems whose required behavior can be checked automatically

**Doesn't fit**

- One person working alone. The site calls that legitimate but outside what it describes
- Critical behavior that cannot be checked yet. The site keeps human inspection there
- Work where feedback is expensive and the answer is already known. The site gives industrial measurement equipment as an example that needs a careful specification first

Thoughtworks says two groups of its senior engineers each built in four days the sort of system that has "historically taken two years or more". It publishes no baseline or data for this, and we found no report from another organization.

## Try it

There is nothing to install. The site suggests two ways to start: work out which checks would make you comfortable with nobody reading the code and have agents add them, or point an agent at the site and ask it to audit your project against the principles.
