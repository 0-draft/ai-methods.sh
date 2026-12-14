---
title: "Chat: ask in English, paste the answer"
order: 3
from: "2022-11"
to: "2024-03"
driver: human
summary: "Developers described what they wanted in natural language and pasted code back from a chat window. The AI could explain and draft, but not act."
events:
  - date: "2020-05-28"
    label: "GPT-3 paper shows tasks solved from a few examples in the prompt"
    src: [fewshot]
    methods: []
    roots: [prompt-engineering]
  - date: "2022-11-30"
    label: "ChatGPT is released"
    src: [chatgpt]
    methods: []
    roots: []
  - date: "2023-01-24"
    label: "Karpathy: \"The hottest new programming language is English\""
    src: [english]
    methods: []
    roots: []
  - date: "2023-03-14"
    label: "GPT-4"
    src: [gpt4]
    methods: []
    roots: []
  - date: "2023-03-22"
    label: "Copilot X announces chat, pull request and voice features"
    src: [copilot-x]
    methods: []
    roots: []
  - date: "2023-12-29"
    label: "Copilot Chat becomes generally available in VS Code and Visual Studio"
    src: [copilot-chat]
    methods: []
    roots: []
sources:
  - id: chatgpt
    url: https://openai.com/index/chatgpt/
    title: "OpenAI: Introducing ChatGPT (2022-11-30)"
    kind: primary
    checked: 2026-12-14
  - id: english
    url: https://x.com/karpathy/status/1617979122625712128
    title: "Karpathy: \"The hottest new programming language is English\" (2023-01-24)"
    kind: primary
    checked: 2026-12-14
  - id: gpt4
    url: https://openai.com/index/gpt-4-research/
    title: "OpenAI: GPT-4 (2023-03-14)"
    kind: primary
    checked: 2026-12-14
  - id: copilot-x
    url: https://github.blog/news-insights/product-news/github-copilot-x-the-ai-powered-developer-experience/
    title: "GitHub Copilot X (2023-03-22)"
    kind: primary
    checked: 2026-12-14
  - id: copilot-chat
    url: https://github.blog/news-insights/product-news/github-copilot-chat-now-generally-available-for-organizations-and-individuals/
    title: "GitHub Copilot Chat GA (2023-12-29)"
    kind: primary
    checked: 2026-12-14
  - id: fewshot
    url: https://arxiv.org/abs/2005.14165
    title: "Brown et al.: Language Models are Few-Shot Learners (2020)"
    kind: primary
    checked: 2026-12-14
updated: 2026-12-14
---
## What happened

ChatGPT made it normal to describe a problem in plain language and get a draft back. Prompt engineering became a skill people listed on CVs. Chat moved into the editor through Copilot Chat and similar tools, but the loop still went through the human: copy, paste, run, read the error, ask again.

## Who was driving

Still the human, one turn at a time (autonomy level 2). The AI saw only what was pasted into the conversation and could not open files, run tests or remember the project between sessions. Much of what later became context engineering started as tricks for fitting the right code into this window.
