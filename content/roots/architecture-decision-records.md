---
name: ADR (アーキテクチャ決定記録)
aka: [ADR, Architecture Decision Records]
kind: practice
summary: 重要な設計判断を、背景・決定・結果を書いた短い文書としてリポジトリに残すやり方。
proposers: [Michael Nygard]
firstSeen:
  value: 2011-11-15
  src: [nygard]
sources:
  - id: nygard
    url: https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions
    title: "Nygard: Documenting Architecture Decisions (2011-11-15)"
    kind: primary
    checked: 2026-12-14
updated: 2026-12-14
---

## 考え方

判断の理由は時間が経つと失われる。それを Title / Context / Decision / Status / Consequences の短い文書にして、コードと同じ場所に残す。

## AI 時代にどう引き継がれたか

AI-DLC の Logical Design と BMAD のアーキテクチャ文書は ADR を名指しで含む。毎回エージェントに読ませる「決めたこと」の記録として、ADR は context engineering の素材にもなっている。
