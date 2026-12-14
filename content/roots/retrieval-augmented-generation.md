---
name: RAG (検索拡張生成)
aka: [RAG, Retrieval-Augmented Generation]
kind: technique
summary: 生成の前に外部の文書を検索し、その結果をモデルの入力に足して回答させる技法。
proposers: [Patrick Lewis ほか]
firstSeen:
  value: 2020-05-22
  src: [rag]
sources:
  - id: rag
    url: https://arxiv.org/abs/2005.11401
    title: "Lewis et al.: Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (arXiv:2005.11401)"
    kind: primary
    checked: 2026-12-14
  - id: anthropic
    url: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
    title: "Anthropic: Effective context engineering for AI agents (2025-09-29)"
    kind: primary
    checked: 2026-12-14
updated: 2026-12-14
---

## 考え方

モデルの中に知識を全部持たせるのではなく、必要なときに外から取ってきて文脈に入れる。

## AI 時代にどう引き継がれたか

Karpathy は context engineering の要素に RAG を挙げた。Anthropic は事前に全部入れるより、エージェントが必要なときに取りに行く (just-in-time retrieval) やり方を勧めている。コーディングエージェントがファイルを grep して読むのも同じ発想。
