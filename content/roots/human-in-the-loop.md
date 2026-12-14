---
name: Human-in-the-loop
aka: [HITL, 承認ゲート, human-on-the-loop]
kind: principle
summary: 自動化された処理の要所に人間の判断や承認を挟み、最終的な責任を人間に残すという原則。
proposers: []
firstSeen:
  value: unknown
  src: []
  note: 単一の提唱者や初出は特定できなかった
sources:
  - id: aidlc
    url: https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle/
    title: "AWS: AI-Driven Development Life Cycle (2025-07-31)"
    kind: primary
    checked: 2026-12-14
  - id: tw
    url: https://www.thoughtworks.com/insights/articles/preparing-your-team-for-agentic-software-development-life-cycle
    title: "Thoughtworks: Preparing your team for the agentic software development life cycle (2026-03-02)"
    kind: secondary
    checked: 2026-12-14
updated: 2026-12-14
---

## 考え方

機械に任せる部分と人間が決める部分を分け、後者を工程の中に明示的に置く。人間が毎回承認する in-the-loop と、監視して必要なときだけ介入する on-the-loop は区別されることがある。

## AI 時代にどう引き継がれたか

このサイトの中心の問い「誰が運転しているか」は、要するにこのループがどこにあるかの問い。AI-DLC は全ステージの終わりに、Superpowers は設計・計画・マージに人間を置く。Thoughtworks は、予測しやすい領域では on-the-loop へ移ると論じている。
