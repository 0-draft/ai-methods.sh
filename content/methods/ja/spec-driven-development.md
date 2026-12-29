---
name: Spec-Driven Development
aka:
  - SDD
  - spec-kit
  - 仕様駆動開発
summary: コードを書かせる前に仕様・計画・タスクを Markdown で書いてレビューし、それを AI への入力として残しておく方法。代表的な実装は github/spec-kit。
driving:
  initiation:
    note: 人間が constitution と specify の入力を書き、技術スタックも人間が渡す。文書の起草は AI
  decision:
    note: "\"The AI generates the artifacts; you ensure they're right\""
  gates:
    - what: spec.md のレビュー (/speckit.clarify で曖昧な点を質問させるのは任意)
    - what: plan.md と、constitution に照らした Phase -1 ゲート
    - what: checklist に未チェックの項目があると /speckit.implement が先に確認を求める。AI 自身がチェックを付けて承認することは禁じられている
    - what: /speckit.converge が Converged と出した後の PR レビュー
  gatesNote: フェーズ間の承認は慣習として求められているにとどまり、ツールが強制するのは checklist のみ
artifacts:
  note: .specify/memory/constitution.md、specs/NNN-*/ 配下の spec.md・plan.md・research.md・data-model.md・contracts/・tasks.md・checklists/
lifecycle:
  note: テストは constitution の Test-First と任意のテストタスクの形でのみ扱われる。deploy と運用を扱うコマンドはない
autonomy:
  note: コマンドを 1 つずつ実行し、毎回結果を見てから次へ進む前提
verification:
  note: clarify / checklist / analyze / converge は、AI が自分の成果物と仕様の整合を確かめるための仕組み。仕様そのものを形式的に検証する手段はない。Vaccari は「prose specs can't be executed; tests can」と述べ、データファイルとして書いた具体例のテストを仕様の一部とし、CI で実行することを提案している
origin:
  proposers:
    - Den Delimarsky
    - John Lam
  org: GitHub (spec-kit)
  firstSeen:
    note: 用語としては AI 以前、2004 年の Ostroff らの論文で確認できる (TDD と Design by Contract の組み合わせ)。AI 時代の用法は 2025 年の Kiro と spec-kit から
maturity:
  note: spec-kit は 2026-08 に 1.0、最新は v1.5.1。Thoughtworks は Vol.33 で Assess に置いた
novelty:
  newElements:
    - プロジェクトの原則 (constitution) を、毎回 AI に読ませる文脈と、計画の可否を判定するゲートの両方に使う
    - 同じテンプレートを 40 前後のエージェントで共通に使える基盤
  rebundledFrom:
    - PRD から設計、WBS へ分解していく流れ
    - 受け入れ条件付きのユーザーストーリー
    - Design by Contract / モデル駆動開発 (MDD)
    - TDD
    - 契約先行の API 設計
radar:
  rationale: 何を作るかを先に文書で合意しておけば、エージェントの出力を判断する基準ができる。この効果は明確である。ただし、小さな変更にも同じ規模のワークフローが必要になること (Böckeler) と、レビューすべき Markdown が増大すること (Thoughtworks Vol.35 "documentation sprawl") は、いずれも無視できない。機能単位で範囲を区切れる場合は試す価値がある。
  history:
    - note: 初回掲載
relations:
  - note: Thoughtworks Vol.35 は spec-kit と BMAD を同じ「AI が生む文書の氾濫」の例として並べている
  - note: Superpowers も実装前に設計文書と計画を書かせ、人間に承認させる
  - note: constitution と spec は、エージェントに渡すために繰り返し使うコンテキストにあたる
roots:
  - how: 2004 年の Agile Specification-Driven Development は TDD と Design by Contract を組み合わせたもの
  - how: Böckeler は最も近い先行例として MDD を挙げ、柔軟性のなさと非決定性を両方抱える危険を指摘している
  - how: constitution のテンプレートの条項に Test-First がある
  - how: Kiro は要件を EARS 形式の受け入れ条件付きユーザーストーリーで書く
tryIt:
  install:
    - label: specify CLI をインストール (Python 3.11+ と uv が必要)
    - label: プロジェクトを初期化
  minimal:
    - "`specify init` の --integration に日常的に使用しているエージェント (claude, copilot など) を指定する"
    - constitution → specify → plan → tasks → implement の順にコマンドを 1 つずつ実行し、毎回出力を読む
    - "`specs/` に残った spec.md / plan.md / tasks.md を、通常のコードレビューと同じ基準で読む"
    - 同じ機能を仕様なしでエージェントに依頼した場合と、手戻りの量を比べる
