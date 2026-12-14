---
name: Context Engineering
aka: [コンテキストエンジニアリング]
kind: practice
summary: LLM に渡すもの全体 (指示ファイル、取得する情報、ツール、履歴の圧縮) を、毎回の推論に必要な最小限になるよう設計すること。
sources:
  - id: tobi
    url: https://x.com/tobi/status/1935533422589399127
    title: Tobi Lütke の X 投稿 (2025-06-19)
    kind: primary
    checked: 2026-12-14
  - id: karpathy
    url: https://x.com/karpathy/status/1937902205765607626
    title: Andrej Karpathy の X 投稿 (2025-06-25)
    kind: primary
    checked: 2026-12-14
  - id: willison
    url: https://simonwillison.net/2025/jun/27/context-engineering/
    title: "Simon Willison: Context engineering (2025-06-27)"
    kind: secondary
    checked: 2026-12-14
  - id: langchain-rise
    url: https://www.langchain.com/blog/the-rise-of-context-engineering
    title: "LangChain: The Rise of Context Engineering (2025-06-23)"
    kind: primary
    checked: 2026-12-14
  - id: langchain-agents
    url: https://www.langchain.com/blog/context-engineering-for-agents
    title: "LangChain: Context Engineering for Agents (2025-07-02)"
    kind: primary
    checked: 2026-12-14
  - id: anthropic
    url: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
    title: "Anthropic: Effective context engineering for AI agents (2025-09-29)"
    kind: primary
    checked: 2026-12-14
  - id: cc-memory
    url: https://code.claude.com/docs/en/memory
    title: Claude Code docs — memory (CLAUDE.md, /init)
    kind: primary
    checked: 2026-12-14
  - id: agentsmd
    url: https://agents.md/
    title: AGENTS.md
    kind: primary
    checked: 2026-12-14
  - id: aaif
    url: https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation
    title: Linux Foundation announces the formation of the Agentic AI Foundation (2025-12-09)
    kind: primary
    checked: 2026-12-14
  - id: tw-ce
    url: https://www.thoughtworks.com/radar/techniques/context-engineering
    title: "Thoughtworks Technology Radar: Context engineering"
    kind: secondary
    checked: 2026-12-14
  - id: tw-vol34
    url: https://www.thoughtworks.com/content/dam/thoughtworks/documents/radar/2026/04/tr_technology_radar_vol_34_en.pdf
    title: Thoughtworks Technology Radar Vol.34 (2026-04)
    kind: secondary
    checked: 2026-12-14
  - id: tw-vol35
    url: https://www.thoughtworks.com/content/dam/thoughtworks/documents/radar/2026/11/tr_technology_radar_vol_35_en.pdf
    title: Thoughtworks Technology Radar Vol.35 (2026-11)
    kind: secondary
    checked: 2026-12-14
  - id: twelve-factor
    url: https://github.com/humanlayer/12-factor-agents
    title: "HumanLayer: 12-factor agents (Factor 3: Own your context window)"
    kind: primary
    checked: 2026-12-14
driving:
  initiation:
    value: human
    src: [cc-memory]
    note: 作業を起こすものではなく、人間がエージェントへの入力を整える実践
  decision:
    value: human
    src: [cc-memory, anthropic]
    note: 指示ファイルは人間が書き、PR でレビューする。実行時に何を取りに行くかはエージェントが決める (just-in-time retrieval)
  gates: []
  gatesNote: 独自の承認ゲートは持たない。指示ファイルの変更が通常のコードレビューを通るだけ
artifacts:
  value: [context]
  src: [cc-memory, agentsmd]
  note: CLAUDE.md / AGENTS.md、パス単位のルール、skills、メモリノート、ツール定義、MCP の設定
lifecycle:
  value: [implementation, review]
  src: [anthropic]
  note: どのフェーズにも横断的にかかる。固有のライフサイクルは持たない
teamScale:
  value: [solo, team, enterprise]
  src: [cc-memory]
  note: Claude Code はプロジェクト・ユーザー・組織の 3 つのスコープでメモリを持てる
autonomy:
  value: unknown
  src: []
  note: 手法ではなく入力の設計なので、自律性の段階は当てはまらない。2〜4 の運用が安定するかどうかを左右する
verification:
  value: [human-review]
  src: [tw-vol35]
  note: ほとんど非公式。Thoughtworks は、指示を決定的な hook やチェックに置き換えることと、新しいモデルが出るたびに再テストすることを勧めている
origin:
  proposers: [Tobi Lütke, Andrej Karpathy]
  firstSeen:
    value: 2025-06-19
    src: [tobi]
    note: 用語が広まったのはこの投稿から。HumanLayer の 12-factor agents ("Own your context window") はそれ以前からあるが、この用語を使い始めた日付は未確認
maturity:
  value: established
  src: [tw-vol34]
  note: Thoughtworks は 2025-11 (Vol.33) に Assess、2026-04 (Vol.34) に Adopt とした
