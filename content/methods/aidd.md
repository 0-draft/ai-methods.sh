---
name: AIDD
aka: [AI-Driven Development, AI 駆動開発]
kind: concept
summary: AI を開発の主要な担い手にするという意味の総称。提唱者も標準の定義もなく、使う人によって「人間が責任を持つ」から「完全自動」まで意味が割れている。
sources:
  - id: autodev
    url: https://arxiv.org/abs/2403.08299
    title: "Tufano et al.: AutoDev: Automated AI-Driven Development (arXiv:2403.08299, 2024-03)"
    kind: primary
    checked: 2026-12-14
  - id: terragni
    url: https://arxiv.org/abs/2406.07737
    title: "Terragni et al.: The Future of AI-Driven Software Engineering (arXiv:2406.07737)"
    kind: primary
    checked: 2026-12-14
  - id: basalo
    url: http://web.archive.org/web/20241224102049/https://aiddbot.com/aidd-manifesto
    title: "Alberto Basalo: AIDD Manifesto (Wayback Machine, 2024-12-24)"
    kind: primary
    checked: 2026-12-14
  - id: paralleldrive
    url: https://github.com/paralleldrive/aidd
    title: paralleldrive/aidd
    kind: primary
    checked: 2026-12-14
  - id: manifesto
    url: https://www.ai-driven-development.org/
    title: The Manifesto for AI-Driven Development (v1.1.1)
    kind: primary
    checked: 2026-12-14
  - id: mandl
    url: https://arxiv.org/html/2606.15283
    title: "Mandl & Mandl (arXiv:2606.15283, 2026-06)"
    kind: secondary
    checked: 2026-12-14
  - id: aws-blog
    url: https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle/
    title: "AWS DevOps Blog: AI-Driven Development Life Cycle"
    kind: primary
    checked: 2026-12-14
driving:
  initiation:
    value: unknown
    src: []
    note: 出典によって割れる。マニフェスト 2 つは人間、AutoDev と paralleldrive は AI に主な責任を置く
  decision:
    value: unknown
    src: []
    note: Basalo は "The final decision always rests with you"、AutoDev は完全自動を掲げる
  gates: []
  gatesNote: 一般概念なので、承認ゲートの定義はない
artifacts:
  value: unknown
  src: []
  note: 一般には定義がない。paralleldrive/aidd は vision.md・AGENTS.md・ai/ を持つ
lifecycle:
  value: unknown
  src: []
teamScale:
  value: unknown
  src: []
autonomy:
  value: unknown
  src: []
  note: 出典によって 2〜3 (マニフェスト) から 5 (AutoDev) まで幅がある
verification:
  value: unknown
  src: []
  note: マニフェストは "Trust but Verify" のような原則として述べるだけ
origin:
  proposers: []
  firstSeen:
    value: 2024-03
    src: [autodev]
    note: 確認できた範囲で最も早い代表的な用例。それより前の使用例がある可能性は高い
maturity:
  value: emerging
  src: [manifesto, paralleldrive]
  note: 互いに無関係な小さな取り組みが同じ名前を使っている (スター数は数十〜数百、マニフェストの署名は約 136)。標準化団体はない
novelty:
  verdict: rebundle
  newElements: []
  rebundledFrom:
    - アジャイルマニフェストの形式 (価値と原則)
    - 人間の説明責任、レビュー、TDD、仕様先行
  src: [manifesto, basalo]
radar: null
relations:
  - type: includes
    target: ai-dlc
    note: AI-DLC は AI-driven を名乗る具体的な手法の 1 つ。Mandl らは段階的な見方の例として AI-DLC を引いている
    src: [mandl]
  - type: includes
    target: spec-driven-development
    note: ai-driven-development.org の原則に "Start from a clear spec" がある
    src: [manifesto]
  - type: competes
    target: vibe-coding
    note: ai-driven-development.org のマニフェストは AIDD を vibe coding の対極として定義している
    src: [manifesto]
roots:
  - target: human-in-the-loop
    how: Basalo のマニフェストは 2 原則の 1 つ目に Human-In-The-Loop を置く
    named: true
    src: [basalo]
  - target: agile-manifesto
    how: 価値の比較 ("X over Y") と原則のリストという形式をそのまま借りている
    named: false
    src: [manifesto]
tryIt:
  install:
    - label: paralleldrive/aidd の CLI (AIDD を名乗るフレームワークの 1 つ)
      cmd: npx aidd
      src: [paralleldrive]
  minimal:
    - ai-driven-development.org の 4 つの価値と 12 の原則を読み、自分のチームの今のやり方と照らし合わせる
    - 特に "Do not delegate what you cannot evaluate" (評価できないものは任せない) を基準に、今エージェントに任せている作業を見直す
repos: [paralleldrive/aidd]
events:
  - date: 2024-03-13
    label: Microsoft の研究者らが AutoDev (Automated AI-Driven Development) を発表
    src: [autodev]
  - date: 2024-06-11
    label: Terragni らが The Future of AI-Driven Software Engineering を発表
    src: [terragni]
  - date: 2024-12-24
    label: Basalo の AIDD Manifesto (Wayback Machine で確認できる最古の版)
    src: [basalo]
  - date: 2025-07-31
    label: AWS が AI-DLC を発表。AI-assisted と AI-autonomous の中間に位置づける
    src: [aws-blog]
  - date: 2026-05-08
    label: The Manifesto for AI-Driven Development 公開
    src: [manifesto]
updated: 2026-12-14
---

## 一言でいうと

「AI 駆動開発」という総称。決まった手順はなく、誰が言うかで意味が変わる。この知識ベースでは**傘概念**として扱い、推奨度は付けない。

## 何が新しいのか／何が束ね直しか

「AI-driven」が何を指すかは出典によって正反対になる。

| 出典 | 「AI-driven」の意味 |
| --- | --- |
| AutoDev (Microsoft, 2024) | 完全自動の開発フレームワーク |
| AWS (AI-DLC) | AI が主導し、人間が各段階で承認する |
| Basalo / ai-driven-development.org のマニフェスト | 人間が責任ある設計者であり続ける |

マニフェスト側の中身は、アジャイルマニフェストの形式に人間の説明責任・レビュー・TDD・仕様先行を載せたものなので、**束ね直し**と言ってよい。新しい手法というより、AI を使うときの心構えを宣言したもの。

aidd.io は仕様ではなく、別の研修サイトへのリダイレクトになっている (2026-12 時点)。

## 向いている場面・向いていない場面

総称なので、場面を選ぶ対象ではない。誰かが「AIDD をやろう」と言ったら、次の 3 つを確かめるとよい。

- 誰が決めるのか
- 何を残すのか
- どこで検証するのか

具体的な形が欲しいなら、AI-DLC、Spec-Driven Development、Superpowers などの個別の手法を見る。

## 試し方

決まった導入手順はない。AIDD を名乗るフレームワークのうち、paralleldrive/aidd は `npx aidd` で試せる。中身は TDD の skill と /discover・/task・/execute・/review のコマンド。

## 一次情報

- [AutoDev: Automated AI-Driven Development (arXiv)](https://arxiv.org/abs/2403.08299)
- [The Manifesto for AI-Driven Development](https://www.ai-driven-development.org/)
- [Basalo: AIDD Manifesto (2024-12 時点のアーカイブ)](http://web.archive.org/web/20241224102049/https://aiddbot.com/aidd-manifesto)
- [paralleldrive/aidd](https://github.com/paralleldrive/aidd)
