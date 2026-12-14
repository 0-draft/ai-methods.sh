---
name: Vibe Coding
aka: [バイブコーディング]
kind: practice
summary: 生成されたコードを読まずに全部受け入れ、動いているかどうかだけを見て AI と会話しながら作るやり方。Karpathy が 2025 年 2 月に名付けた。
sources:
  - id: karpathy
    url: https://x.com/karpathy/status/1886192184808149383
    title: Andrej Karpathy の X 投稿 (2025-02-02)
    kind: primary
    checked: 2026-12-14
  - id: karpathy-2026
    url: https://x.com/karpathy/status/2019137879310836075
    title: Andrej Karpathy の X 投稿 (2026-02-04, agentic engineering)
    kind: primary
    checked: 2026-12-14
  - id: willison
    url: https://simonwillison.net/2025/Mar/19/vibe-coding/
    title: "Simon Willison: Not all AI-assisted programming is vibe coding (but vibe coding rocks)"
    kind: secondary
    checked: 2026-12-14
  - id: wikipedia
    url: https://en.wikipedia.org/wiki/Vibe_coding
    title: "Wikipedia: Vibe coding"
    kind: secondary
    checked: 2026-12-14
  - id: collins
    url: https://www.rte.ie/entertainment/2025/1106/1542331-collins-word-of-the-year-for-2025-revealed/
    title: "RTÉ: Collins word of the year for 2025 revealed"
    kind: secondary
    checked: 2026-12-14
  - id: tw-vol32
    url: https://www.thoughtworks.com/content/dam/thoughtworks/documents/radar/2025/04/tr_technology_radar_vol_32_en.pdf
    title: "Thoughtworks Technology Radar Vol.32 (2025-04): Complacency with AI-generated code"
    kind: secondary
    checked: 2026-12-14
  - id: cc-setup
    url: https://code.claude.com/docs/en/setup
    title: Claude Code docs — Set up Claude Code
    kind: primary
    checked: 2026-12-14
  - id: aidd-manifesto
    url: https://www.ai-driven-development.org/
    title: The Manifesto for AI-Driven Development
    kind: primary
    checked: 2026-12-14
driving:
  initiation:
    value: human
    src: [karpathy]
    note: 人間がやりたいことを口頭や文章で投げる
  decision:
    value: ai
    src: [karpathy, willison]
    note: コードの採否は AI 任せ ("I 'Accept All' always, I don't read the diffs anymore")。人間が判断するのは動いて見えるかどうかだけ
  gates: []
  gatesNote: 定義上、承認ゲートはない
artifacts:
  value: [code]
  src: [karpathy]
  note: 残るのは動いているコードとアプリだけ。仕様・計画・テストは求めない
lifecycle:
  value: [implementation]
  src: [karpathy]
  note: 動かして目で確かめる程度の非公式なテストはある
teamScale:
  value: [solo]
  src: [karpathy, willison]
autonomy:
  value: 3
  src: [karpathy]
  note: 一往復ごとに人間がいるが、出力のレビューはしない
verification:
  value: unknown
  src: []
  note: 定義上、検証の仕組みを持たない ("I just see stuff, say stuff, run stuff")
origin:
  proposers: [Andrej Karpathy]
  firstSeen:
    value: 2025-02-02
    src: [karpathy]
maturity:
  value: established
  src: [collins, wikipedia]
  note: 用語としては定着し、Collins の 2025 年の Word of the Year になった。一方で意味は「AI を使った開発全般」へと広がって曖昧になっている
novelty:
  verdict: new
  newElements:
    - コードを読むことを明示的にやめ、実行時の挙動だけで LLM の出力を信じる態度
  rebundledFrom:
    - エンドユーザープログラミング / ローコード
    - XP の spike (使い捨ての試作)
    - REPL での試行錯誤
  src: [karpathy, willison]
