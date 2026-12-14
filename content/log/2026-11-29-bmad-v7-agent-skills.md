---
date: '2026-11-29'
title: "BMAD v7 rebuilds the method on Agent Skills"
change: release
methods: [bmad-method]
sources:
  - id: rel
    url: https://github.com/bmad-code-org/BMAD-METHOD/releases/tag/v7.0.0
    title: "BMAD-METHOD v7.0.0 release notes"
    kind: primary
    checked: 2026-12-14
  - id: how
    url: https://github.com/bmad-code-org/BMAD-METHOD/blob/main/docs/start/how-bmad-works.md
    title: "How BMad works (v7)"
    kind: primary
    checked: 2026-12-14
---
## What changed

v7.0.0 is described in its release notes as "a ground-up rebuild on the open Agent Skills format". `bmad-help` became a single `bmad` agent that handles setup, status, updates and migrations. Planning moved into a ticket tree (programs, initiatives, epics, stories), each ticket being the spec at its level, which replaces `epics.md`, `sprint-status.yaml` and `stories.yaml`. Configuration moved from YAML to layered TOML. The v6.12 line stays on a maintenance branch (`npx bmad-method@6 install`).

## Why it matters

This is the second full rewrite in about 14 months. Anyone on v6 has a migration to plan, and most third-party write-ups now describe a version that no longer exists. The move to skills also means BMAD installs into any agent that reads Agent Skills, not only the IDEs it had adapters for.

## What it overlaps with

The ticket-as-spec idea moves BMAD closer to spec-driven development. Packaging the method as skills is the same delivery route Superpowers uses.
