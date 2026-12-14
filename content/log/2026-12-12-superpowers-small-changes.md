---
date: '2026-12-12'
title: "Superpowers 7.1 lets small fixes skip the design doc and plan"
change: release
methods: [superpowers, spec-driven-development]
sources:
  - id: rel
    url: https://github.com/obra/superpowers/releases/tag/v7.1.0
    title: "Superpowers v7.1.0 release notes"
    kind: primary
    checked: 2026-12-14
  - id: tw35
    url: https://www.thoughtworks.com/content/dam/thoughtworks/documents/radar/2026/11/tr_technology_radar_vol_35_en.pdf
    title: "Thoughtworks Technology Radar Vol.35 (2026-11)"
    kind: secondary
    checked: 2026-12-14
---
## What changed

In v7.1.0, brainstorming asks fewer obvious questions and can propose a design in its first reply. If the whole fix fits in one message, the agent shows the proposed edits and waits for approval instead of writing a design doc and a plan. It can also build a standalone one-file tool straight away when the missing details have obvious defaults.

## Why it matters

The common complaint about spec-first workflows is that they put the same ceremony on a one-line fix as on a new feature. Superpowers now scales the process to the size of the change while keeping a human approval before any edit lands.

## What it overlaps with

Thoughtworks' Radar Vol.35 (November 2026) put "AI-driven documentation sprawl" under Caution, naming spec-kit and BMAD. BMAD v7 added a fast lane for small changes the same month. Several methods are converging on the same answer: keep the gate, drop the paperwork when the change is small.
