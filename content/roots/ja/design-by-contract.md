---
name: Design by Contract
aka:
  - DbC
  - 契約による設計
summary: 事前条件・事後条件・不変条件を、呼び出す側と提供する側の契約としてコードに書き込む設計原則。
proposers:
  - Bertrand Meyer
firstSeen:
  note: Eiffel 言語まわりの 1980 年代後半の文書が初出とされるが、その日付は未確認。ここでは IEEE Computer の論文を起点にした
---

## 考え方

モジュールが何を要求し、何を保証するかを契約として明示し、実行時に検査できる形でコードに埋め込む。仕様と実装が別々に書かれてずれていく問題への答えの 1 つだった。

## AI 時代にどう引き継がれたか

spec-kit は契約テストを実装前に必須とし、API の契約を成果物に含めている。Meyer の名前は出てこない。2004 年に TDD と DbC を組み合わせたものが Specification-Driven Development と呼ばれていた。
