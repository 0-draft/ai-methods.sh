---
name: Human-in-the-loop
aka: [HITL, Approval gate, human-on-the-loop]
kind: principle
summary: The principle of placing human judgment or approval at key points in an automated process, so that final responsibility stays with a person.
proposers: []
firstSeen:
  value: unknown
  src: []
  note: No single proposer or first appearance could be identified
sources:
  - id: aidlc
    url: https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle/
    title: "AWS: AI-Driven Development Life Cycle (2025-07-31)"
    kind: primary
    checked: 2026-12-14
  - id: tw
    url: https://www.thoughtworks.com/insights/articles/preparing-your-team-for-agentic-software-development-life-cycle
    title: "Thoughtworks: Preparing your team for the agentic software development life cycle (2026-03-02)"
    kind: secondary
    checked: 2026-12-14
updated: 2026-12-14
---

## The idea

Separate what the machine handles from what a human decides, and place the human decisions explicitly in the process. A distinction is sometimes drawn between in-the-loop, where a human approves every time, and on-the-loop, where a human monitors and steps in only when needed.

## How it carried into the AI era

This site's central question, who is driving, comes down to where this loop sits. AI-DLC puts a human at the end of every stage. Superpowers puts one at design, planning and merge. Thoughtworks argues that work moves to on-the-loop in areas that are easy to predict.
