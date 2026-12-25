---
name: AI-DLC
aka:
  - AI-Driven Development Life Cycle
  - AI-DLC Workflows
summary: AWS が定義した開発ライフサイクル。AI が計画を提案して質問し、人間が各ステージの終わりで承認する。
driving:
  initiation:
    note: 人間が Intent を出し、その後は AI が会話を主導して質問する (論文は "reverse the conversation direction" と書く)
  decision:
    note: 論文では "Humans serve as approvers"。v2 では reviewer agent の判定も参考扱いで、決めるのは人間
  gates:
    - what: Inception の各ステージ (要件、ユーザーストーリー、Unit 分割) の承認
    - what: Construction の設計ステージ (functional / NFR / infrastructure design) の承認
    - what: v2 では Unit ごとの verified Unit checkpoint と、検証コマンドの承認
    - what: Operations で AI が提案した runbook 操作の実行承認
  gatesNote: v2 で "Continue automatically" を選ぶと通常のチェックポイントは省略されるが、計画承認と失敗時は人間に戻る
artifacts:
  note: v0.1 は aidlc-docs/ 配下、v2 は aidlc/spaces/<space>/intents/<日付>-<label>/ 配下に残す。audit.md (v2 は audit/) に人間の応答を原文で記録する
lifecycle:
  note: v0.1 系の実装では Operations は placeholder だった。v2 で deploy・observability・incident response のステージが入った
teamScale:
  note: 論文は同じ部屋に集まるチームを想定。ツールは既定で 1 人で動き、enterprise scope と workshop mode で複数チームに広がる
autonomy:
  note: 既定ではステージごとに承認が入る。Construction を自動継続にすると 4 相当。AIDLC_UNATTENDED=1 もあるが例外扱い
verification:
  note: reviewer agent 2 体の READY / NOT-READY、Sensors (linter・型チェック)、SHA-256 で固定した検証コマンド、監査ログ
origin:
  proposers:
    - Raja SP
  org: AWS
  firstSeen:
    note: 論文 PDF の作成日は 2025-07-24、紹介ブログは 2025-07-31
maturity:
  note: 2026 年に 24 回の安定版リリース。12 月は preview がほぼ毎日公開されている。方法論の定義はベンダーの 8 ページの文書 1 本で、査読はない
novelty:
  newElements:
    - AI が質問し、人間が答えて承認するという会話の向きの反転
    - 作業の大きさに応じてステージの深さを変える adaptive workflow
    - 承認・監査ゲートを複数のエージェント実行環境で強制するツール群
  rebundledFrom:
    - Scrum (論文自身が Sprint を Bolt と言い換えたと書いている)
    - DDD のサブドメインと戦術パターン
    - mob programming / Event Storming 型のワークショップ
    - Amazon の Working Backwards (PRFAQ)
    - ADR とステージゲート型の承認
radar:
  rationale: 承認ゲートと監査の仕組みは他の手法より充実している。ただし v0.1 から v2 で構造が全面的に変わり、現在も preview がほぼ毎日公開されている。効果の報告は AWS の記事と採用企業自身の投稿 (ConnectiveRx、Benevity) で、どれも数字の測り方を書いていない。現時点では仕組みを理解しておく段階である。
  history:
    - note: 初回掲載
relations:
  - note: どちらも「AI に書かせる前に要件と設計を文書で固め、人間が承認する」型。AI-DLC は運用まで含め、儀式とゲートを持つ
  - note: どちらもフェーズと役割を定義した重量級のプロセス
  - note: v0.1 は core-workflow.md を CLAUDE.md などのルールファイルとして読み込ませる形で配布された
roots:
  - how: Bolt は Sprint、Unit of Work は Epic にあたると論文自身が対応づけている
  - how: Unit をサブドメインに見立て、Construction の Domain Design で集約やエンティティを使う
  - how: Mob Elaboration / Mob Construction として、1 つの部屋と 1 つの画面でチーム全員が AI の提案を具体化する
  - how: Inception の成果物に PRFAQ が入っている
  - how: Logical Design で ADR を作る
  - how: 全ステージの最後に人間の明示的な承認を待つ
tryIt:
  install:
    - label: CLI をインストール (macOS / Linux)
    - label: プロジェクトで Claude Code 用に設定して診断
  minimal:
    - 小さな既存リポジトリで上の 2 コマンドを実行する
    - Claude Code を起動し `/aidlc Build a REST API for inventory management` のように Intent を 1 行で渡す
    - AI からの質問に答え、各ステージの終わりで承認するか差し戻す
    - 生成された intents/ 配下の成果物と audit ログを読み、人間が判断した箇所を確認する
events:
  - label: AI-DLC Method Definition 論文 (PDF 作成日)
  - label: AWS DevOps Blog で AI-DLC を紹介
  - label: awslabs/aidlc-workflows リポジトリ作成
  - label: ワークフローを OSS として公開と発表
  - label: GitHub Release v0.1.0 (ルールファイル版)
  - label: GitHub Release v1.0.0
  - label: v2.12.0 (5 フェーズ・33 ステージ・14 エージェント)
