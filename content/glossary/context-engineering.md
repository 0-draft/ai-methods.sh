---
term: "Context engineering"
aliases: []
summary: "Designing everything an LLM sees at each step: instructions, retrieved data, tools, history and what gets compressed or left out."
confusedWith:
  - term: "Prompt engineering"
    difference: "Prompt engineering is about wording one input. Context engineering covers the whole token budget across many turns of an agent loop, including memory, sub-agents and retrieval."
methods: [context-engineering]
sources:
  - id: karpathy-ce
    url: https://x.com/karpathy/status/1937902205765607626
    title: "Andrej Karpathy on context engineering (2025-06-25)"
    kind: primary
    checked: 2026-12-14
  - id: anthropic-ce
    url: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
    title: "Anthropic: Effective context engineering for AI agents"
    kind: primary
    checked: 2026-12-14
updated: 2026-12-14
---

Karpathy's definition: "the delicate art and science of filling the context window with just the right information for the next step".
