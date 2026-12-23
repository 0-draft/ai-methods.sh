---
name: BMAD Method
aka:
  - BMad
  - Breakthrough Method for Agile AI-Driven Development
summary: アナリスト・PM・アーキテクト・開発者などの役割を AI のペルソナに割り当て、アジャイルのチームのように企画から実装までを進めるフレームワーク。
driving:
  initiation:
    note: 人間が目的を出し、v7 では bmad エージェント (Chief of Staff) が次の手順を提案する
  decision:
    note: '"A build always stops at built; only you, or a script or agent session you explicitly direct, mark a story done."'
  gates:
    - what: PRD・エピックのストーリー分割の承認 (承認後にストーリーファイルが書かれる)
    - what: v6 では実装着手前の readiness ゲート (PASS / CONCERNS / FAIL)
    - what: ビルドは built で止まり、done にするのは人間か、人間が明示的に指示したスクリプト・エージェントのセッション
    - what: 組織で使う場合の 5 つの正式なサインオフ
artifacts:
  note: v4 は docs/prd.md・docs/architecture.md をシャーディングして epics/・stories/ に分割していた。v7 は「チケットが仕様」で、_bmad-output/ に Program → Initiative → Epic → Story のツリーを持つ
lifecycle:
  note: 企画とビジネスケースから振り返りまでを扱う。デプロイは必要なストーリーの中で扱うだけで、運用のツールは含まない
teamScale:
  note: README は "solo builders and real teams"。複数チームの Program 単位まで定義している
autonomy:
  note: 既定は 3。Amelia の auto モードや BMad Loop (エピック単位の無人ビルド) を使うと 4 相当になるが、ビルドは done の手前で止まる
verification:
  note: コードレビューの skill (low・medium・high の 3 段階、既定は medium)、QA / TEA モジュールのゲート、複数ペルソナに議論させる party mode
origin:
  proposers:
    - Brian Madison
  org: BMad Code, LLC
  firstSeen:
    note: 公開リポジトリの最初のコミット。V1〜V3 がそれより前にどこで公開されていたかは未確認
maturity:
  note: 約 14 か月で v6・v7 と 2 度の全面改訂を経ている。README はアップグレード前に _bmad/ のバックアップを求めている
novelty:
  newElements:
    - LLM にアジャイルチームの役割を演じさせるペルソナ構成
    - 前のフェーズの文脈をストーリーファイルに集約して実装エージェントへ渡す (v4 の呼び名は Context-Engineered Development)
    - 複数ペルソナを同時に議論させる party mode
  rebundledFrom:
    - Scrum の役割とイベント (PO、SM、エピック、ストーリー、振り返り)
    - Amazon の Working Backwards (PRFAQ)
    - ADR
    - リスクベーステスト、Definition of Done
radar:
  rationale: 企画からテストまでを最も広く扱う手法で、チームでの使い方まで定義している。一方で約 14 か月に 2 回の全面書き換えがあり、移行の負担が大きい。Thoughtworks も生成文書が過剰になる例として挙げている。内容を理解したうえで、取り入れる部分を選ぶことが望ましい。
  history:
    - note: 初回掲載
relations:
  - note: どちらも実装前に要件と設計の文書を作り、AI への入力にする
  - note: フェーズ・役割・承認を定義した重量級のプロセスである
  - note: v4 は開発段階を "Context-Engineered Development" と呼んでいた
roots:
  - how: v4 は PO・Scrum Master・エピック・ストーリーを AI のペルソナと作業に割り当てた。v7 は SM を外したが、エピック・ストーリー・振り返りは残る
  - how: 名前そのものが Agile AI-Driven Development
  - how: 企画段階の成果物に PRFAQ がある
  - how: v6 のアーキテクチャ文書は ADR を含む
tryIt:
  install:
    - label: 対話式インストール (Node 22+、uv、Git が必要)
    - label: Claude Code 向けに非対話でインストール
  minimal:
    - インストール後、エージェントに `bmad setup` を依頼する
    - "`bmad` エージェントに作成したいものを伝え、提案される次の手順 (Clarify → Plan → Build and verify) に沿って進める"
    - 小さな変更では fast lane (/bmad-agent-dev) を使い、標準のフローとの差を確認する
    - _bmad-output/ に残るチケットツリーとストーリーファイルを読む
