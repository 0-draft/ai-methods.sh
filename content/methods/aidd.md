---
name: AIDD
aka: [AI-Driven Development, AI-Driven Software Engineering]
kind: concept
summary: An umbrella term for making AI the main producer in development. There is no proposer and no standard definition, and its meaning ranges from "humans stay accountable" to "fully automated" depending on who uses it.
sources:
  - id: autodev
    url: https://arxiv.org/abs/2403.08299
    title: "Tufano et al.: AutoDev: Automated AI-Driven Development (arXiv:2403.08299, 2024-03)"
    kind: primary
    checked: 2026-12-14
  - id: terragni
    url: https://arxiv.org/abs/2406.07737
    title: "Terragni et al.: The Future of AI-Driven Software Engineering (arXiv:2406.07737)"
    kind: primary
    checked: 2026-12-14
  - id: basalo
    url: http://web.archive.org/web/20241224102049/https://aiddbot.com/aidd-manifesto
    title: "Alberto Basalo: AIDD Manifesto (Wayback Machine, 2024-12-24)"
    kind: primary
    checked: 2026-12-14
  - id: paralleldrive
    url: https://github.com/paralleldrive/aidd
    title: paralleldrive/aidd
    kind: primary
    checked: 2026-12-14
  - id: manifesto
    url: https://www.ai-driven-development.org/
    title: The Manifesto for AI-Driven Development (v1.1.1)
    kind: primary
    checked: 2026-12-14
  - id: mandl
    url: https://arxiv.org/html/2606.15283
    title: "Mandl & Mandl (arXiv:2606.15283, 2026-06)"
    kind: secondary
    checked: 2026-12-14
  - id: aws-blog
    url: https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle/
    title: "AWS DevOps Blog: AI-Driven Development Life Cycle"
    kind: primary
    checked: 2026-12-14
driving:
  initiation:
    value: unknown
    src: []
    note: Sources disagree. The two manifestos put the main responsibility on humans, AutoDev and paralleldrive put it on the AI.
  decision:
    value: unknown
    src: []
    note: Basalo says "The final decision always rests with you", while AutoDev aims for full automation.
  gates: []
  gatesNote: A general concept, so no approval gates are defined.
artifacts:
  value: unknown
  src: []
  note: Not defined in general. paralleldrive/aidd has vision.md, AGENTS.md and ai/.
lifecycle:
  value: unknown
  src: []
teamScale:
  value: unknown
  src: []
autonomy:
  value: unknown
  src: []
  note: Ranges from 2 to 3 (the manifestos) up to 5 (AutoDev), depending on the source.
verification:
  value: unknown
  src: []
  note: The manifestos only state it as a principle, such as "Trust but Verify".
origin:
  proposers: []
  firstSeen:
    value: 2024-03
    src: [autodev]
    note: The earliest representative use found. Earlier uses very likely exist.
maturity:
  value: emerging
  src: [manifesto, paralleldrive]
  note: Small, unrelated efforts use the same name (tens to hundreds of stars, about 136 signatures on the manifesto). There is no standards body.
novelty:
  verdict: rebundle
  newElements: []
  rebundledFrom:
    - The Agile Manifesto format (values and principles)
    - Human accountability, review, TDD, spec first
  src: [manifesto, basalo]
radar: null
relations:
  - type: includes
    target: ai-dlc
    note: AI-DLC is one concrete method that calls itself AI-driven. Mandl et al. cite AI-DLC as an example of the staged view.
    src: [mandl]
  - type: includes
    target: spec-driven-development
    note: The principles at ai-driven-development.org include "Start from a clear spec".
    src: [manifesto]
  - type: competes
    target: vibe-coding
    note: The ai-driven-development.org manifesto defines AIDD as the opposite of vibe coding.
    src: [manifesto]
roots:
  - target: human-in-the-loop
    how: Basalo's manifesto puts Human-In-The-Loop first of its two principles.
    named: true
    src: [basalo]
  - target: agile-manifesto
    how: It borrows the format directly, value comparisons ("X over Y") followed by a list of principles.
    named: false
    src: [manifesto]
tryIt:
  install:
    - label: The paralleldrive/aidd CLI (one of the frameworks that use the AIDD name)
      cmd: npx aidd
      src: [paralleldrive]
  minimal:
    - Read the 4 values and 12 principles at ai-driven-development.org and compare them with how your team works now
    - Using "Do not delegate what you cannot evaluate" as the test, review the work you currently hand to agents
repos: [paralleldrive/aidd]
events:
  - date: 2024-03-13
    label: Microsoft researchers publish AutoDev (Automated AI-Driven Development)
    src: [autodev]
  - date: 2024-06-11
    label: Terragni et al. publish The Future of AI-Driven Software Engineering
    src: [terragni]
  - date: 2024-12-24
    label: Basalo's AIDD Manifesto (oldest version on the Wayback Machine)
    src: [basalo]
  - date: 2025-07-31
    label: AWS announces AI-DLC and places it between AI-assisted and AI-autonomous
    src: [aws-blog]
  - date: 2026-05-08
    label: The Manifesto for AI-Driven Development published
    src: [manifesto]
updated: 2026-12-14
---

## In one line

An umbrella term for "AI-driven development". It has no fixed procedure and its meaning changes with the speaker. This knowledge base treats it as an **umbrella concept** and gives it no rating.

## What's new and what's rebundled

What "AI-driven" means flips depending on the source.

| Source | Meaning of "AI-driven" |
| --- | --- |
| AutoDev (Microsoft, 2024) | A fully automated development framework |
| AWS (AI-DLC) | The AI leads and a human approves at each stage |
| Basalo / ai-driven-development.org manifestos | The human remains the accountable designer |

The manifestos put human accountability, review, TDD and spec first into the format of the Agile Manifesto, so they are fairly called a **rebundle**. They declare an attitude for working with AI more than they define a new method.

aidd.io is not a specification. It redirects to an unrelated training site (as of 2026-12).

## Where it fits and where it doesn't

It is an umbrella term, so there is no situation to pick it for. When someone says "let's do AIDD", ask three things.

- Who decides
- What gets kept
- Where it gets verified

For a concrete shape, look at specific methods such as AI-DLC, Spec-Driven Development or Superpowers.

## Try it

There is no standard way to adopt it. Of the frameworks using the AIDD name, paralleldrive/aidd can be tried with `npx aidd`. It contains a TDD skill and the /discover, /task, /execute and /review commands.

## Primary sources

- [AutoDev: Automated AI-Driven Development (arXiv)](https://arxiv.org/abs/2403.08299)
- [The Manifesto for AI-Driven Development](https://www.ai-driven-development.org/)
- [Basalo: AIDD Manifesto (archived 2024-12)](http://web.archive.org/web/20241224102049/https://aiddbot.com/aidd-manifesto)
- [paralleldrive/aidd](https://github.com/paralleldrive/aidd)
