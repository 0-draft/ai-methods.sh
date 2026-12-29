---
title: "手法の時代: 人間がエージェントを制約する"
summary: "エージェントが何時間も動けるようになると、それを制御する方法に名前が付き始めた。仕様、フェーズゲート、役割を演じるチーム、強制される skill、常駐する指示ファイル。"
events:
  - label: "Karpathy が \"vibe coding\" と名付ける"
  - label: "BMAD-METHOD のリポジトリが始まる"
  - label: "Lütke が prompt engineering より context engineering を支持する"
  - label: "Kiro が要件・設計・タスクの spec 付きで登場"
  - label: "AWS が AI-DLC を発表"
  - label: "AGENTS.md のリポジトリ作成"
  - label: "spec-kit v0.0.1"
  - label: "Superpowers 公開"
  - label: "Böckeler が Kiro、spec-kit、Tessl を比較し、SDD をモデル駆動開発と結びつける"
  - label: "AWS DevOps Agent がパブリックプレビューになる"
  - label: "AGENTS.md と MCP が Linux Foundation の Agentic AI Foundation に移る"
  - label: "Karpathy が監督を伴う業務向けの呼称として \"agentic engineering\" を提案"
  - label: "AWS DevOps Agent が GA"
  - label: "Google SRE が運用の自律レベルを 5 段階で説明 (時期は Rootly の記事による)"
  - label: "AI-DLC v1.0.0"
  - label: "Thoughtworks の著者らが Hyper-Agentic Engineering の values と principles を書く"
  - label: "BMAD v7.0.0。Agent Skills を土台に作り直される"
  - label: "AWS DevOps Agent が AWS Ops Agent に改称"
  - label: "AI-DLC v2.12.0。5 フェーズ、33 ステージ"
---
## 経緯

vibe coding は幅の一方の端に名前を付けた。エージェントにすべて書かせ、コードを読まない方法である。2025 年に続いたものの多くは、反対側からの反応だった。Kiro と spec-kit はエージェントの前に書かれた仕様を置いた。AI-DLC はフェーズと儀式を足し、各ステージの終わりに承認を入れた。BMAD はアジャイルの役割をそれぞれ別の AI のペルソナに割り当てた。Superpowers は、エージェントが望むかどうかにかかわらず TDD とレビューの手順を守らせた。context engineering と AGENTS.md は、指示そのものを設計してバージョン管理する対象として扱った。

2026 年には、手法がツールとして大きくなった。AI-DLC は規則ファイルから 33 ステージの CLI になり、BMAD は Agent Skills を土台に作り直された。運用は別の道をたどった。AWS と Microsoft はアラートを調査するエージェントを製品として出し、Google は自社の自律レベルを説明した。しかし、特定の製品に依存しない運用の手法は見つかっていない。

## 誰が運転していたか

答えは手法によって違う。このサイトはその違いを整理するためにある。どの手法でも打鍵のほとんどはエージェントがする。違うのは人間の立ち位置で、仕様の手前にいるのか、各フェーズのゲートにいるのか、マージの時点にいるのか、どこにもいないのか。古い語彙も再び使われるようになった。Böckeler は spec-driven development をモデル駆動開発になぞらえ、AI-DLC は Bolt をスプリントの言い換えであると記している。