radar:
  ring: hold
  rationale: 本番に入るコードには勧めない。使い捨ての試作や学習には有効だが、それは推奨というより用途の限定。Karpathy 自身が 2026 年に、仕事ではより監督の効いた agentic engineering と呼ぶべきだと書いている。Thoughtworks も Vol.32 から一貫して本番コードでの使用に警告している。
  history:
    - date: 2026-12-14
      ring: hold
      movement: new
      note: 初回掲載
relations:
  - type: competes
    target: aidd
    note: ai-driven-development.org の AIDD マニフェストは、AIDD を vibe coding の対極に置いて定義している
    src: [aidd-manifesto]
  - type: competes
    target: spec-driven-development
    note: 先に仕様を書いてレビューする SDD は、読まずに受け入れる vibe coding の反対側にある
roots:
  - target: extreme-programming
    how: XP の spike と同じく、捨てる前提の試作に向いている
    named: false
    src: [willison]
tryIt:
  install:
    - label: Claude Code (エージェント型のエディタなら何でもよい。Karpathy は Cursor を使っていた)
      cmd: curl -fsSL https://claude.ai/install.sh | bash
      src: [cc-setup]
  minimal:
    - 本番と無関係な空のディレクトリで、作りたい小さなアプリを日本語で頼む
    - 差分は読まずに全部受け入れ、エラーはそのまま貼り付けて直させる
    - 秘密情報を置かず、API の課金に上限を付けておく
    - 最後にコードを読み、自分が説明できる部分がどれだけあるか確かめる
repos: []
events:
  - date: 2025-02-02
    label: Karpathy が "vibe coding" と名付ける
    src: [karpathy]
  - date: 2025-03-19
    label: Willison が「AI 支援の開発がすべて vibe coding ではない」と区別を提唱
    src: [willison]
  - date: 2025-04
    label: Thoughtworks Radar Vol.32 が AI 生成コードへの油断を Hold に
    src: [tw-vol32]
  - date: 2025-11-06
    label: Collins の Word of the Year 2025 に選ばれる
    src: [collins]
  - date: 2026-02-04
    label: Karpathy が仕事向けの呼び名として agentic engineering を提案
    src: [karpathy-2026]
updated: 2026-12-14
---

## 一言でいうと

Karpathy の元の投稿の言葉では、"forget that the code even exists"。差分は読まずに "Accept All" し、エラーは何も言わずにそのまま貼り、動けばよしとする。本人は "throwaway weekend projects" 向けだと書いていた。

## 何が新しいのか／何が束ね直しか

**新しい**のは態度の部分。それまでの AI 支援の開発は「人間がコードを読んで責任を持つ」ことが前提だったが、vibe coding はそれを捨てた。

ただ、言葉が広まるにつれて意味が広がった。2025 年 3 月の時点で Willison は「AI を使った開発全般を vibe coding と呼ぶのは誤用だ」と指摘している。2026 年 2 月には Karpathy 自身が、監督を効かせた仕事向けのやり方を agentic engineering と呼び分けた。

この知識ベースでは**元の定義** (コードを読まない) で扱う。

## 向いている場面・向いていない場面

**向いている**

- 使い捨ての試作、デモ、学習
- 非エンジニアが自分用の小さな道具を作るとき

**向いていない**

- 他人が使う、または本番に入るコード
- 秘密情報や課金が絡む環境
- セキュリティが関わるもの (公開アプリが個人情報を漏らした事例が報じられている)

## 試し方

エージェント型のエディタなら何でもよい。Karpathy は Cursor の Composer に音声入力で話しかけていた。上の minimal の手順で 1 時間ほど作ってみて、最後にコードを読むと、何が起きていたかがよく分かる。

## 一次情報

- [Karpathy の投稿 (2025-02-02)](https://x.com/karpathy/status/1886192184808149383)
- [Karpathy の投稿 (2026-02-04)](https://x.com/karpathy/status/2019137879310836075)
- [Simon Willison: Not all AI-assisted programming is vibe coding](https://simonwillison.net/2025/Mar/19/vibe-coding/)
