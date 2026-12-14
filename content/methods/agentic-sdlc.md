---
name: Agentic SDLC
aka: [Agentic DevOps, A-SDLC, agentic software development life cycle]
kind: concept
summary: 計画・実装・テスト・レビュー・リリース・運用の各段階をエージェントが担い、人間は意図を示して結果を監督する、という開発ライフサイクルの総称。
sources:
  - id: azure
    url: https://azure.microsoft.com/en-us/blog/agentic-devops-evolving-software-development-with-github-copilot-and-microsoft-azure/
    title: "Microsoft Azure Blog: Agentic DevOps (2025-05-19)"
    kind: primary
    checked: 2026-12-14
  - id: thoughtworks
    url: https://www.thoughtworks.com/insights/articles/preparing-your-team-for-agentic-software-development-life-cycle
    title: "Thoughtworks: Preparing your team for the agentic software development life cycle (2026-03-02)"
    kind: secondary
    checked: 2026-12-14
  - id: arxiv
    url: https://arxiv.org/abs/2604.26275
    title: "Bhati: traditional SDLC vs Agentic SDLC (arXiv:2604.26275, 2026-04)"
    kind: secondary
    checked: 2026-12-14
  - id: infracost
    url: https://www.infracost.io/resources/glossary/agentic-sdlc
    title: "Infracost glossary: Agentic SDLC"
    kind: secondary
    checked: 2026-12-14
  - id: copilot-agent
    url: https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github
    title: "GitHub Docs: Using Copilot cloud agent on GitHub"
    kind: primary
    checked: 2026-12-14
  - id: copilot-ga
    url: https://github.blog/changelog/2025-09-25-copilot-coding-agent-is-now-generally-available/
    title: "GitHub Changelog: Copilot coding agent is now generally available (2025-09-25)"
    kind: primary
    checked: 2026-12-14
  - id: claude-actions
    url: https://code.claude.com/docs/en/github-actions
    title: Claude Code docs — GitHub Actions
    kind: primary
    checked: 2026-12-14
driving:
  initiation:
    value: mixed
    src: [copilot-agent, claude-actions]
    note: 人間が issue を作ってアサインする場合と、スケジュールやイベントでエージェントが起動する場合がある
  decision:
    value: human
    src: [azure, copilot-agent]
    note: PR のレビューとマージ、ブランチ保護で人間が決める。Thoughtworks は、予測しやすい領域では in-the-loop から on-the-loop への移行を論じている
  gates:
    - phase: review
      approver: human
      what: エージェントが作った PR のレビューとマージ
      src: [copilot-agent]
    - phase: operations
      approver: human
      what: SRE エージェントの是正操作を GitHub の issue として記録し、確認する
      src: [azure]
artifacts:
  value: [code, tests, context]
  src: [copilot-agent, claude-actions]
  note: issue、PR、セッションログと監査ログ、指示ファイル。この概念に固有の成果物はない
lifecycle:
  value: [requirements, design, implementation, testing, review, deploy, operations]
  src: [thoughtworks, azure]
  note: 定義上は全段階を扱う。ただし実際のツールで示されているのは実装・テスト・レビュー・運用が中心で、要件と設計は薄い
teamScale:
  value: [team, enterprise]
  src: [thoughtworks]
  note: 組織の運営モデルとして語られることが多い。ツール自体は 1 人でも使える
autonomy:
  value: 3
  src: [copilot-agent]
  note: 非同期で PR を丸ごと作らせ、マージで人間が判断する。3〜4 の幅
verification:
  value: [ci, tests, human-review]
  src: [copilot-agent, azure]
  note: エージェント自身が CI・テスト・linter を回し、人間が PR をレビューする。ブランチ保護と監査ログ
origin:
  proposers: []
  org: 特定の提唱元なし (Microsoft / GitHub の Agentic DevOps が最も早い一次情報の 1 つ)
  firstSeen:
    value: unknown
    src: []
    note: 「agentic SDLC」という言葉の初出は確認できていない。近い一次情報としては 2025-05-19 の Agentic DevOps がある
maturity:
  value: emerging
  src: [thoughtworks, infracost]
  note: ツール (Copilot coding agent、Claude Code の GitHub Actions など) は GA 済み。概念は標準化されておらず、ベンダーごとに指す範囲が違う
