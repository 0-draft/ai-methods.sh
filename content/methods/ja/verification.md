---
name: 検証
aka:
  - エージェントの成果物の確認
summary: エージェントの成果物を確認するためのテスト、適合性テスト、eval、レビュー。技法は確立しているが、十分に確認したと言える共通の基準は見つかっていない。
driving:
  gates:
    - what: マージ前の承認レビュー。リポジトリが必須にしている場合に限る
verification:
  note: Anthropic は、モデルによる採点を人間の専門家の評価と照合して調整するよう勧めている
origin:
  proposers: []
  org: 特定の提唱元なし
maturity:
  note: 技法についての値。エージェントの仕事をどこまで確認すべきかは決まっていない
novelty:
  newElements:
    - エージェントの成功率を測る eval
  rebundledFrom:
    - 自動テスト、ネガティブテスト、プロパティベーステスト
    - 適合性テスト
    - コードレビュー
relations:
  - note: 仕様は照合の対象になる (編集部の推論)
roots:
  - how: エージェントが書いたコードは、通常テストで確認する
  - how: プロパティテストには、すべての入力で成り立つべきことを書く
tryIt:
  minimal:
    - エージェントが行った変更を 1 つ選び、満たすべき条件を書き出す。拒否すべきことも含める
    - どの検査でも確認していない条件に印を付ける
    - コードをわざと壊し、検査が失敗することを確かめる
adoption: []
events:
  - label: OpenAI が SWE-bench Verified での評価をやめる
  - label: METR が、SWE-bench Verified に合格した AI のプルリクエストをメンテナーが評価した結果を公開
  - label: コーディングエージェントの信頼性に関する 344 件の研究の調査
---

## 概要

エージェントの成果物が正しいことを、手法がどう確かめるか。

## 新しい点と既存の実践の再構成

新しいのは eval である。ツールは例として挙げた。

| 技法 | 例 | 分からないこと |
| --- | --- | --- |
| 適合性テスト | [web-platform-tests](https://web-platform-tests.org/)、[OpenID](https://openid.net/certification/about-conformance-suite/) | 標準に書かれていないこと |
| 信頼できるプログラムとの比較 | エージェントが作った C コンパイラと [GCC](https://www.anthropic.com/research/building-c-compiler) | 比較相手がない場合 |
| プロパティテスト | [Hypothesis](https://hypothesis.readthedocs.io/en/latest/) | 誰も書いていない規則 |
| ネガティブテスト | [NIST が示す開発者テストの最低限](https://nvlpubs.nist.gov/nistpubs/ir/2021/NIST.IR.8397.pdf) | 想定していない悪用 |
| eval | [SWE-bench Verified](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/) | 個々の変更の正しさ |
| レビューゲート | [GitHub のブランチ保護](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) | レビュアーの見落とし |

SWE-bench Verified に合格した AI のプルリクエストの[約半分は、メンテナーならマージしない](https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main/)という結果がある。OpenAI が調べた 138 件のタスクでは、59.4% に重大な問題があった。

エージェントの仕事を十分に確認したと言える共通の基準は、見つからなかった。近いものは、80% の命令網羅率を含む NIST の 2021 年の指針 (エージェントには触れていない) と、機上ソフトウェア向けの [DO-178C](https://www.faa.gov/regulations_policies/advisory_circulars/index.cfm/go/document.information/documentID/1032046) である。[344 件の研究の調査](https://arxiv.org/abs/2612.11858)は、どのような証拠がさらに必要かを今後の課題としている。調べたのは公開されているウェブページだけである。

## 向いている場面・向いていない場面

eval はエージェントやプロンプトの比較に使う。適合性テストには、公開された標準が必要である。

## 試し方

eval の作り方は、Anthropic の[ガイド](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)にある。
