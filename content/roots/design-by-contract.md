---
name: Design by Contract
aka: [DbC, Programming by contract]
kind: principle
summary: A design principle that writes preconditions, postconditions and invariants into the code as a contract between the caller and the provider.
proposers: [Bertrand Meyer]
firstSeen:
  value: 1992-10
  src: [meyer]
  note: Documents around the Eiffel language from the late 1980s are said to be the first appearance, but their dates are unconfirmed. This entry starts from the IEEE Computer paper
sources:
  - id: meyer
    url: https://dl.acm.org/doi/10.1109/2.161279
    title: "Meyer: Applying \"Design by Contract\" (IEEE Computer 25(10), 1992-10)"
    kind: primary
    checked: 2026-12-14
  - id: eiffel
    url: https://www.eiffel.org/doc/solutions/Design_by_Contract_and_Assertions
    title: "Eiffel: Design by Contract and Assertions"
    kind: primary
    checked: 2026-12-14
updated: 2026-12-14
---

## The idea

A module states as a contract what it requires and what it guarantees, and the contract is embedded in the code in a form that can be checked at run time. It was one answer to the problem of a specification and an implementation written separately and drifting apart.

## How it carried into the AI era

spec-kit requires contract tests before implementation and includes API contracts among its artifacts. Meyer's name does not appear. In 2004, the combination of TDD and DbC was being called Specification-Driven Development.