novelty:
  verdict: mixed
  newElements:
    - CI のサンドボックスで動くエージェントに、タスクを丸ごと非同期で委任する
    - 人間の主な仕事が、コードを書くことから意図の記述とレビューに移る
  rebundledFrom:
    - DevOps と CI/CD
    - PR を軸にしたレビューの流れ
    - SRE
  src: [azure, thoughtworks]
radar: null
relations:
  - type: includes
    target: ai-dlc
    note: Infracost の用語集は AWS AI-DLC を agentic SDLC を回す名前の付いたやり方の 1 つとしている
    src: [infracost]
  - type: includes
    target: superpowers
    note: 実装からブランチの仕上げまでをエージェントに進めさせる、具体的な道具立ての 1 つ
roots:
  - target: devops
    how: Microsoft は Agentic DevOps を "the next evolution of DevOps" と呼んでいる
    named: true
    src: [azure]
  - target: human-in-the-loop
    how: Thoughtworks は human-in-the-loop から human-on-the-loop への移行を論じている
    named: true
    src: [thoughtworks]
tryIt:
  install:
    - label: Claude Code を GitHub Actions に組み込む (Claude Code の中で実行)
      cmd: /install-github-app
      src: [claude-actions]
  minimal:
    - 練習用のリポジトリで issue を 1 つ書く (受け入れ条件を具体的に)
    - Copilot をアサインするか、Claude の GitHub App を入れて issue に @claude とコメントする
    - エージェントが作った PR を、人間が書いた PR と同じ基準でレビューする
    - どこで人間の判断が必要だったかを書き出す
repos: []
events:
  - date: 2025-05-19
    label: Microsoft / GitHub が Agentic DevOps を発表。Copilot coding agent をパブリックプレビューで公開
    src: [azure]
  - date: 2025-09-25
    label: Copilot coding agent が GA
    src: [copilot-ga]
  - date: 2026-03-02
    label: Thoughtworks が agentic SDLC への備えについて記事を公開
    src: [thoughtworks]
  - date: 2026-04-29
    label: arXiv に traditional SDLC と Agentic SDLC を比較する論文
    src: [arxiv]
updated: 2026-12-14
---

## 一言でいうと

開発ライフサイクルの各段階をエージェントが担い、人間は意図を書いて結果を監督する側に回る、という**姿の総称**。決まった手順・役割・成果物を持つ手法ではない。

## 何が新しいのか／何が束ね直しか

中身の大半は、DevOps、CI/CD、PR レビュー、SRE の担い手を「エージェント」に置き換えたもの。Microsoft 自身が "the next evolution of DevOps" と呼んでいる。

**新しい**のは次の 2 点。

- CI のサンドボックスで動くエージェントに issue を丸ごと任せ、PR が返ってくるという非同期の委任
- それに伴って、人間の仕事の中心がレビューと意図の記述に移ること

AI-DLC との違い: AI-DLC はフェーズ・儀式・リポジトリを持つ**具体的な手順**。Agentic SDLC はライフサイクルの**形**を指す言葉で、手順は持たない。

## 向いている場面・向いていない場面

総称なので、場面を選ぶ対象ではない。実際に取り入れるときの論点は次の 3 つ。

- どの段階をエージェントに任せるか
- マージ権限とブランチ保護をどう設計するか
- 監査ログをどう残すか

ベンダーの記事は生産性の数字を掲げることが多いが、独立した検証は少ない。

## 試し方

GitHub なら、issue に Copilot をアサインすると PR が返ってくる (cloud agent の有効化が必要)。Claude Code なら `/install-github-app` で GitHub App とワークフローを入れ、issue や PR に `@claude` とコメントする。

## 一次情報

- [Microsoft Azure Blog: Agentic DevOps](https://azure.microsoft.com/en-us/blog/agentic-devops-evolving-software-development-with-github-copilot-and-microsoft-azure/)
- [GitHub Docs: Copilot cloud agent](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github)
- [Claude Code docs: GitHub Actions](https://code.claude.com/docs/en/github-actions)
- [Thoughtworks: agentic software development life cycle](https://www.thoughtworks.com/insights/articles/preparing-your-team-for-agentic-software-development-life-cycle)
