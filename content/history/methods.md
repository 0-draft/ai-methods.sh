---
title: "Methods: humans constrain the agent"
order: 5
from: "2025-02"
to: null
driver: mixed
summary: "Once agents could run for hours, people started naming ways to keep them on track: specs, phase gates, role-play teams, enforced skills and standing context files."
events:
  - date: "2025-02-02"
    label: "Karpathy names \"vibe coding\""
    src: [vibe]
    methods: [vibe-coding]
    roots: []
  - date: "2025-04-13"
    label: "BMAD-METHOD repository starts"
    src: [bmad]
    methods: [bmad-method]
    roots: [scrum]
  - date: "2025-06-19"
    label: "Lütke argues for \"context engineering\" over \"prompt engineering\""
    src: [tobi]
    methods: [context-engineering]
    roots: [prompt-engineering]
  - date: "2025-07-14"
    label: "Kiro launches with requirements, design and tasks specs"
    src: [kiro]
    methods: [spec-driven-development]
    roots: [behavior-driven-development]
  - date: "2025-07-31"
    label: "AWS introduces AI-DLC"
    src: [aidlc]
    methods: [ai-dlc]
    roots: [human-in-the-loop]
  - date: "2025-08-19"
    label: "AGENTS.md repository created"
    src: [agentsmd]
    methods: [context-engineering]
    roots: []
  - date: "2025-08-22"
    label: "spec-kit v0.0.1"
    src: [speckit]
    methods: [spec-driven-development]
    roots: [test-driven-development]
  - date: "2025-10-09"
    label: "Superpowers released"
    src: [superpowers]
    methods: [superpowers]
    roots: [test-driven-development]
  - date: "2025-10-15"
    label: "Böckeler compares Kiro, spec-kit and Tessl and links SDD to model-driven development"
    src: [boeckeler]
    methods: [spec-driven-development]
    roots: [model-driven-development]
  - date: "2025-12-02"
    label: "AWS DevOps Agent in public preview"
    src: [aws-preview]
    methods: [agentic-sre]
    roots: []
  - date: "2025-12-09"
    label: "AGENTS.md and MCP move to the Linux Foundation's Agentic AI Foundation"
    src: [aaif]
    methods: [context-engineering]
    roots: []
  - date: "2026-02-04"
    label: "Karpathy proposes \"agentic engineering\" for supervised professional use"
    src: [agentic-eng]
    methods: [vibe-coding]
    roots: []
  - date: "2026-03-31"
    label: "AWS DevOps Agent generally available"
    src: [aws-ga]
    methods: [agentic-sre]
    roots: []
  - date: "2026-05"
    label: "Google SRE describes five autonomy levels for operations (month as reported by Rootly)"
    src: [google-sre, rootly]
    methods: [agentic-sre]
    roots: [human-in-the-loop]
  - date: "2026-06-19"
    label: "AI-DLC v1.0.0"
    src: [aidlc-rel]
    methods: [ai-dlc]
    roots: []
  - date: "2026-10"
    label: "Thoughtworks authors write the values and principles of Hyper-Agentic Engineering"
    src: [hyper]
    methods: [hyper-agentic-engineering]
    roots: [architecture-decision-records]
  - date: "2026-11-29"
    label: "BMAD v7.0.0, rebuilt on Agent Skills"
    src: [bmad7]
    methods: [bmad-method]
    roots: []
  - date: "2026-12-02"
    label: "AWS DevOps Agent renamed AWS Ops Agent"
    src: [aws-news]
    methods: [agentic-sre]
  - date: "2026-12-09"
    label: "AI-DLC v2.12.0, with 33 stages in 5 phases"
    src: [aidlc-rel]
    methods: [ai-dlc]
    roots: []
