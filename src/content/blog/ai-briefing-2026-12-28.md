---
title: "AI 早报｜FastAPI 新增 MCP、自托管助理与代码检查"
description: "FastAPI 稳定更新、Jatayu 和 Axiomlet 项目展示、llama.cpp 采样预发布更新。"
pubDate: "2026-12-28"
publishedAt: "2026-12-28T08:08:16+08:00"
tags: ["AI", "AI 早报", "MCP", "Agent", "开源工具"]
category: "ai"
draft: false
featured: false
cover: "/images/ai-briefing/2026-12-28/vanyu-ai-2026-12-28-zh.png"
coverAlt: "AI 科技早报 2026-12-28"
---

> 采编窗口：北京时间 12 月 27 日 08:00 至 12 月 28 日 08:00（不含结束时刻）。

## AI Brief | MCP & tools

![AI Brief | MCP & tools](/images/ai-briefing/2026-12-28/vanyu-ai-2026-12-28-en.png)

FastAPI 0.169.0 (Dec 27, 20:53 Beijing): adds MCP support via app.mcp() and FastMCP. Patch 0.169.1 (Dec 28, 04:43) fixes request parameter validation.

Jatayu (Dec 27, 23:33): creator's Show HN demo of a self-hosted assistant combining mail, calendar, tasks and an encrypted vault. Beta; mobile apps not yet released. Hosted models receive relevant data.

Axiomlet (Dec 27, 13:56): Show HN demo of deterministic Git patch checks for required tests/docs and architecture boundaries. Not a replacement for tests.

llama.cpp b13735 (Dec 28, 01:59): pre-release optimizes top-k sampling when possible. No claim of overall speedup.

## AI 早报｜MCP 与工具

![AI 早报｜MCP 与工具](/images/ai-briefing/2026-12-28/vanyu-ai-2026-12-28-zh.png)

1. FastAPI 0.169.0（12月27日20:53，北京时间）：新增 app.mcp() 与 FastMCP 支持。0.169.1（28日04:43）修复请求参数校验。

2. Jatayu（27日23:33）：作者在 Show HN 展示自托管个人助理，整合邮件、日历、任务和加密资料库。目前为测试版，手机端尚未正式发布。使用云模型时相关数据会送往服务商。

3. Axiomlet（27日13:56）：Show HN 项目展示，用固定规则检查 Git 变更是否缺测试、文档或违反架构边界，不能替代测试。

4. llama.cpp b13735（28日01:59）：预发布版优化 top-k 采样的候选选择，不代表整体推理速度提升。

## Sources / 一手来源

- [FastAPI 0.169.0](https://github.com/fastapi/fastapi/releases/tag/0.169.0): 2026-12-27T12:53:17Z; [official release or HN timestamp record](https://api.github.com/repos/fastapi/fastapi/releases/tags/0.169.0).
- [FastAPI 0.169.1](https://github.com/fastapi/fastapi/releases/tag/0.169.1): 2026-12-27T20:43:16Z; [official release or HN timestamp record](https://api.github.com/repos/fastapi/fastapi/releases/tags/0.169.1).
- [Jatayu creator showcase](https://news.ycombinator.com/item?id=51074862): 2026-12-27T15:33:31Z; [official release or HN timestamp record](https://hacker-news.firebaseio.com/v0/item/51074862.json).
- [Axiomlet showcase](https://news.ycombinator.com/item?id=51070859): 2026-12-27T05:56:20Z; [official release or HN timestamp record](https://hacker-news.firebaseio.com/v0/item/51070859.json).
- [llama.cpp b13735](https://github.com/ggml-org/llama.cpp/releases/tag/b13735): 2026-12-27T17:59:20Z; [official release or HN timestamp record](https://api.github.com/repos/ggml-org/llama.cpp/releases/tags/b13735).

Jatayu: [repository](https://github.com/harigov/jatayu), [author site](https://getjatayu.app). Axiomlet: [repository](https://github.com/dranzer98/axiomlet). These are dated creator showcases, not claims of initial software release dates. FastAPI 0.169.1 is a patch; llama.cpp b13735 is marked prerelease, not a whole-model benchmark. Hermes v1.1.1 excluded: official published_at Dec 24, despite secondary coverage Dec 27. No verified new model launch included.
