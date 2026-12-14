---
name: AIDD
aka:
  - AI-Driven Development
  - AI 駆動開発
summary: AI を開発の主要な担い手にするという意味の総称。提唱者も標準の定義もなく、使う人によって「人間が責任を持つ」から「完全自動」まで意味が割れている。
driving:
  initiation:
    note: 出典によって割れる。マニフェスト 2 つは人間、AutoDev と paralleldrive は AI に主な責任を置く
  decision:
    note: Basalo は "The final decision always rests with you"、AutoDev は完全自動を掲げる
  gatesNote: 一般概念なので、承認ゲートの定義はない
artifacts:
  note: 一般には定義がない。paralleldrive/aidd は vision.md・AGENTS.md・ai/ を持つ
autonomy:
  note: 出典によって 2〜3 (マニフェスト) から 5 (AutoDev) まで幅がある
verification:
  note: マニフェストは "Trust but Verify" のような原則として述べるだけ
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
  - how: 価値の比較 ("X over Y") と原則のリストという形式をそのまま借りている
tryIt:
  install:
    - label: paralleldrive/aidd の CLI (AIDD を名乗るフレームワークの 1 つ)
  minimal:
    - ai-driven-development.org の 4 つの価値と 12 の原則を読み、自分のチームの今のやり方と照らし合わせる
    - 特に "Do not delegate what you cannot evaluate" (評価できないものは任せない) を基準に、今エージェントに任せている作業を見直す
events:
  - label: Microsoft の研究者らが AutoDev (Automated AI-Driven Development) を発表
  - label: Terragni らが The Future of AI-Driven Software Engineering を発表
  - label: Basalo の AIDD Manifesto (Wayback Machine で確認できる最古の版)
  - label: AWS が AI-DLC を発表。AI-assisted と AI-autonomous の中間に位置づける
  - label: The Manifesto for AI-Driven Development 公開
---

## 一言でいうと

「AI 駆動開発」を指す総称で、決まった手順はなく、誰が使うかで意味が変わる。この知識ベースでは傘概念として扱い、推奨度は付けない。

## 何が新しいのか／何が束ね直しか

「AI-driven」が何を指すかは、出典によって正反対になる。

| 出典 | 「AI-driven」の意味 |
| --- | --- |
| AutoDev (Microsoft, 2024) | 完全自動の開発フレームワーク |
| AWS (AI-DLC) | AI が主導し、人間が各段階で承認する |
| Basalo / ai-driven-development.org のマニフェスト | 人間が責任ある設計者であり続ける |

マニフェスト側は、アジャイルマニフェストの形式に人間の説明責任、レビュー、TDD、仕様先行を載せたもので、束ね直しと言ってよい。新しい手法を定めたというより、AI を使うときの心構えを宣言したものに近い。

aidd.io には仕様が載っておらず、別の研修サイトへリダイレクトされる (2026-12 時点)。

## 向いている場面・向いていない場面

総称なので、場面で選ぶものではない。誰かが「AIDD をやろう」と言い出したら、誰が決めるのか、何を残すのか、どこで検証するのかを確かめるとよい。具体的な形が欲しいなら、AI-DLC、Spec-Driven Development、Superpowers などの個別の手法を見る。

## 試し方

決まった導入手順はない。AIDD を名乗るフレームワークのうち、paralleldrive/aidd は `npx aidd` で試せる。中身は TDD の skill と、/discover・/task・/execute・/review の各コマンドである。

## 一次情報

- [AutoDev: Automated AI-Driven Development (arXiv)](https://arxiv.org/abs/2403.08299)
- [The Manifesto for AI-Driven Development](https://www.ai-driven-development.org/)
- [Basalo: AIDD Manifesto (2024-12 時点のアーカイブ)](http://web.archive.org/web/20241224102049/https://aiddbot.com/aidd-manifesto)
- [paralleldrive/aidd](https://github.com/paralleldrive/aidd)
