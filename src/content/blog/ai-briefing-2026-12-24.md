---
title: "AI 早报｜Codex CLI 与 Kimi Code 更新"
description: "Codex 命令行支持推理强度与 MCP 任务进度；Kimi Code CLI 和 Desktop 更新；GPT-5.6 部分客户端模型退役。"
pubDate: "2026-12-24"
publishedAt: "2026-12-24T08:03:43+08:00"
tags: ["AI", "AI 早报", "Codex", "Kimi"]
category: "ai"
draft: false
featured: false
cover: "/images/ai-briefing/2026-12-24/vanyu-ai-2026-12-24-zh.png"
coverAlt: "AI 早报｜Codex CLI 与 Kimi Code 更新"
---

> 采编窗口：北京时间 12 月 23 日 08:00 至 12 月 24 日 08:00（不含结束时刻）。按官方发布记录整理。

## AI Brief | Coding agent upgrades

![AI Brief | Coding agent upgrades](/images/ai-briefing/2026-12-24/vanyu-ai-2026-12-24-en.png)

1. Codex CLI 0.180.0 (Dec 23, 09:47 Beijing) adds command-line reasoning-effort controls for exec and review, as well as live progress for long-running MCP tasks. Local exec also supports more configuration controls. Eligible workspace-write sessions use automatic approval review by default, subject to explicit or managed policies.

2. Kimi Code CLI 2.11.0 (Dec 23, 18:10 Beijing) supports multiple candidate subagent models, with selection rules and per-model thinking effort. An optional experimental reviewer evaluates Bash and MCP calls before execution. Compatible ACP editors can steer an ongoing turn.

3. Kimi Code Desktop 1.8.0 (Dec 23, 18:18 Beijing) adds model-specific output and thinking settings, configurable image/video input support, Git-based plugin installation and a multi-model subagent selector.

4. OpenAI confirmed its previously announced retirement of GPT-5.6 Sol in Chat and Sol/Terra in Work and Codex for eligible paid users. The scheduled start was Dec 24, 02:00 Beijing (Dec 23, 10 AM Pacific). Affected Codex threads switch on the next message if a supported replacement is available. GPT-5.6 Luna remains in Work/Codex; Daybreak Blue and UAE inference-residency exceptions apply. API is unaffected.

## AI早报｜编程助手更新

![AI早报｜编程助手更新](/images/ai-briefing/2026-12-24/vanyu-ai-2026-12-24-zh.png)

1. 北京时间 12 月 23 日 09:47，Codex CLI 0.180.0 发布。exec 和 review 支持命令行指定推理强度，长时间运行的 MCP 任务支持实时进度；本地 exec 增加更多配置选项。符合条件的 workspace-write 会话默认自动审查审批请求，仍遵循显式选择及管理策略。

2. 12 月 23 日 18:10，Kimi Code CLI 2.11.0 发布。子 Agent 可以配置多个候选模型、各模型推理强度和选择规则。实验性工具审批审查可评估 Bash 和 MCP 调用；兼容 ACP 的编辑器可在任务运行中补充指令。

3. 12 月 23 日 18:18，Kimi Code Desktop 1.8.0 发布。支持按模型配置输出长度、推理强度和图像/视频输入能力、从 Git 仓库安装插件，并增加子 Agent 多模型选择。

4. OpenAI 确认已实施此前公布的 GPT-5.6 退役计划：符合条件的付费用户在 Chat 中不再使用 Sol，在 Work 和 Codex 中不再使用 Sol 和 Terra。原定启动时间为北京时间 12 月 24 日 02:00（美西 12 月 23 日 10:00）。有兼容替代模型的 Codex 旧线程在下次发送消息时切换。Luna 保留在 Work/Codex；Daybreak Blue 及阿联酋推理驻留工作区有例外。API 不受影响。

## Sources / 一手来源

- [Codex CLI 0.180.0](https://github.com/openai/codex/releases/tag/rust-v0.180.0)
- [Kimi Code CLI 2.11.0](https://github.com/MoonshotAI/kimi-code/releases/tag/%40moonshot-ai/kimi-code%402.11.0)
- [Kimi Code Desktop 1.8.0](https://github.com/MoonshotAI/kimi-code/releases/tag/kimi-code-desktop%401.8.0)
- [OpenAI model release notes](https://help.openai.com/en/articles/9624314-model-release-notes)
