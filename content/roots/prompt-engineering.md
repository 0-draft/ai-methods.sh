---
name: Prompt engineering
aka: [Prompt Engineering, in-context learning]
kind: technique
summary: Getting the behavior you want from an LLM by how the input (instructions and examples) is written, without changing the model's weights.
proposers: []
firstSeen:
  value: 2020-05-28
  src: [gpt3]
  note: The GPT-3 paper showed that a model can solve a task after seeing only a few examples (few-shot). The first use of the term is unconfirmed
sources:
  - id: gpt3
    url: https://arxiv.org/abs/2005.14165
    title: "Brown et al.: Language Models are Few-Shot Learners (arXiv:2005.14165)"
    kind: primary
    checked: 2026-12-14
  - id: karpathy
    url: https://x.com/karpathy/status/1937902205765607626
    title: "Karpathy: +1 for \"context engineering\" over \"prompt engineering\" (2025-06-25)"
    kind: primary
    checked: 2026-12-14
updated: 2026-12-14
---

## The idea

An LLM learns a task on the spot from the instructions and examples in the prompt, so a change in how the input is written can change the output a lot.

## How it carried into the AI era

In 2025, Lütke and Karpathy proposed context engineering as the term to use instead. The focus widened from wording a single question to designing the whole context an agent uses over dozens of turns.
