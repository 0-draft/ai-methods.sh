---
name: 振る舞い駆動開発
aka: [BDD, Behavior-Driven Development, Gherkin]
kind: practice
summary: テストを「振る舞い」として Given / When / Then で書き、要求と受け入れ条件と自動テストを 1 つの記述にまとめるやり方。
proposers: [Dan North]
firstSeen:
  value: 2006-03
  src: [north]
sources:
  - id: north
    url: https://dannorth.net/blog/introducing-bdd/
    title: "Dan North: Introducing BDD (2006)"
    kind: primary
    checked: 2026-12-14
  - id: cucumber
    url: https://github.com/cucumber/cucumber-ruby
    title: "cucumber/cucumber-ruby (2008-04 作成)"
    kind: primary
    checked: 2026-12-14
updated: 2026-12-14
---

## 考え方

TDD の「テスト」という言葉が誤解を生むとして、振る舞いの記述に言い換えた。Given / When / Then の書式は Cucumber の Gherkin で広まり、業務側と開発側が読める受け入れ条件になった。

## AI 時代にどう引き継がれたか

SDD の仕様に書く受け入れシナリオや、Kiro の EARS 形式の受け入れ条件は、同じ問題 (自然言語の要求を検証可能にする) を解いている。どの手法も BDD を名指ししてはいない (編集部の推論)。
