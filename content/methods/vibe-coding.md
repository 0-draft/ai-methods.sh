---
name: Vibe Coding
aka: [vibecoding]
kind: practice
summary: Building by chatting with the AI, accepting all generated code without reading it, and checking only whether it seems to work. Named by Karpathy in February 2025.
sources:
  - id: karpathy
    url: https://x.com/karpathy/status/1886192184808149383
    title: Andrej Karpathy's post on X (2025-02-02)
    kind: primary
    checked: 2026-12-14
  - id: karpathy-2026
    url: https://x.com/karpathy/status/2019137879310836075
    title: Andrej Karpathy's post on X (2026-02-04, agentic engineering)
    kind: primary
    checked: 2026-12-14
  - id: willison
    url: https://simonwillison.net/2025/Mar/19/vibe-coding/
    title: "Simon Willison: Not all AI-assisted programming is vibe coding (but vibe coding rocks)"
    kind: secondary
    checked: 2026-12-14
  - id: wikipedia
    url: https://en.wikipedia.org/wiki/Vibe_coding
    title: "Wikipedia: Vibe coding"
    kind: secondary
    checked: 2026-12-14
  - id: collins
    url: https://www.rte.ie/entertainment/2025/1106/1542331-collins-word-of-the-year-for-2025-revealed/
    title: "RTÉ: Collins word of the year for 2025 revealed"
    kind: secondary
    checked: 2026-12-14
  - id: tw-vol32
    url: https://www.thoughtworks.com/content/dam/thoughtworks/documents/radar/2025/04/tr_technology_radar_vol_32_en.pdf
    title: "Thoughtworks Technology Radar Vol.32 (2025-04): Complacency with AI-generated code"
    kind: secondary
    checked: 2026-12-14
  - id: cc-setup
    url: https://code.claude.com/docs/en/setup
    title: "Claude Code docs: Set up Claude Code"
    kind: primary
    checked: 2026-12-14
  - id: aidd-manifesto
    url: https://www.ai-driven-development.org/
    title: The Manifesto for AI-Driven Development
    kind: primary
    checked: 2026-12-14
driving:
  initiation:
    value: human
    src: [karpathy]
    note: A human says or types what they want.
  decision:
    value: ai
    src: [karpathy, willison]
    note: Whether code is kept is left to the AI ("I 'Accept All' always, I don't read the diffs anymore"). The human only judges whether it appears to work.
  gates: []
  gatesNote: By definition there are no approval gates.
artifacts:
  value: [code]
  src: [karpathy]
  note: Only the running code and app remain. No spec, plan or tests are expected.
lifecycle:
  value: [implementation]
  src: [karpathy]
  note: There is informal testing, in the sense of running it and looking.
teamScale:
  value: [solo]
  src: [karpathy, willison]
autonomy:
  value: 3
  src: [karpathy]
  note: A human is there for every round trip but does not review the output.
verification:
  value: unknown
  src: []
  note: By definition it has no verification ("I just see stuff, say stuff, run stuff").
origin:
  proposers: [Andrej Karpathy]
  firstSeen:
    value: 2025-02-02
    src: [karpathy]
maturity:
  value: established
  src: [collins, wikipedia]
  note: The term has stuck and became Collins' Word of the Year for 2025. Its meaning has also widened to "any development with AI" and become vague.
novelty:
  verdict: new
  newElements:
    - Explicitly giving up on reading the code and trusting LLM output based only on runtime behavior
  rebundledFrom:
    - End-user programming / low-code
    - XP spikes (throwaway prototypes)
    - Trial and error in a REPL
  src: [karpathy, willison]
radar:
  ring: hold
  rationale: Not recommended for code that goes to production. It works for throwaway prototypes and learning, but that limits its use more than it recommends it. Karpathy himself wrote in 2026 that for work it should be called agentic engineering, with more oversight. Thoughtworks has warned against it for production code consistently since Vol.32.
  history:
    - date: 2026-12-14
      ring: hold
      movement: new
      note: First listed
relations:
  - type: competes
    target: aidd
    note: The AIDD manifesto at ai-driven-development.org defines AIDD as the opposite of vibe coding.
    src: [aidd-manifesto]
  - type: competes
    target: spec-driven-development
    note: SDD, which writes and reviews a spec first, sits on the opposite side from vibe coding, which accepts code unread.
roots:
  - target: extreme-programming
    how: Like an XP spike, it suits prototypes meant to be thrown away.
    named: false
    src: [willison]
tryIt:
  install:
    - label: Claude Code (any agentic editor works. Karpathy was using Cursor)
      cmd: curl -fsSL https://claude.ai/install.sh | bash
      src: [cc-setup]
  minimal:
    - In an empty directory unrelated to production, describe a small app you want in plain language
    - Accept every diff without reading it, and paste errors back as they are to get them fixed
    - Keep secrets out, and put a cap on API billing
    - At the end, read the code and check how much of it you can explain
repos: []
events:
  - date: 2025-02-02
    label: Karpathy coins "vibe coding"
    src: [karpathy]
  - date: 2025-03-19
    label: Willison argues that not all AI-assisted programming is vibe coding
    src: [willison]
  - date: 2025-04
    label: Thoughtworks Radar Vol.32 puts complacency with AI-generated code in Hold
    src: [tw-vol32]
  - date: 2025-11-06
    label: Named Collins' Word of the Year 2025
    src: [collins]
  - date: 2026-02-04
    label: Karpathy proposes agentic engineering as the name for professional use
    src: [karpathy-2026]
updated: 2026-12-14
---

## In one line

In the words of Karpathy's original post, "forget that the code even exists". Click "Accept All" without reading diffs, paste errors back with no comment, and call it good if it runs. He wrote that it was for "throwaway weekend projects".

## What's new and what's rebundled

The **new** part is the attitude. AI-assisted development until then assumed a human reads the code and takes responsibility for it. Vibe coding dropped that.

As the term spread, its meaning widened. In March 2025 Willison was already pointing out that calling all AI-assisted development vibe coding is a misuse. In February 2026 Karpathy himself gave the supervised, professional way of working a separate name, agentic engineering.

This knowledge base uses the **original definition** (not reading the code).

## Where it fits and where it doesn't

**Fits**

- Throwaway prototypes, demos and learning
- Non-engineers building small tools for themselves

**Doesn't fit**

- Code that others use or that goes to production
- Environments with secrets or billing involved
- Anything security-sensitive (there are reported cases of public apps leaking personal data)

## Try it

Any agentic editor works. Karpathy was talking to Cursor's Composer by voice input. Build something for about an hour using the minimal steps above, then read the code at the end. You will see clearly what was going on.

## Primary sources

- [Karpathy's post (2025-02-02)](https://x.com/karpathy/status/1886192184808149383)
- [Karpathy's post (2026-02-04)](https://x.com/karpathy/status/2019137879310836075)
- [Simon Willison: Not all AI-assisted programming is vibe coding](https://simonwillison.net/2025/Mar/19/vibe-coding/)
