---
name: Architecture Decision Records
aka: [ADR, Architecture Decision Records]
kind: practice
summary: A practice of keeping each significant design decision in the repository as a short document that records the context, the decision and its consequences.
proposers: [Michael Nygard]
firstSeen:
  value: 2011-11-15
  src: [nygard]
sources:
  - id: nygard
    url: https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions
    title: "Nygard: Documenting Architecture Decisions (2011-11-15)"
    kind: primary
    checked: 2026-12-14
updated: 2026-12-14
---

## The idea

The reasons behind a decision get lost over time. An ADR writes them down as a short document (Title / Context / Decision / Status / Consequences) and keeps it in the same place as the code.

## How it carried into the AI era

AI-DLC's Logical Design and BMAD's architecture document both include ADRs by name. As a record of what was decided, read by the agent on every run, ADRs have also become material for context engineering.
