---
name: Test-driven development
aka: [TDD, Test-Driven Development]
kind: practice
summary: A practice that repeats red-green-refactor, writing a failing test first, then the minimum code that passes it, then refactoring.
proposers: [Kent Beck]
firstSeen:
  value: 2002-11-08
  src: [beck]
  note: Its codification in a book. The practice itself existed earlier as part of XP
sources:
  - id: beck
    url: https://www.informit.com/store/test-driven-development-by-example-9780321146533
    title: "Beck: Test-Driven Development: By Example (2002)"
    kind: primary
    checked: 2026-12-14
updated: 2026-12-14
---

## The idea

Writing the test first fixes what to build, in executable form, before building it. The code grows in small steps and is always covered by tests.

## How it carried into the AI era

Of all the older practices, this is the one carried into the AI era most clearly by name. Superpowers enforces it strictly enough to make the agent delete code written before its test. spec-kit puts Test-First in its constitution template. As a way to check an agent's claim that it is done, TDD has become more valuable, not less.
