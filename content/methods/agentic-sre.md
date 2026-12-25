---
name: Agentic SRE
aka: [AI SRE]
kind: concept
summary: An umbrella term for running production with agents that start from an alert, investigate it and propose or apply a mitigation, within limits set by humans.
sources:
  - id: google
    url: https://sre.google/resources/practices-and-processes/ai-engineering-reliable-operations/
    title: "Google SRE: AI in SRE: How Google is Engineering the Future of Reliable Operations"
    kind: primary
    checked: 2026-12-26
  - id: azure-modes
    url: https://learn.microsoft.com/en-us/azure/sre-agent/run-modes
    title: "Microsoft Learn: Run modes in Azure SRE Agent"
    kind: primary
    checked: 2026-12-26
  - id: azure-announce
    url: https://azure.microsoft.com/en-us/blog/agentic-devops-evolving-software-development-with-github-copilot-and-microsoft-azure/
    title: "Microsoft Azure Blog: Agentic DevOps (2025-05-19)"
    kind: primary
    checked: 2026-12-26
  - id: aws-plans
    url: https://docs.aws.amazon.com/devopsagent/latest/userguide/production-operations-mitigation-plans-index.html
    title: "AWS Ops Agent User Guide: Mitigation plans"
    kind: primary
    checked: 2026-12-26
  - id: aws-news
    url: https://docs.aws.amazon.com/devopsagent/latest/userguide/whats-new.html
    title: "AWS Ops Agent User Guide: What's new"
    kind: primary
    checked: 2026-12-26
  - id: aws-preview
    url: https://aws.amazon.com/blogs/aws/aws-devops-agent-helps-you-accelerate-incident-response-and-improve-system-reliability-preview/
    title: "AWS News Blog: AWS DevOps Agent preview (2025-12-02)"
    kind: primary
    checked: 2026-12-26
  - id: aws-ga
    url: https://aws.amazon.com/blogs/mt/announcing-general-availability-of-aws-devops-agent/
    title: "Announcing General Availability of AWS DevOps Agent (AWS Cloud Operations Blog, 2026-03-31)"
    kind: primary
    checked: 2026-12-26
  - id: aws-agentic-sre
    url: https://aws.amazon.com/blogs/devops/building-an-end-to-end-agentic-sre-using-aws-devops-agent/
    title: "Building an end-to-end agentic SRE using AWS DevOps Agent (AWS DevOps Blog)"
    kind: primary
    checked: 2026-12-26
  - id: aidlc-phases
    url: https://github.com/awslabs/aidlc-workflows/blob/main/docs/guide/04-phases-and-stages.md
    title: "AI-DLC: Phases and Stages (v2)"
    kind: primary
    checked: 2026-12-26
  - id: rootly
    url: https://rootly.com/blog/agentic-problems-agentic-cures-2026-recap
    title: "Rootly: Agentic problems, agentic cures: a 2026 recap"
    kind: secondary
    checked: 2026-12-26
  - id: marathon
    url: https://arxiv.org/abs/2609.33023
    title: "SRE-Marathon: A Continuous, Change-Driven Benchmark for Autonomous Site Reliability Agents (arXiv:2609.33023)"
    kind: secondary
    checked: 2026-12-26
  - id: cleric
    url: https://cleric.ai/blog/introducing-cleric
    title: "Introducing Cleric (2024-03-21)"
    kind: primary
    checked: 2026-12-26
driving:
  initiation:
    value: mixed
    src: [google, aws-ga, azure-modes]
    note: Usually an alert starts the agent, with no human request. Azure SRE Agent also runs scheduled tasks. Humans decide beforehand which alerts and tasks the agent handles.
  decision:
    value: mixed
    src: [google, azure-modes, aws-plans]
    note: Google's AI Operator needs a human to accept mitigations for critical operations and applies them itself for minor incidents. AWS Ops Agent asks before every stage of a plan.
  gates:
    - phase: operations
      approver: mixed
      what: Approval before the agent changes production. Whether a human is asked depends on the severity and the configured mode.
      src: [google, azure-modes, aws-plans]
  gatesNote: In Azure SRE Agent, incident response plans and scheduled tasks default to Autonomous. The docs recommend Review for production incidents and security alerts. Review covers only Azure infrastructure operations, so emails and Teams posts go out without approval.
artifacts:
  value: [plan, decision-log]
  src: [aws-plans, google]
  note: An AWS mitigation plan has pre-validation, apply, verification and rollback steps. Google requires an immutable record of every autonomous action. The concept has no artifacts of its own.
lifecycle:
  value: [operations]
  src: [google, aws-plans]
  note: Long-term fixes go back to development. AWS plans can include an "Agent-ready spec" to hand to a coding agent.
teamScale:
  value: [team, enterprise]
  src: [google, azure-modes]
  note: The sources assume on-call engineers and separate roles for approving actions.
autonomy:
  value: 4
  src: [google, azure-modes]
  note: On this site's scale. Investigation runs unattended and changes are gated. Google's own scale runs from L0 (manual) to L4 (full), and it runs AI Operator at L2 for critical operations and L3 for minor incidents.
