---
name: BMAD Method
aka: [BMad, Breakthrough Method for Agile AI-Driven Development]
kind: methodology
summary: アナリスト・PM・アーキテクト・開発者などの役割を AI のペルソナに割り当て、アジャイルのチームのように企画から実装までを進めるフレームワーク。
sources:
  - id: repo
    url: https://github.com/bmad-code-org/BMAD-METHOD
    title: bmad-code-org/BMAD-METHOD README
    kind: primary
    checked: 2026-12-14
  - id: how
    url: https://github.com/bmad-code-org/BMAD-METHOD/blob/main/docs/start/how-bmad-works.md
    title: How BMad works (v7)
    kind: primary
    checked: 2026-12-14
  - id: agents
    url: https://github.com/bmad-code-org/BMAD-METHOD/blob/main/docs/agents/agents.md
    title: BMad agents (v7)
    kind: primary
    checked: 2026-12-14
  - id: v4-readme
    url: https://github.com/bmad-code-org/BMAD-METHOD/blob/v4.39.0/README.md
    title: BMAD-METHOD README (v4.39.0)
    kind: primary
    checked: 2026-12-14
  - id: v4-guide
    url: https://github.com/bmad-code-org/BMAD-METHOD/blob/v4.39.0/docs/user-guide.md
    title: BMAD user guide (v4.39.0)
    kind: primary
    checked: 2026-12-14
  - id: v6-map
    url: https://github.com/bmad-code-org/BMAD-METHOD/blob/v6.0.1/docs/reference/workflow-map.md
    title: Workflow map (v6.0.1)
    kind: primary
    checked: 2026-12-14
  - id: first-commit
    url: https://github.com/bmad-code-org/BMAD-METHOD/commit/41a757706d4c3f5c494604709f222ce48539e3c6
    title: Initial Commit of the BMAaDd Workflow (2025-04-13)
    kind: primary
    checked: 2026-12-14
  - id: npm
    url: https://registry.npmjs.org/bmad-method
    title: npm registry metadata for bmad-method
    kind: primary
    checked: 2026-12-14
  - id: releases
    url: https://github.com/bmad-code-org/BMAD-METHOD/releases
    title: BMAD-METHOD releases
    kind: primary
    checked: 2026-12-14
  - id: tw-vol35
    url: https://www.thoughtworks.com/content/dam/thoughtworks/documents/radar/2026/11/tr_technology_radar_vol_35_en.pdf
    title: "Thoughtworks Technology Radar Vol.35 (2026-11): AI-driven documentation sprawl"
    kind: secondary
    checked: 2026-12-14
driving:
  initiation:
    value: mixed
    src: [how]
    note: 人間が目的を出し、v7 では bmad エージェント (Chief of Staff) が次の一手を提案する
  decision:
    value: human
    src: [how]
    note: '"A build always stops at built; only you ... mark a story done."'
  gates:
    - phase: requirements
      approver: human
      what: PRD・エピックのストーリー分割の承認 (承認後にストーリーファイルが書かれる)
      src: [how]
    - phase: design
      approver: human
      what: v6 では実装着手前の readiness ゲート (PASS / CONCERNS / FAIL)
      src: [v6-map]
    - phase: implementation
      approver: human
      what: ストーリーを done にするのは人間だけ
      src: [how]
    - phase: review
      approver: human
      what: 組織で使う場合の 5 つの正式なサインオフ
      src: [how]
artifacts:
  value: [requirements, design, plan, tasks, code, tests, decision-log]
  src: [how, v4-guide]
  note: v4 は docs/prd.md・docs/architecture.md をシャーディングして epics/・stories/ に分割していた。v7 は「チケットが仕様」で、_bmad-output/ に Program → Initiative → Epic → Story のツリーを持つ
lifecycle:
  value: [requirements, design, implementation, testing, review]
  src: [how, v6-map]
  note: 企画とビジネスケースから振り返りまでを扱う。デプロイは必要なストーリーの中で扱うだけで、運用のツールはない
teamScale:
  value: [solo, team, enterprise]
  src: [repo, how]
  note: README は "solo builders and real teams"。複数チームの Program 単位まで定義している
autonomy:
  value: 3
  src: [how, repo]
  note: 既定は 3。bmad-build-auto や BMad Loop (エピック単位の無人ビルド) を使うと 4 相当になるが、done にするのは人間
verification:
  value: [human-review, phase-gates, ai-review, tests]
  src: [how, v6-map]
  note: コードレビューの skill、QA / TEA モジュールのゲート、複数ペルソナに議論させる party mode
origin:
  proposers: [Brian Madison]
  org: BMad Code, LLC
  firstSeen:
    value: 2025-04-13
    src: [first-commit]
    note: 公開リポジトリの最初のコミット。V1〜V3 がそれより前にどこで公開されていたかは未確認
maturity:
  value: growing
  src: [releases, npm]
  note: 約 14 か月で v6・v7 と 2 度作り直されている。README はアップグレード前に _bmad/ のバックアップを求めている
novelty:
  verdict: mixed
  newElements:
    - LLM にアジャイルチームの役割を演じさせるペルソナ構成
    - 前のフェーズの文脈をストーリーファイルに詰めて実装エージェントへ渡す (v4 の呼び名は Context-Engineered Development)
    - 複数ペルソナを同時に議論させる party mode
  rebundledFrom:
    - Scrum の役割とイベント (PO、SM、エピック、ストーリー、振り返り)
    - Amazon の Working Backwards (PRFAQ)
    - ADR
    - リスクベーステスト、Definition of Done
  src: [v4-readme, how, agents]
