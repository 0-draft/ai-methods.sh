---
name: Spec-Driven Development
aka: [SDD, spec-kit, 仕様駆動開発]
kind: methodology
summary: コードを書かせる前に仕様・計画・タスクを Markdown で書いてレビューし、それを AI への入力として残しておくやり方。代表的な実装は github/spec-kit。
sources:
  - id: speckit
    url: https://github.com/github/spec-kit
    title: github/spec-kit README
    kind: primary
    checked: 2026-12-14
  - id: agentic-sdd
    url: https://github.com/github/spec-kit/blob/main/docs/reference/agentic-sdd.md
    title: spec-kit docs/reference/agentic-sdd.md
    kind: primary
    checked: 2026-12-14
  - id: spec-driven
    url: https://github.com/github/spec-kit/blob/main/spec-driven.md
    title: spec-kit spec-driven.md
    kind: primary
    checked: 2026-12-14
  - id: history
    url: https://github.com/github/spec-kit/blob/main/docs/overview/history.md
    title: spec-kit docs/overview/history.md
    kind: primary
    checked: 2026-12-14
  - id: releases
    url: https://github.com/github/spec-kit/releases
    title: spec-kit releases
    kind: primary
    checked: 2026-12-14
  - id: ghblog
    url: https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/
    title: "Spec-driven development with AI: Get started with a new open source toolkit (GitHub Blog)"
    kind: primary
    checked: 2026-12-14
  - id: kiro
    url: https://kiro.dev/blog/introducing-kiro/
    title: Introducing Kiro (2025-07-14)
    kind: primary
    checked: 2026-12-14
  - id: tessl
    url: https://tessl.io/blog/tessl-launches-spec-driven-framework-and-registry
    title: Tessl launches spec-driven framework and registry
    kind: primary
    checked: 2026-12-14
  - id: boeckeler
    url: https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html
    title: "Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl (Birgitta Böckeler, 2025-10-15)"
    kind: secondary
    checked: 2026-12-14
  - id: ostroff
    url: https://api.crossref.org/works/10.1007/978-3-540-24853-8_12
    title: "Ostroff, Makalsky, Paige: Agile Specification-Driven Development (XP 2004)"
    kind: secondary
    checked: 2026-12-14
  - id: tw-sdd
    url: https://www.thoughtworks.com/radar/techniques/spec-driven-development
    title: "Thoughtworks Technology Radar: Spec-driven development (Vol.33, Assess)"
    kind: secondary
    checked: 2026-12-14
  - id: tw-vol35
    url: https://www.thoughtworks.com/content/dam/thoughtworks/documents/radar/2026/11/tr_technology_radar_vol_35_en.pdf
    title: "Thoughtworks Technology Radar Vol.35 (2026-11): AI-driven documentation sprawl"
    kind: secondary
    checked: 2026-12-14
driving:
  initiation:
    value: human
    src: [speckit, ghblog]
    note: 人間が constitution と specify の入力を書き、技術スタックも人間が渡す。文書の起草は AI
  decision:
    value: human
    src: [ghblog, agentic-sdd]
    note: '"The AI generates the artifacts; you ensure they''re right"'
  gates:
    - phase: requirements
      approver: human
      what: spec.md のレビュー (/speckit.clarify で曖昧な点を質問させるのは任意)
      src: [agentic-sdd]
    - phase: design
      approver: human
      what: plan.md と、constitution に照らした Phase -1 ゲート
      src: [spec-driven]
    - phase: implementation
      approver: human
      what: checklist に未チェックの項目があると /speckit.implement が先に確認を求める。AI 自身がチェックを付けて承認することは禁じられている
      src: [agentic-sdd]
    - phase: review
      approver: human
      what: /speckit.converge が Converged と出した後の PR レビュー
      src: [agentic-sdd]
  gatesNote: フェーズ間の承認は慣習として求められているだけで、ツールが強制するのは checklist だけ
artifacts:
  value: [spec, plan, tasks, design, context]
  src: [spec-driven, agentic-sdd]
  note: .specify/memory/constitution.md、specs/NNN-*/ 配下の spec.md・plan.md・research.md・data-model.md・contracts/・tasks.md・checklists/