sources:
  - id: vibe
    url: https://x.com/karpathy/status/1886192184808149383
    title: "Karpathy: vibe coding (2025-02-02)"
    kind: primary
    checked: 2026-12-14
  - id: bmad
    url: https://github.com/bmad-code-org/BMAD-METHOD/commit/41a757706d4c3f5c494604709f222ce48539e3c6
    title: "BMAD-METHOD initial commit (2025-04-13)"
    kind: primary
    checked: 2026-12-14
  - id: tobi
    url: https://x.com/tobi/status/1935533422589399127
    title: "Tobi Lütke on context engineering (2025-06-19)"
    kind: primary
    checked: 2026-12-14
  - id: kiro
    url: https://kiro.dev/blog/introducing-kiro/
    title: "Introducing Kiro (2025-07-14)"
    kind: primary
    checked: 2026-12-14
  - id: aidlc
    url: https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle/
    title: "AWS: AI-Driven Development Life Cycle (2025-07-31)"
    kind: primary
    checked: 2026-12-14
  - id: agentsmd
    url: https://github.com/agentsmd/agents.md
    title: "agentsmd/agents.md"
    kind: primary
    checked: 2026-12-14
  - id: speckit
    url: https://github.com/github/spec-kit/releases
    title: "github/spec-kit releases"
    kind: primary
    checked: 2026-12-14
  - id: superpowers
    url: https://blog.fsck.com/2025/10/09/superpowers/
    title: "Jesse Vincent: Superpowers (2025-10-09)"
    kind: primary
    checked: 2026-12-14
  - id: boeckeler
    url: https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html
    title: "Böckeler: Understanding Spec-Driven-Development (2025-10-15)"
    kind: secondary
    checked: 2026-12-14
  - id: aaif
    url: https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation
    title: "Linux Foundation: Agentic AI Foundation formed (2025-12-09)"
    kind: primary
    checked: 2026-12-14
  - id: agentic-eng
    url: https://x.com/karpathy/status/2019137879310836075
    title: "Karpathy: agentic engineering (2026-02-04)"
    kind: primary
    checked: 2026-12-14
  - id: aws-preview
    url: https://aws.amazon.com/blogs/aws/aws-devops-agent-helps-you-accelerate-incident-response-and-improve-system-reliability-preview/
    title: "AWS News Blog: AWS DevOps Agent preview (2025-12-02)"
    kind: primary
    checked: 2026-12-26
  - id: aws-ga
    url: https://aws.amazon.com/blogs/mt/announcing-general-availability-of-aws-devops-agent/
    title: "AWS Cloud Operations Blog: AWS DevOps Agent GA (2026-03-31)"
    kind: primary
    checked: 2026-12-26
  - id: aws-news
    url: https://docs.aws.amazon.com/devopsagent/latest/userguide/whats-new.html
    title: "AWS Ops Agent: what's new"
    kind: primary
    checked: 2026-12-26
  - id: google-sre
    url: https://sre.google/resources/practices-and-processes/ai-engineering-reliable-operations/
    title: "Google SRE: AI in SRE"
    kind: primary
    checked: 2026-12-26
  - id: rootly
    url: https://rootly.com/blog/agentic-problems-agentic-cures-2026-recap
    title: "Rootly: Agentic problems, agentic cures: a 2026 recap"
    kind: secondary
    checked: 2026-12-26
  - id: aidlc-rel
    url: https://github.com/awslabs/aidlc-workflows/releases
    title: "aidlc-workflows releases"
    kind: primary
    checked: 2026-12-26
  - id: bmad7
    url: https://github.com/bmad-code-org/BMAD-METHOD/releases
    title: "BMAD-METHOD releases"
    kind: primary
    checked: 2026-12-26
  - id: hyper
    url: https://hyperagentic.org/
    title: "Hyper-Agentic Engineering"
    kind: primary
    checked: 2026-12-29
updated: 2026-12-29
---
## What happened

Vibe coding named one end of the range: let the agent write everything and do not read it. Most of what followed in 2025 was a reaction from the other side. Kiro and spec-kit put a written spec in front of the agent. AI-DLC added phases, rituals and an approval at the end of every stage. BMAD gave each agile role to a separate AI persona. Superpowers made the agent follow TDD and review steps whether or not it wanted to. Context engineering and AGENTS.md treated the instructions themselves as something to design and version.

In 2026 the methods grew into tools. AI-DLC went from a rules file to a CLI with 33 stages, and BMAD was rebuilt on Agent Skills. Operations followed a different path: vendors shipped agents that investigate alerts (AWS, Microsoft) and Google described its own levels of autonomy, but we found no operations method that works without a particular product.

## Who was driving

The answer now depends on the method, which is why this site exists. The agent does nearly all of the typing in every case. What differs is where the human stands: before the spec, at each phase gate, at the merge button, or nowhere. The old vocabulary came back with it: Böckeler compared spec-driven development to model-driven development, and AI-DLC describes its Bolts as sprints.
