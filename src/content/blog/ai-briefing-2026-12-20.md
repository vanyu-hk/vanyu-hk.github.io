---
title: "AI 早报｜Claude Code 开放 MCP 技能"
description: "Claude Code 2.1.353 正式开放 MCP 服务器技能，OpenRouter 上架 INTELLECT-4，Ollama 支持 Muse Glimmer 1.5，OpenAI Python SDK 优化流式缓存。"
pubDate: "2026-12-20"
tags: ["AI", "AI 早报"]
category: "ai"
draft: false
featured: false
cover: "/images/ai-briefing/2026-12-20/vanyu-ai-2026-12-20-zh.png"
coverAlt: "AI 早报｜Claude Code 开放 MCP 技能"
---

## AI 早报｜Claude Code 开放 MCP 技能

![AI 早报｜Claude Code 开放 MCP 技能](/images/ai-briefing/2026-12-20/vanyu-ai-2026-12-20-zh.png)

### 01 MCP 技能结束预览

Claude Code 2.1.353 将 MCP 服务器提供的技能转为正式可用。开发者可以使用所连接的服务器提供的技能。

[查看官方来源](https://github.com/anthropics/claude-code/releases/tag/v2.1.353)

### 02 INTELLECT-4 接入 API

OpenRouter 上架 Prime Intellect 的 INTELLECT-4，提供付费和免费入口。这次更新是接入 OpenRouter，不是模型首发。

[查看官方来源](https://openrouter.ai/prime-intellect/intellect-4)

### 03 Ollama 新增 Muse 支持

Ollama v0.40.25 新增对 Muse Glimmer 1.5 的支持。这是 Ollama 的兼容性更新，不是模型首发。

[查看官方来源](https://github.com/ollama/ollama/releases/tag/v0.40.25)

### 04 Python SDK 优化流式响应

OpenAI Python SDK v3.74.1 在读取 Responses 流时避免重复复制不断累积的文本。这是 SDK 优化，不意味着模型推理变快。

[查看官方来源](https://github.com/openai/openai-python/releases/tag/v3.74.1)

*话题标签：AI早报 · ClaudeCode · MCP · Ollama · OpenRouter*

---

## AI Brief｜MCP Skills

![AI Brief｜MCP Skills](/images/ai-briefing/2026-12-20/vanyu-ai-2026-12-20-en.png)

### 01 Claude Code v2.1.353

Claude Code 2.1.353 makes skills supplied by MCP servers generally available. Developers can use skills exposed by a server they connect to.

[Official source](https://github.com/anthropics/claude-code/releases/tag/v2.1.353)

### 02 INTELLECT-4 joins the API

OpenRouter listed Prime Intellect’s INTELLECT-4 with paid and free endpoints. This is API availability on OpenRouter, not the model’s first announcement.

[Official source](https://openrouter.ai/prime-intellect/intellect-4)

### 03 Ollama adds Muse support

Ollama v0.40.25 adds support for Muse Glimmer 1.5. This is a change in Ollama support, not a new release of the model itself.

[Official source](https://github.com/ollama/ollama/releases/tag/v0.40.25)

### 04 Python SDK stream update

OpenAI Python SDK v3.74.1 avoids copying the growing text buffer while draining Responses streams. This is an SDK optimization, not a new model or a claim that inference is faster.

[Official source](https://github.com/openai/openai-python/releases/tag/v3.74.1)

*Topics: AINews · ClaudeCode · MCP · Ollama · OpenRouter*

---

## 一手来源 / Source audit

Window: [2026-12-19 00:00 UTC, 2026-12-20 00:00 UTC). Beijing = UTC+8.

- [ANTHROPIC](https://github.com/anthropics/claude-code/releases/tag/v2.1.353): Dec 19 04:34:55 Beijing / Dec 18 20:34:55 UTC. [Timing record](https://api.github.com/repos/anthropics/claude-code/releases/tags/v2.1.353).

- [OPENROUTER](https://openrouter.ai/prime-intellect/intellect-4): Dec 19 10:07:52 Beijing / Dec 19 02:07:52 UTC. [Timing record](https://openrouter.ai/api/v1/models).

- [OLLAMA](https://github.com/ollama/ollama/releases/tag/v0.40.25): Dec 19 17:09:59 Beijing / Dec 19 09:09:59 UTC. [Timing record](https://api.github.com/repos/ollama/ollama/releases/tags/v0.40.25).

- [OPENAI](https://github.com/openai/openai-python/releases/tag/v3.74.1): Dec 19 05:48:54 Beijing / Dec 18 21:48:54 UTC. [Timing record](https://api.github.com/repos/openai/openai-python/releases/tags/v3.74.1).

GitHub times use published_at, not created_at. OpenRouter uses the provider’s model-listing metadata; the originator dated its announcement December 18: https://www.primeintellect.ai/blog/intellect-4 . The four items are respectively a GA feature in a version release, platform availability, inference-runner support, and an SDK patch. Excluded: out-of-window Transformers v5.27.1 and llama.cpp v1.1.1; the Google Spanner article had no independently confirmed timestamp with timezone.
