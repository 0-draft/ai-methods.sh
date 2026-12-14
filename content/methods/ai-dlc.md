---
name: AI-DLC
aka: [AI-Driven Development Life Cycle, AI-DLC Workflows]
kind: methodology
summary: AWS が定義した開発ライフサイクル。AI が計画を提案して質問し、人間が各ステージの終わりで承認する。
sources:
  - id: paper
    url: https://prod.d13rzhkk8cj2z0.amplifyapp.com/aidlc.pdf
    title: "AI-Driven Development Lifecycle (AI-DLC) Method Definition (Raja SP, AWS)"
    kind: primary
    checked: 2026-12-14
  - id: blog-intro
    url: https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle/
    title: "AI-Driven Development Life Cycle: Reimagining Software Engineering (AWS DevOps Blog, 2025-07-31)"
    kind: primary
    checked: 2026-12-14
  - id: blog-oss
    url: https://aws.amazon.com/blogs/devops/open-sourcing-adaptive-workflows-for-ai-driven-development-life-cycle-ai-dlc/
    title: "Open-Sourcing Adaptive Workflows for AI-DLC (AWS DevOps Blog, 2025-11-29)"
    kind: primary
    checked: 2026-12-14
  - id: repo
    url: https://github.com/awslabs/aidlc-workflows
    title: awslabs/aidlc-workflows README
    kind: primary
    checked: 2026-12-14
  - id: rules-v015
    url: https://github.com/awslabs/aidlc-workflows/blob/v0.1.5/aidlc-rules/aws-aidlc-rules/core-workflow.md
    title: core-workflow.md (v0.1.5, rules 版)
    kind: primary
    checked: 2026-12-14
  - id: glossary
    url: https://github.com/awslabs/aidlc-workflows/blob/main/docs/guide/glossary.md
    title: AI-DLC Glossary (v2)
    kind: primary
    checked: 2026-12-14
  - id: phases
    url: https://github.com/awslabs/aidlc-workflows/blob/main/docs/guide/04-phases-and-stages.md
    title: Phases and Stages (v2)
    kind: primary
    checked: 2026-12-14
  - id: artifacts
    url: https://github.com/awslabs/aidlc-workflows/blob/main/docs/guide/14-artifacts-reference.md
    title: Artifacts Reference (v2)
    kind: primary
    checked: 2026-12-14
  - id: releases
    url: https://github.com/awslabs/aidlc-workflows/releases
    title: aidlc-workflows releases
    kind: primary
    checked: 2026-12-14
driving:
  initiation:
    value: mixed
    src: [paper]
    note: 人間が Intent を出し、その後は AI が会話を主導して質問する (論文は "reverse the conversation direction" と書く)
  decision:
    value: human
    src: [paper, phases]
    note: 論文では "Humans serve as approvers"。v2 では reviewer agent の判定も参考扱いで、決めるのは人間
  gates:
    - phase: requirements
      approver: human
      what: Inception の各ステージ (要件、ユーザーストーリー、Unit 分割) の承認
      src: [rules-v015, phases]
    - phase: design
      approver: human
      what: Construction の設計ステージ (functional / NFR / infrastructure design) の承認
      src: [rules-v015, phases]
    - phase: implementation
      approver: human
      what: v2 では Unit ごとの verified Unit checkpoint と、検証コマンドの承認
      src: [phases, glossary]
    - phase: operations
      approver: human
      what: Operations で AI が提案した runbook 操作の実行承認
      src: [paper]
  gatesNote: v2 で "Continue automatically" を選ぶと通常のチェックポイントは省略されるが、計画承認と失敗時は人間に戻る
artifacts:
  value: [requirements, design, plan, tasks, code, tests, decision-log]
  src: [rules-v015, artifacts]
  note: v0.1 は aidlc-docs/ 配下、v2 は aidlc/spaces/<space>/intents/<日付>-<label>/ 配下に残す。audit.md (v2 は audit/) に人間の応答を原文で記録する
lifecycle:
  value: [requirements, design, implementation, testing, review, deploy, operations]
  src: [paper, phases]
  note: v0.1 系の実装では Operations は placeholder だった。v2 で deploy・observability・incident response のステージが入った
