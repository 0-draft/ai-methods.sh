---
title: "Completion: the AI suggests the next lines"
order: 2
from: "2019"
to: "2022-11"
driver: human
summary: "Models trained on code started finishing the line or the function the developer was writing. The developer still decided everything."
events:
  - date: "2019-07"
    label: "Deep TabNine brings a GPT-2 based model to code completion"
    src: [gpt2]
    methods: []
    roots: []
  - date: "2021-06-29"
    label: "GitHub Copilot technical preview, billed as an \"AI pair programmer\""
    src: [copilot-preview]
    methods: []
    roots: []
  - date: "2021-07-07"
    label: "OpenAI's Codex paper"
    src: [codex]
    methods: []
    roots: []
  - date: "2022-02-02"
    label: "AlphaCode reaches median level on Codeforces problems"
    src: [alphacode]
    methods: []
    roots: []
  - date: "2022-06-21"
    label: "Copilot becomes generally available"
    src: [copilot-ga]
    methods: []
    roots: []
  - date: "2022-11"
    label: "Kite shuts down, saying it was too early to make money"
    src: [kite]
    methods: []
    roots: []
sources:
  - id: gpt2
    url: https://openai.com/index/gpt-2-6-month-follow-up/
    title: "OpenAI: GPT-2 6-month follow-up (mentions Deep TabNine)"
    kind: primary
    checked: 2026-12-14
  - id: copilot-preview
    url: https://github.blog/news-insights/product-news/introducing-github-copilot-ai-pair-programmer/
    title: "GitHub: Introducing GitHub Copilot (2021-06-29)"
    kind: primary
    checked: 2026-12-14
  - id: codex
    url: https://arxiv.org/abs/2107.03374
    title: "Chen et al.: Evaluating Large Language Models Trained on Code (2021-07)"
    kind: primary
    checked: 2026-12-14
  - id: alphacode
    url: https://deepmind.google/discover/blog/competitive-programming-with-alphacode/
    title: "DeepMind: Competitive programming with AlphaCode (2022-02-02)"
    kind: primary
    checked: 2026-12-14
  - id: copilot-ga
    url: https://github.blog/news-insights/product-news/github-copilot-is-generally-available-to-all-developers/
    title: "GitHub Copilot is generally available (2022-06-21)"
    kind: primary
    checked: 2026-12-14
  - id: kite
    url: https://gigazine.net/gsc_news/en/20221121-kite-close/
    title: "GIGAZINE: Kite shuts down (2022-11)"
    kind: secondary
    checked: 2026-12-14
updated: 2026-12-14
---
## What happened

Completion tools existed before (Kite started in 2014), but models trained on large amounts of code changed what a suggestion could be. Deep TabNine used GPT-2 in 2019. GitHub Copilot, built on OpenAI's Codex, launched as a technical preview in June 2021 and went GA a year later. The interaction stayed small: type, see a grey suggestion, accept or ignore it.

## Who was driving

The human. The AI could not start work, could not run anything, and every suggestion passed through the developer's eyes before it existed in the file. On this site's autonomy scale this is level 1.
