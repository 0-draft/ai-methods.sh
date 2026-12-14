---
name: Superpowers
aka: [obra/superpowers]
kind: toolkit
summary: コーディングエージェントに「設計 → 計画 → TDD での実装 → レビュー」の手順を skill として強制するプラグイン。人間は設計・計画・マージで承認する。
sources:
  - id: repo
    url: https://github.com/obra/superpowers
    title: obra/superpowers README
    kind: primary
    checked: 2026-12-14
  - id: skills
    url: https://github.com/obra/superpowers/tree/main/skills
    title: superpowers skills/ ディレクトリ
    kind: primary
    checked: 2026-12-14
  - id: brainstorming
    url: https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md
    title: brainstorming SKILL.md
    kind: primary
    checked: 2026-12-14
  - id: writing-plans
    url: https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md
    title: writing-plans SKILL.md
    kind: primary
    checked: 2026-12-14
  - id: blog
    url: https://blog.fsck.com/2025/10/09/superpowers/
    title: "Superpowers: How I'm using coding agents in October 2025 (Jesse Vincent)"
    kind: primary
    checked: 2026-12-14
  - id: v710
    url: https://github.com/obra/superpowers/releases/tag/v7.1.0
    title: Superpowers v7.1.0 release notes
    kind: primary
    checked: 2026-12-14
  - id: marketplace
    url: https://github.com/anthropics/claude-plugins-official/commits/main/.claude-plugin/marketplace.json
    title: anthropics/claude-plugins-official marketplace.json の履歴
    kind: primary
    checked: 2026-12-14
driving:
  initiation:
    value: mixed
    src: [repo, blog]
    note: 人間が目的を出すと、skill が自動で起動して以降の手順を AI が進める
  decision:
    value: human
    src: [brainstorming, writing-plans]
    note: '"Nothing gets built until your human partner approves the design."'
  gates:
    - phase: design
      approver: human
      what: brainstorming の最後に設計文書を承認する
      src: [brainstorming]
    - phase: implementation
      approver: human
      what: 計画を承認し、実行方式 (subagent-driven か executing-plans か) を選ぶ
      src: [writing-plans]
    - phase: review
      approver: ai
      what: タスクごとに subagent が仕様適合とコード品質をレビューし、重大な指摘があれば先へ進めない
      src: [repo]
    - phase: review
      approver: human
      what: finishing-a-development-branch でマージ / PR / 保留を選ぶ
      src: [repo]
  gatesNote: v7.1.0 から、小さな修正では設計文書と計画を省略し、チャット上で変更を直接承認できる
artifacts:
  value: [design, plan, code, tests]
  src: [brainstorming, writing-plans]
  note: docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md と docs/superpowers/plans/YYYY-MM-DD-<feature>.md。作業は git worktree の別ブランチで行う
lifecycle:
  value: [requirements, design, implementation, testing, review]
  src: [repo]
  note: デプロイと運用を扱う skill はない
teamScale:
  value: [solo]
  src: [repo]
  note: 1 人の開発者が 1 つ以上のエージェントを使う前提。複数人の調整は扱っていない
autonomy:
  value: 4
  src: [repo]
  note: README は計画からそれずに "autonomously for a couple hours at a time" 動けると書く。人間のゲートの間は AI が進める
verification:
  value: [tests, ai-review, human-review, phase-gates]
  src: [repo, skills]
  note: RED-GREEN-REFACTOR を強制し、テストより先に書いたコードは削除させる。worktree 作成時にテストが通る状態を確認し、完了前にも検証する
origin:
  proposers: [Jesse Vincent]
  org: Prime Radiant
  firstSeen:
    value: 2025-10-09
    src: [blog]
    note: Claude Code のプラグイン機能が公開されたのと同じ日に、ブログ記事とリポジトリが出た
maturity:
  value: established
  src: [repo, marketplace, v710]
  note: 2026-01-15 に Anthropic 公式のプラグインマーケットプレイスに収録。README は 16 のエージェント実行環境を挙げる
novelty:
  verdict: mixed
  newElements:
    - 手順を skill として自動で起動させ、従うことを必須にする (「skill があるなら必ず使う」)
    - タスクごとに新しい subagent を立て、終わるたびにレビューを挟む
    - skill そのものを、エージェントに負荷をかけたシナリオでテストする
  rebundledFrom:
    - TDD (Kent Beck)
    - 設計文書と実装計画
    - feature branch / git worktree
    - コードレビュー
    - 根本原因を追う体系的なデバッグ
    - YAGNI / DRY
  src: [repo, blog]
