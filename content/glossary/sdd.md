---
term: "SDD"
full: "Spec-Driven Development"
aliases: ["spec-first"]
summary: "Writing a reviewed spec, plan and task list before an agent writes code, and keeping them as input for the agent."
confusedWith:
  - term: "Model-driven development"
    difference: "MDD generates code from formal models. SDD feeds natural-language specs to a non-deterministic model. Böckeler warns SDD could end up with the inflexibility of one and the non-determinism of the other."
  - term: "Specification-Driven Development (2004)"
    difference: "The 2004 term by Ostroff et al. combined TDD with Design by Contract and had nothing to do with LLMs."
methods: [spec-driven-development]
sources:
  - id: speckit
    url: https://github.com/github/spec-kit/blob/main/spec-driven.md
    title: "spec-kit: spec-driven.md"
    kind: primary
    checked: 2026-12-14
  - id: ostroff
    url: https://api.crossref.org/works/10.1007/978-3-540-24853-8_12
    title: "Ostroff et al.: Agile Specification-Driven Development (2004)"
    kind: secondary
    checked: 2026-12-14
  - id: boeckeler
    url: https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html
    title: "Böckeler: Understanding Spec-Driven-Development (2025-10-15)"
    kind: secondary
    checked: 2026-12-14
updated: 2026-12-14
---

Böckeler splits it into spec-first, spec-anchored and spec-as-source, depending on how long the spec lives and whether it is the source of truth.