lifecycle:
  value: [requirements, design, implementation, review]
  src: [agentic-sdd, spec-driven]
  note: テストは constitution の Test-First と任意のテストタスクの形でしか出てこない。deploy と運用を扱うコマンドはない
teamScale:
  value: [solo, team]
  src: [spec-driven]
autonomy:
  value: 3
  src: [speckit, agentic-sdd]
  note: コマンドを 1 つずつ実行し、毎回結果を見てから次へ進む前提
verification:
  value: [human-review, phase-gates, ai-review]
  src: [agentic-sdd, spec-driven]
  note: clarify / checklist / analyze / converge は、AI が自分の成果物と仕様の整合を確かめるための仕組み。仕様そのものを形式的に検証する手段はない
origin:
  proposers: [Den Delimarsky, John Lam]
  org: GitHub (spec-kit)
  firstSeen:
    value: 2004
    src: [ostroff]
    note: 用語としては AI 以前、2004 年の Ostroff らの論文で確認できる (TDD と Design by Contract の組み合わせ)。AI 時代の用法は 2025 年の Kiro と spec-kit から
maturity:
  value: growing
  src: [releases, history, tw-sdd]
  note: spec-kit は 2026-08 に 1.0、最新は v1.5.0。Thoughtworks は Vol.33 で Assess に置いた
novelty:
  verdict: rebundle
  newElements:
    - プロジェクトの原則 (constitution) を、毎回 AI に読ませる文脈と、計画の可否を判定するゲートの両方に使う
    - 同じテンプレートを 40 前後のエージェントで共通に使える足場
  rebundledFrom:
    - PRD から設計、WBS へ分解していく流れ
    - 受け入れ条件付きのユーザーストーリー
    - Design by Contract / モデル駆動開発 (MDD)
    - TDD
    - 契約先行の API 設計
  src: [spec-driven, boeckeler]
radar:
  ring: trial
  rationale: 何を作るかを先に文書で合意しておくと、エージェントの出力を判断する基準ができる。その効果ははっきりある。一方で、小さな変更にも同じ重さのワークフローがかかる点 (Böckeler)、レビューすべき Markdown が膨らむ点 (Thoughtworks Vol.35 "documentation sprawl") は実際の問題。機能単位でスコープを切れるなら試す価値がある。
  history:
    - date: 2026-12-14
      ring: trial
      movement: new
      note: 初回掲載
relations:
  - type: competes
    target: bmad-method
    note: Thoughtworks Vol.35 は spec-kit と BMAD を同じ「AI が生む文書の氾濫」の例として並べている
    src: [tw-vol35]
  - type: competes
    target: superpowers
    note: Superpowers も実装前に設計文書と計画を書かせ、人間に承認させる
  - type: complements
    target: context-engineering
    note: constitution と spec は、エージェントに渡すために繰り返し使うコンテキストそのもの
    src: [spec-driven]
roots:
  - target: design-by-contract
    how: 2004 年の Agile Specification-Driven Development は TDD と Design by Contract を組み合わせたもの
    named: false
    src: [ostroff]
  - target: model-driven-development
    how: Böckeler は最も近い先行例として MDD を挙げ、柔軟性のなさと非決定性を両方抱える危険を指摘している
    named: false
    src: [boeckeler]
  - target: test-driven-development
    how: constitution のテンプレートの条項に Test-First がある
    named: true
    src: [spec-driven]
  - target: behavior-driven-development
    how: Kiro は要件を EARS 形式の受け入れ条件付きユーザーストーリーで書く
    named: false
    src: [kiro]
tryIt:
  install:
    - label: specify CLI をインストール (Python 3.11+ と uv が必要)
      cmd: uv tool install specify-cli
      src: [speckit]
    - label: プロジェクトを初期化
      cmd: specify init my-project --integration copilot
      src: [speckit]
  minimal:
    - "`specify init` の --integration に普段使っているエージェント (claude, copilot など) を指定する"
    - constitution → specify → plan → tasks → implement の順にコマンドを 1 つずつ実行し、毎回出力を読む
    - "`specs/` に残った spec.md / plan.md / tasks.md を、普段のコードレビューと同じ目で読む"
    - 同じ機能を仕様なしでエージェントに頼んだ場合と、手戻りの量を比べる
