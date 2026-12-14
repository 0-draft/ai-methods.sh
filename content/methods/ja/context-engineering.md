---
name: Context Engineering
aka:
  - コンテキストエンジニアリング
summary: LLM に渡すもの全体 (指示ファイル、取得する情報、ツール、履歴の圧縮) を、毎回の推論に必要な最小限になるよう設計すること。
driving:
  initiation:
    note: 作業を起こすものではなく、人間がエージェントへの入力を整える実践
  decision:
    note: 指示ファイルは人間が書き、PR でレビューする。実行時に何を取りに行くかはエージェントが決める (just-in-time retrieval)
  gatesNote: 独自の承認ゲートは持たない。指示ファイルの変更が通常のコードレビューを通るだけ
artifacts:
  note: CLAUDE.md / AGENTS.md、パス単位のルール、skills、メモリノート、ツール定義、MCP の設定
lifecycle:
  note: どのフェーズにも横断的にかかる。固有のライフサイクルは持たない
teamScale:
  note: Claude Code はプロジェクト・ユーザー・組織の 3 つのスコープでメモリを持てる
autonomy:
  note: 手法ではなく入力の設計なので、自律性の段階は当てはまらない。2〜4 の運用が安定するかどうかを左右する
verification:
  note: ほとんど非公式。Thoughtworks は、指示を決定的な hook やチェックに置き換えることと、新しいモデルが出るたびに再テストすることを勧めている
origin:
  proposers:
    - Tobi Lütke
    - Andrej Karpathy
  firstSeen:
    note: 用語が広まったのはこの投稿から。HumanLayer の 12-factor agents ("Own your context window") はそれ以前からあるが、この用語を使い始めた日付は未確認
maturity:
  note: Thoughtworks は 2025-11 (Vol.33) に Assess、2026-04 (Vol.34) に Adopt とした
novelty:
  newElements:
    - 複数ターンのエージェントループ全体のトークン予算を設計対象にする (圧縮、サブエージェントでの隔離、段階的な開示)
    - リポジトリにコミットするエージェント向け指示ファイルを共通の約束事にする (AGENTS.md)
  rebundledFrom:
    - プロンプトエンジニアリング
    - RAG
    - few-shot
    - 要約とメモリ
    - HumanLayer の 12-factor agents ("Own your context window")
radar:
  rationale: エージェントを使う以上、どの手法を選んでも関わってくる。Thoughtworks も 2026-04 に Adopt とした。ただし指示ファイルは膨らみやすく、Vol.34・35 は agent instruction bloat に注意を促している。指示は薄く保ち、必要な分だけ段階的に渡すのがよい。
  history:
    - note: 初回掲載
roots:
  - how: Lütke と Karpathy はどちらも prompt engineering に代わる言葉として提案した
  - how: Karpathy は文脈に入れる要素として RAG を挙げている
tryIt:
  install:
    - label: Claude Code で CLAUDE.md を生成
  minimal:
    - リポジトリで Claude Code を起動して /init を実行する
    - 生成された CLAUDE.md を読み、ビルド・テストのコマンドとリポジトリ固有の約束事以外を削る (200 行未満が目安)
    - 細かい規約はパス単位のルールや別ファイルに分け、必要なときだけ読ませる
    - 同じタスクを指示ファイルの有無で比べる
events:
  - label: Tobi Lütke が prompt engineering より context engineering という言葉を推す
  - label: LangChain "The Rise of Context Engineering"
  - label: Karpathy が同意し、定義を補う
  - label: LangChain が Write / Select / Compress / Isolate の 4 つに整理
  - label: AGENTS.md が公開される
  - label: Anthropic "Effective context engineering for AI agents"
  - label: Thoughtworks Radar Vol.33 で Assess
  - label: AGENTS.md が Linux Foundation の Agentic AI Foundation に移る
  - label: Thoughtworks Radar Vol.34 で Adopt
---

## 一言でいうと

エージェントに何を、いつ、どれだけ見せるかを設計することである。Karpathy の言葉では "the delicate art and science of filling the context window with just the right information for the next step"。具体的には、指示ファイル (CLAUDE.md、AGENTS.md)、必要なときだけ読み込むルールや skill、実行時の検索、長い履歴の圧縮、サブエージェントへの切り出しが含まれる。

## 何が新しいのか／何が束ね直しか

部品はプロンプトエンジニアリング、RAG、few-shot、要約、メモリと既存のもので、Karpathy 自身もこれらを挙げている。

変わったのは設計の対象である。1 回のプロンプトを工夫するのでなく、何十ターンも続くエージェントのループ全体でトークンの予算をどう使うかを考える。Anthropic はその手段として、圧縮、構造化ノート、サブエージェント、必要時の検索を挙げている。もう 1 つは、エージェント向けの指示ファイルをリポジトリに置くことが共通の約束事になった点である。AGENTS.md は 2025-12 に Linux Foundation 傘下の Agentic AI Foundation の管理に移った。

## 向いている場面・向いていない場面

エージェントを日常的に使うなら、どの場面でも関わってくる。同じリポジトリで複数の人やエージェントが作業する場合は特に必要になる。

注意したいのは指示ファイルの肥大化である。何でも書き足していくと、性能がかえって落ちる。Thoughtworks は agent instruction bloat を Caution に置いている。必ず守らせたい規則は、文章で頼むより hook や CI のチェックで強制したほうが確実である。

## 試し方

Claude Code なら `/init` で CLAUDE.md の叩き台ができる。AGENTS.md を使うエージェント (Codex、Cursor、Copilot coding agent など) と共用するなら、AGENTS.md を正本にして CLAUDE.md から `@AGENTS.md` で読み込む構成もある。

## 一次情報

- [Anthropic: Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- [LangChain: Context Engineering for Agents](https://www.langchain.com/blog/context-engineering-for-agents)
- [Tobi Lütke の投稿](https://x.com/tobi/status/1935533422589399127)
- [Karpathy の投稿](https://x.com/karpathy/status/1937902205765607626)
- [Claude Code docs: memory](https://code.claude.com/docs/en/memory)
- [AGENTS.md](https://agents.md/)
