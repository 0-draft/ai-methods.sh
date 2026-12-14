---
# One file per method: content/methods/<kebab-case-id>.md (English).
# The Japanese overlay goes to content/methods/ja/<same id>.md (see ja/method.md).
# Every claim is {value, src, note}. value may be "unknown"; a known value needs src.
# src lists ids from `sources` below. Dates are YYYY, YYYY-MM or YYYY-MM-DD.
name: Method name as its authors write it
aka: []
kind: methodology # concept | methodology | practice | toolkit
summary: One or two plain sentences, at most 240 characters. Say what it makes people do, not how good it is.
sources:
  - id: repo
    url: https://github.com/owner/repo
    title: owner/repo README
    kind: primary # primary = the proposer's own words; secondary = everyone else
    checked: 2026-12-14
driving:
  initiation:
    value: mixed # human | mixed | ai | unknown
    src: [repo]
    note: Who proposes and starts the work, in one sentence.
  decision:
    value: human
    src: [repo]
    note: Who settles direction and accepts output.
  gates:
    - phase: design # requirements | design | implementation | testing | review | deploy | operations
      approver: human # human | ai | mixed
      what: What exactly is approved at this point
      src: [repo]
  gatesNote: Optional. Exceptions, modes that skip gates, version differences.
artifacts:
  value: [spec, plan, tasks] # requirements spec design plan tasks code tests context decision-log
  src: [repo]
  note: Where the files live and which ones are kept up to date.
lifecycle:
  value: [requirements, design, implementation]
  src: [repo]
  note: Which phases are left out.
teamScale:
  value: [solo, team] # solo | team | enterprise
  src: [repo]
autonomy:
  value: 3 # 1 completion, 2 chat, 3 delegated task, 4 gated autonomy, 5 unattended
  src: [repo]
  note: Why this level.
verification:
  value: [human-review, tests] # human-review tests ai-review ci phase-gates
  src: [repo]
origin:
  proposers: [Name]
  org: Organization, or leave out
  firstSeen:
    value: 2026-01
    src: [repo]
maturity:
  value: emerging # experimental | emerging | established | declining | unknown
  src: [repo]
novelty:
  verdict: mixed # new | mixed | rebundle
  newElements:
    - What has no clear precedent
  rebundledFrom:
    - Existing practice it repackages
  src: [repo]
# concept entries use `radar: null`. Everything else needs a ring with a dated history.
radar:
  ring: assess # adopt | trial | assess | hold
  rationale: Why this ring, based on facts above. No adjectives that cannot be checked.
  history:
    - date: 2026-12-14
      ring: assess
      movement: new
      note: First listed
relations:
  - type: competes # includes | derives-from | implements | competes | complements
    target: spec-driven-development
    note: What they overlap on.
roots:
  - target: test-driven-development # an id in content/roots/
    how: How the idea shows up in this method.
    named: true # true if the method itself names it; false if it is our inference
    src: [repo]
tryIt:
  install:
    - label: Where the command runs
      cmd: the exact install command from the README
      src: [repo]
  minimal:
    - The smallest run that shows how the method works, one step per line
# Named organizations only. evidence: self (their own post or talk) | vendor (the method's owner) | independent
adoption:
  - org: Organization name
    date: 2026-06
    stance: adopted # adopted | restricted
    what: What they used it for, with the scope the source gives
    outcome: The result as the source states it, numbers quoted. Leave out if none.
    evidence: self
    src: [repo]
repos: [owner/repo] # GitHub repos whose stars and pushes are tracked
events:
  - date: 2026-01
    label: First public release
    src: [repo]
updated: 2026-12-14
---

## In one line

One sentence a colleague could repeat.

## What's new and what's rebundled

Name the older practices it repackages, then the parts that are actually new.

## Where it fits and where it doesn't

Concrete situations, team sizes and project types. Include where it is the wrong choice.

## Try it

The minimal run in prose, with what to look at afterwards.
