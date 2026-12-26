---
name: Support
aka: [Support engineering, Onboarding]
kind: concept
summary: The work of helping someone who is stuck, finding the cause, answering, and sending the lesson back to the docs, the product or a process. KCS is the established method for it. How agents share the work is not settled.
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
  - id: kcs-optimization
    url: https://library.serviceinnovation.org/KCS/Knowledge-Centered_Success_Practices_Guide/301-Evolve_Loop/Practice_5_Content_Health/Technique_5.3
    title: "KCS Practices Guide, Technique 5.3: Knowledge Optimization"
    kind: primary
    checked: 2026-12-26
  - id: kcs-next
    url: https://www.serviceinnovation.org/the-next-era-of-kcs/
    title: "Consortium for Service Innovation: The Next Era of KCS (2026-05-21)"
    kind: primary
    checked: 2026-12-26
  - id: kcs-ai
    url: https://www.serviceinnovation.org/ai-implementation-essentials/
    title: "Consortium for Service Innovation: AI Implementation Essentials"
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
    note: Someone is stuck and asks.
  decision:
    value: mixed
    src: [fin, ms-review]
    note: Depends on the product. Intercom's Fin answers customers itself and escalates in set cases. Microsoft's agent drafts an article from a resolved case, and a person can review, edit and publish it.
  gates: []
  gatesNote: The KCS pages read for this entry set no approval step for an answer written by an agent. Each product has its own rules.
artifacts:
  value: unknown
  src: []
  note: In KCS it is the article, written while answering. This axis has no value for that.
lifecycle:
  value: [operations]
  src: [cncf]
  note: The CNCF model counts user support as part of operating a platform. Lessons go back to earlier phases.
teamScale:
  value: [team, enterprise]
  src: [kcs]
  note: The KCS guide draws mostly on customer support and internal help desks, and says a number of members are adopting it across the whole company.
autonomy:
  value: unknown
  src: []
  note: No shared scale was found. The two products cited here range from drafting an article to answering a customer directly.
verification:
  value: [human-review]
  src: [kcs, ms-review]
  note: In KCS, whoever reuses an article also reviews it. Nothing here checks that an answer solved the problem, apart from the person who asked.
origin:
  proposers: []
  org: No single originator. KCS is maintained by the Consortium for Service Innovation
  firstSeen:
    value: unknown
    src: []
    note: Support is far older than its use with agents. No start date was looked for.
maturity:
  value: established
  src: [kcs, kcs-next]
  note: This is about KCS, which has a guide and certifications. The part done by agents is new, and no shared procedure for it was found.
novelty:
  verdict: rebundle
  newElements:
    - An agent answers first and hands over to a person in set cases
    - An agent drafts the article when a case is closed
  rebundledFrom:
    - KCS, including its search, capture and root cause analysis steps
    - Docs-first support
    - Enabling teams and developer relations
  src: [kcs, kcs-optimization, gitlab, topologies, devrel, fin, ms-review]
radar: null
relations:
  - type: complements
    target: agentic-sre
    note: Agentic SRE starts from an alert. Support starts from a person who is stuck. Both send lessons back to the product and to procedures.
    src: [kcs-evolve]
roots:
  - target: knowledge-centered-success
    how: The Consortium names KCS as an example of the knowledge management that AI answers depend on.
    named: true
    src: [kcs-ai]
  - target: human-in-the-loop
    how: Intercom uses the term for the setting in which Fin asks a person for input.
    named: true
    src: [fin]
tryIt:
  minimal:
    - Take ten closed questions. For each, note whether the answer was already written down and where the lesson went
    - Give an agent read-only access to the docs and past questions. Let it draft an answer with links, and have a person send it
    - When no article covered the question, let the agent draft one. The person who answered reviews it
    - Once a month, take the article used most and fix its cause in the product, the docs or a process
adoption: []
repos: []
events:
  - date: 2026-04
    label: Knowledge-Centered Service becomes Knowledge-Centered Success, with AI and automation as a stated reason
    src: [kcs-next]
updated: 2026-12-26
---

## In one line

Someone is stuck. Somebody works out what is wrong, answers, and decides what should change so that the next person does not get stuck. Platform teams and support engineers do this daily. It starts from a person, not from something to build or from an alert.

## What's new and what's rebundled

**There is an established method for this work: [KCS](https://library.serviceinnovation.org/KCS/Knowledge-Centered_Success_Practices_Guide).** It was made for customer support, and its guide says it applies wherever knowledge is the work.

| Step | What KCS says |
| --- | --- |
| Understand the problem | Record it in the words of the person asking, before trying to solve it |
| Look for a known answer | Search early and often, and stop after a few refined searches |
| Find the cause | Diagnose with the tools you have, then ask others or escalate |
| Answer and write it down | Improve the article that was used, or create one if none exists |
| Send the lesson back | Find the articles used most, and fix the cause in the product, a process or a policy |

KCS leaves the diagnosis itself to you: "Leverage any existing problem solving processes in your organization!" GitLab's handbook is a public example of that part. It alternates between collecting facts, which can also become the steps to reproduce a bug, and testing a hypothesis. It also asks for a link to documentation, an issue, a merge request or the scope of support at the end of every ticket.

Other fields touch this work without giving steps for it.

- Developer relations: the Developer Relations Foundation lists technical support as one part of the job
- Platform teams: the CNCF maturity model counts user support and user education as part of running a platform
- Onboarding: Team Topologies describes an enabling team, which helps another team build a skill and then moves on

**What is not established** is how to share the loop with an agent. No procedure independent of a product was found that says:

- Which answers an agent may send without approval
- Who checks that the answer worked
- Who decides whether the lesson goes to the docs, the product or a process

This was a web search, not an exhaustive one. KCS material for members was not read. No prototype is linked here because none was found.

## Where it fits and where it doesn't

It names a kind of work, so there is nothing to pick. Use KCS when the same questions keep coming back and the answers live in chat or in people's heads.

KCS helps less when nearly every question is new, because there is little to reuse. It also does not teach newcomers a skill. For that, look at the enabling team.

## Try it

Start with drafts that a person sends. Two products show the options: Intercom's Fin answers customers directly and hands over in cases you define, and Microsoft's Customer Knowledge Management Agent drafts an article from a resolved case for review. They are examples, not methods.