novelty:
  verdict: mixed
  newElements:
    - 複数ターンのエージェントループ全体のトークン予算を設計対象にする (圧縮、サブエージェントでの隔離、段階的な開示)
    - リポジトリにコミットするエージェント向け指示ファイルを共通の約束事にする (AGENTS.md)
  rebundledFrom:
    - プロンプトエンジニアリング
    - RAG
    - few-shot
    - 要約とメモリ
    - HumanLayer の 12-factor agents ("Own your context window")
  src: [karpathy, anthropic, twelve-factor]
radar:
  ring: adopt
  rationale: エージェントを使うならどの手法でも避けて通れない土台。Thoughtworks も 2026-04 に Adopt とした。ただし指示ファイルは膨らみやすく、Vol.34・35 は agent instruction bloat に注意を促している。薄く保って、必要な分だけ段階的に渡すこと。
  history:
    - date: 2026-12-14
      ring: adopt
      movement: new
      note: 初回掲載
relations:
  - type: complements
    target: spec-driven-development
  - type: complements
    target: superpowers
roots:
  - target: prompt-engineering
    how: Lütke と Karpathy はどちらも prompt engineering に代わる言葉として提案した
    named: true
    src: [tobi, karpathy]
  - target: retrieval-augmented-generation
    how: Karpathy は文脈に入れる要素として RAG を挙げている
    named: true
    src: [karpathy]
tryIt:
  install:
    - label: Claude Code で CLAUDE.md を生成
      cmd: /init
      src: [cc-memory]
  minimal:
    - リポジトリで Claude Code を起動して /init を実行する
    - 生成された CLAUDE.md を読み、ビルド・テストのコマンドとリポジトリ固有の約束事以外を削る (200 行未満が目安)
    - 細かい規約はパス単位のルールや別ファイルに分け、必要なときだけ読ませる
    - 同じタスクを指示ファイルの有無で比べる
repos: [humanlayer/12-factor-agents]
events:
  - date: 2025-06-19
    label: Tobi Lütke が prompt engineering より context engineering という言葉を推す
    src: [tobi, willison]
  - date: 2025-06-23
    label: LangChain "The Rise of Context Engineering"
    src: [langchain-rise]
  - date: 2025-06-25
    label: Karpathy が同意し、定義を補う
    src: [karpathy]
  - date: 2025-07-02
    label: LangChain が Write / Select / Compress / Isolate の 4 つに整理
    src: [langchain-agents]
  - date: 2025-08
    label: AGENTS.md が公開される
    src: [agentsmd]
  - date: 2025-09-29
    label: Anthropic "Effective context engineering for AI agents"
    src: [anthropic]
  - date: 2025-11
    label: Thoughtworks Radar Vol.33 で Assess
    src: [tw-ce]
  - date: 2025-12-09
    label: AGENTS.md が Linux Foundation の Agentic AI Foundation に移る
    src: [aaif]
  - date: 2026-04
    label: Thoughtworks Radar Vol.34 で Adopt
    src: [tw-vol34]
updated: 2026-12-14
---

## 一言でいうと

エージェントに「何を、いつ、どれだけ見せるか」の設計。Karpathy の言葉では "the delicate art and science of filling the context window with just the right information for the next step"。具体的には次のものが含まれる。

- 指示ファイル (CLAUDE.md、AGENTS.md)
- 必要なときだけ読み込むルールや skill
- 実行時の検索
- 長い履歴の圧縮
- サブエージェントへの切り出し

## 何が新しいのか／何が束ね直しか

部品は既存のもの。プロンプトエンジニアリング、RAG、few-shot、要約、メモリがそれにあたり、Karpathy 自身がこれらを列挙している。

**新しい**のは次の 2 点。

- 1 回のプロンプトではなく、何十ターンも続くエージェントのループ全体のトークン予算を設計対象にしたこと。Anthropic は圧縮、構造化ノート、サブエージェント、必要時の検索を挙げている
- エージェント向けの指示ファイルを、リポジトリに置く共通の約束事にしたこと

AGENTS.md は 2025-12 に Linux Foundation 傘下の Agentic AI Foundation の管理に移った。

## 向いている場面・向いていない場面

**向いている**

- エージェントを日常的に使うすべての場面
- 同じリポジトリで複数人や複数のエージェントが作業するとき

**注意が要る**

- 指示ファイルに何でも書き足していくと、かえって性能が落ちる。Thoughtworks は agent instruction bloat を Caution に置いている
- 守らせたい規則は、文章で頼むより hook や CI のチェックで決定的に強制したほうが確実

## 試し方

Claude Code なら `/init` で CLAUDE.md の叩き台ができる。AGENTS.md を使うエージェント (Codex、Cursor、Copilot coding agent など) と共用するなら、AGENTS.md を正本にして CLAUDE.md から `@AGENTS.md` で読み込む構成もある。

## 一次情報

- [Anthropic: Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- [LangChain: Context Engineering for Agents](https://www.langchain.com/blog/context-engineering-for-agents)
- [Tobi Lütke の投稿](https://x.com/tobi/status/1935533422589399127)
- [Karpathy の投稿](https://x.com/karpathy/status/1937902205765607626)
- [Claude Code docs: memory](https://code.claude.com/docs/en/memory)
- [AGENTS.md](https://agents.md/)
