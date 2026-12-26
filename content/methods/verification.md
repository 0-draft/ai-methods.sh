---
name: Verification
aka: [Checking agent work]
kind: concept
summary: The work of showing that what an agent made is correct, with tests, conformance suites, evals and review. Each technique is established. There is no shared way to say that an agent's work was checked enough.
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
  - id: agentic-pbt
    url: https://arxiv.org/abs/2510.09907
    title: "Maaz et al.: Agentic Property-Based Testing: Finding Bugs Across the Python Ecosystem (arXiv:2510.09907)"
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
  - id: google-review
    url: https://google.github.io/eng-practices/review/reviewer/standard.html
    title: "Google Engineering Practices: The Standard of Code Review"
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
    note: Depends on the method. Checks can run on every change, or when a person asks.
  decision:
    value: unknown
    src: []
    note: Depends on the repository. Tests, a model or a person can decide whether a change passes.
  gates:
    - phase: review
      approver: human
      what: An approving review before the merge, where the repository requires one.
      src: [github, google-review]
  gatesNote: Required reviews and required status checks are settings of a repository. A method can ask for them, but the repository enforces them.
artifacts:
  value: [tests]
  src: [nist, wpt]
  note: Conformance suites and eval tasks are kept and reused in the same way.
lifecycle:
  value: [testing, review]
  src: [nist, google-review]
  note: Checks after release, such as monitoring, belong here too but are left to operations on this site.
teamScale:
  value: unknown
  src: []
autonomy:
  value: unknown
  src: []
  note: Autonomy belongs to the method being checked. Less review by people leaves more to the tests.
verification:
  value: [human-review, tests, ai-review, ci]
  src: [nist, evals, google-review, openid]
  note: Anthropic sorts graders into code-based, model-based and human, and advises calibrating model-based ones against people.
origin:
  proposers: []
  org: No single originator
  firstSeen:
    value: unknown
    src: []
    note: Software testing is far older than agents. No start date was looked for.
maturity:
  value: established
  src: [nist, wpt, google-review, faa]
  note: This is about the techniques. Deciding how much checking an agent's work needs has no shared practice.
novelty:
  verdict: rebundle
  newElements:
    - Evals that measure how often an agent succeeds, over repeated runs
    - Tests written to steer an agent that works without a person watching
  rebundledFrom:
    - Automated, negative and property-based testing
    - Conformance suites
    - Code review and branch protection
  src: [evals, compiler, nist, hypothesis, agentic-pbt, wpt, github]
radar: null
relations:
  - type: complements
    target: spec-driven-development
    note: A written spec gives the checks something to compare the result with. This link is our inference.
    src: []
  - type: complements
    target: superpowers
    note: Superpowers builds tests and review into its procedure, so it decides part of this for you. This link is our inference.
    src: []
roots:
  - target: test-driven-development
    how: Tests are the most common check on an agent's work.
    named: false
    src: [evals]
  - target: design-by-contract
    how: A property test states what must hold for every input, much as a contract does.
    named: false
    src: [hypothesis]
tryIt:
  minimal:
    - Take one change an agent made and write down what "correct" means for it, including what it must refuse
    - Match each statement with a check. Mark the ones that nothing checks
    - Break the code on purpose and confirm that a check fails
    - Record who or what accepted the change, and on what evidence
adoption: []
repos: []
events:
  - date: 2026-02-23
    label: OpenAI stops evaluating on SWE-bench Verified, citing flawed tests and contamination
    src: [openai-swe]
  - date: 2026-03-10
    label: METR reports that maintainers would not merge about half of the AI pull requests that pass SWE-bench Verified
    src: [metr]
  - date: 2026-12
    label: A survey of 344 studies finds benchmarks say more about tested outcomes than about the process
    src: [survey]
updated: 2026-12-27
---

## In one line

Most methods on this site have a step called verify, test or review. This entry is about what that step can show. Which check ran, what did it compare the result with, and what did it leave out?

## What's new and what's rebundled

The techniques are older than agents. The tools below are examples, not methods.

| Technique | What it shows | What it leaves out |
| --- | --- | --- |
| Conformance suite, such as [web-platform-tests](https://web-platform-tests.org/) or the [OpenID suite](https://openid.net/certification/about-conformance-suite/) | The software behaves as a published standard says | Anything the standard or the suite does not cover |
| Comparison with a trusted program, as Anthropic did with [GCC](https://www.anthropic.com/research/building-c-compiler) for a C compiler its agents wrote | Both give the same result | Cases with nothing to compare against |
| Property-based test, for example with [Hypothesis](https://hypothesis.readthedocs.io/en/latest/) | A rule holds for many generated inputs | Rules nobody wrote down |
| Negative test, part of [NIST's minimum](https://nvlpubs.nist.gov/nistpubs/ir/2021/NIST.IR.8397.pdf) for developer testing | Invalid input and forbidden actions are refused | Misuse nobody thought of |
| Eval harness, such as the one for [SWE-bench Verified](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/) | How often an agent succeeds at a set of tasks | Whether the change in front of you is correct |
| Review gate, such as [protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) on GitHub | A reviewer accepted the change | What the reviewer did not look at |

A pass is only as good as the check behind it.

- METR had maintainers review AI pull requests that passed SWE-bench Verified. They would not have merged roughly half, after adjusting for noise in their decisions
- OpenAI audited 138 tasks from the same benchmark that models often failed. It found material problems in the tests or the description of 59.4%
- In a study where an agent wrote property-based tests for 100 Python packages, 56% of its bug reports were valid bugs

**What is not established** is a shared way to say that an agent's work was checked enough. The closest things found:

- NIST's guideline lists the minimum techniques for developer testing and a figure of 80% statement coverage. It dates from 2021, is about software security and does not mention agents
- Aviation has an accepted route for showing that software is assured, DO-178C. It applies to certified airborne systems
- A December 2026 survey of 344 studies on coding agents says "Tests support only the obligations encoded by their oracles", and that it is still open what further evidence is needed

This was a web search, not an exhaustive one.

## Where it fits and where it doesn't

It names a kind of work, so there is nothing to pick. Choose checks by what can go wrong.

- A published standard exists: run its conformance suite
- The software decides who may do what: write negative tests first
- You are choosing or changing an agent: run evals on your own tasks
- Nobody can say what correct means: a person has to review it, and the spec needs work

Do not let the agent be the only author of both the code and the tests. This is our advice. The same misunderstanding can end up in both.

## Try it

Start with one finished change, not with a new tool. When you report it, say what was checked, what it was checked against, and what was not checked.
