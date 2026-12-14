---
name: Design by Contract
aka: [DbC, 契約による設計]
kind: principle
summary: 事前条件・事後条件・不変条件を、呼び出す側と提供する側の契約としてコードに書き込む設計原則。
proposers: [Bertrand Meyer]
firstSeen:
  value: 1992-10
  src: [meyer]
  note: Eiffel 言語まわりの 1980 年代後半の文書が初出とされるが、その日付は未確認。ここでは IEEE Computer の論文を起点にした
sources:
  - id: meyer
    url: https://dl.acm.org/doi/10.1109/2.161279
    title: "Meyer: Applying \"Design by Contract\" (IEEE Computer 25(10), 1992-10)"
    kind: primary
    checked: 2026-12-14
  - id: eiffel
    url: https://www.eiffel.org/doc/solutions/Design_by_Contract_and_Assertions
    title: "Eiffel: Design by Contract and Assertions"
    kind: primary
    checked: 2026-12-14
updated: 2026-12-14
---

## 考え方

モジュールが何を要求し、何を保証するかを契約として明示し、実行時に検査できる形でコードに埋め込む。仕様と実装が別々に書かれてずれていく問題に対する、1 つの答えだった。

## AI 時代にどう引き継がれたか

spec-kit は契約テストを実装前に必須とし、API の契約を成果物に含めている。Meyer の名前は出てこない。2004 年に TDD と DbC を組み合わせたものが Specification-Driven Development と呼ばれていた。
