---
name: Behavior-driven development
aka: [BDD, Behavior-Driven Development, Gherkin]
kind: practice
summary: A practice that writes tests as behavior in Given / When / Then form, so that requirements, acceptance criteria and automated tests become one description.
proposers: [Dan North]
firstSeen:
  value: 2006-03
  src: [north]
sources:
  - id: north
    url: https://dannorth.net/blog/introducing-bdd/
    title: "Dan North: Introducing BDD (2006)"
    kind: primary
    checked: 2026-12-14
  - id: cucumber
    url: https://github.com/cucumber/cucumber-ruby
    title: "cucumber/cucumber-ruby (created 2008-04)"
    kind: primary
    checked: 2026-12-14
updated: 2026-12-14
---

## The idea

North argued that the word "test" in TDD caused misunderstanding and recast tests as descriptions of behavior. The Given / When / Then format spread through Cucumber's Gherkin and became acceptance criteria that both the business side and developers can read.

## How it carried into the AI era

The acceptance scenarios written into SDD specs and Kiro's acceptance criteria in EARS format address the same problem, making natural-language requirements verifiable (our inference). None of these methods names BDD.
