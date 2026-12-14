---
name: Superpowers
aka: [obra/superpowers]
kind: toolkit
summary: A plugin that makes a coding agent follow a design → plan → TDD implementation → review procedure, written as skills. A human approves at design, plan and merge.
sources:
  - id: repo
    url: https://github.com/obra/superpowers
    title: obra/superpowers README
    kind: primary
    checked: 2026-12-14
  - id: skills
    url: https://github.com/obra/superpowers/tree/main/skills
    title: superpowers skills/ directory
    kind: primary
    checked: 2026-12-14
  - id: brainstorming
    url: https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md
    title: brainstorming SKILL.md
    kind: primary
    checked: 2026-12-14
  - id: writing-plans
    url: https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md
    title: writing-plans SKILL.md
    kind: primary
    checked: 2026-12-14
  - id: blog
    url: https://blog.fsck.com/2025/10/09/superpowers/
    title: "Superpowers: How I'm using coding agents in October 2025 (Jesse Vincent)"
    kind: primary
    checked: 2026-12-14
  - id: v710
    url: https://github.com/obra/superpowers/releases/tag/v7.1.0
    title: Superpowers v7.1.0 release notes
    kind: primary
    checked: 2026-12-14
  - id: marketplace
    url: https://github.com/anthropics/claude-plugins-official/commits/main/.claude-plugin/marketplace.json
    title: anthropics/claude-plugins-official marketplace.json history
    kind: primary
    checked: 2026-12-14
driving:
  initiation:
    value: mixed
    src: [repo, blog]
    note: A human states the goal, then skills start automatically and the AI carries the procedure from there.
  decision:
    value: human
    src: [brainstorming, writing-plans]
    note: '"Nothing gets built until your human partner approves the design."'
  gates:
    - phase: design
      approver: human
      what: Approve the design document at the end of brainstorming
      src: [brainstorming]
    - phase: implementation
      approver: human
      what: Approve the plan and choose how to execute it (subagent-driven or executing-plans)
      src: [writing-plans]
    - phase: review
      approver: ai
      what: For each task a subagent reviews spec compliance and code quality, and serious findings block progress
      src: [repo]
    - phase: review
      approver: human
      what: Choose merge, PR or keep for later in finishing-a-development-branch
      src: [repo]
  gatesNote: Since v7.1.0, small fixes can skip the design document and plan, and the change can be approved directly in chat.
artifacts:
  value: [design, plan, code, tests]
  src: [brainstorming, writing-plans]
  note: docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md and docs/superpowers/plans/YYYY-MM-DD-<feature>.md. Work happens on a separate branch in a git worktree.
lifecycle:
  value: [requirements, design, implementation, testing, review]
  src: [repo]
  note: No skill covers deploy or operations.
teamScale:
  value: [solo]
  src: [repo]
  note: Assumes one developer using one or more agents. Coordination between several people is not covered.
autonomy:
  value: 4
  src: [repo]
  note: The README says the agent can work "autonomously for a couple hours at a time" without drifting from the plan. Between human gates the AI drives.
verification:
  value: [tests, ai-review, human-review, phase-gates]
  src: [repo, skills]
  note: RED-GREEN-REFACTOR is enforced, and code written before its test must be deleted. Tests are confirmed passing when the worktree is created and checked again before completion.
origin:
  proposers: [Jesse Vincent]
  org: Prime Radiant
  firstSeen:
    value: 2025-10-09
    src: [blog]
    note: The blog post and repository came out on the same day Claude Code's plugin feature was released.
maturity:
  value: established
  src: [repo, marketplace, v710]
  note: Added to Anthropic's official plugin marketplace on 2026-01-15. The README lists 16 agent runtimes.