teamScale:
  value: [solo, team, enterprise]
  src: [paper, repo]
  note: 論文は同じ部屋に集まるチームを想定。ツールは既定で 1 人で動き、enterprise scope と workshop mode で複数チームに広がる
autonomy:
  value: 3
  src: [rules-v015, phases]
  note: 既定ではステージごとに承認が入る。Construction を自動継続にすると 4 相当。AIDLC_UNATTENDED=1 もあるが例外扱い
verification:
  value: [human-review, phase-gates, ai-review, tests, ci]
  src: [glossary, phases]
  note: reviewer agent 2 体の READY / NOT-READY、Sensors (linter・型チェック)、SHA-256 で固定した検証コマンド、監査ログ
origin:
  proposers: [Raja SP]
  org: AWS
  firstSeen:
    value: 2025-07
    src: [paper, blog-intro]
    note: 論文 PDF の作成日は 2025-07-24、紹介ブログは 2025-07-31
maturity:
  value: growing
  src: [releases]
  note: 2026 年に 24 回の安定版リリース。12 月はほぼ毎日 preview が出ている。方法論の定義はベンダーの 8 ページの文書 1 本で、査読はない
novelty:
  verdict: mixed
  newElements:
    - AI が質問し、人間が答えて承認するという会話の向きの反転
    - 作業の大きさに応じてステージの深さを変える adaptive workflow
    - 承認・監査ゲートを複数のエージェント実行環境で強制するツール群
  rebundledFrom:
    - "Scrum (論文自身が Sprint を Bolt と言い換えたと書いている)"
    - DDD のサブドメインと戦術パターン
    - mob programming / Event Storming 型のワークショップ
    - Amazon の Working Backwards (PRFAQ)
    - ADR とステージゲート型の承認
  src: [paper]
radar:
  ring: assess
  rationale: 承認ゲートと監査の作り込みは他の手法より厚い。ただし v0.1 から v2 で構造が丸ごと変わり、今も preview がほぼ毎日出ている。効果を裏付けるのも AWS 自身の記述だけで、第三者の評価はまだない。仕組みを理解しておく段階。
  history:
    - date: 2026-12-14
      ring: assess
      movement: new
      note: 初回掲載
relations:
  - type: competes
    target: spec-driven-development
    note: どちらも「AI に書かせる前に要件と設計を文書で固め、人間が承認する」型。AI-DLC は運用まで含め、儀式とゲートを持つ
  - type: competes
    target: bmad-method
    note: どちらもフェーズと役割を定義した重めのプロセス
  - type: complements
    target: context-engineering
    note: v0.1 は core-workflow.md を CLAUDE.md などのルールファイルとして読み込ませる形で配布された
    src: [repo]
roots:
  - target: scrum
    how: Bolt は Sprint、Unit of Work は Epic にあたると論文自身が対応づけている
    named: true
    src: [paper]
  - target: domain-driven-design
    how: Unit をサブドメインに見立て、Construction の Domain Design で集約やエンティティを使う
    named: true
    src: [paper]
  - target: mob-programming
    how: Mob Elaboration / Mob Construction として、1 つの部屋と 1 つの画面でチーム全員が AI の提案を詰める
    named: true
    src: [paper]
  - target: working-backwards
    how: Inception の成果物に PRFAQ が入っている
    named: true
    src: [paper]
  - target: architecture-decision-records
    how: Logical Design で ADR を作る
    named: true
    src: [paper]
  - target: human-in-the-loop
    how: 全ステージの最後に人間の明示的な承認を待つ
    named: true
    src: [blog-intro, rules-v015]
tryIt:
  install:
    - label: CLI をインストール (macOS / Linux)
      cmd: curl -fsSL https://github.com/awslabs/aidlc-workflows/releases/latest/download/install.sh | sh
      src: [repo]
    - label: プロジェクトで Claude Code 用に設定して診断
      cmd: aidlc config --harness claude && aidlc doctor
      src: [repo]
  minimal:
    - 小さな既存リポジトリで上の 2 コマンドを実行する
    - "Claude Code を起動し `/aidlc Build a REST API for inventory management` のように Intent を 1 行で渡す"
    - AI からの質問に答え、各ステージの終わりで承認するか差し戻す
    - 生成された intents/ 配下の成果物と audit ログを読み、どこで人間が判断したかを確かめる
