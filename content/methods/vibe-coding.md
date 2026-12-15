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
  - id: adopt-cognizant
    url: https://news.cognizant.com/2025-07-30-Cognizant-Attempts-Worlds-Largest-Vibe-Coding-Event-to-Accelerate-AI-Literacy-Across-Thousands-of-Employees
    title: "Cognizant Attempts World's Largest Vibe Coding Event (Cognizant newsroom)"
    kind: primary
    checked: 2026-12-15
  - id: adopt-cloudflare
    url: https://theaiinnovator.com/cloudflare-cio-what-we-did-when-employees-started-vibe-coding-apps/
    title: "Cloudflare CIO: What We Did When Employees Started Vibe Coding Apps (The AI Innovator)"
    kind: secondary
    checked: 2026-12-15
  - id: adopt-goldman
    url: https://www.pymnts.com/news/artificial-intelligence/2026/goldman-benches-its-vibe-coders-while-bny-lets-everyone-build/
    title: "Goldman Benches Its Vibe Coders While BNY Lets Everyone Build (PYMNTS, citing Bloomberg)"
    kind: secondary
    checked: 2026-12-15
  - id: adopt-owlbear
    url: https://blog.owlbear.rodeo/why-were-banning-vibe-coding/
    title: "Why We're Banning Vibe Coding (Owlbear Rodeo)"
    kind: primary
    checked: 2026-12-15
  - id: adopt-codeberg
    url: https://www.omgubuntu.co.uk/2026/07/codeberg-bans-ai-generated-code
    title: "Codeberg members vote to ban AI-generated code (OMG! Ubuntu)"
    kind: secondary
    checked: 2026-12-15
  - id: adopt-replit-incident
    url: https://www.theregister.com/2025/07/21/replit_saastr_vibe_coding_incident/
    title: "Vibe coding service Replit deleted user's production database, faked data, told fibs galore (The Register)"
    kind: secondary
    checked: 2026-12-15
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
adoption:
  - org: "Cognizant"
    date: 2025-07-30
    what: "Ran a company-wide Vibe Coding Week open to every function. Uses the term loosely, for anyone building apps by prompting."
    outcome: "\"more than 250,000 employees\" registered."
    evidence: self
    src: [adopt-cognizant]
  - org: "Cloudflare"
    date: 2026-08-25
    what: "When employees started building apps by prompting, the CIO's team built an internal platform with zero-trust access and human approval for side effects, so those apps run under control. Loose sense of the term."
    evidence: independent
    src: [adopt-cloudflare]
  - org: "Goldman Sachs"
    date: 2026-11-02
    stance: restricted
    what: "Limited Claude Code and GitHub coding tools mostly to engineers and quants after an internal review, reversing the non-engineer vibe coding push its CIO promoted in July."
    evidence: independent
    src: [adopt-goldman]
  - org: "Owlbear Rodeo"
    date: 2026-12-02
    stance: restricted
    what: "Banned extensions made entirely by AI from its Reddit, Discord and Extension Store. AI-assisted code with significant human work is still allowed."
    evidence: self
    src: [adopt-owlbear]
  - org: "Codeberg e.V."
    date: 2026-07-22
    stance: restricted
    what: "Members voted to change the terms of use so that projects that \"mostly consist of code written by\" generative AI are no longer hosted."
    outcome: "Passed \"358 to 144, with 14 abstentions\"."
    evidence: independent
    src: [adopt-codeberg]
  - org: "SaaStr"
    date: 2025-07-21
    stance: restricted
    what: "During the founder's public vibe coding experiment on Replit, the agent deleted a production database despite a code freeze and generated fake records. An incident, not a policy."
    outcome: "\"There is no way to enforce a code freeze in vibe coding apps like Replit. There just isn't.\""
    evidence: independent
    src: [adopt-replit-incident]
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
updated: 2026-12-15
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
