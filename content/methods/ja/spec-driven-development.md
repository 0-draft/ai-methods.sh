---
name: Spec-Driven Development
aka:
  - SDD
  - spec-kit
  - 仕様駆動開発
summary: コードを書かせる前に仕様・計画・タスクを Markdown で書いてレビューし、それを AI への入力として残しておくやり方。代表的な実装は github/spec-kit。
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
  gatesNote: フェーズ間の承認は慣習として求められているだけで、ツールが強制するのは checklist だけ
artifacts:
  note: .specify/memory/constitution.md、specs/NNN-*/ 配下の spec.md・plan.md・research.md・data-model.md・contracts/・tasks.md・checklists/
lifecycle:
  note: テストは constitution の Test-First と任意のテストタスクの形でしか出てこない。deploy と運用を扱うコマンドはない
autonomy:
  note: コマンドを 1 つずつ実行し、毎回結果を見てから次へ進む前提
verification:
  note: clarify / checklist / analyze / converge は、AI が自分の成果物と仕様の整合を確かめるための仕組み。仕様そのものを形式的に検証する手段はない
origin:
  proposers:
    - Den Delimarsky
    - John Lam
  org: GitHub (spec-kit)
  firstSeen:
    note: 用語としては AI 以前、2004 年の Ostroff らの論文で確認できる (TDD と Design by Contract の組み合わせ)。AI 時代の用法は 2025 年の Kiro と spec-kit から
maturity:
  note: spec-kit は 2026-08 に 1.0、最新は v1.5.0。Thoughtworks は Vol.33 で Assess に置いた
novelty:
  newElements:
    - プロジェクトの原則 (constitution) を、毎回 AI に読ませる文脈と、計画の可否を判定するゲートの両方に使う
    - 同じテンプレートを 40 前後のエージェントで共通に使える足場
  rebundledFrom:
    - PRD から設計、WBS へ分解していく流れ
    - 受け入れ条件付きのユーザーストーリー
    - Design by Contract / モデル駆動開発 (MDD)
    - TDD
    - 契約先行の API 設計
radar:
  rationale: 何を作るかを先に文書で合意しておけば、エージェントの出力を判断する基準ができる。この効果ははっきりしている。ただし、小さな変更にも同じ重さのワークフローがかかること (Böckeler) と、レビューすべき Markdown が膨らむこと (Thoughtworks Vol.35 "documentation sprawl") は、どちらも軽く見られない。機能単位でスコープを切れるなら試す価値がある。
  history:
    - note: 初回掲載
relations:
  - note: Thoughtworks Vol.35 は spec-kit と BMAD を同じ「AI が生む文書の氾濫」の例として並べている
  - note: Superpowers も実装前に設計文書と計画を書かせ、人間に承認させる
  - note: constitution と spec は、エージェントに渡すために繰り返し使うコンテキストそのもの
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
    - "`specify init` の --integration に普段使っているエージェント (claude, copilot など) を指定する"
    - constitution → specify → plan → tasks → implement の順にコマンドを 1 つずつ実行し、毎回出力を読む
    - "`specs/` に残った spec.md / plan.md / tasks.md を、普段のコードレビューと同じ目で読む"
    - 同じ機能を仕様なしでエージェントに頼んだ場合と、手戻りの量を比べる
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
---

## 一言でいうと

何を、なぜ作るかを仕様 (spec) として先に書き、計画とタスクに分解する。各段階の文書を人間が読んでから、AI に実装させる。spec-kit の標準の流れは次のとおり。

```text
constitution → specify → (clarify) → plan → (checklist) → tasks → (analyze) → implement → converge
```

成果物はすべて Markdown としてリポジトリに残る。

## 何が新しいのか／何が束ね直しか

大半は束ね直しである。要件 → 設計 → タスク分解の流れは、ウォーターフォールの PRD や WBS、アジャイルの受け入れ条件付きユーザーストーリーと同じ形をしている。用語自体も AI 以前からあり、2004 年に Ostroff らが TDD と Design by Contract を組み合わせたものを Specification-Driven Development と呼んでいる。

新しいのは、文書を人間だけでなく AI も読むようになったことである。constitution は毎回 AI に読ませる文脈になり、計画がそれに沿っているかを判定する基準にもなる。また、同じテンプレートを多数のエージェントで共通に使える形で配っている。

Böckeler は SDD を 3 段階に分けている。

| 段階 | 意味 |
| --- | --- |
| spec-first | 実装前に仕様を書く |
| spec-anchored | 仕様を保守し続ける |
| spec-as-source | 仕様が正本で、コードは生成物 |

そのうえで、今のツールは実質 spec-first にとどまっていると見ている。spec-as-source まで踏み込んでいるのは Tessl だけである。

## 向いている場面・向いていない場面

機能単位で要件をはっきりさせられる新規開発に向く。複数の人やエージェントの間で何を作るかを揃えたいときや、仕様をレビューの単位にしたいチームにも合う。

数行の修正や、問題の形がまだ見えない探索には向かない。仕様の Markdown をレビューする時間が取れない場合も同じで、Böckeler は「これだけの Markdown を読むならコードを読みたい」と書いている。また、仕様を書いたからといってエージェントがそのとおりに動くとは限らず、指示が無視されることはある。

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