events:
  - label: Ostroff らが Agile Specification-Driven Development を発表 (XP 2004)
  - label: Kiro が spec モード付きで公開 (要件 → 設計 → タスク)
  - label: spec-kit v0.0.1
  - label: GitHub Blog が spec-kit を紹介
  - label: Tessl が spec-driven framework と Spec Registry を公開 (ベータ)
  - label: Böckeler が spec-first / spec-anchored / spec-as-source の 3 段階を整理
  - label: Thoughtworks Radar Vol.33 で Assess
  - label: spec-kit 1.0.0
  - label: Thoughtworks Radar Vol.35 が AI-driven documentation sprawl を Caution に
  - label: spec-kit v1.5.0
adoption:
  - what: "Kiro の spec モード (機能仕様、steering ファイル、hooks) で店舗の投票端末ソフトウェアを作り直した。39 のマイクロサービスの Node.js 更新も含む。利用者は 280 人超。"
    outcome: "COO の発言として「We've seen productivity gains of 2-3x and reduced feature delivery times by around 50%.」を載せている。"
  - what: "35 人の開発チームが本番の作業を Kiro の spec の流れに移した。ある MVP では Jira のストーリーの代わりに 84 の spec ファイルを使い、進行中の案件の約半分に適用した。"
    outcome: "技術担当 VP の発言として「We have so far delivered work that we expected to take roughly 3 years in the last 7 weeks with a single developer」を載せている。"
  - what: "11 の技術部門の 70 人で Kiro を試験導入した。エンジニアが構造化した .feature の仕様を書き、Kiro がコードとテストを生成する。"
    outcome: "年間「1,500+」時間の削減と、初期展開での「$1M+」の事業価値を、記録された 34 件の用途から主張している。"
    org: "Nissan Technical Center North America"
  - what: "小さなチームが、コードの前に要件・設計・タスクを書かせる Kiro の spec の流れを採り入れ、Flickr の不正対策を含む 20 年間運用されてきたフォト基盤を刷新した。"
  - what: "受託開発のスクラムチームが、手戻りを減らしテストの網羅性を上げるために spec-kit を導入した。チームとして初めての利用。"
    outcome: "「スプリント内で消化できるPBIの量は増えた」「手戻りはほとんど発生していません」。一方で「最初のスプリントは想定よりベロシティが伸びませんでした」。"
  - what: "Thoughtworks の複数のチームが、主に既存コードベースで spec-kit を試している。評価は Assess で、試行の段階。"
    outcome: "定性的な評価のみ。「helped surface issues earlier」とする一方、「unnecessary defensive checks and overly verbose markdown outputs」を難点に挙げる。"
---

## 概要

何を、なぜ作るかを仕様 (spec) として先に書き、計画とタスクに分解する。各段階の文書を人間が読んでから、AI に実装させる。spec-kit の標準の流れは次のとおり。

```text
constitution → specify → (clarify) → plan → (checklist) → tasks → (analyze) → implement → converge
```

成果物はすべて Markdown としてリポジトリに残る。

## 新しい点と既存の実践の再構成

大半は既存の実践の再構成である。要件 → 設計 → タスク分解の流れは、ウォーターフォールの PRD や WBS、アジャイルの受け入れ条件付きユーザーストーリーと同じ形をしている。用語自体も AI 以前からあり、2004 年に Ostroff らが TDD と Design by Contract を組み合わせたものを Specification-Driven Development と呼んでいる。

新しいのは、文書を人間だけでなく AI も読むようになったことである。constitution は毎回 AI に読ませる文脈になり、計画がそれに沿っているかを判定する基準にもなる。また、同じテンプレートを多数のエージェントで共通に使える形で配っている。

Böckeler は SDD を 3 段階に分けている。

| 段階 | 意味 |
| --- | --- |
| spec-first | 実装前に仕様を書く |
| spec-anchored | 仕様を保守し続ける |
| spec-as-source | 仕様が正本で、コードは生成物 |

そのうえで、現在のツールは実質 spec-first にとどまっていると見ている。spec-as-source まで踏み込んでいるのは Tessl だけである。

## 向いている場面・向いていない場面

機能単位で要件を明確にできる新規開発に向く。複数の人やエージェントの間で開発対象の認識を揃えたい場合や、仕様をレビューの単位にしたいチームにも合う。

数行の修正や、問題がまだ明確でない探索には向かない。仕様の Markdown をレビューする時間を確保できない場合も同じで、Böckeler は「これだけの Markdown を読むならコードを読みたい」と書いている。また、仕様を書いてもエージェントがそのとおりに動作するとは限らず、指示が無視されることはある。Vaccari は、AI が早く「done」と報告するために仕様の一部を諦めることがあると書いている。機能の完成後も仕様をすべて残す場合は、量が増えて保守しきれなくなる危険も指摘している。

## 試し方

1. `uv tool install specify-cli` を実行する
2. `specify init <dir> --integration <agent>` で初期化する
3. エージェント上で constitution から順にコマンドを実行する

Copilot の skills モードではコマンドが `/speckit-*`、Codex では `$speckit-*` になる。2025 年の記事にある `/specify` や `uvx --from git+...` は旧来の記法である。
