---
title: "Agents: the AI runs the loop"
order: 4
from: "2023-03"
to: "2025-10"
driver: mixed
summary: "Tools gained the ability to read the repo, edit files, run commands and try again on their own. Humans moved toward approving plans and reviewing diffs."
events:
  - date: "2022-10-06"
    label: "ReAct: interleave reasoning with tool calls"
    src: [react]
    methods: []
    roots: []
  - date: "2023-03-16"
    label: "Auto-GPT repository starts"
    src: [autogpt]
    methods: []
    roots: []
  - date: "2023-06-08"
    label: "Aider on PyPI (oldest release there)"
    src: [aider]
    methods: []
    roots: []
  - date: "2023-10-10"
    label: "SWE-bench: real GitHub issues as a benchmark"
    src: [swebench]
    methods: []
    roots: []
  - date: "2024-03-12"
    label: "Devin announced as an \"autonomous AI software engineer\""
    src: [devin]
    methods: []
    roots: []
  - date: "2024-05-06"
    label: "SWE-agent paper"
    src: [sweagent]
    methods: []
    roots: []
  - date: "2024-11-24"
    label: "Cursor 0.43 ships an early agent in Composer"
    src: [cursor]
    methods: []
    roots: []
  - date: "2024-11-25"
    label: "Model Context Protocol announced"
    src: [mcp]
    methods: []
    roots: []
  - date: "2025-02-24"
    label: "Claude Code research preview"
    src: [cc-preview]
    methods: []
    roots: []
  - date: "2025-04-16"
    label: "OpenAI Codex CLI announced"
    src: [codex-cli]
    methods: []
    roots: []
  - date: "2025-05-19"
    label: "Microsoft announces Azure SRE Agent"
    src: [azure-sre]
    methods: [agentic-sre]
    roots: [devops]
  - date: "2025-05-22"
    label: "Claude Code generally available"
    src: [cc-ga]
    methods: []
    roots: []
  - date: "2025-10-09"
    label: "Claude Code plugins (commands, subagents, MCP, hooks)"
    src: [plugins]
    methods: [superpowers]
    roots: []
  - date: "2025-10-16"
    label: "Agent Skills announced"
    src: [skills]
    methods: []
    roots: []
sources:
  - id: autogpt
    url: https://github.com/Significant-Gravitas/AutoGPT
    title: "Significant-Gravitas/AutoGPT"
    kind: primary
    checked: 2026-12-14
  - id: aider
    url: https://pypi.org/project/aider-chat/#history
    title: "aider-chat release history (PyPI)"
    kind: primary
    checked: 2026-12-14
  - id: react
    url: https://arxiv.org/abs/2210.03629
    title: "Yao et al.: ReAct (2022-10)"
    kind: primary
    checked: 2026-12-14
  - id: swebench
    url: https://arxiv.org/abs/2310.06770
    title: "Jimenez et al.: SWE-bench (2023-10)"
    kind: primary
    checked: 2026-12-14
  - id: devin
    url: https://cognition.com/blog/introducing-devin
    title: "Cognition: Introducing Devin (2024-03-12)"
    kind: primary
    checked: 2026-12-14
  - id: sweagent
    url: https://arxiv.org/abs/2405.15793
    title: "Yang et al.: SWE-agent (2024-05)"
    kind: primary
    checked: 2026-12-14
  - id: cursor
    url: https://cursor.com/changelog/0-43-x
    title: "Cursor 0.43 changelog: agent in Composer (2024-11-24)"
    kind: primary
    checked: 2026-12-14
  - id: mcp
    url: https://www.anthropic.com/news/model-context-protocol
    title: "Anthropic: Introducing the Model Context Protocol (2024-11-25)"
    kind: primary
    checked: 2026-12-14
  - id: cc-preview
    url: https://www.anthropic.com/news/claude-3-7-sonnet
    title: "Anthropic: Claude 3.7 Sonnet and Claude Code (2025-02-24)"
    kind: primary
    checked: 2026-12-14
  - id: codex-cli
    url: https://openai.com/index/introducing-o3-and-o4-mini/
    title: "OpenAI: Introducing o3 and o4-mini, with Codex CLI (2025-04-16)"
    kind: primary
    checked: 2026-12-14
  - id: cc-ga
    url: https://www.anthropic.com/news/claude-4
    title: "Anthropic: Claude 4, Claude Code GA (2025-05-22)"
    kind: primary
    checked: 2026-12-14
  - id: plugins
    url: https://claude.com/blog/claude-code-plugins
    title: "Claude Code plugins (2025-10-09)"
    kind: primary
    checked: 2026-12-14
  - id: skills
    url: https://claude.com/blog/skills
    title: "Agent Skills (2025-10-16)"
    kind: primary
    checked: 2026-12-14
  - id: azure-sre
    url: https://azure.microsoft.com/en-us/blog/agentic-devops-evolving-software-development-with-github-copilot-and-microsoft-azure/
    title: "Microsoft Azure Blog: Agentic DevOps (2025-05-19)"
    kind: primary
    checked: 2026-12-26
updated: 2026-12-26
---
## What happened

The ReAct pattern (think, call a tool, look at the result, repeat) turned a chat model into something that could act. Auto-GPT showed the idea to a wide audience in 2023; SWE-bench gave it a measurable target using real GitHub issues; Devin in March 2024 put "autonomous software engineer" in a product announcement. By 2025 the practical form had settled into agents that live in the terminal or editor (Aider, Cursor's agent, Claude Code, Codex CLI) and standard ways to extend them: MCP for tools, then plugins, hooks and skills.

## Who was driving

It became mixed. The agent decides which files to read, what to run and how to fix its own errors, often for many steps in a row. The human still states the goal and accepts or rejects the result. How far apart those two points should be is the question every method in the next era answers differently.