novelty:
  verdict: mixed
  newElements:
    - Procedures written as skills that start automatically and must be followed ("if a skill applies, you must use it")
    - A fresh subagent per task, with a review after each one
    - Testing the skills themselves with scenarios that put the agent under pressure
  rebundledFrom:
    - TDD (Kent Beck)
    - Design documents and implementation plans
    - Feature branches / git worktree
    - Code review
    - Systematic debugging that traces the root cause
    - YAGNI / DRY
  src: [repo, blog]
radar:
  ring: trial
  rationale: Verification (TDD, review per task, checks before completion) is built into the procedure, so the agent's "done" is not taken at face value. Installing takes one command and removing it is easy. Team workflows and anything from deploy onward are out of scope.
  history:
    - date: 2026-12-14
      ring: trial
      movement: new
      note: First listed
relations:
  - type: competes
    target: spec-driven-development
    note: Both have the AI write a design document and plan before implementation, for a human to approve.
  - type: complements
    target: context-engineering
    note: A working example of progressive disclosure of context, loading only the skills that become relevant.
roots:
  - target: test-driven-development
    how: The test-driven-development skill enforces RED-GREEN-REFACTOR.
    named: true
    src: [repo, skills]
  - target: human-in-the-loop
    how: A human approves at three points, design, plan and finishing the branch.
    named: true
    src: [brainstorming, writing-plans]
tryIt:
  install:
    - label: Claude Code (official marketplace)
      cmd: /plugin install superpowers@claude-plugins-official
      src: [repo]
    - label: Gemini CLI
      cmd: gemini extensions install https://github.com/obra/superpowers
      src: [repo]
  minimal:
    - Run the /plugin install above in Claude Code and reopen the session
    - Ask for a small feature, answer the brainstorming questions and approve the design document
    - Approve the plan and watch subagent-driven-development review the tasks one by one
    - Read the design and plan left in docs/superpowers/
repos: [obra/superpowers]
events:
  - date: 2025-10-09
    label: Jesse Vincent publishes it with a blog post and repository
    src: [blog]
  - date: 2026-01-15
    label: Added to Anthropic's official plugin marketplace
    src: [marketplace]
  - date: 2026-12-12
    label: v7.1.0 (small changes can skip design and plan)
    src: [v710]
updated: 2026-12-14
---

## In one line

A set of skills for coding agents, written by Jesse Vincent. At session start the agent is told "if a skill applies, you must use it", and every piece of work goes through the following order.

1. brainstorming
2. writing-plans
3. using-git-worktrees
4. subagent-driven-development
5. test-driven-development
6. requesting-code-review
7. finishing-a-development-branch

## What's new and what's rebundled

Each step is an existing practice. TDD, design documents, implementation plans, feature branches, code review and systematic debugging have all been around for a long time.

The new part is turning them from human discipline into **procedures the agent follows automatically**.

- Skills start automatically and following them is mandatory
- A fresh subagent per task, reviewed after each one
- Code written before its test must be deleted
- The skills themselves are tested with scenarios that put the agent under pressure

The author writes that he used principles of persuasion to get the agent to comply.

## Where it fits and where it doesn't

**Fits**

- Solo developers who want to hand an agent work that runs for hours
- Codebases with a habit of writing tests
- Anyone who has been burned by trusting an agent's "I've finished"

**Doesn't fit**

- Organizations that need multi-person approval flows or audits. The procedure is for one person
- Areas where tests are hard to write (fine UI adjustments, exploratory data analysis)
- When you want deploy and operations in the procedure

## Try it

In Claude Code, install it with `/plugin install superpowers@claude-plugins-official`. Commands for other runtimes such as Codex, Cursor, Gemini CLI and Copilot CLI are in the README. After installing, ask for a small feature and go once through the design and plan approvals to get a feel for the flow.

## Primary sources

- [obra/superpowers](https://github.com/obra/superpowers)
- [skills/](https://github.com/obra/superpowers/tree/main/skills)
- [Jesse Vincent: Superpowers (2025-10-09)](https://blog.fsck.com/2025/10/09/superpowers/)
- [v7.1.0 release](https://github.com/obra/superpowers/releases/tag/v7.1.0)
