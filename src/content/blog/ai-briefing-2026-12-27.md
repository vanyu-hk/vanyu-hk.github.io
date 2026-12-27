---
title: "AI 早报｜Qwen Code 智能体团队面板与 Skill 更新"
description: "Qwen Code 0.32.0、LobeHub 2.3.12、OpenCode Rust 客户端预览和 LangChain Core 维护更新。"
pubDate: "2026-12-27"
publishedAt: "2026-12-27T08:03:19+08:00"
tags: ["AI", "AI 早报", "Qwen Code", "Agent"]
category: "ai"
draft: false
featured: false
cover: "/images/ai-briefing/2026-12-27/vanyu-ai-2026-12-27-zh.png"
coverAlt: "AI 科技早报 2026-12-27"
---

> 采编窗口：北京时间 12 月 26 日 08:00 至 12 月 27 日 08:00（不含结束时刻）。

## AI Brief | Agent tools

![AI Brief | Agent tools](/images/ai-briefing/2026-12-27/vanyu-ai-2026-12-27-en.png)

Qwen Code 0.32.0 (Dec 26, 15:10 Beijing): Web Shell shows team progress, owners and blockers. Skills run from installed paths, not per-turn copies.

LobeHub 2.3.12 (Dec 26, 12:31): expanded remote viewing, editable memory and Skill version history (latest 100). Shared-device command execution can require approval.

OpenCode native preview 10 (Dec 26, 20:11): the Rust terminal client fixes local plugin paths and late ACP messages; bundles server 2.6.7. Preview; not all platforms tested interactively.

LangChain Core 1.9.7 (Dec 27, 06:43): fixes default properties in BaseTool.args. Maintenance patch.

## AI 早报｜智能体工具

![AI 早报｜智能体工具](/images/ai-briefing/2026-12-27/vanyu-ai-2026-12-27-zh.png)

1. Qwen Code 0.32.0（12月26日15:10，北京时间）：Web Shell 增加会话级智能体团队面板，显示任务进度、负责人和阻塞情况。Skill 不再每轮复制，而是从安装目录运行，依赖旧行为的工作流需要检查。

2. LobeHub 2.3.12（12月26日12:31）：扩展远程视图设备范围、记忆编辑控制和 Skill 版本历史（保留最近100版）；共享设备执行命令可要求审批。

3. OpenCode 原生预览版 10（12月26日20:11）：Rust 终端客户端修复本地插件路径和 ACP 消息传递，内置 2.6.7 服务端。仍属预览版，未对所有平台完成交互实测。

4. LangChain Core 1.9.7（12月27日06:43）：修复 BaseTool.args 默认属性；属于维护更新，不是模型发布。

## Sources / 一手来源

- [Qwen Code 0.32.0](https://github.com/QwenLM/qwen-code/releases/tag/v0.32.0): 2026-12-26T07:10:05Z; [official Releases API, matching tagged record published_at](https://api.github.com/repos/QwenLM/qwen-code/releases?per_page=5).
- [LobeHub 2.3.12](https://github.com/lobehub/lobehub/releases/tag/v2.3.12): 2026-12-26T04:31:02Z; [official Releases API, matching tagged record published_at](https://api.github.com/repos/lobehub/lobe-chat/releases?per_page=5).
- [OpenCode native preview 10](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.10): 2026-12-26T12:11:03Z; [official Releases API, matching tagged record published_at](https://api.github.com/repos/anomalyco/opencode/releases?per_page=5).
- [LangChain Core 1.9.7](https://github.com/langchain-ai/langchain/releases/tag/langchain-core%3D%3D1.9.7): 2026-12-26T22:43:08Z; [official Releases API, matching tagged record published_at](https://api.github.com/repos/langchain-ai/langchain/releases?per_page=5).

> 时间为 GitHub Releases API 对应版本的 published_at（UTC），非创建日期。已核对官方版本页；OpenCode 为预览版，LangChain 为维护更新。
