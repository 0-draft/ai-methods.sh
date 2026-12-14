---
name: Superpowers
aka:
  - obra/superpowers
summary: コーディングエージェントに「設計 → 計画 → TDD での実装 → レビュー」の手順を skill として強制するプラグイン。人間は設計・計画・マージで承認する。
driving:
  initiation:
    note: 人間が目的を出すと、skill が自動で起動して以降の手順を AI が進める
  decision:
    note: '"Nothing gets built until your human partner approves the design."'
  gates:
    - what: brainstorming の最後に設計文書を承認する
    - what: 計画を承認し、実行方式 (subagent-driven か executing-plans か) を選ぶ
    - what: タスクごとに subagent が仕様適合とコード品質をレビューし、重大な指摘があれば先へ進めない
    - what: finishing-a-development-branch でマージ / PR / 保留を選ぶ
  gatesNote: v7.1.0 から、小さな修正では設計文書と計画を省略し、チャット上で変更を直接承認できる
artifacts:
  note: docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md と docs/superpowers/plans/YYYY-MM-DD-<feature>.md。作業は git worktree の別ブランチで行う
lifecycle:
  note: デプロイと運用を扱う skill はない
teamScale:
  note: 1 人の開発者が 1 つ以上のエージェントを使う前提。複数人の調整は扱っていない
autonomy:
  note: README は計画からそれずに "autonomously for a couple hours at a time" 動けると書く。人間のゲートの間は AI が進める
verification:
  note: RED-GREEN-REFACTOR を強制し、テストより先に書いたコードは削除させる。worktree 作成時にテストが通る状態を確認し、完了前にも検証する
origin:
  proposers:
    - Jesse Vincent
  org: Prime Radiant
  firstSeen:
    note: Claude Code のプラグイン機能が公開されたのと同じ日に、ブログ記事とリポジトリが出た
maturity:
  note: 2026-01-15 に Anthropic 公式のプラグインマーケットプレイスに収録。README は 16 のエージェント実行環境を挙げる
novelty:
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
radar:
  rationale: 検証 (TDD、タスクごとのレビュー、完了前の確認) を手順に組み込んでいて、エージェントの「できました」をそのまま信じない設計になっている。導入は 1 コマンドで済み、外すのも簡単である。チームでの運用とデプロイ以降は扱っていない。
  history:
    - note: 初回掲載
relations:
  - note: どちらも実装前に設計文書と計画を書かせ、人間に承認させる
  - note: 必要になった skill だけを読み込ませる、という文脈の段階的な開示の実例
roots:
  - how: test-driven-development skill が RED-GREEN-REFACTOR を強制する
  - how: 設計・計画・ブランチの仕上げの 3 か所で人間が承認する
tryIt:
  install:
    - label: Claude Code (公式マーケットプレイス)
    - label: Gemini CLI
  minimal:
    - Claude Code で上の /plugin install を実行し、セッションを開き直す
    - 小さな機能を頼み、brainstorming からの質問に答えて設計文書を承認する
    - 計画を承認し、subagent-driven-development でタスクが 1 つずつレビューされる様子を見る
    - docs/superpowers/ に残った設計と計画を読む
events:
  - label: Jesse Vincent がブログとリポジトリで公開
  - label: Anthropic 公式プラグインマーケットプレイスに収録
  - label: v7.1.0 (小さな変更は設計と計画を省略できるように)
---

## 一言でいうと

Jesse Vincent が作った、コーディングエージェント用の skill 集である。セッションの開始時に「該当する skill があれば必ず使う」という指示を読み込ませ、作業を毎回次の順で進めさせる。

1. brainstorming
2. writing-plans
3. using-git-worktrees
4. subagent-driven-development
5. test-driven-development
6. requesting-code-review
7. finishing-a-development-branch

## 何が新しいのか／何が束ね直しか

個々の手順は TDD、設計文書、実装計画、feature branch、コードレビュー、体系的なデバッグと、どれも昔からある。

Superpowers は、これらを人間が規律として守るものから、エージェントが自動で従う手順に移した。skill は自動で起動し、従うことが必須になっている。タスクごとに新しい subagent を立て、終わるたびにレビューを挟む。テストより先に書いたコードは削除させる。skill 自体も、エージェントに負荷をかけたシナリオでテストしている。

作者は、エージェントを従わせるために説得の原理を使ったと書いている。

## 向いている場面・向いていない場面

1 人でエージェントに数時間単位の作業を任せたい開発者に向く。テストを書く習慣のあるコードベースとも相性がよい。エージェントの「完了しました」を鵜呑みにして痛い目を見たことがある人にも合う。

複数人での承認フローや監査が必要な組織には向かない。手順は 1 人で使う前提になっている。UI の細かな調整や探索的なデータ分析のようにテストを書きにくい領域や、デプロイや運用まで手順に含めたい場合にも合わない。

## 試し方

Claude Code なら `/plugin install superpowers@claude-plugins-official` で入る。Codex、Cursor、Gemini CLI、Copilot CLI など、ほかの実行環境のコマンドは README にある。導入後に小さな機能を頼み、設計と計画の承認を一周すると流れが掴める。

## 一次情報

- [obra/superpowers](https://github.com/obra/superpowers)
- [skills/](https://github.com/obra/superpowers/tree/main/skills)
- [Jesse Vincent: Superpowers (2025-10-09)](https://blog.fsck.com/2025/10/09/superpowers/)
- [v7.1.0 release](https://github.com/obra/superpowers/releases/tag/v7.1.0)
