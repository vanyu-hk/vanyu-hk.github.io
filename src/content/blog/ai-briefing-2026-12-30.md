---
title: "AI 早报｜OpenCode API、Qwen 子会话与智能体工具"
description: "OpenCode 的权限化 API、Qwen Code 子会话执行、MS-Agent 任务队列和 LiteLLM 流式修复。"
pubDate: "2026-12-30"
publishedAt: "2026-12-30T08:08+08:00"
tags: ["AI", "AI 早报", "Agent", "开源工具"]
category: "ai"
draft: false
featured: false
cover: "/images/ai-briefing/2026-12-30/vanyu-ai-2026-12-30-zh.png"
coverAlt: "AI 科技早报 2026-12-30"
---

> 采编窗口：北京时间 12 月 29 日 08:00 至 12 月 30 日 08:00（不含结束时刻）。

## AI Brief | OpenCode and agent tools

![AI Brief | OpenCode and agent tools](/images/ai-briefing/2026-12-30/vanyu-ai-2026-12-30-en.png)

1. OpenCode 2.7.0 (Dec 29, 16:51 Beijing): Scripts can call allowlisted API routes with a new permission. Web fetching moves from a standalone tool into Code Mode; subagents wait for background work before reporting. Check permissions before upgrading.

2. Qwen Code 0.34.0 (29th, 09:00): Web Shell can execute approved plans in a fresh sub-session. The sub-session API accepts reasoning effort.

3. MS-Agent 1.7.1 (29th, 14:30): reorder queued tasks, record local Skill edits. Static scan and confirmation on Skill installation/update were removed; runtime safeguards remain.

4. LiteLLM 1.116.0 (30th, 07:57): retains streamed refusals and stops synchronous retries/fallbacks beyond the total timeout.

## AI 早报｜OpenCode 与智能体工具

![AI 早报｜OpenCode 与智能体工具](/images/ai-briefing/2026-12-30/vanyu-ai-2026-12-30-zh.png)

1. OpenCode 2.7.0（12月29日16:51，北京时间）：Code Mode 可通过新权限调用允许的 OpenCode API 路由。网页抓取移入 Code Mode；子代理会等待后台任务完成再汇报。自定义权限的用户升级前应检查配置。

2. Qwen Code 0.34.0（29日09:00）：Web Shell 支持在新子会话执行已批准的计划；子会话接口支持指定推理力度。

3. MS-Agent 1.7.1（29日14:30）：任务队列可拖动排序，记录本地 Skill 修改。Skill 安装、更新的静态扫描及确认步骤被移除，运行时保障仍保留。

4. LiteLLM 1.116.0（30日07:57）：保留流式拒绝响应，修复同步重试和回退超出总超时的问题。

## Sources / 一手来源

- [OpenCode 2.7.0](https://github.com/anomalyco/opencode/releases/tag/v2.7.0): 2026-12-29T08:51:22Z; [official tag API](https://api.github.com/repos/anomalyco/opencode/releases/tags/v2.7.0).
- [Qwen Code 0.34.0](https://github.com/QwenLM/qwen-code/releases/tag/v0.34.0): 2026-12-29T01:00:39Z; [official tag API](https://api.github.com/repos/QwenLM/qwen-code/releases/tags/v0.34.0).
- [MS-Agent 1.7.1](https://github.com/modelscope/ms-agent/releases/tag/v1.7.1): 2026-12-29T06:30:02Z; [official tag API](https://api.github.com/repos/modelscope/ms-agent/releases/tags/v1.7.1).
- [LiteLLM 1.116.0](https://github.com/BerriAI/litellm/releases/tag/v1.116.0): 2026-12-29T23:57:19Z; [official tag API](https://api.github.com/repos/BerriAI/litellm/releases/tags/v1.116.0).

All four are stable software releases, not new model launches. OpenCode API calls are allowlisted and permission-gated. Qwen reasoning effort applies to the sub-session API. MS-Agent removes Skill install/update/restore/source-link static scan and confirmation but retains package validation and runtime safeguards. LiteLLM fixes synchronous Router.completion total timeout; no blanket cost or latency claim.
