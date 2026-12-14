---
name: テスト駆動開発
aka:
  - TDD
  - Test-Driven Development
summary: 失敗するテストを先に書き、それを通す最小のコードを書き、リファクタリングする (red-green-refactor) を繰り返す開発のやり方。
proposers:
  - Kent Beck
firstSeen:
  note: 書籍としての体系化。実践自体は XP の一部としてそれ以前からある
---

## 考え方

テストを先に書くことで、何を作るかを実行可能な形で先に決める。コードは常にテストに守られた状態で少しずつ育つ。

## AI 時代にどう引き継がれたか

AI 時代の手法に、最もはっきり名指しで引き継がれた実践である。Superpowers はテストより先に書かれたコードを削除させるほど厳格に強制する。spec-kit は constitution のテンプレートに Test-First を置く。エージェントの「できました」を確かめる手段になるので、価値はむしろ上がった。
