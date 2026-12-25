---
title: "AI 以前: 仕様もゲートも人間が持っていた"
summary: "仕様もテストもコードも人が書いていた。論点は、いつ仕様を固めて誰が承認するかだった。のちに、短い反復と儀式で人同士が合意する方法へ重心が移った。"
events:
  - label: "Royce が直列モデルを示し、そのままでは \"risky and invites failure\" だと書く"
  - label: "Bainbridge が \"Ironies of Automation\" を発表"
  - label: "Knuth が \"Literate Programming\" を発表"
  - label: "Meyer が IEEE Computer に Design by Contract の論文"
  - label: "Schwaber と Sutherland が OOPSLA で Scrum を発表"
  - label: "Beck『Extreme Programming Explained』"
  - label: "OMG が Model Driven Architecture の白書を出す"
  - label: "Snowbird でアジャイルソフトウェア開発宣言"
  - label: "Beck『Test-Driven Development: By Example』"
  - label: "Evans『Domain-Driven Design』"
  - label: "Treynor Sloss が Google で 7 人の \"Production Team\" を任される。SRE の始まり"
  - label: "North が BDD と Given / When / Then を紹介"
  - label: "Velocity で \"10+ Deploys Per Day\"。同じ年に Ghent で最初の devopsdays"
  - label: "EARS の要求記法が RE 2009 で発表される (のちに Kiro が採用)"
  - label: "Nygard が ADR を提案"
  - label: "Zuill が Agile2014 でモブプログラミングを報告 (2011 年から実践)"
  - label: "AWS が EC2 Systems Manager を紹介。AMI の作成と更新を自動化する Automation 機能を含む"
  - label: "Gartner が AIOps を説明。\"originally called Algorithmic IT Operations\" とある"
---
## 経緯

Royce の 1970 年の論文は、本人が避けるよう書いた直列の図のほうで記憶されている。要件・設計・実装・試験・運用を段階に分け、文書と承認で区切る方法は、最終的に大規模開発の標準になった。2000 年の Model Driven Architecture は同じ発想をさらに進め、モデルを正本にしてコードを生成しようとした。

1990 年代の終わりから重心は短い反復に移る。XP、Scrum、アジャイル宣言は、包括的な文書より動くソフトウェアと頻繁な対話を選んだ。TDD は「何をすべきか」を実行できるテストにし、BDD はそれを Given / When / Then の振る舞いとして書き直した。DevOps はこのループをデプロイと運用まで延ばした。

運用には別の流れもあった。Google の SRE は運用をソフトウェアエンジニアに任せ、チケット、オンコール、手作業を時間の 50% までに制限し、残りを開発に充てた。AIOps は監視に統計と機械学習を加えた。その限界は、1983 年に Bainbridge がすでに書いている。設備が自動で動くほど、運転員に残る仕事は難しくなり、練習の機会は減る。

## 誰が運転していたか

どの段階でも人間だった。争点は、作る前にどこまで書き残すか、人間同士がどれくらいの頻度で互いの仕事を確かめるか、だった。この時代の語彙 (フェーズゲート、スプリント、ユーザーストーリー、TDD、モブ、ADR) は、AI 時代の手法がほぼそのまま借りている。
