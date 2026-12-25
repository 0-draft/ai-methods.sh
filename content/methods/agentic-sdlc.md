---
name: Agentic SDLC
aka: [Agentic DevOps, A-SDLC, agentic software development life cycle]
kind: concept
summary: An umbrella term for a development lifecycle in which agents handle planning, implementation, testing, review, release and operations, while humans state the intent and oversee the results.
sources:
  - id: azure
    url: https://azure.microsoft.com/en-us/blog/agentic-devops-evolving-software-development-with-github-copilot-and-microsoft-azure/
    title: "Microsoft Azure Blog: Agentic DevOps (2025-05-19)"
    kind: primary
    checked: 2026-12-14
  - id: thoughtworks
    url: https://www.thoughtworks.com/insights/articles/preparing-your-team-for-agentic-software-development-life-cycle
    title: "Thoughtworks: Preparing your team for the agentic software development life cycle (2026-03-02)"
    kind: secondary
    checked: 2026-12-14
  - id: arxiv
    url: https://arxiv.org/abs/2604.26275
    title: "Bhati: traditional SDLC vs Agentic SDLC (arXiv:2604.26275, 2026-04)"
    kind: secondary
    checked: 2026-12-14
  - id: infracost
    url: https://www.infracost.io/resources/glossary/agentic-sdlc
    title: "Infracost glossary: Agentic SDLC"
    kind: secondary
    checked: 2026-12-14
  - id: copilot-agent
    url: https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github
    title: "GitHub Docs: Using Copilot cloud agent on GitHub"
    kind: primary
    checked: 2026-12-14
  - id: copilot-ga
    url: https://github.blog/changelog/2025-09-25-copilot-coding-agent-is-now-generally-available/
    title: "GitHub Changelog: Copilot coding agent is now generally available (2025-09-25)"
    kind: primary
    checked: 2026-12-14
  - id: claude-actions
    url: https://code.claude.com/docs/en/github-actions
    title: "Claude Code docs: GitHub Actions"
    kind: primary
    checked: 2026-12-14
  - id: adopt-optiver
    url: https://www.optiver.com/insights/technology-blog/engineering-the-agentic-sdlc/
    title: "Engineering the Agentic SDLC (Optiver technology blog)"
    kind: primary
    checked: 2026-12-15
driving:
  initiation:
    value: mixed
    src: [copilot-agent, claude-actions]
    note: Either a human writes an issue and assigns it, or an agent is started by a schedule or an event.
  decision:
    value: human
    src: [azure, copilot-agent]
    note: Humans decide through PR review, merging and branch protection. Thoughtworks discusses moving from in-the-loop to on-the-loop in areas that are easy to predict.
  gates:
    - phase: review
      approver: human
      what: Review and merge of PRs created by agents
      src: [copilot-agent]
    - phase: operations
      approver: human
      what: Remediation actions by the SRE agent are recorded as GitHub issues and checked
      src: [azure]
artifacts:
  value: [code, tests, context]
  src: [copilot-agent, claude-actions]
  note: Issues, PRs, session and audit logs, instruction files. The concept has no artifacts of its own.
lifecycle:
  value: [requirements, design, implementation, testing, review, deploy, operations]
  src: [thoughtworks, azure]
  note: By definition it covers every stage. The actual tools mostly show implementation, testing, review and operations, with little on requirements and design.
teamScale:
  value: [team, enterprise]
  src: [thoughtworks]
  note: Usually discussed as an operating model for an organization. The tools themselves work for one person too.
autonomy:
  value: 3
  src: [copilot-agent]
  note: The agent writes a whole PR asynchronously and a human decides at merge. Somewhere between 3 and 4.
verification:
  value: [ci, tests, human-review]
  src: [copilot-agent, azure]
  note: The agent runs CI, tests and linters itself, and a human reviews the PR. Branch protection and audit logs.