events:
  - label: BMAD-METHOD リポジトリの最初のコミット
  - label: npm に bmad-method を初公開
  - label: 6.0.0-alpha.0
  - label: v6 初の安定版 6.0.1
  - label: v7.0.0 (Agent Skills を基盤に再構築)
  - label: Thoughtworks Radar Vol.35 が documentation sprawl の例に挙げる
  - label: v7.3.0 (bmad-build を開発者エージェントに統合、レビューの深さを段階化)
adoption:
  - what: "BMAD の作者が Extend に勤めており、BMAD を枠組みにした AI SDLC への転換を率いている。手作業でコードを書かない 2 週間のスプリントも行った。話し手が手法の作者である点に注意。"
    outcome: "定性的な評価のみ (「has spread across the organization」)。"
  - what: "小さなソフトウェア会社が、固定価格の仕様作成工程で BMAD を使い、顧客案件のブリーフと PRD を作っている。"
    outcome: "匿名化したある顧客の例で「Nine contradictions had become decision points for the client before day one of development」。"
  - what: "BMAD は「one of several tools driving SDD inside Nearform」だとしている。案件や規模は書かれていない。"
  - what: "IT サービス企業が、BMAD を自社の開発チームの土台にしていると書いている。自社サービスの宣伝ページである。"
    outcome: "自社製品が「went from concept to production in 90 days」と主張するが、裏付けは示していない。"
---

## 概要

Brian Madison が始めたフレームワークで、アジャイルチームの役割をそれぞれ AI のペルソナとして用意し、企画から実装までをそのチームに進めさせる。v7 のペルソナは次のとおり。

| 呼び名 | 役割 |
| --- | --- |
| bmad | Chief of Staff (全体の取りまとめ) |
| Mary | アナリスト |
| John | PM |
| Sofia | PO |
| Sally | UX |
| Winston | アーキテクト |
| Amelia | 開発者 |

人間は各段階の成果物を承認する。ビルドは built で止まり、ストーリーを done にするのは人間か、人間が明示的に指示したスクリプトやセッションである。

## 新しい点と既存の実践の再構成

骨格は Scrum の役割とイベントである。成果物も、エピックとストーリー、PRD と PRFAQ、ADR を含むアーキテクチャ文書、振り返りなど、既存のものである。

新しいのは、役割ごとに LLM のペルソナを分け、PM と開発者を別人格として振る舞わせる点である。文脈の受け渡しの設計も新しく、前の段階で決めたことをストーリーファイルに集約して実装エージェントに渡す。

版によって内容が大きく異なるため、参照する説明がどの版を対象としているかの確認が必要である。v4 は Web UI で計画を立てて IDE で開発する 2 段構成で、v6 は 4 フェーズだった。v7 は Clarify / Plan / Build and verify / Learn and adjust の 4 つの「活動」に再編され、順番に進むものではないと明記されている。v7 では Scrum Master と QA がコアのペルソナから外れ、テストは任意の TEA モジュールに移った。v7.3 では `bmad-build` と `bmad-build-auto` が非推奨となり、開発者エージェントの Amelia (`/bmad-agent-dev`) に置き換わった。

## 向いている場面・向いていない場面

調査、PRD、UX といった企画段階から AI とともに検討を進めたい新規プロダクトに向く。役割分担の考え方をチームで共有したいときにも使える。

既存の大きなコードベースへの小さな修正には負担が大きい。v7 には fast lane があるが、基本は重量級のフローを前提としている。メジャーバージョンごとの全面改訂に対応できないチームや、文書の増加を避けたい場合にも向かない。

## 試し方

1. `npx bmad-method` (対話式) か、`npx bmad-method install -m method -t claude-code -y` でインストールする
2. エージェントに `bmad setup` を依頼する
3. `bmad` エージェントに作成したいものを伝える

旧 v6 を使う場合は `npx bmad-method@6 install` を実行する。
