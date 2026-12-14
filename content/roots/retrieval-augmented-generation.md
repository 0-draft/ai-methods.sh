---
name: Retrieval-augmented generation
aka: [RAG, Retrieval-Augmented Generation]
kind: technique
summary: A technique that searches external documents before generation and adds the results to the model's input before it answers.
proposers: [Patrick Lewis et al.]
firstSeen:
  value: 2020-05-22
  src: [rag]
sources:
  - id: rag
    url: https://arxiv.org/abs/2005.11401
    title: "Lewis et al.: Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (arXiv:2005.11401)"
    kind: primary
    checked: 2026-12-14
  - id: anthropic
    url: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
    title: "Anthropic: Effective context engineering for AI agents (2025-09-29)"
    kind: primary
    checked: 2026-12-14
updated: 2026-12-14
---

## The idea

Instead of holding all knowledge inside the model, fetch it from outside when it is needed and put it into the context.

## How it carried into the AI era

Karpathy listed RAG as one of the parts of context engineering. Anthropic recommends having the agent fetch information when it needs it (just-in-time retrieval) over loading everything up front. A coding agent that greps and reads files works on the same idea.
