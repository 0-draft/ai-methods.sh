---
name: モデル駆動開発
aka:
  - MDD
  - MDA
  - Model Driven Architecture
summary: プラットフォームに依存しないモデルを一次成果物にし、そこからコードを導出しようとする開発のやり方。
proposers:
  - OMG (Richard Soley)
firstSeen:
  note: OMG の MDA 白書 Draft 3.2 (2000-11-27)
---

## 考え方

プラットフォームに依存しないモデル (PIM) を正本とし、プラットフォーム固有のモデルとコードはそこから導出する。モデルが変わればコードを作り直す。

## AI 時代にどう引き継がれたか

spec-kit の「仕様を正本とし、コードを生成物とする」という発想はこれに近い。Böckeler は SDD の最も近い先行例として MDD を挙げ、MDD の柔軟性のなさに LLM の非決定性が加わる危険を指摘している。spec-kit 自身は MDA を名指ししていない。