adoption:
  - what: "AWS と段階的に AI-DLC を導入した。小さなチームが Kiro で bolt を実施することから始め、11 チームが参加する 2 日間の全社ハッカソンを開いた。"
    outcome: "「68-87% effort reduction per use case」、約 180 時間の作業が約 24 時間で済んだと報告している。"
  - what: "2025 年 12 月に AI-DLC の検討を始め、2026 年 4 月までに開発組織の半分を移行し、6 月に開発組織全体を移す計画だとしている。"
    outcome: "最も成果の出たチームは従来のスプリントの「roughly six times the normalized velocity」に達したという。ベロシティの測り方は書かれていない。"
  - what: "データサイエンスのチームが、AWS Summit Seoul 2026 の AI-DLC チャレンジの受賞作として、社内のコラボレーションマッチング基盤を AI-DLC で作った。"
    outcome: "要件定義から開発まで約 6 時間で終えた (「약 6시간 만에 완료할 수 있었다」)。チャレンジでの試作で、全社展開ではない。"
    org: "現代海上火災保険"
  - what: "AI アーキテクトのチームが、同じ AWS Summit Seoul のチャレンジで、最大 200 ページの RFP から要件・リスク・WBS・要員計画を作るツールを作った。"
  - what: "4 人が AWS の AI-DLC Unicorn Gym に参加したあと、PdM 7 人とエンジニア 26 人の計 33 人、7 チームで 2 日間の社内 AI-DLC ワークショップを開いた。"
    outcome: "報告されているのは参加者アンケート (5 段階で総合 4.12) だけで、開発の成果は書かれていない。"
    org: "カンリー"
  - what: "Kiro と組み合わせた AI-DLC を社内で試験導入し、部門横断のチームの要件・設計・計画・実装に広げた。"
    outcome: "「Dynata reduced the development phase of features that typically spanned 3–4 sprints to approximately one sprint's worth of time.」"
---

## 概要

AWS の Raja SP らがまとめた、要件から運用までのライフサイクルの定義である。これまでは人間が AI に指示を出していたが、AI-DLC では AI が計画を出して質問し、人間はそれに答えて承認する。各ステージの終わりで人間の承認を待つ。

主な用語は次の 3 つ。

| 用語 | 意味 | 既存の対応物 |
| --- | --- | --- |
| Intent | 出発点になる目的の記述 | なし |
| Unit of Work | Intent を分解した単位 | Epic / サブドメイン |
| Bolt | 数時間〜数日の反復 | Sprint |

## 新しい点と既存の実践の再構成

大半は既存の実践の再構成であり、論文自身もそれを認めている。Bolt は Sprint の、Unit は Epic の言い換えであると論文に記載されている。ほかの要素も由来は明確である。

- Mob Elaboration / Mob Construction: mob programming
- Domain Design: DDD の戦術パターン
- Inception の PRFAQ: Amazon の Working Backwards
- フェーズ間の承認: ステージゲート

新しいと言えるのは 3 点ある。1 つ目は会話の向きで、AI が分解案と質問を出し、人間が答えて承認する。2 つ目は作業の規模に応じてステージを省略または詳細化する adaptive workflow である。3 つ目は、承認と監査をルールの文章による指示にとどめず、ツールで強制していることである。v2 には人間の在席確認、reviewer agent、検証コマンドの固定がある。

版の違いには注意が必要である。2025 年の論文・ブログ・v0.1 系 (3 フェーズ、`aidlc-docs/`) と、2026 年後半の v2 系 (5 フェーズ 33 ステージ、`aidlc/spaces/`) は大きく異なる。v2 の "mob" は人間が集まる儀式を指さず、`mode: mob` として、互いの出力を見ない複数のエージェントに並列で生成させる方式を意味する。第三者の解説の多くは前者を対象としている。

## 向いている場面・向いていない場面

誰がいつ何を承認したかを監査証跡として残したいチームや、要件から運用まで同じ枠組みで進めたい、一定以上の規模の新規開発に向く。AWS や Kiro をすでに使っている組織にも合う。

数行の修正や探索的なプロトタイプには負担が大きい。ステージを省く経路はあるが、それでも手間を要する。承認者が常に対応できない体制にも適さない。版ごとの変更が大きいので、それに追従できない場合は避けることが望ましい。

## 試し方

1. 上の install コマンドで `aidlc` CLI をインストールする
2. 対象リポジトリで `aidlc config --harness claude` を実行する
3. Claude Code で `/aidlc <目的>` と入力する
4. 質問に答え、ステージごとに承認する

2026-12-26 に、Apple Silicon の Mac で v2.12.0 を使い、空のリポジトリで手順 1 と 2 を実行した。

- インストールは 38 秒で完了した。リリース本体とチェックサムをダウンロードする。
- `aidlc config` は 1 秒未満で完了し、`.claude/`、`aidlc/`、`.gitattributes`、`.gitignore` に計 412 ファイルを追加した。同じ設定を共有するため、これらをコミットするよう案内が出る。ブランチで試すとよい。
- `aidlc doctor` の結果は、問題なし、警告 4 件だった。警告の 1 つはフックが未実行というもので、最初のチャットの前であれば想定どおりの表示である。

手順 3 と 4 は実行していない。そのため、最初の Intent にかかる時間は確認できていない。

旧 v0.1.5 のルールファイル版は、`core-workflow.md` を `CLAUDE.md` としてコピーすることで試用できる。手順は v0.1.5 の README にある。
