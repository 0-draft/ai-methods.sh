---
name: プロンプトエンジニアリング
aka:
  - Prompt Engineering
  - in-context learning
summary: モデルの重みを変えず、入力文 (指示や例示) の書き方で LLM の振る舞いを引き出す技法。
proposers: []
firstSeen:
  note: GPT-3 論文が、例を数個見せるだけでタスクを解かせる (few-shot) 能力を示した。用語の初出は未確認
---

## 考え方

LLM はプロンプトの中の指示と例から、その場でタスクを学ぶ。だから入力の書き方 1 つで出力が大きく変わる。

## AI 時代にどう引き継がれたか

2025 年に Lütke と Karpathy が、これに代わる言葉として context engineering を提案した。1 回の質問文の工夫から、エージェントが何十ターンも使う文脈全体の設計へと対象が広がった。
