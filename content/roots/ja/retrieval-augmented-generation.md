---
name: RAG (検索拡張生成)
aka:
  - RAG
  - Retrieval-Augmented Generation
summary: 生成の前に外部の文書を検索し、その結果をモデルの入力に足して回答させる技法。
proposers:
  - Patrick Lewis ほか
---

## 考え方

知識をすべてモデルの中に持たせておかず、必要なときに外部から取得して文脈に加える。

## AI 時代への継承

Karpathy は context engineering の要素に RAG を挙げた。Anthropic は事前にすべて入れるより、エージェントが必要なときに取得する (just-in-time retrieval) 方法を勧めている。コーディングエージェントがファイルを grep して読むのも同じ発想である。
