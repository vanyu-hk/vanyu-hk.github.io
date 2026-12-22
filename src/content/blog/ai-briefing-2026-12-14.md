---
title: "AI 早报｜本地助手重启时，ComfyUI 先留住消息"
description: "ComfyUI Frontend 1.61.20 支持重启暂存对话消息，Deep Agents Code 增强 MCP 容错，LiteLLM 优化多副本账本投递。"
pubDate: "2026-12-14"
tags: ["AI", "AI 早报"]
category: "ai"
draft: false
featured: false
cover: "/images/ai-briefing/2026-12-14/vanyu-ai-2026-12-14-zh.png"
coverAlt: "AI 早报｜本地助手重启时，ComfyUI 先留住消息"
---

## AI 早报｜本地助手重启时，ComfyUI 先留住消息

![AI 早报｜本地助手重启时，ComfyUI 先留住消息](/images/ai-briefing/2026-12-14/vanyu-ai-2026-12-14-zh.png)

12.13 08:00 → 12.14 08:00 (UTC+8)

1. **ComfyUI Frontend 1.61.20**：本地智能体重启时，先暂存新对话消息，不立即发送。 这是本地智能体的前端修复，不涉及图片生成模型。 [官方说明](https://github.com/Comfy-Org/ComfyUI_frontend/releases/tag/v1.61.20)
2. **Deep Agents Code 0.2.24**：MCP 服务加载失败时，Claude 对话仍可继续。 新版还把部分初始化工作推迟到首屏显示之后。 [官方说明](https://github.com/langchain-ai/deepagents/releases/tag/deepagents-code%3D%3D0.2.24)
3. **LiteLLM 1.113.4**：多副本部署时，同一时间只由一个副本投递账本记录。 改变的是用量账本的投递方式，不是模型定价。 [官方说明](https://github.com/BerriAI/litellm/releases/tag/v1.113.4)

*话题标签：AI早报 · 开源AI · 开发工具*

---

## AI Briefing | ComfyUI holds chats during restarts

![AI Briefing | ComfyUI holds chats during restarts](/images/ai-briefing/2026-12-14/vanyu-ai-2026-12-14-en.png)

12.13 08:00 → 12.14 08:00 (UTC+8)

1. **ComfyUI Frontend 1.61.20:** Holds a new chat message while the local agent restarts, instead of trying to send it immediately. This is a frontend fix for the local agent, not a change to image generation. [Release notes](https://github.com/Comfy-Org/ComfyUI_frontend/releases/tag/v1.61.20)
2. **Deep Agents Code 0.2.24:** Claude threads can stay usable even when an MCP server fails to load. The update also defers some startup work until after the first frame. [Release notes](https://github.com/langchain-ai/deepagents/releases/tag/deepagents-code%3D%3D0.2.24)
3. **LiteLLM 1.113.4:** Only one replica at a time now delivers entries from the spending ledger. This changes how spending records are delivered, not model prices. [Release notes](https://github.com/BerriAI/litellm/releases/tag/v1.113.4)

*Topics: AIBriefing · OpenSourceAI · DeveloperTools*

---

## 一手来源 / Source audit

窗口：2026-12-13T00:00:00Z（含）至 2026-12-14T00:00:00Z（不含）。以官方 GitHub Releases API 的 published_at 核对入窗，并复读原始版本说明。

- [ComfyUI Frontend 1.61.20](https://github.com/Comfy-Org/ComfyUI_frontend/releases/tag/v1.61.20)｜2026-12-13T07:38:06Z｜北京时间 12-13 15:38:06｜[官方 API](https://api.github.com/repos/Comfy-Org/ComfyUI_frontend/releases/tags/v1.61.20)
- [Deep Agents Code 0.2.24](https://github.com/langchain-ai/deepagents/releases/tag/deepagents-code%3D%3D0.2.24)｜2026-12-13T08:17:20Z｜北京时间 12-13 16:17:20｜[官方 API](https://api.github.com/repos/langchain-ai/deepagents/releases/tags/deepagents-code%3D%3D0.2.24)
- [LiteLLM 1.113.4](https://github.com/BerriAI/litellm/releases/tag/v1.113.4)｜2026-12-13T04:22:53Z｜北京时间 12-13 12:22:53｜[官方 API](https://api.github.com/repos/BerriAI/litellm/releases/tags/v1.113.4)
