---
name: Waterfall
aka: [Waterfall model, Phased development]
kind: process
summary: A way of running development that goes through requirements, design, implementation, testing and operations in order, with documents marking the end of each stage.
proposers: [Winston W. Royce]
firstSeen:
  value: 1970-08
  src: [royce]
  note: Royce himself wrote that the sequential model was risky. The name "waterfall" was given by later papers
sources:
  - id: royce
    url: https://www.praxisframework.org/files/royce1970.pdf
    title: "Royce: Managing the Development of Large Software Systems (IEEE WESCON, 1970-08)"
    kind: primary
    checked: 2026-12-14
updated: 2026-12-14
---

## The idea

Royce's 1970 paper shows a diagram with the steps from requirements to operations in sequence, then says that implementing it as drawn "is risky and invites failure". The paper recommends adding a prototype, involving the customer and keeping documentation. Even so, the shape of splitting work into stages and moving on only after the previous stage is approved later became established as the waterfall.

## How it carried into the AI era

AI-DLC's Inception → Construction → Operations with approval at each stage, and spec-kit's requirements → plan → tasks, are close to this shape. Neither calls itself waterfall. The difference is that one stage takes minutes to hours rather than weeks.
