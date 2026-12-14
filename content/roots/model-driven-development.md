---
name: モデル駆動開発
aka: [MDD, MDA, Model Driven Architecture]
kind: practice
summary: プラットフォームに依存しないモデルを一次成果物にし、そこからコードを導出しようとする開発のやり方。
proposers: [OMG (Richard Soley)]
firstSeen:
  value: 2000-11
  src: [mda]
  note: OMG の MDA 白書 Draft 3.2 (2000-11-27)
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

## 考え方

プラットフォームに依存しないモデル (PIM) を正本とし、プラットフォーム固有のモデルとコードはそこから導出する。モデルが変わればコードを作り直す。

## AI 時代にどう引き継がれたか

spec-kit の「仕様を正本とし、コードを生成物とする」という発想はこれに近い。Böckeler は SDD の最も近い先行例として MDD を挙げ、MDD の柔軟性のなさに LLM の非決定性が加わる危険を指摘している。spec-kit 自身は MDA を名指ししていない。
