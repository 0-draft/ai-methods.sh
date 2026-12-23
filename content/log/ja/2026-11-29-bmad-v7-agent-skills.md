---
title: "BMAD v7 が Agent Skills の形式で再構築される"
---

## 何が変わったか

v7.0.0 のリリースノートは、これを "a ground-up rebuild on the open Agent Skills format" と書いている。`bmad-help` は 1 つの `bmad` エージェントになり、セットアップ・状態確認・更新・移行を受け持つ。計画はチケットのツリー (プログラム、イニシアチブ、エピック、ストーリー) に移り、各チケットがその階層の仕様になった。これが `epics.md`・`sprint-status.yaml`・`stories.yaml` を置き換える。設定は YAML から階層化した TOML に変わった。v6.12 系は保守ブランチに残る (`npx bmad-method@6 install`)。

## 変更の意義

約 14 か月で 2 度目の全面書き直しになる。v6 を使っている人は移行を計画する必要があり、公開されている解説の多くはすでに存在しない版を説明している。skill として配るようになったので、専用のアダプタがある IDE だけでなく、Agent Skills を読むエージェントならすべてで利用できる。

## 既存の何と重なるか

チケットを仕様とする考え方で、BMAD は spec-driven development に近づいた。手法を skill として配る経路は Superpowers と同じ。
