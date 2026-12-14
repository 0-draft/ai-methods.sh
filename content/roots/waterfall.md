---
name: ウォーターフォール
aka: [Waterfall, 段階的開発]
kind: process
summary: 要求・設計・実装・試験・運用を順に進め、段階ごとに文書で区切る開発の進め方。
proposers: [Winston W. Royce]
firstSeen:
  value: 1970-08
  src: [royce]
  note: Royce 自身は直列モデルを危険だと書いており、「waterfall」という名前は後の論文が付けた
sources:
  - id: royce
    url: https://www.praxisframework.org/files/royce1970.pdf
    title: "Royce: Managing the Development of Large Software Systems (IEEE WESCON, 1970-08)"
    kind: primary
    checked: 2026-12-14
updated: 2026-12-14
---

## 考え方

Royce の 1970 年の論文は、要求から運用までを直列に並べた図を示したうえで、そのまま使うと "risky and invites failure" だと書いた。論文自体は、試作を挟み、顧客を関与させ、文書を残すことを勧めている。それでも「段階ごとに区切り、前の段階の承認を経て次へ進む」という形は、のちにウォーターフォールとして定着した。

## AI 時代にどう引き継がれたか

AI-DLC の Inception → Construction → Operations とステージごとの承認、spec-kit の要件 → 計画 → タスクという流れは、この形に近い。どちらもウォーターフォールとは名乗っていない。違うのは、1 つの段階が数週間ではなく数分〜数時間で回ること。
