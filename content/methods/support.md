---
name: Support
aka: [Support engineering, Onboarding]
kind: concept
summary: Finding out why someone is stuck, answering, and fixing the cause in the docs, the product or a process. KCS is the established method. No shared procedure was found for the part agents do.
sources:
  - id: kcs
    url: https://library.serviceinnovation.org/KCS/Knowledge-Centered_Success_Practices_Guide
    title: "Consortium for Service Innovation: Knowledge-Centered Success: Practices Guide (2027)"
    kind: primary
    checked: 2026-12-26
  - id: kcs-workflow
    url: https://library.serviceinnovation.org/KCS/Knowledge-Centered_Success_Practices_Guide/301-Evolve_Loop/Practice_6_Process_Integration/Technique_6.1
    title: "KCS Practices Guide, Technique 6.1: Structured Workflow Integration"
    kind: primary
    checked: 2026-12-26
  - id: kcs-evolve
    url: https://library.serviceinnovation.org/KCS/Knowledge-Centered_Success_Practices_Guide/301-Evolve_Loop
    title: "KCS Practices Guide: The Evolve Loop"
    kind: primary
    checked: 2026-12-26
  - id: gitlab
    url: https://handbook.gitlab.com/handbook/support/workflows/how-to-respond-to-tickets/
    title: "GitLab Handbook: How to respond to tickets"
    kind: primary
    checked: 2026-12-26
  - id: cncf
    url: https://tag-app-delivery.cncf.io/whitepapers/platform-eng-maturity-model/
    title: "CNCF: Platform Engineering Maturity Model"
    kind: primary
    checked: 2026-12-26
  - id: topologies
    url: https://teamtopologies.com/key-concepts
    title: "Team Topologies: Key concepts"
    kind: primary
    checked: 2026-12-26
  - id: devrel
    url: https://dev-rel.org/about/mission
    title: "Developer Relations Foundation: Mission"
    kind: primary
    checked: 2026-12-26
  - id: fin
    url: https://www.intercom.com/help/en/articles/12396892-manage-fin-ai-agent-s-escalation-guidance-and-rules
    title: "Intercom Help: Manage Fin AI Agent's escalation guidance and rules"
    kind: primary
    checked: 2026-12-26
  - id: ms-review
    url: https://learn.microsoft.com/en-us/dynamics365/customer-service/use/admin-km-agent-review
    title: "Microsoft Learn: Review knowledge articles created by the Customer Knowledge Management Agent"
    kind: primary
    checked: 2026-12-26
driving:
  initiation:
    value: human
    src: [kcs-workflow, gitlab]
  decision:
    value: mixed
    src: [fin, ms-review]
    note: Intercom's Fin answers customers itself and escalates in set cases. Microsoft's agent drafts an article from a resolved case for a person to review.
  gates: []
artifacts:
  value: unknown
  src: []
  note: In KCS, an article written while answering.
lifecycle:
  value: [operations]
  src: [cncf]
teamScale:
  value: [team, enterprise]
  src: [kcs]
autonomy:
  value: unknown
  src: []
verification:
  value: [human-review]
  src: [kcs, ms-review]
  note: In KCS, whoever reuses an article also reviews it.
origin:
  proposers: []
  org: No single originator. KCS is maintained by the Consortium for Service Innovation
  firstSeen:
    value: unknown
    src: []
maturity:
  value: established
  src: [kcs]
  note: KCS. The use of agents is new.
novelty:
  verdict: rebundle
  newElements:
    - An agent answers first and hands over to a person
    - An agent drafts the article when a case closes
  rebundledFrom:
    - KCS
    - Docs-first support
  src: [kcs, gitlab, topologies, devrel, fin, ms-review]
radar: null
relations:
  - type: complements
    target: agentic-sre
    note: Agentic SRE starts from an alert, support from a question.
    src: [kcs-workflow]
roots:
  - target: knowledge-centered-success
    how: It covers the loop from the question to the fix in the product.
    named: false
    src: [kcs-evolve]
tryIt:
  minimal:
    - Give an agent read-only access to the docs and past questions
    - Have it draft answers with links, and send them yourself
    - Each month, fix the cause behind the article used most
adoption: []
repos: []
events: []
updated: 2026-12-27
---

## In one line

Someone asks, someone finds the cause and answers, and the lesson goes back to the docs, the product or a process.

## What's new and what's rebundled

[KCS](https://library.serviceinnovation.org/KCS/Knowledge-Centered_Success_Practices_Guide) covers this loop and predates agents. Whoever answers searches for an existing article, improves it or writes one. The [Evolve Loop](https://library.serviceinnovation.org/KCS/Knowledge-Centered_Success_Practices_Guide/301-Evolve_Loop) then uses the articles to fix products, services, processes and policies.

It leaves diagnosis to each team: "[Leverage any existing problem solving processes in your organization!](https://library.serviceinnovation.org/KCS/Knowledge-Centered_Success_Practices_Guide/301-Evolve_Loop/Practice_6_Process_Integration/Technique_6.1)" [GitLab's handbook](https://handbook.gitlab.com/handbook/support/workflows/how-to-respond-to-tickets/) has a public version of that step.

[Developer relations](https://dev-rel.org/about/mission) and [platform teams](https://tag-app-delivery.cncf.io/whitepapers/platform-eng-maturity-model/) count support as part of the job, and Team Topologies has an [enabling team](https://teamtopologies.com/key-concepts) for teaching other teams. The pages read give no steps for the loop.

No vendor-neutral procedure was found for these:

- Which answers an agent may send without approval
- Who checks that the answer worked, and who picks where the lesson goes

No prototype was found either. The search covered public web pages only.

## Where it fits and where it doesn't

KCS pays off when the same questions come back. It does not teach newcomers a skill.

## Try it

[Fin](https://www.intercom.com/help/en/articles/12396892-manage-fin-ai-agent-s-escalation-guidance-and-rules) and Microsoft's [Customer Knowledge Management Agent](https://learn.microsoft.com/en-us/dynamics365/customer-service/use/admin-km-agent-review) are two products that do part of this.
