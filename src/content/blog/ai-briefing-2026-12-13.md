---
title: "AI 早报｜Hermes 接入 Gemini 语音转写"
description: "Hermes Agent 1.0.3 内置 Gemini Transcribe 1 语音转写，LangGraph 1.3.3、LiteLLM 与 langchain-openai 发布稳定性修复。"
pubDate: "2026-12-13"
tags: ["AI", "AI 早报"]
category: "ai"
draft: false
featured: false
cover: "/images/ai-briefing/2026-12-13/vanyu-ai-2026-12-13-zh.png"
coverAlt: "AI 早报｜Hermes 接入 Gemini 语音转写"
---

## AI 早报｜Hermes 接入 Gemini 语音转写

![AI 早报｜Hermes 接入 Gemini 语音转写](/images/ai-briefing/2026-12-13/vanyu-ai-2026-12-13-zh.png)

12.12 08:00 → 12.13 08:00 (UTC+8)

1. **Hermes Agent 1.0.3**：Gemini Transcribe 1 成为内置语音转文字选项。 稳定版还支持在终端语音模式中选择麦克风和扬声器。 [官方说明](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.3)
2. **LangGraph 1.3.3**：修复同一会话记录线程上两个任务不能都跑完的问题。 修复针对 TranscriptChannel 线程，不代表所有并发模式都有变化。 [官方说明](https://github.com/langchain-ai/langgraph/releases/tag/1.3.3)
3. **LiteLLM 1.113.3**：修复 GPT 模型通过 AWS Bedrock 调用时丢失网页搜索工具的问题。 通过 Bedrock 调用网页搜索仍需相应的 IAM 权限。 [官方说明](https://github.com/BerriAI/litellm/releases/tag/v1.113.3)
4. **langchain-openai 1.8.9**：调用 OpenAI 官方 API 时，默认要求明确的结束信号。 公告指的是 OpenAI 官方 API，不是所有兼容接口。 [官方说明](https://github.com/langchain-ai/langchain/releases/tag/langchain-openai%3D%3D1.8.9)

*话题标签：AI早报 · 开源AI · 开发工具*

---

## AI Briefing | Gemini transcription lands in Hermes

![AI Briefing | Gemini transcription lands in Hermes](/images/ai-briefing/2026-12-13/vanyu-ai-2026-12-13-en.png)

12.12 08:00 → 12.13 08:00 (UTC+8)

1. **Hermes Agent 1.0.3:** Gemini Transcribe 1 joins Hermes as a built-in option for turning speech into text. The stable update also adds microphone and speaker selection for voice in the terminal. [Release notes](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.3)
2. **LangGraph 1.3.3:** Two runs on the same transcript thread can now both finish. The fix applies to TranscriptChannel threads; it is not a blanket change to concurrent runs. [Release notes](https://github.com/langchain-ai/langgraph/releases/tag/1.3.3)
3. **LiteLLM 1.113.3:** Fixes a bug that dropped the web search tool for GPT models on AWS Bedrock. Bedrock callers still need the relevant IAM permission to use web search. [Release notes](https://github.com/BerriAI/litellm/releases/tag/v1.113.3)
4. **langchain-openai 1.8.9:** Now expects an explicit finish signal by default when calling the official OpenAI API. The default described in the release is for the official OpenAI API, not all compatible endpoints. [Release notes](https://github.com/langchain-ai/langchain/releases/tag/langchain-openai%3D%3D1.8.9)

*Topics: AIBriefing · OpenSourceAI · DeveloperTools*

---

## 一手来源 / Source audit

窗口：2026-12-12T00:00:00Z（含）至 2026-12-13T00:00:00Z（不含）。逐条复查官方 GitHub tag API 的 published_at。

- [Hermes Agent 1.0.3](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.3)｜2026-12-12T20:35:40Z｜北京时间 12-13 04:35:40｜[官方 API](https://api.github.com/repos/NousResearch/hermes-agent/releases/tags/v1.0.3)
- [LangGraph 1.3.3](https://github.com/langchain-ai/langgraph/releases/tag/1.3.3)｜2026-12-12T00:30:23Z｜北京时间 12-12 08:30:23｜[官方 API](https://api.github.com/repos/langchain-ai/langgraph/releases/tags/1.3.3)
- [LiteLLM 1.113.3](https://github.com/BerriAI/litellm/releases/tag/v1.113.3)｜2026-12-12T04:39:42Z｜北京时间 12-12 12:39:42｜[官方 API](https://api.github.com/repos/BerriAI/litellm/releases/tags/v1.113.3)
- [langchain-openai 1.8.9](https://github.com/langchain-ai/langchain/releases/tag/langchain-openai%3D%3D1.8.9)｜2026-12-12T00:52:04Z｜北京时间 12-12 08:52:04｜[官方 API](https://api.github.com/repos/langchain-ai/langchain/releases/tags/langchain-openai%3D%3D1.8.9)
