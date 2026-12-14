---
name: テスト駆動開発
aka: [TDD, Test-Driven Development]
kind: practice
summary: 失敗するテストを先に書き、それを通す最小のコードを書き、リファクタリングする (red-green-refactor) を繰り返す開発のやり方。
proposers: [Kent Beck]
firstSeen:
  value: 2002-11-08
  src: [beck]
  note: 書籍としての体系化。実践自体は XP の一部としてそれ以前からある
sources:
  - id: beck
    url: https://www.informit.com/store/test-driven-development-by-example-9780321146533
    title: "Beck: Test-Driven Development: By Example (2002)"
    kind: primary
    checked: 2026-12-14
updated: 2026-12-14
---

## 考え方

テストを先に書くことで、何を作るかを実行可能な形で先に決める。コードは常にテストに守られた状態で少しずつ育つ。

## AI 時代にどう引き継がれたか

AI 時代に最もはっきり名指しで引き継がれた実践。Superpowers はテストより先に書かれたコードを削除させるほど厳格に強制する。spec-kit は constitution のテンプレートに Test-First を置く。エージェントの「できました」を検証する手段として、価値がむしろ上がった。