repos: [github/spec-kit]
events:
  - date: 2004
    label: Ostroff らが Agile Specification-Driven Development を発表 (XP 2004)
    src: [ostroff]
  - date: 2025-07-14
    label: Kiro が spec モード付きで公開 (要件 → 設計 → タスク)
    src: [kiro]
  - date: 2025-08-22
    label: spec-kit v0.0.1
    src: [releases]
  - date: 2025-09-02
    label: GitHub Blog が spec-kit を紹介
    src: [ghblog]
  - date: 2025-09
    label: Tessl が spec-driven framework と Spec Registry を公開 (ベータ)
    src: [tessl]
  - date: 2025-10-15
    label: Böckeler が spec-first / spec-anchored / spec-as-source の 3 段階を整理
    src: [boeckeler]
  - date: 2025-11
    label: Thoughtworks Radar Vol.33 で Assess
    src: [tw-sdd]
  - date: 2026-08-21
    label: spec-kit 1.0.0
    src: [history]
  - date: 2026-11
    label: Thoughtworks Radar Vol.35 が AI-driven documentation sprawl を Caution に
    src: [tw-vol35]
  - date: 2026-12-09
    label: spec-kit v1.5.0
    src: [releases]
updated: 2026-12-14
---

## 一言でいうと

何を・なぜ作るかを仕様 (spec) として先に書き、計画とタスクに分解し、各段階で人間が読んでから AI に実装させる。spec-kit の標準の流れは次のとおり。

```text
constitution → specify → (clarify) → plan → (checklist) → tasks → (analyze) → implement → converge
```

成果物はすべてリポジトリ内の Markdown として残る。

## 何が新しいのか／何が束ね直しか

ほぼ**束ね直し**。要件 → 設計 → タスク分解の流れは、ウォーターフォールの PRD・WBS や、アジャイルの受け入れ条件付きユーザーストーリーと同じ形をしている。用語そのものも AI 以前からあり、2004 年に Ostroff らが TDD と Design by Contract を組み合わせたものを Specification-Driven Development と呼んでいる。

新しいのは次の 2 点。

- 文書の読み手が人間だけでなく AI になったこと。constitution を毎回読ませる文脈として使い、計画がそれに沿っているかの判定基準にもする
- 同じテンプレートを多数のエージェントで共通に使える形で配っていること

Böckeler は SDD を 3 段階に分けている。

| 段階 | 意味 |
| --- | --- |
| spec-first | 実装前に仕様を書く |
| spec-anchored | 仕様を保守し続ける |
| spec-as-source | 仕様が正本で、コードは生成物 |

そのうえで、現状のツールは実質 spec-first だと評価している。spec-as-source に踏み込んでいるのは Tessl だけ。

## 向いている場面・向いていない場面

**向いている**

- 機能単位で要件をはっきりさせられる新規開発
- 複数人やエージェント間で「何を作るか」を揃えたいとき
- 仕様をレビューの単位にしたいチーム

**向いていない**

- 数行の修正や、問題の形がまだ見えない探索
- 仕様の Markdown をレビューする時間がない状況。Böckeler は「これだけの Markdown を読むならコードを読みたい」と書いている
- 仕様を書けばエージェントが従うと期待しすぎる場合 (指示が無視されることはある)

## 試し方

1. `uv tool install specify-cli` を実行する
2. `specify init <dir> --integration <agent>` で初期化する
3. エージェント上で constitution から順にコマンドを実行する

Copilot の skills モードではコマンドが `/speckit-*`、Codex では `$speckit-*` になる。2025 年の記事にある `/specify` や `uvx --from git+...` は古い書き方。

## 一次情報

- [github/spec-kit](https://github.com/github/spec-kit)
- [spec-driven.md](https://github.com/github/spec-kit/blob/main/spec-driven.md)
- [agentic-sdd.md (コマンドとゲート)](https://github.com/github/spec-kit/blob/main/docs/reference/agentic-sdd.md)
- [GitHub Blog の紹介記事](https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/)
- [Introducing Kiro](https://kiro.dev/blog/introducing-kiro/)
- [Böckeler: Understanding Spec-Driven-Development](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html)
