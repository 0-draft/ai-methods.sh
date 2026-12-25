---
title: "エージェントの時代: AI がループを実行する"
summary: "リポジトリを読み、ファイルを編集し、コマンドを実行し、失敗したらやり直すところまでツールが自動で行うようになった。人間の仕事は、計画の承認と差分のレビューが中心になった。"
events:
  - label: "ReAct: 推論とツール実行を交互に行う"
  - label: "Auto-GPT のリポジトリが始まる"
  - label: "Aider が PyPI で公開 (確認できる最古の版)"
  - label: "SWE-bench: 実際の GitHub issue をベンチマーク化"
  - label: "Devin が \"autonomous AI software engineer\" として発表される"
  - label: "SWE-agent 論文"
  - label: "Cursor 0.43 が Composer に初期のエージェントを入れる"
  - label: "Model Context Protocol 発表"
  - label: "Claude Code の research preview"
  - label: "OpenAI Codex CLI 発表"
  - label: "Microsoft が Azure SRE Agent を発表"
  - label: "Claude Code が一般提供に"
  - label: "Claude Code のプラグイン (コマンド、サブエージェント、MCP、hooks)"
  - label: "Agent Skills 発表"
---
## 経緯

推論し、ツールを呼び出し、結果を確認して、再び推論する。ReAct のこの型によって、チャットのモデルが操作を実行できるようになった。2023 年に Auto-GPT がこの発想を広く見せ、SWE-bench が実際の GitHub issue を使って測れる目標を与えた。2024 年 3 月には Devin が「自律的なソフトウェアエンジニア」を製品の発表に掲げた。2025 年までに実用の形は、ターミナルやエディタ上で動作するエージェント (Aider、Cursor のエージェント、Claude Code、Codex CLI) と、それを拡張する標準の仕組みに収束した。ツールのための MCP があり、その後にプラグイン、hooks、skills が続いた。

## 誰が運転していたか

混在になった。どのファイルを読み、何を実行し、自分のエラーをどう直すかはエージェントが決め、それを何ステップも続けて行う。目的を示し、結果を受け入れるか差し戻すかは、引き続き人間が決める。この 2 点の間をどこまで広げるかという問いに、次の時代の手法はそれぞれ違う答えを出している。
