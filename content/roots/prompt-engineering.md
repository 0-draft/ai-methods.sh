---
name: プロンプトエンジニアリング
aka: [Prompt Engineering, in-context learning]
kind: technique
summary: モデルの重みを変えず、入力文 (指示や例示) の書き方で LLM の振る舞いを引き出す技法。
proposers: []
firstSeen:
  value: 2020-05-28
  src: [gpt3]
  note: GPT-3 論文が、例を数個見せるだけでタスクを解かせる (few-shot) 能力を示した。用語の初出は未確認
sources:
  - id: gpt3
    url: https://arxiv.org/abs/2005.14165
    title: "Brown et al.: Language Models are Few-Shot Learners (arXiv:2005.14165)"
    kind: primary
    checked: 2026-12-14
  - id: karpathy
    url: https://x.com/karpathy/status/1937902205765607626
    title: "Karpathy: +1 for \"context engineering\" over \"prompt engineering\" (2025-06-25)"
    kind: primary
    checked: 2026-12-14
updated: 2026-12-14
---

## 考え方

LLM はプロンプトの中の指示と例から、その場でタスクを学ぶ。だから入力の書き方 1 つで出力が大きく変わる。

## AI 時代にどう引き継がれたか

2025 年に Lütke と Karpathy が、これに代わる言葉として context engineering を提案した。1 回の質問文の工夫から、エージェントが何十ターンも使う文脈全体の設計へと対象が広がった。
