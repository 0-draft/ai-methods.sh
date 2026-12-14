---
name: Model-driven development
aka: [MDD, MDA, Model Driven Architecture]
kind: practice
summary: An approach that makes a platform-independent model the primary artifact and tries to derive the code from it.
proposers: [OMG (Richard Soley)]
firstSeen:
  value: 2000-11
  src: [mda]
  note: OMG MDA white paper, Draft 3.2 (2000-11-27)
sources:
  - id: mda
    url: http://jeffsutherland.com/papers/OMG/MDA/00-11-05.pdf
    title: "OMG / Soley: Model Driven Architecture white paper (omg/2000-11-05)"
    kind: primary
    checked: 2026-12-14
  - id: boeckeler
    url: https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html
    title: "Böckeler: Understanding Spec-Driven-Development (2025-10-15)"
    kind: secondary
    checked: 2026-12-14
updated: 2026-12-14
---

## The idea

The platform-independent model (PIM) is the source of truth, and the platform-specific models and the code are derived from it. When the model changes, the code is regenerated.

## How it carried into the AI era

spec-kit's idea of treating the spec as the source of truth and the code as a generated output is close to this. Böckeler names MDD as the closest precursor of SDD and warns that LLM non-determinism could be added on top of MDD's inflexibility. spec-kit itself does not name MDA.
