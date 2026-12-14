---
name: ドメイン駆動設計
aka: [DDD, Domain-Driven Design]
kind: practice
summary: 業務の領域 (ドメイン) のモデルと用語を設計の中心に置き、境界づけられたコンテキストや集約で複雑さを分割する設計手法。
proposers: [Eric Evans]
firstSeen:
  value: 2003-08-20
  src: [evans]
sources:
  - id: evans
    url: https://www.informit.com/store/domain-driven-design-tackling-complexity-in-the-heart-9780321125217
    title: "Evans: Domain-Driven Design (Addison-Wesley, 2003-08-20)"
    kind: primary
    checked: 2026-12-14
updated: 2026-12-14
---

## 考え方

開発者と業務の専門家が共通の言葉 (ユビキタス言語) を使い、ドメインのモデルをコードに直接反映させる。大きな系は境界づけられたコンテキストに分け、エンティティや集約などの戦術パターンで組み立てる。

## AI 時代にどう引き継がれたか

AI-DLC は Unit of Work を DDD のサブドメインになぞらえ、Construction の Domain Design で集約やエンティティを使う。AI に分解させる単位として、DDD の境界の考え方が使われている。