repos: [awslabs/aidlc-workflows]
events:
  - date: 2025-07-24
    label: AI-DLC Method Definition 論文 (PDF 作成日)
    src: [paper]
  - date: 2025-07-31
    label: AWS DevOps Blog で AI-DLC を紹介
    src: [blog-intro]
  - date: 2025-11-13
    label: awslabs/aidlc-workflows リポジトリ作成
    src: [repo]
  - date: 2025-11-29
    label: ワークフローを OSS として公開と発表
    src: [blog-oss]
  - date: 2026-01-22
    label: GitHub Release v0.1.0 (ルールファイル版)
    src: [releases]
  - date: 2026-06-19
    label: GitHub Release v1.0.0
    src: [releases]
  - date: 2026-12-09
    label: v2.12.0 (5 フェーズ・33 ステージ・14 エージェント)
    src: [releases, glossary]
updated: 2026-12-14
---

## 一言でいうと

AWS の Raja SP らがまとめた、要件から運用までのライフサイクル定義。従来は人間が AI に指示していたが、AI-DLC では **AI が計画を出して質問し、人間は答えて承認する側に回る**。ステージの終わりごとに人間の承認を待つ。

用語は次の 3 つ。

| 用語 | 意味 | 既存の対応物 |
| --- | --- | --- |
| Intent | 出発点になる目的の記述 | — |
| Unit of Work | Intent を分解した単位 | Epic / サブドメイン |
| Bolt | 数時間〜数日の反復 | Sprint |

## 何が新しいのか／何が束ね直しか

**束ね直し**の部分は論文自身が認めている。Bolt は Sprint の、Unit は Epic の言い換えだと論文に書いてある。それ以外も既存の実践の組み合わせになっている。

- Mob Elaboration / Mob Construction: mob programming
- Domain Design: DDD の戦術パターン
- Inception の PRFAQ: Amazon の Working Backwards
- フェーズ間の承認: ステージゲート

**新しい**のは次の 3 点。

- 会話の向きを反転させたこと。AI が分解案と質問を出し、人間は答えて承認する
- 作業の規模に応じてステージを省略・深掘りする adaptive workflow
- 承認と監査をルールの文章だけで終わらせず、ツールで強制していること。v2 には人間の在席確認、reviewer agent、検証コマンドの固定がある

注意: 2025 年の論文・ブログ・v0.1 系 (3 フェーズ、`aidlc-docs/`) と、2026 年後半の v2 系 (5 フェーズ 33 ステージ、`aidlc/spaces/`) は別物に近い。v2 では "mob" も人間の儀式ではなくなり、`mode: mob` という互いの出力を見ない複数エージェントの並列生成を指す。第三者の解説の多くは前者を説明している。

## 向いている場面・向いていない場面

**向いている**

- 監査証跡が求められ、誰がいつ何を承認したかを残したいチーム
- 要件から運用まで同じ枠で回したい、ある程度大きい新規開発
- AWS / Kiro を使っている組織

**向いていない**

- 数行の修正や探索的なプロトタイプ。ステージを省略する経路はあるが、それでも重い
- 承認者が常に張り付いていられない体制
- バージョン間の大きな変更に追従できない場合

## 試し方

1. 上の install コマンドで `aidlc` CLI を入れる
2. 対象リポジトリで `aidlc config --harness claude` を実行する
3. Claude Code で `/aidlc <やりたいこと>` と入力する
4. 質問に答え、ステージごとに承認する

旧 v0.1.5 のルールファイル版は、`core-workflow.md` を `CLAUDE.md` としてコピーするだけで試せる。手順は v0.1.5 の README にある。

## 一次情報

- [AI-DLC Method Definition (PDF)](https://prod.d13rzhkk8cj2z0.amplifyapp.com/aidlc.pdf)
- [AWS DevOps Blog: AI-Driven Development Life Cycle](https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle/)
- [AWS DevOps Blog: Open-Sourcing Adaptive Workflows for AI-DLC](https://aws.amazon.com/blogs/devops/open-sourcing-adaptive-workflows-for-ai-driven-development-life-cycle-ai-dlc/)
- [awslabs/aidlc-workflows](https://github.com/awslabs/aidlc-workflows)
- [Glossary (v2)](https://github.com/awslabs/aidlc-workflows/blob/main/docs/guide/glossary.md)
