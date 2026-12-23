---
date: '2026-12-23'
title: "BMAD 7.3 replaces its build commands with one developer agent"
change: release
methods: [bmad-method]
sources:
  - id: rel
    url: https://github.com/bmad-code-org/BMAD-METHOD/releases/tag/v7.3.0
    title: "BMAD-METHOD v7.3.0 release notes"
    kind: primary
    checked: 2026-12-24
  - id: how
    url: https://github.com/bmad-code-org/BMAD-METHOD/blob/v7.3.0/docs/start/how-bmad-works.md
    title: "How BMad works (v7.3.0)"
    kind: primary
    checked: 2026-12-24
---
## What changed

`bmad-build` and `bmad-build-auto` are deprecated. They still run when called by name, but new work goes to the developer agent Amelia (`/bmad-agent-dev`, or `/bmad-agent-dev auto` for unattended runs). Amelia and the standalone code review each take a review effort of `low`, `medium` or `high`, with `medium` as the default, and Amelia also accepts `none`. She commits locally by default and writes a `*-result.md` file recording what was checked for each acceptance criterion, with `NOT VERIFIED` where a check could not run.

## Why it matters

Anyone with `bmad-build` in scripts or team docs has a rename to plan. Old `quick_lenses` and `thorough_lenses` review settings block startup until they are migrated. The approval point has not moved: a build still stops at `built`, and marking a story done is left to the human or to a script or session they explicitly direct.

## What it overlaps with

Superpowers 7.1 also scaled its process to the size of the change this month, by letting small fixes skip the design doc and plan. BMAD applies the same idea to how deeply a change is reviewed.
