# AI Methods

誰が運転しているのか。仕様駆動開発、AI-DLC、BMAD、Superpowers、コンテキストエンジニアリングなど、AI 駆動開発の手法を同じ基準で比較する、出典付きのガイド。

[サイト](https://0-draft.github.io/ai-methods.sh/ja/) | [手法一覧](https://0-draft.github.io/ai-methods.sh/ja/methods/) | [比較](https://0-draft.github.io/ai-methods.sh/ja/compare/) | [レーダー](https://0-draft.github.io/ai-methods.sh/ja/radar/) | [導入手順](https://0-draft.github.io/ai-methods.sh/ja/adopt/) | [実践記録](https://0-draft.github.io/ai-methods.sh/ja/practice/) | [歴史](https://0-draft.github.io/ai-methods.sh/ja/history/) | [ログ (RSS)](https://0-draft.github.io/ai-methods.sh/ja/log/rss.xml) | [English](README.md)

[![AI 駆動開発の手法の地図。横軸は作業を誰が運転するか (左が人間、右が AI)。行は傘概念・方法論・プラクティス・ツールキット。下段に、各手法がもとになった古い考え方を並べている。](docs/map.svg)](https://0-draft.github.io/ai-methods.sh/ja/)

AI を使った開発の方法には、数週間ごとに新しい名前が付く。公開されている説明の多くは発表文で、誰が何を承認するのか、リポジトリに何が残るのか、どこが既存の手法の呼び替えなのかが書かれていることは少ない。このリポジトリは手法ごとにそこを調べ、すべての値に出典と確認日を付けている。

## 手法

<!-- methods:start -->

| 手法 | 種類 | 推奨度 | 概要 | 採用報告 | GitHub ★ |
| --- | --- | --- | --- | --- | --- |
| [Context Engineering](https://0-draft.github.io/ai-methods.sh/ja/methods/context-engineering/) | 実践 | Adopt | LLM に渡すもの全体 (指示ファイル、取得する情報、ツール、履歴の圧縮) を、毎回の推論に必要な最小限になるよう設計すること。 | 4 |  |
| [Spec-Driven Development](https://0-draft.github.io/ai-methods.sh/ja/methods/spec-driven-development/) | 方法論 | Trial | コードを書かせる前に仕様・計画・タスクを Markdown で書いてレビューし、それを AI への入力として残しておく方法。代表的な実装は github/spec-kit。 | 6 | [157k](https://github.com/github/spec-kit) |
| [Superpowers](https://0-draft.github.io/ai-methods.sh/ja/methods/superpowers/) | ツールキット | Trial | コーディングエージェントに「設計 → 計画 → TDD での実装 → レビュー」の手順を skill として強制するプラグイン。人間は設計・計画・マージで承認する。 | 0 | [345k](https://github.com/obra/superpowers) |
| [AI-DLC](https://0-draft.github.io/ai-methods.sh/ja/methods/ai-dlc/) | 方法論 | Assess | AWS が定義した開発ライフサイクル。AI が計画を提案して質問し、人間が各ステージの終わりで承認する。 | 6 | [7.5k](https://github.com/awslabs/aidlc-workflows) |
| [BMAD Method](https://0-draft.github.io/ai-methods.sh/ja/methods/bmad-method/) | 方法論 | Assess | アナリスト・PM・アーキテクト・開発者などの役割を AI のペルソナに割り当て、アジャイルのチームのように企画から実装までを進めるフレームワーク。 | 4 | [57k](https://github.com/bmad-code-org/BMAD-METHOD) |
| [Hyper-Agentic Engineering](https://0-draft.github.io/ai-methods.sh/ja/methods/hyper-agentic-engineering/) | 方法論 | Assess | コード・テスト・インフラはすべてエージェントが書く。人間は目標を決めて結果を判断し、出力を直す代わりに、エージェントを取り巻く検査とコンテキストを改善する。 | 0 |  |
| [Vibe Coding](https://0-draft.github.io/ai-methods.sh/ja/methods/vibe-coding/) | 実践 | Hold | 生成されたコードを読まずにすべて受け入れ、動作の有無だけを確認しながら AI との対話で開発する方法。Karpathy が 2025 年 2 月に名付けた。 | 6 |  |
| [Agentic SDLC](https://0-draft.github.io/ai-methods.sh/ja/methods/agentic-sdlc/) | 傘概念 | 対象外 (傘概念) | 計画・実装・テスト・レビュー・リリース・運用の各段階をエージェントが担い、人間は意図を示して結果を監督する、という開発ライフサイクルの総称。 | 1 |  |
| [Agentic SRE](https://0-draft.github.io/ai-methods.sh/ja/methods/agentic-sre/) | 傘概念 | 対象外 (傘概念) | アラートを起点にエージェントが調査し、人間が決めた範囲の中で緩和策の提案や実行まで行う、本番運用の進め方の総称。 | 1 |  |
| [AIDD](https://0-draft.github.io/ai-methods.sh/ja/methods/aidd/) | 傘概念 | 対象外 (傘概念) | AI を開発の主要な担い手にするという意味の総称。提唱者も標準の定義もなく、使う人によって「人間が責任を持つ」から「完全自動」まで意味が異なる。 | 0 |  |
| [サポート](https://0-draft.github.io/ai-methods.sh/ja/methods/support/) | 傘概念 | 対象外 (傘概念) | 行き詰まった人の原因を調べて答え、ドキュメント、製品、プロセスのいずれかで原因を取り除く仕事。確立した手法は KCS。エージェントが担う部分の共通の手順は見つかっていない。 | 0 |  |
| [検証](https://0-draft.github.io/ai-methods.sh/ja/methods/verification/) | 傘概念 | 対象外 (傘概念) | エージェントの成果物を確認するためのテスト、適合性テスト、eval、レビュー。技法は確立しているが、十分に確認したと言える共通の基準は見つかっていない。 | 0 |  |

採用報告は、名前の出ている組織が採用または制限を報告した件数 (出典は各手法のページ)。★ は 2026-12-28 時点。

<!-- methods:end -->

サイトの各手法のページには、承認ゲート、もとになった考え方、他の手法との関係、インストールコマンド、最小の試し方も載せている。

## 比較軸

すべての手法を同じ軸で記述する。値は `content/methods/<id>.md` の frontmatter にある。

| 軸 | 記録するもの |
| --- | --- |
| 誰が始めるか | 作業を提案して始めるのが人間か AI か (`human` / `mixed` / `ai`)。 |
| 誰が決めるか | 方向を決め、成果を受け入れる権限を持つのは誰か。 |
| 承認ゲート | ゲートごとに、フェーズ・承認者・何を承認するか。 |
| 残る成果物 | リポジトリに残り、更新され続けるファイル (仕様、計画、タスク、コンテキスト、意思決定ログなど)。 |
| ライフサイクル | 要件から運用までのうち、手法が明示的に扱っているフェーズ。 |
| チーム規模 | 一次情報が想定している規模 (個人・チーム・大企業)。 |
| 自律性 | 1 補完、2 チャット、3 タスク委任、4 ゲート付き自律 (人間のゲートの間を AI が複数ステップ進める)、5 無人。 |
| 検証 | 人間のレビュー、テスト、AI レビュー、CI、フェーズゲート。 |
| 出自 | 提唱者、組織、初出。 |
| 成熟度 | 実験的・新興・定着・衰退。 |
| 推奨度 | Adopt / Trial / Assess / Hold。理由と日付付きの履歴を残す。 |
| 新規性 | 何が新しく、どの既存の手法を再構成しているか。 |
| 採用報告 | 採用または制限を報告した、名前の出ている組織。本人の発信か、提供元の紹介か、第三者の報道かを区別する。 |

地図の横位置は、「誰が始めるか」「誰が決めるか」(人間 0、混在 0.5、AI 1) と、自律性を 0〜1 に直した値の平均である。未確認の値は平均に入れない。

推奨度は Thoughtworks Technology Radar にならった編集上の判断である。

- Adopt: 条件が合えば使う。
- Trial: 実案件で試す価値がある。リスクの理解が前提となる。
- Assess: 理解しておく。本番環境で使うには時期尚早。
- Hold: 新しく始める作業には使わない。

AIDD や Agentic SDLC のような傘概念には固有の手順がないので、推奨度を付けない。

## 掲載基準

次のすべてを満たすものを載せる。

- 一次情報がある (提唱者自身の文章、公式リポジトリ、公式ドキュメント)。
- 手順・成果物・役割のどれかが具体的に定義されている。広く使われているのに定義がない言葉は、傘概念として載せる。
- 単一製品の機能名にとどまらない。
- 宣伝文句を写さず、確認できた事実だけで軸を埋められる。

一次情報のない造語、ベンダーの製品紹介だけのもの、6 か月以上更新も言及もない手法は載せない。既存の項目が止まった場合は Hold に移し、履歴は残す。

## データの検証方法

- 値はすべて `{value, src, note}` の形で持つ。出典のない値は CI でエラーになる。誰も確認できなかった値は `unknown` と書き、サイトでは「未確認」と表示する。
- 出典には確認日 (`checked`) と、一次か二次かの区別を付ける。
- 推奨度を変えたら、理由付きで履歴に 1 行足す。
- スター数と最終 push 日は週 1 回のジョブが GitHub API から取り、30 日の推移を出すためにスナップショットを残す。
- 日本語のページは英語版への上書き (overlay) で、CI が英語版と形が揃っているかを検査する。
- 文章は [docs/style.md](docs/style.md) に従う。

## 追加・修正の方法

1. [`templates/`](templates/) から雛形を `content/<コレクション>/` に、日本語版を `content/<コレクション>/ja/` にコピーする。
2. 一次情報をもとにすべての軸を埋める。確認できない値は `unknown` と書く。
3. `npm run validate` を通し、手法か考え方を変更した場合は `npm run export:map` も実行する。
4. 読んだ出典を添えて pull request を出す。

詳しくは [CONTRIBUTING.md](CONTRIBUTING.md)、レビューと週次の追跡の手順は [docs/](docs/) にある。出典付きの訂正を特に歓迎する。[訂正フォーム](https://github.com/0-draft/ai-methods.sh/issues/new?template=correction.yml)から送れる。

## ローカルでの実行

Node 24 以上。

```sh
npm ci
npm run dev          # http://localhost:4321/ai-methods.sh/
npm run build        # 内容を検査してから dist/ にビルド
npm run validate     # 内容の検査のみ
npm run export:map   # docs/map.svg と README の表を再生成する
```

`GITHUB_TOKEN=... npm run sync:repos` で `content/data/repo-stats.json` を更新できる。

## ライセンス

コードは [MIT License](LICENSE)。[`content/`](content/) の内容と生成した地図の画像は [CC BY 4.0](content/LICENSE) で、「AI Methods」の名前とこのリポジトリへのリンクを示せば再利用できる。一次情報からの引用部分の権利は原著者にある。
