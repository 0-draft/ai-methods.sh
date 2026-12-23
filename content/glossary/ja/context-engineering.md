---
term: "Context engineering"
summary: "LLM が各ステップで目にするもの全体を設計すること。指示、取得したデータ、ツール、履歴、そして何を圧縮し何を外すか。"
confusedWith:
  - term: "プロンプトエンジニアリング"
    difference: "プロンプトエンジニアリングは 1 つの入力の書き方を対象とする。context engineering は、エージェントのループの何ターンにもわたるトークン予算全体を扱い、メモリ、サブエージェント、検索まで含む。"
---

Karpathy の定義は "the delicate art and science of filling the context window with just the right information for the next step"。