verification:
  value: [human-review, phase-gates]
  src: [aws-plans, google]
  note: Recovery is checked after the change. AI Operator waits to see whether the alert clears and investigates again if it does not. AWS Ops Agent checks the goals of the plan for up to 30 minutes, then asks what to do.
origin:
  proposers: []
  org: No single originator (Google SRE, Microsoft and AWS each describe their own version)
  firstSeen:
    value: unknown
    src: []
    note: The first use of either term has not been found. The earliest use of "AI SRE" found so far is Cleric's launch post of 2024-03-21. No use of "Agentic SRE" that early was found.
maturity:
  value: emerging
  src: [aws-ga, aws-agentic-sre, marathon]
  note: AWS's agent is generally available, but each vendor documents only its own tool and no shared procedure was found. In the SRE-Marathon benchmark the best of 10 methods scored 41.3 out of 100, and agents "almost never complete repairs while the faults remain active".
novelty:
  verdict: mixed
  newElements:
    - The agent investigates before a human looks at the alert
    - Permission to act is widened in steps, per type of incident, and can be withdrawn at run time
  rebundledFrom:
    - SRE on-call practice, playbooks and postmortems
    - Runbook automation
    - Change approval and staged rollouts
  src: [google, aws-ga]
radar: null
relations:
  - type: complements
    target: ai-dlc
    note: AI-DLC v2 enters its Operation phase after Construction passes a verification gate, and produces runbooks and an incident plan there. Agentic SRE starts from an alert on a system already running.
    src: [aidlc-phases]
roots:
  - target: devops
    how: Incident findings go back to development as code and infrastructure changes.
    named: false
    src: [aws-plans]
  - target: human-in-the-loop
    how: Google's L2 requires a human to approve any plan before the system acts. L3 removes that approval for bounded actions.
    named: true
    src: [google]
tryIt:
  minimal:
    - Pick one frequent alert that already has a written runbook
    - Give an agent read-only access to logs, metrics and recent changes, and have it write a hypothesis with links to the evidence
    - Compare its hypothesis and proposed action with what the on-call engineer did, for two to four weeks
    - Allow only the actions you kept approving, each with a dry run, a recovery check and a rollback step
adoption:
  - org: "Google"
    date: 2026-05
    what: "Google SRE runs AI Operator as first responder to production alerts, across \"thousands of incidents\". Humans accept mitigations for critical operations, and minor incidents are handled autonomously."
    outcome: "Reports \"a 10% reduction in Mean Time to Mitigate\" from A/B testing its AI-written incident hypotheses. That figure covers the assisted level (L1), not autonomous mitigation."
    evidence: self
    src: [google, rootly]
repos: []
events:
  - date: 2024-03-21
    label: Cleric announces an "autonomous AI SRE"
    src: [cleric]
  - date: 2025-05-19
    label: Microsoft announces Azure SRE Agent
    src: [azure-announce]
  - date: 2025-12-02
    label: AWS DevOps Agent in public preview
    src: [aws-preview]
  - date: 2026-03-31
    label: AWS DevOps Agent generally available
    src: [aws-ga]
  - date: 2026-05
    label: Google SRE describes its five autonomy levels (month as reported by Rootly)
    src: [google, rootly]
  - date: 2026-12-02
    label: AWS DevOps Agent renamed AWS Ops Agent, which can now run mitigation plans with approval before each stage
    src: [aws-news]
updated: 2026-12-26
---

## In one line

An **umbrella term** for handing production operations to agents, starting with incident response. The work starts from an alert and ends when recovery is confirmed. Development methods start from something to build and end at a merge or a release.

AWS uses the term for a [setup built on its own agent](https://aws.amazon.com/blogs/devops/building-an-end-to-end-agentic-sre-using-aws-devops-agent/). Google describes the same shape as "AI in SRE". Neither publishes a procedure that is independent of its own tools.

## What's new and what's rebundled

On-call rotation, playbooks, rollback and postmortems are existing SRE practice. Runbook automation already ran known fixes without a human.

Two things are **new**.

- The agent gathers evidence and forms a hypothesis before a human looks at the alert
- Autonomy is set per type of incident and can drop at run time. Google's control plane downgrades an L3 request to L2 when it detects elevated risk

The sources handle the same questions differently.

- Google: a human approves changes for critical operations, and nobody does for minor incidents. A dry run is mandatory. The paper warns that a plain rollback can remove fixes made since, and prefers feature flags
- AWS Ops Agent: a human approves each stage. Checks run before and after the change. Each change lists a rollback step or why it has none, and a human runs the rollback
- Azure SRE Agent: each response plan is set to Review or Autonomous. The run modes page does not cover dry runs or rollback

## Where it fits and where it doesn't

It is an umbrella term, so there is no situation to pick it for. Before giving an agent access to production, decide these:

- Which alerts it may handle, and which actions need approval
- How a change is undone, and who does that
- Where its actions are recorded, under an identity separate from human users
- Where the lesson goes: the runbook, the automation or the product code

It is a poor fit where alerts are noisy or runbooks are unwritten, because the agent has little to check its hypothesis against.

## Try it

Start with read-only investigation of one alert type. Microsoft's docs recommend starting in Review mode and watching the proposals for two to four weeks, then switching only the triggers you consistently approve to Autonomous. The same order works without Azure.