origin:
  proposers: []
  org: No single originator (Microsoft / GitHub's Agentic DevOps is one of the earliest primary sources)
  firstSeen:
    value: unknown
    src: []
    note: The first use of the term "agentic SDLC" has not been found. The closest primary source is Agentic DevOps on 2025-05-19.
maturity:
  value: emerging
  src: [thoughtworks, infracost]
  note: The tools (Copilot coding agent, Claude Code GitHub Actions and others) are GA. The concept is not standardized and each vendor means a different scope.
novelty:
  verdict: mixed
  newElements:
    - Delegating a whole task asynchronously to an agent running in a CI sandbox
    - The main human job moves from writing code to describing intent and reviewing
  rebundledFrom:
    - DevOps and CI/CD
    - PR-centered review flow
    - SRE
  src: [azure, thoughtworks]
radar: null
relations:
  - type: includes
    target: ai-dlc
    note: The Infracost glossary lists AWS AI-DLC as one named way of running an agentic SDLC.
    src: [infracost]
  - type: includes
    target: superpowers
    note: One concrete toolset that has an agent carry the work from implementation to finishing the branch.
  - type: includes
    target: agentic-sre
    note: The operations part. Microsoft announced Azure SRE Agent as part of Agentic DevOps.
    src: [azure]
roots:
  - target: devops
    how: Microsoft calls Agentic DevOps "the next evolution of DevOps".
    named: true
    src: [azure]
  - target: human-in-the-loop
    how: Thoughtworks discusses moving from human-in-the-loop to human-on-the-loop.
    named: true
    src: [thoughtworks]
tryIt:
  install:
    - label: Add Claude Code to GitHub Actions (run inside Claude Code)
      cmd: /install-github-app
      src: [claude-actions]
  minimal:
    - Write one issue in a practice repository, with concrete acceptance criteria
    - Assign Copilot, or install the Claude GitHub App and comment @claude on the issue
    - Review the agent's PR to the same standard as a PR written by a person
    - Write down where a human decision was needed
adoption:
  - org: "Optiver"
    date: 2026-06-23
    what: "Redesigned its development lifecycle around agents from the ground up instead of adding agents to a human process, piloted on exchange connectivity work."
    outcome: "Reports \"75%\" less time to market and \"85%\" less engineering effort, with no baseline or method given."
    evidence: self
    src: [adopt-optiver]
repos: []
events:
  - date: 2025-05-19
    label: Microsoft / GitHub announce Agentic DevOps and release Copilot coding agent in public preview
    src: [azure]
  - date: 2025-09-25
    label: Copilot coding agent GA
    src: [copilot-ga]
  - date: 2026-03-02
    label: Thoughtworks publishes an article on preparing for the agentic SDLC
    src: [thoughtworks]
  - date: 2026-04-29
    label: Paper on arXiv comparing traditional SDLC and Agentic SDLC
    src: [arxiv]
updated: 2026-12-26
---

## In one line

An **umbrella term** for a lifecycle where agents handle each stage of development and humans write the intent and oversee the results. It is not a method with fixed steps, roles or artifacts.

## What's new and what's rebundled

Most of it is DevOps, CI/CD, PR review and SRE with "agents" doing the work. Microsoft itself calls it "the next evolution of DevOps".

Two things are **new**.

- Asynchronous delegation: a whole issue goes to an agent running in a CI sandbox, and a PR comes back
- As a result, the center of human work moves to review and describing intent

Difference from AI-DLC: AI-DLC is a **concrete procedure** with phases, rituals and a repository. Agentic SDLC names the **shape** of a lifecycle and has no procedure.

## Where it fits and where it doesn't

It is an umbrella term, so there is no situation to pick it for. When adopting it in practice, three questions come up.

- Which stages to hand to agents
- How to set up merge permissions and branch protection
- How to keep audit logs

Vendor articles often cite productivity numbers, but independent verification is scarce.

## Try it

On GitHub, assign Copilot to an issue and a PR comes back (cloud agent must be enabled). With Claude Code, run `/install-github-app` to install the GitHub App and workflow, then comment `@claude` on an issue or PR.
