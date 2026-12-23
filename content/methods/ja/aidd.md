---
name: AIDD
aka:
  - AI-Driven Development
  - AI 駆動開発
summary: AI を開発の主要な担い手にするという意味の総称。提唱者も標準の定義もなく、使う人によって「人間が責任を持つ」から「完全自動」まで意味が異なる。
driving:
  initiation:
    note: 出典によって異なる。マニフェスト 2 つは人間、AutoDev と paralleldrive は AI に主な責任を置く
  decision:
    note: Basalo は "The final decision always rests with you"、AutoDev は完全自動を掲げる
  gatesNote: 一般概念なので、承認ゲートの定義はない
artifacts:
  note: 一般には定義がない。paralleldrive/aidd は vision.md・AGENTS.md・ai/ を持つ
autonomy:
  note: 出典によって 2〜3 (マニフェスト) から 5 (AutoDev) まで幅がある
verification:
  note: マニフェストは "Trust but Verify" のような原則として述べるにとどまる
origin:
  proposers: []
  firstSeen:
    note: 確認できた範囲で最も早い代表的な用例。それより前の使用例がある可能性は高い
maturity:
  note: 互いに無関係な小さな取り組みが同じ名前を使っている (スター数は数十〜数百、マニフェストの署名は約 136)。標準化団体はない
novelty:
  newElements: []
  rebundledFrom:
    - アジャイルマニフェストの形式 (価値と原則)
    - 人間の説明責任、レビュー、TDD、仕様先行
relations:
  - note: AI-DLC は AI-driven を名乗る具体的な手法の 1 つ。Mandl らは段階的な見方の例として AI-DLC を引いている
  - note: ai-driven-development.org の原則に "Start from a clear spec" がある
  - note: ai-driven-development.org のマニフェストは AIDD を vibe coding の対極として定義している
roots:
  - how: Basalo のマニフェストは 2 原則の 1 つ目に Human-In-The-Loop を置く
  - how: 価値の比較 ("X over Y") と原則のリストという形式を踏襲している
tryIt:
  install:
    - label: paralleldrive/aidd の CLI (AIDD を名乗るフレームワークの 1 つ)
  minimal:
    - ai-driven-development.org の 4 つの価値と 12 の原則を読み、自分のチームの現在の進め方と照合する
    - 特に "Do not delegate what you cannot evaluate" (評価できないものは任せない) を基準に、現在エージェントに任せている作業を見直す
events:
  - label: Microsoft の研究者らが AutoDev (Automated AI-Driven Development) を発表
  - label: Terragni らが The Future of AI-Driven Software Engineering を発表
  - label: Basalo の AIDD Manifesto (Wayback Machine で確認できる最古の版)
  - label: AWS が AI-DLC を発表。AI-assisted と AI-autonomous の中間に位置づける
  - label: The Manifesto for AI-Driven Development 公開
---

## 概要

「AI 駆動開発」を指す総称で、決まった手順はなく、使用者によって意味が異なる。この知識ベースでは傘概念として扱い、推奨度は付けない。

## 新しい点と既存の実践の再構成

「AI-driven」が何を指すかは、出典によって正反対になる。

| 出典 | 「AI-driven」の意味 |
| --- | --- |
| AutoDev (Microsoft, 2024) | 完全自動の開発フレームワーク |
| AWS (AI-DLC) | AI が主導し、人間が各段階で承認する |
| Basalo / ai-driven-development.org のマニフェスト | 人間が責任ある設計者であり続ける |

マニフェスト側は、アジャイルマニフェストの形式に人間の説明責任、レビュー、TDD、仕様先行を加えたもので、既存の実践の再構成にあたる。新しい手法を定めたというより、AI を使うときの心構えを宣言したものに近い。

aidd.io には仕様が掲載されておらず、別の研修サイトへリダイレクトされる (2026-12 時点)。

## 向いている場面・向いていない場面

総称なので、場面で選ぶものではない。「AIDD の導入」が提案された場合は、決定者、残す成果物、検証の方法を確認するとよい。具体的な手順が必要な場合は、AI-DLC、Spec-Driven Development、Superpowers などの個別の手法を参照する。

## 試し方

決まった導入手順はない。AIDD を名乗るフレームワークのうち、paralleldrive/aidd は `npx aidd` で試用できる。内容は TDD の skill と、/discover・/task・/execute・/review の各コマンドである。
