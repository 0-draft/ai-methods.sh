---
title: "補完の時代: AI は次の数行を出す"
summary: "コードで学習したモデルが、書きかけの行や関数の続きを出すようになった。決定するのは依然として開発者だった。"
events:
  - label: "Deep TabNine が GPT-2 ベースのモデルをコード補完に使う"
  - label: "GitHub Copilot の technical preview。\"AI pair programmer\" と称する"
  - label: "OpenAI の Codex 論文"
  - label: "AlphaCode が Codeforces の問題で中央値レベルに届く"
  - label: "Copilot が一般提供になる"
  - label: "Kite が終了。早すぎて収益化できなかったと総括"
---
## 経緯

補完ツール自体はそれ以前からあった (Kite は 2014 年創業)。変わったのは、大量のコードで学習したモデルによって、提案できる内容が変化した点である。2019 年に Deep TabNine が GPT-2 を使い、2021 年 6 月には OpenAI の Codex を使った GitHub Copilot が technical preview として出て、翌年に一般提供になった。対話の単位は小さいままで、入力すると灰色の候補が表示され、受け入れるか無視するかを選ぶ。

## 誰が運転していたか

人間だった。AI は作業を始められず、何も実行できない。すべての候補は、ファイルに入る前に開発者の目を通る。このサイトの自律性の段階でいえば 1 にあたる。
