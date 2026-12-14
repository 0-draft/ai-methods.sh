---
name: Agentic SDLC
aka:
  - Agentic DevOps
  - A-SDLC
  - agentic software development life cycle
summary: 計画・実装・テスト・レビュー・リリース・運用の各段階をエージェントが担い、人間は意図を示して結果を監督する、という開発ライフサイクルの総称。
driving:
  initiation:
    note: 人間が issue を作ってアサインする場合と、スケジュールやイベントでエージェントが起動する場合がある
  decision:
    note: PR のレビューとマージ、ブランチ保護で人間が決める。Thoughtworks は、予測しやすい領域では in-the-loop から on-the-loop への移行を論じている
  gates:
    - what: エージェントが作った PR のレビューとマージ
    - what: SRE エージェントの是正操作を GitHub の issue として記録し、確認する
artifacts:
  note: issue、PR、セッションログと監査ログ、指示ファイル。この概念に固有の成果物はない
lifecycle:
  note: 定義上は全段階を扱う。ただし実際のツールで示されているのは実装・テスト・レビュー・運用が中心で、要件と設計は薄い
teamScale:
  note: 組織の運営モデルとして語られることが多い。ツール自体は 1 人でも使える
autonomy:
  note: 非同期で PR を丸ごと作らせ、マージで人間が判断する。3〜4 の幅
verification:
  note: エージェント自身が CI・テスト・linter を回し、人間が PR をレビューする。ブランチ保護と監査ログ
origin:
  proposers: []
  org: 特定の提唱元なし (Microsoft / GitHub の Agentic DevOps が最も早い一次情報の 1 つ)
  firstSeen:
    note: 「agentic SDLC」という言葉の初出は確認できていない。近い一次情報としては 2025-05-19 の Agentic DevOps がある
maturity:
  note: ツール (Copilot coding agent、Claude Code の GitHub Actions など) は GA 済み。概念は標準化されておらず、ベンダーごとに指す範囲が違う
novelty:
  newElements:
    - CI のサンドボックスで動くエージェントに、タスクを丸ごと非同期で委任する
    - 人間の主な仕事が、コードを書くことから意図の記述とレビューに移る
  rebundledFrom:
    - DevOps と CI/CD
    - PR を軸にしたレビューの流れ
    - SRE
relations:
  - note: Infracost の用語集は、AWS AI-DLC を agentic SDLC を実践する名前付きの方法の 1 つに挙げている
  - note: 実装からブランチの仕上げまでをエージェントに進めさせる、具体的な道具立ての 1 つ
roots:
  - how: Microsoft は Agentic DevOps を "the next evolution of DevOps" と呼んでいる
  - how: Thoughtworks は human-in-the-loop から human-on-the-loop への移行を論じている
tryIt:
  install:
    - label: Claude Code を GitHub Actions に組み込む (Claude Code の中で実行)
  minimal:
    - 練習用のリポジトリで issue を 1 つ書く (受け入れ条件を具体的に)
    - Copilot をアサインするか、Claude の GitHub App を入れて issue に @claude とコメントする
    - エージェントが作った PR を、人間が書いた PR と同じ基準でレビューする
    - どこで人間の判断が必要だったかを書き出す
events:
  - label: Microsoft / GitHub が Agentic DevOps を発表。Copilot coding agent をパブリックプレビューで公開
  - label: Copilot coding agent が GA
  - label: Thoughtworks が agentic SDLC への備えについて記事を公開
  - label: arXiv に traditional SDLC と Agentic SDLC を比較する論文
---

## 一言でいうと

開発ライフサイクルの各段階をエージェントが受け持ち、人間は意図を書いて結果を監督する、という開発の姿をまとめて呼ぶ言葉である。決まった手順や役割、成果物があるわけではない。

## 何が新しいのか／何が束ね直しか

中身の大半は DevOps、CI/CD、PR レビュー、SRE で、その担い手がエージェントに替わったものである。Microsoft 自身も "the next evolution of DevOps" と呼んでいる。

新しい点は、CI のサンドボックスで動くエージェントに issue を丸ごと渡し、PR になって返ってくるのを待つという非同期の任せ方にある。それに合わせて、人間の仕事は意図を書くこととレビューが中心になる。

AI-DLC はフェーズ、儀式、リポジトリを備えた具体的な手順である。Agentic SDLC のほうはライフサイクルの形を指す言葉で、手順は含まない。

## 向いている場面・向いていない場面

総称なので、場面で選ぶものではない。実際に取り入れるときは、どの段階をエージェントに任せるか、マージ権限とブランチ保護をどう設計するか、監査ログをどう残すかを決めることになる。

ベンダーの記事は生産性の数字を出していることが多いが、独立した検証は少ない。

## 試し方

GitHub なら、issue に Copilot をアサインすると PR が返ってくる (cloud agent の有効化が必要)。Claude Code なら `/install-github-app` で GitHub App とワークフローを入れ、issue や PR に `@claude` とコメントする。

## 一次情報

- [Microsoft Azure Blog: Agentic DevOps](https://azure.microsoft.com/en-us/blog/agentic-devops-evolving-software-development-with-github-copilot-and-microsoft-azure/)
- [GitHub Docs: Copilot cloud agent](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github)
- [Claude Code docs: GitHub Actions](https://code.claude.com/docs/en/github-actions)
- [Thoughtworks: agentic software development life cycle](https://www.thoughtworks.com/insights/articles/preparing-your-team-for-agentic-software-development-life-cycle)
