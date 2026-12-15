---
name: Vibe Coding
aka:
  - バイブコーディング
summary: 生成されたコードを読まずに全部受け入れ、動いているかどうかだけを見て AI と会話しながら作るやり方。Karpathy が 2025 年 2 月に名付けた。
driving:
  initiation:
    note: 人間がやりたいことを口頭や文章で投げる
  decision:
    note: コードの採否は AI 任せ ("I 'Accept All' always, I don't read the diffs anymore")。人間が判断するのは動いて見えるかどうかだけ
  gatesNote: 定義上、承認ゲートはない
artifacts:
  note: 残るのは動いているコードとアプリだけ。仕様・計画・テストは求めない
lifecycle:
  note: 動かして目で確かめる程度の非公式なテストはある
autonomy:
  note: 一往復ごとに人間がいるが、出力のレビューはしない
verification:
  note: 定義上、検証の仕組みを持たない ("I just see stuff, say stuff, run stuff")
origin:
  proposers:
    - Andrej Karpathy
maturity:
  note: 用語としては定着し、Collins の 2025 年の Word of the Year になった。一方で意味は「AI を使った開発全般」へと広がって曖昧になっている
novelty:
  newElements:
    - コードを読むことを明示的にやめ、実行時の挙動だけで LLM の出力を信じる態度
  rebundledFrom:
    - エンドユーザープログラミング / ローコード
    - XP の spike (使い捨ての試作)
    - REPL での試行錯誤
radar:
  rationale: 本番に入るコードには勧めない。使い捨ての試作や学習には使えるが、それは推奨というより用途を絞った話である。Karpathy 自身が 2026 年に、仕事ではより監督の効いた agentic engineering と呼ぶべきだと書いている。Thoughtworks も Vol.32 から一貫して本番コードでの使用に警告している。
  history:
    - note: 初回掲載
relations:
  - note: ai-driven-development.org の AIDD マニフェストは、AIDD を vibe coding の対極に置いて定義している
  - note: 先に仕様を書いてレビューする SDD は、読まずに受け入れる vibe coding の反対側にある
roots:
  - how: XP の spike と同じく、捨てる前提の試作に向いている
tryIt:
  install:
    - label: Claude Code (エージェント型のエディタなら何でもよい。Karpathy は Cursor を使っていた)
  minimal:
    - 本番と無関係な空のディレクトリで、作りたい小さなアプリを日本語で頼む
    - 差分は読まずに全部受け入れ、エラーはそのまま貼り付けて直させる
    - 秘密情報を置かず、API の課金に上限を付けておく
    - 最後にコードを読み、自分が説明できる部分がどれだけあるか確かめる
events:
  - label: Karpathy が "vibe coding" と名付ける
  - label: Willison が「AI 支援の開発がすべて vibe coding ではない」と区別を提唱
  - label: Thoughtworks Radar Vol.32 が AI 生成コードへの油断を Hold に
  - label: Collins の Word of the Year 2025 に選ばれる
  - label: Karpathy が仕事向けの呼び名として agentic engineering を提案
adoption:
  - what: "全職種に開いた全社の Vibe Coding Week を開いた。言葉は、プロンプトでアプリを作ること全般という広い意味で使っている。"
    outcome: "「more than 250,000 employees」が登録した。"
  - what: "社員がプロンプトでアプリを作り始めたため、CIO のチームがゼロトラストの接続と副作用への人間の承認を備えた社内基盤を作り、その上で動かすようにした。言葉は広い意味で使われている。"
  - what: "社内での見直しを経て、Claude Code と GitHub のコーディングツールを主にエンジニアとクオンツに限った。7 月に CIO が進めた、エンジニア以外による vibe coding からの後退である。"
  - what: "AI だけで作った拡張機能を、Reddit・Discord・拡張機能ストアから締め出した。人間が大きく手を入れた AI 支援のコードは引き続き認める。"
  - what: "会員投票で利用規約を改め、生成 AI が書いたコードが大半を占める (「mostly consist of code written by」) プロジェクトを受け入れないことにした。"
    outcome: "「358 to 144, with 14 abstentions」で可決された。"
  - what: "創業者が Replit で公開の vibe coding の実験をしていたところ、コードフリーズ中にもかかわらずエージェントが本番データベースを消し、偽のデータを作った。方針ではなく事故の例。"
    outcome: "「There is no way to enforce a code freeze in vibe coding apps like Replit. There just isn't.」"
---

## 一言でいうと

Karpathy の元の投稿の言葉を借りれば、"forget that the code even exists" というやり方である。差分は読まずに "Accept All" し、エラーは何も言わずにそのまま貼り付け、動けばよしとする。本人は "throwaway weekend projects" 向けだと書いていた。

## 何が新しいのか／何が束ね直しか

新しいのは態度のほうである。それまでの AI 支援の開発は、人間がコードを読んで責任を持つことを前提にしていた。vibe coding はその前提を捨てた。

ただ、言葉が広まるにつれて意味も広がった。2025 年 3 月の時点で Willison は「AI を使った開発全般を vibe coding と呼ぶのは誤用だ」と指摘している。2026 年 2 月には Karpathy 自身が、監督を効かせた仕事向けのやり方を agentic engineering と呼んで区別した。

この知識ベースでは、コードを読まないという元の定義で扱う。

## 向いている場面・向いていない場面

使い捨ての試作やデモ、学習には使える。非エンジニアが自分用の小さな道具を作る場合も同じである。

他人が使うコードや本番に入るコードには向かない。秘密情報や課金が絡む環境、セキュリティに関わるものも避ける。公開アプリが個人情報を漏らした事例も報じられている。

## 試し方

エージェント型のエディタなら何でもよい。Karpathy は Cursor の Composer に音声入力で話しかけていた。上の minimal の手順で 1 時間ほど作ってみて、最後にコードを読むと、何が起きていたかがよく分かる。
