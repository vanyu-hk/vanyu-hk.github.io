---
title: "AI 早报｜Claude 5.6 上线"
description: "Anthropic 发布 Claude Opus 5.6 与 Sonnet 5.6 并同步接入 Claude Code，FineRich 开源文档理解模型权重，MCP Python SDK 2.4.1 修复安全边界。"
pubDate: "2026-12-22"
publishedAt: "2026-12-22T11:54:12+08:00"
tags: ["AI", "AI 早报"]
category: "ai"
draft: false
featured: false
cover: "/images/ai-briefing/2026-12-22/vanyu-ai-2026-12-22-zh.png"
coverAlt: "AI 早报｜Claude 5.6 上线"
---

## AI 早报｜Claude 5.6 上线

![AI 早报｜Claude 5.6 上线](/images/ai-briefing/2026-12-22/vanyu-ai-2026-12-22-zh.png)

1. Claude Opus 5.6 和 Sonnet 5.6 上线了。用免费版 Claude 的话，默认就是 Sonnet 5.6。Claude Platform API 仍按每百万输入／输出 token 计费：Opus 4／20 美元，Sonnet 2／10 美元。北京时间 12 月 22 日 03:35 发布的 Claude Code 2.1.354 已加入这两款模型；企业版在 Claude Code 里需要管理员先启用。

2. 北京时间 12 月 21 日 17:14 至 18:11，FineRich 公开了 4B、8B 和 27B 三档模型权重，专门读取扫描件、演示文稿、图表等文字密集的图片。这次是开放权重，不是上线托管服务。

3. 北京时间 12 月 21 日 21:12，MCP Python SDK 2.4.1 发布。它会限制过长的日志，并更早拒绝嵌套过深的 JSON 请求。这是开发工具更新，不是新模型。

**来源链接：**

- <https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6>
- <https://github.com/anthropics/claude-code/releases/tag/v2.1.354>
- <https://github.com/inclusionAI/FineRich>
- <https://huggingface.co/inclusionAI/finerich_27B>
- <https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.1>

*话题标签：AI早报 · Claude · FineRich · MCP*

---

## AI Brief | Claude 5.6

![AI Brief | Claude 5.6](/images/ai-briefing/2026-12-22/vanyu-ai-2026-12-22-en.png)

1. Claude Opus 5.6 and Sonnet 5.6 are out. Start with Sonnet if you use the free Claude app; it’s now the default. On the Claude Platform API, input/output prices per million tokens stay at $4/$20 for Opus and $2/$10 for Sonnet. Claude Code 2.1.354 added both models at 03:35 Beijing time on Dec 22; enterprise admins need to enable them first in Claude Code.

2. FineRich published model weights in 4B, 8B and 27B sizes, between 17:14 and 18:11 Beijing time on Dec 21. It is designed to read images packed with text, such as scanned documents, slides and charts. This is a weight release, not a hosted product launch.

3. MCP’s Python SDK 2.4.1 shipped at 21:12 Beijing time on Dec 21. The patch limits oversized log messages and rejects excessively nested JSON earlier in the request flow. It’s a developer update, not a new AI model.

**Sources:**

- <https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6>
- <https://github.com/anthropics/claude-code/releases/tag/v2.1.354>
- <https://github.com/inclusionAI/FineRich>
- <https://huggingface.co/inclusionAI/finerich_27B>
- <https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.1>

*Topics: AINews · Claude · FineRich · MCP*

---

## 一手来源 / Source audit

Window: [2026-12-21 00:00 UTC, 2026-12-22 00:00 UTC).
Anthropic first-party launch is dated Dec 21 US time. The official Claude Code v2.1.354 tag confirms the model rollout by 19:35:06 UTC (Dec 22 03:35:06 Beijing); this is a tooling release timestamp, not an asserted blog publication minute. Checked Free default versus enterprise opt-in specifically in Claude Code. Prices are USD per million input/output tokens, native standard API rates, not fast mode or cloud provider pricing.
Hugging Face model commit histories show the actual weight uploads: FineRich-27B 09:14:21 UTC, 4B 10:08:39 UTC, 8B 10:11:01 UTC, all Dec 21. Earlier repository creation and paper publication are not counted as this release. No hosted launch or benchmark ranking claimed.
MCP Python SDK v2.4.1: official tag API published_at 2026-12-21T13:12:47Z (21:12:47 Beijing). Checked the release notes’ Streamable HTTP parsing and formatted log bounds. OpenCode 2.6.6 excluded (Dec 20 07:28:46 UTC), and no duplicate story for Claude's cloud availability.

- [Anthropic launch](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [Claude Code release notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.354)
- [FineRich project (official)](https://github.com/inclusionAI/FineRich)
- [FineRich weights](https://huggingface.co/inclusionAI/finerich_27B)
- [MCP release notes](https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.1)
- [Claude Code timestamp (API)](https://api.github.com/repos/anthropics/claude-code/releases/tags/v2.1.354)
- [MCP timestamp (API)](https://api.github.com/repos/modelcontextprotocol/python-sdk/releases/tags/v2.4.1)
- [FineRich 4B commits](https://huggingface.co/api/models/inclusionAI/finerich_4B/commits/main)
- [FineRich 8B commits](https://huggingface.co/api/models/inclusionAI/finerich_8B/commits/main)
- [FineRich 27B commits](https://huggingface.co/api/models/inclusionAI/finerich_27B/commits/main)
