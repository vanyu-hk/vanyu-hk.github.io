---
title: "AI 早报｜Claude 使用数据改为月更"
description: "Anthropic 经济指数改为月度发布，Codex CLI 0.178.0 调整默认模型，Claude Code 钩子支持附件路径，LangChain 强化 PII 遮盖。"
pubDate: "2026-12-16"
tags: ["AI", "AI 早报"]
category: "ai"
draft: false
featured: false
cover: "/images/ai-briefing/2026-12-16/vanyu-ai-2026-12-16-zh.png"
coverAlt: "AI 早报｜Claude 使用数据改为月更"
---

## AI 早报｜Claude 使用数据改为月更

![AI 早报｜Claude 使用数据改为月更](/images/ai-briefing/2026-12-16/vanyu-ai-2026-12-16-zh.png)

12.15 08:00 → 12.16 08:00 (UTC+8)

1. **Anthropic Economic Index**：Claude 使用数据改为每月发布。本期覆盖到 2026 年 10 月。 最常见的 1% 任务占 Claude 对话的比例，约从 2024 年 10 月的 32% 降至 2026 年 10 月的 26%。 [官方说明](https://www.anthropic.com/research/economic-index-data-release-december-2026)
2. **Codex CLI 0.178.0**：符合条件且未指定模型的账号，开启新对话时默认使用 GPT-6.3 Astra。 也可只切换当前对话的模型，不改已保存的默认设置。 [官方说明](https://github.com/openai/codex/releases/tag/rust-v0.178.0)
3. **Claude Code 2.1.348**：提交提示词时触发的钩子，现在可读取随提示词发送的图片和文档的文件路径。 自定义流程可以据此区分带附件的请求和纯文本请求。 [官方说明](https://github.com/anthropics/claude-code/releases/tag/v2.1.348)
4. **LangChain 1.7.0**：PIIMiddleware 会先遮盖输出中配置的个人信息，再流式发送或保存。 使用前先核对中间件配置了哪些信息类型。 [官方说明](https://github.com/langchain-ai/langchain/releases/tag/langchain%3D%3D1.7.0)

*话题标签：AI早报 · Claude · Codex · LangChain*

---

## AI Briefing | Claude usage data goes monthly

![AI Briefing | Claude usage data goes monthly](/images/ai-briefing/2026-12-16/vanyu-ai-2026-12-16-en.png)

12.15 08:00 → 12.16 08:00 (UTC+8)

1. **Anthropic Economic Index:** Claude usage data is moving to a monthly release cycle. This edition covers through October 2026. The top 1% of tracked tasks accounted for about 32% of Claude conversations in October 2024 and 26% in October 2026. [Official notes](https://www.anthropic.com/research/economic-index-data-release-december-2026)
2. **Codex CLI 0.178.0:** New chats default to GPT-6.3 Astra for eligible accounts without a model configured. The release also adds a way to switch models for the current thread without changing the saved default. [Official notes](https://github.com/openai/codex/releases/tag/rust-v0.178.0)
3. **Claude Code 2.1.348:** Prompt-submit hooks can now receive the file paths of images and documents attached to a prompt. This lets custom workflows distinguish prompts with attachments from text-only ones. [Official notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.348)
4. **LangChain 1.7.0:** PIIMiddleware now redacts selected personal data from outputs before streaming or storage. Review what your middleware is configured to detect before relying on it. [Official notes](https://github.com/langchain-ai/langchain/releases/tag/langchain%3D%3D1.7.0)

*Topics: AIBriefing · Claude · Codex · LangChain*

---

## 一手来源 / Source audit

Window: [2026-12-15T00:00:00Z, 2026-12-16T00:00:00Z).

- [Anthropic Economic Index](https://www.anthropic.com/research/economic-index-data-release-december-2026) · 2026-12-15T00:00:00.000Z · 2026-12-15 08:00:00 UTC+8 · official article publication metadata (date normalized to midnight UTC); page updated at 10:00:13 UTC the same day · [timestamp evidence](https://www.anthropic.com/research/economic-index-data-release-december-2026)
- [Codex CLI 0.178.0](https://github.com/openai/codex/releases/tag/rust-v0.178.0) · 2026-12-15T22:13:51Z · 2026-12-16 06:13:51 UTC+8 · official Releases API published_at and stable tag release notes · [timestamp evidence](https://api.github.com/repos/openai/codex/releases?per_page=15)
- [Claude Code 2.1.348](https://github.com/anthropics/claude-code/releases/tag/v2.1.348) · 2026-12-15T20:07:02Z · 2026-12-16 04:07:02 UTC+8 · official Releases API published_at and stable tag release notes · [timestamp evidence](https://api.github.com/repos/anthropics/claude-code/releases?per_page=15)
- [LangChain 1.7.0](https://github.com/langchain-ai/langchain/releases/tag/langchain%3D%3D1.7.0) · 2026-12-15T00:01:25Z · 2026-12-15 08:01:25 UTC+8 · official Releases API published_at and stable tag release notes · [timestamp evidence](https://api.github.com/repos/langchain-ai/langchain/releases?per_page=15)

Excluded: Skydive was announced Dec 14 at 19:35:44 UTC, before the window; the Anthropic companion report is grouped with its data release; prereleases and narrow maintenance fixes omitted.
