---
name: Verification
aka: [Checking agent work]
kind: concept
summary: Tests, conformance suites, evals and review used to check what an agent made. The techniques are established. No shared measure of "checked enough" was found.
sources:
  - id: nist
    url: https://nvlpubs.nist.gov/nistpubs/ir/2021/NIST.IR.8397.pdf
    title: "NISTIR 8397: Guidelines on Minimum Standards for Developer Verification of Software (2021)"
    kind: primary
    checked: 2026-12-26
  - id: wpt
    url: https://web-platform-tests.org/
    title: "web-platform-tests documentation"
    kind: primary
    checked: 2026-12-26
  - id: openid
    url: https://openid.net/certification/about-conformance-suite/
    title: "OpenID Foundation: About the conformance suite"
    kind: primary
    checked: 2026-12-26
  - id: compiler
    url: https://www.anthropic.com/research/building-c-compiler
    title: "Anthropic: Building a C compiler with a team of parallel Claudes"
    kind: primary
    checked: 2026-12-26
  - id: hypothesis
    url: https://hypothesis.readthedocs.io/en/latest/
    title: "Hypothesis documentation"
    kind: primary
    checked: 2026-12-26
  - id: evals
    url: https://www.anthropic.com/research/demystifying-evals-for-ai-agents
    title: "Anthropic: Demystifying evals for AI agents"
    kind: primary
    checked: 2026-12-26
  - id: metr
    url: https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main/
    title: "METR: Many SWE-bench-Passing PRs Would Not Be Merged into Main (2026-03-10)"
    kind: primary
    checked: 2026-12-26
  - id: openai-swe
    url: https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/
    title: "OpenAI: Why SWE-bench Verified no longer measures frontier coding capabilities (2026-02-23)"
    kind: primary
    checked: 2026-12-26
  - id: github
    url: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
    title: "GitHub Docs: About protected branches"
    kind: primary
    checked: 2026-12-26
  - id: survey
    url: https://arxiv.org/abs/2612.11858
    title: "Wang et al.: Trustworthiness of Coding Agents: A Software Development Lifecycle-Oriented Survey (arXiv:2612.11858)"
    kind: secondary
    checked: 2026-12-26
  - id: faa
    url: https://www.faa.gov/regulations_policies/advisory_circulars/index.cfm/go/document.information/documentID/1032046
    title: "FAA AC 20-115D: Airborne Software Development Assurance Using ED-12( ) and DO-178( )"
    kind: primary
    checked: 2026-12-26
driving:
  initiation:
    value: unknown
    src: []
  decision:
    value: unknown
    src: []
  gates:
    - phase: review
      approver: human
      what: An approving review before the merge, where the repository requires one.
      src: [github]
artifacts:
  value: [tests]
  src: [nist, wpt]
lifecycle:
  value: [testing, review]
  src: [nist, github]
teamScale:
  value: unknown
  src: []
autonomy:
  value: unknown
  src: []
verification:
  value: [human-review, tests, ai-review, ci]
  src: [nist, evals, openid]
  note: Anthropic advises calibrating model-based graders against human experts.
origin:
  proposers: []
  org: No single originator
  firstSeen:
    value: unknown
    src: []
maturity:
  value: established
  src: [nist, wpt, faa]
  note: The techniques. How much checking agent work needs is open.
novelty:
  verdict: rebundle
  newElements:
    - Evals of how often an agent succeeds
  rebundledFrom:
    - Automated, negative and property-based tests
    - Conformance suites
    - Code review
  src: [evals, compiler, nist, hypothesis, wpt, github]
radar: null
relations:
  - type: complements
    target: spec-driven-development
    note: The spec is something to check against (our inference).
    src: []
roots:
  - target: test-driven-development
    how: Tests are the usual check on an agent's code.
    named: false
    src: [evals]
  - target: design-by-contract
    how: A property test states what must hold for every input.
    named: false
    src: [hypothesis]
tryIt:
  minimal:
    - Take one change an agent made and list what must be true of it, including what it must refuse
    - Mark the items no check covers
    - Break the code and confirm that a check fails
adoption: []
repos: []
events:
  - date: 2026-02-23
    label: OpenAI stops evaluating on SWE-bench Verified
    src: [openai-swe]
  - date: 2026-03-10
    label: METR publishes maintainer reviews of AI pull requests that passed SWE-bench Verified
    src: [metr]
  - date: 2026-12
    label: Survey of 344 studies on the trustworthiness of coding agents
    src: [survey]
updated: 2026-12-27
---

## In one line

How a method checks that the agent's work is correct.

## What's new and what's rebundled

Evals are the new part. The tools are examples.

| Technique | Example | Leaves out |
| --- | --- | --- |
| Conformance suite | [web-platform-tests](https://web-platform-tests.org/), [OpenID](https://openid.net/certification/about-conformance-suite/) | What the standard does not say |
| Trusted program | [GCC](https://www.anthropic.com/research/building-c-compiler), for a C compiler built by agents | Cases with no counterpart |
| Property test | [Hypothesis](https://hypothesis.readthedocs.io/en/latest/) | Rules nobody wrote |
| Negative test | [NIST minimum](https://nvlpubs.nist.gov/nistpubs/ir/2021/NIST.IR.8397.pdf) for developer testing | Misuse nobody thought of |
| Eval | [SWE-bench Verified](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/) | The change at hand |
| Review gate | [GitHub branch protection](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) | What the reviewer missed |

Maintainers [would not merge about half](https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main/) of the AI pull requests that passed SWE-bench Verified. OpenAI found material problems in 59.4% of the 138 tasks it audited there.

No shared way was found to say that agent work was checked enough. The nearest are NIST's 2021 minimum, which includes 80% statement coverage and does not mention agents, and [DO-178C](https://www.faa.gov/regulations_policies/advisory_circulars/index.cfm/go/document.information/documentID/1032046) for airborne software. A [survey of 344 studies](https://arxiv.org/abs/2612.11858) leaves open what evidence is still needed. The search covered public web pages only.

## Where it fits and where it doesn't

Evals compare agents or prompts. A conformance suite needs a published standard.

## Try it

Anthropic has a [guide to building evals](https://www.anthropic.com/research/demystifying-evals-for-ai-agents).