radar:
  ring: trial
  rationale: 検証 (TDD、タスクごとのレビュー、完了前の確認) を手順に組み込んでいて、エージェントの「できました」をそのまま信じない設計になっている。導入は 1 コマンドで済み、外すのも簡単。チームでの運用と、デプロイ以降は対象外。
  history:
    - date: 2026-12-14
      ring: trial
      movement: new
      note: 初回掲載
relations:
  - type: competes
    target: spec-driven-development
    note: どちらも実装前に設計文書と計画を書かせ、人間に承認させる
  - type: complements
    target: context-engineering
    note: 必要になった skill だけを読み込ませる、という文脈の段階的な開示の実例
roots:
  - target: test-driven-development
    how: test-driven-development skill が RED-GREEN-REFACTOR を強制する
    named: true
    src: [repo, skills]
  - target: human-in-the-loop
    how: 設計・計画・ブランチの仕上げの 3 か所で人間が承認する
    named: true
    src: [brainstorming, writing-plans]
tryIt:
  install:
    - label: Claude Code (公式マーケットプレイス)
      cmd: /plugin install superpowers@claude-plugins-official
      src: [repo]
    - label: Gemini CLI
      cmd: gemini extensions install https://github.com/obra/superpowers
      src: [repo]
  minimal:
    - Claude Code で上の /plugin install を実行し、セッションを開き直す
    - 小さな機能を頼み、brainstorming からの質問に答えて設計文書を承認する
    - 計画を承認し、subagent-driven-development でタスクが 1 つずつレビューされる様子を見る
    - docs/superpowers/ に残った設計と計画を読む
repos: [obra/superpowers]
events:
  - date: 2025-10-09
    label: Jesse Vincent がブログとリポジトリで公開
    src: [blog]
  - date: 2026-01-15
    label: Anthropic 公式プラグインマーケットプレイスに収録
    src: [marketplace]
  - date: 2026-12-12
    label: v7.1.0 (小さな変更は設計と計画を省略できるように)
    src: [v710]
updated: 2026-12-14
---

## 一言でいうと

Jesse Vincent が作った、コーディングエージェント用の skill 集。セッション開始時に「該当する skill があれば必ず使う」と読み込ませ、毎回の作業を次の順で進めさせる。

1. brainstorming
2. writing-plans
3. using-git-worktrees
4. subagent-driven-development
5. test-driven-development
6. requesting-code-review
7. finishing-a-development-branch

## 何が新しいのか／何が束ね直しか

個々の手順は既存の実践。TDD、設計文書、実装計画、feature branch、コードレビュー、体系的なデバッグはどれも昔からある。

新しいのは、それを人間の規律ではなく**エージェントが自動で守る手順**にしたこと。

- skill が自動で起動し、従うことが必須になっている
- タスクごとに新しい subagent を立て、終わるたびにレビューする
- テストより先に書いたコードを削除させる
- skill 自体を、エージェントに負荷をかけたシナリオでテストしている

作者は、エージェントを従わせるために説得の原理を使ったと書いている。

## 向いている場面・向いていない場面

**向いている**

- 1 人でエージェントに数時間単位の作業を任せたい開発者
- テストを書く文化があるコードベース
- エージェントの「完了しました」を鵜呑みにして痛い目を見たことがある人

**向いていない**

- 複数人での承認フローや監査が必要な組織。手順は 1 人用
- テストが書きにくい領域 (UI の細かな調整、探索的なデータ分析)
- デプロイや運用まで手順に含めたい場合

## 試し方

Claude Code なら `/plugin install superpowers@claude-plugins-official` で入る。Codex、Cursor、Gemini CLI、Copilot CLI など、ほかの実行環境のコマンドは README にある。導入後に小さな機能を頼み、設計と計画の承認を一周すると流れが掴める。

## 一次情報

- [obra/superpowers](https://github.com/obra/superpowers)
- [skills/](https://github.com/obra/superpowers/tree/main/skills)
- [Jesse Vincent: Superpowers (2025-10-09)](https://blog.fsck.com/2025/10/09/superpowers/)
- [v7.1.0 release](https://github.com/obra/superpowers/releases/tag/v7.1.0)
