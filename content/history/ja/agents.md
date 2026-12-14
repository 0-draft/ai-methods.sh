---
title: "エージェントの時代: AI がループを回す"
summary: "リポジトリを読み、ファイルを編集し、コマンドを実行し、失敗したらやり直すところまでツールが自分でやるようになった。人間の仕事は、計画の承認と差分のレビューに寄っていった。"
events:
  - label: "ReAct: 推論とツール実行を交互に回す"
  - label: "Auto-GPT のリポジトリが始まる"
  - label: "Aider が PyPI に (確認できる最古の版)"
  - label: "SWE-bench: 実際の GitHub issue をベンチマークに"
  - label: "Devin が \"autonomous AI software engineer\" として発表される"
  - label: "SWE-agent 論文"
  - label: "Cursor 0.43 が Composer に初期のエージェントを入れる"
  - label: "Model Context Protocol 発表"
  - label: "Claude Code の research preview"
  - label: "OpenAI Codex CLI 発表"
  - label: "Claude Code が一般提供に"
  - label: "Claude Code のプラグイン (コマンド、サブエージェント、MCP、hooks)"
  - label: "Agent Skills 発表"
---
## 何が起きたか

考え、ツールを呼び、結果を見て、また考える。ReAct のこの型によって、チャットのモデルが手を動かせるようになった。2023 年に Auto-GPT がこの発想を広く見せ、SWE-bench が実際の GitHub issue を使って測れる目標を与えた。2024 年 3 月には Devin が「自律的なソフトウェアエンジニア」を製品の発表に掲げた。2025 年までに実用の形は、ターミナルやエディタに住むエージェント (Aider、Cursor のエージェント、Claude Code、Codex CLI) と、それを拡張する標準の仕組みに落ち着いた。ツールのための MCP があり、その後にプラグイン、hooks、skills が続いた。

## 誰が運転していたか

混在になった。どのファイルを読み、何を実行し、自分のエラーをどう直すかはエージェントが決め、それを何ステップも続けて行う。目的を示し、結果を受け入れるか突き返すかは、まだ人間が決める。この 2 点の間をどこまで空けるかという問いに、次の時代の手法はそれぞれ違う答えを出している。