radar:
  ring: assess
  rationale: 企画からテストまでを最も広く覆う手法で、チームでの使い方まで定義している。一方で約 14 か月に 2 回の全面書き換えがあり、移行のコストが大きい。Thoughtworks も生成文書が増えすぎる例として挙げている。中身を理解して取り入れる部分を選ぶ段階。
  history:
    - date: 2026-12-14
      ring: assess
      movement: new
      note: 初回掲載
relations:
  - type: competes
    target: spec-driven-development
    note: どちらも実装前に要件と設計の文書を作り、AI への入力にする
    src: [tw-vol35]
  - type: competes
    target: ai-dlc
    note: フェーズ・役割・承認を定義した重めのプロセスどうし
  - type: complements
    target: context-engineering
    note: v4 は開発段階を "Context-Engineered Development" と呼んでいた
    src: [v4-readme]
roots:
  - target: scrum
    how: v4 は PO・Scrum Master・エピック・ストーリーを AI のペルソナと作業に割り当てた。v7 は SM を外したが、エピック・ストーリー・振り返りは残る
    named: true
    src: [v4-guide, how]
  - target: agile-manifesto
    how: 名前そのものが Agile AI-Driven Development
    named: true
    src: [repo]
  - target: working-backwards
    how: 企画段階の成果物に PRFAQ がある
    named: true
    src: [how]
  - target: architecture-decision-records
    how: v6 のアーキテクチャ文書は ADR を含む
    named: true
    src: [v6-map]
tryIt:
  install:
    - label: 対話式インストール (Node 22+、uv、Git が必要)
      cmd: npx bmad-method
      src: [repo]
    - label: Claude Code 向けに非対話でインストール
      cmd: npx bmad-method install -m method -t claude-code -y
      src: [repo]
  minimal:
    - インストール後、エージェントに `bmad setup` を頼む
    - "`bmad` エージェントに作りたいものを伝え、提案される次の一手 (Clarify → Plan → Build and verify) に沿って進める"
    - 小さな変更では fast lane (bmad-build) を使い、重いフローとの差を体感する
    - _bmad-output/ に残るチケットツリーとストーリーファイルを読む
repos: [bmad-code-org/BMAD-METHOD]
events:
  - date: 2025-04-13
    label: BMAD-METHOD リポジトリの最初のコミット
    src: [first-commit]
  - date: 2025-06-15
    label: npm に bmad-method を初公開
    src: [npm]
  - date: 2025-09-29
    label: 6.0.0-alpha.0
    src: [npm]
  - date: 2026-02-17
    label: v6 初の安定版 6.0.1
    src: [npm]
  - date: 2026-11-29
    label: v7.0.0 (Agent Skills ベースで作り直し)
    src: [releases]
  - date: 2026-11
    label: Thoughtworks Radar Vol.35 が documentation sprawl の例に挙げる
    src: [tw-vol35]
updated: 2026-12-14
---

## 一言でいうと

Brian Madison が始めたフレームワーク。アジャイルチームの役割をそれぞれ AI のペルソナとして用意し、そのチームに企画から実装までを進めさせる。v7 の構成は次のとおり。

| 呼び名 | 役割 |
| --- | --- |
| bmad | Chief of Staff (全体の取りまとめ) |
| Mary | アナリスト |
| John | PM |
| Sofia | PO |
| Sally | UX |
| Winston | アーキテクト |
| Amelia | 開発者 |

人間は各段階の成果物を承認する。ストーリーを done にできるのも人間だけ。

## 何が新しいのか／何が束ね直しか

骨格は Scrum の役割とイベントで、成果物も既存のものと同じ。

- エピックとストーリー
- PRD と PRFAQ
- ADR を含むアーキテクチャ文書
- 振り返り

**新しい**のは次の 2 点。

- 役割ごとに LLM のペルソナを分け、PM と開発者のように別人格として振る舞わせる
- 前の段階で決めたことをストーリーファイルに詰めて実装エージェントに渡し、文脈の受け渡しを設計する

版ごとの差が大きいので、どの版の説明かを必ず確認すること。

- **v4**: 2 段構成。Web UI で計画を立て、IDE で開発する
- **v6**: 4 フェーズ
- **v7**: Clarify / Plan / Build and verify / Learn and adjust の 4 つの「活動」。順番に進むものではないと明記されている

v7 では Scrum Master と QA がコアのペルソナから外れ、テストは任意の TEA モジュールに移った。

## 向いている場面・向いていない場面

**向いている**

- 企画段階 (調査、PRD、UX) から AI と一緒に詰めたい新規プロダクト
- 役割分担の考え方をチームで共有したいとき

**向いていない**

- 既存の大きなコードベースへの小さな修正。v7 の fast lane はあるが、本来は重い
- メジャーバージョンごとの作り直しに付き合えないチーム
- 文書が増えすぎるのを嫌う場合

## 試し方

1. `npx bmad-method` (対話式) か、`npx bmad-method install -m method -t claude-code -y` でインストールする
2. エージェントに `bmad setup` を頼む
3. `bmad` エージェントに作りたいものを伝える

旧 v6 を使う場合は `npx bmad-method@6 install` を実行する。

## 一次情報

- [bmad-code-org/BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD)
- [How BMad works (v7)](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/docs/start/how-bmad-works.md)
- [Agents (v7)](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/docs/agents/agents.md)
- [v4.39.0 user guide](https://github.com/bmad-code-org/BMAD-METHOD/blob/v4.39.0/docs/user-guide.md)
