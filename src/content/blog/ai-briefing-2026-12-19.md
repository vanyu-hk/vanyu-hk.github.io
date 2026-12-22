---
title: "AI 早报｜ChatGPT 语音能看屏幕了"
description: "OpenAI 推出 GPT-Live-1.2 实时视频与屏幕共享并揭秘 Intelligent UI 架构，Hugging Face 开源 Qwen4 LoRA，LangGraph 更新 ToolNode。"
pubDate: "2026-12-19"
tags: ["AI", "AI 早报"]
category: "ai"
draft: false
featured: false
cover: "/images/ai-briefing/2026-12-19/vanyu-ai-2026-12-19-zh.png"
coverAlt: "AI 早报｜ChatGPT 语音能看屏幕了"
---

## AI 早报｜ChatGPT 语音能看屏幕了

![AI 早报｜ChatGPT 语音能看屏幕了](/images/ai-briefing/2026-12-19/vanyu-ai-2026-12-19-zh.png)

### 01 GPT-Live-1.2

边说边开摄像头，或者共享手机屏幕，ChatGPT 语音现在能看着你正在操作的界面回答。OpenAI 表示，iOS 和 Android 的 Plus、Pro、Business 和 Enterprise 可使用实时视频与屏幕共享；开发者也可以在 API 里接入实时视频。

[查看官方来源](https://openai.com/index/introducing-gpt-live-1-2/)

### 02 Intelligent UI

OpenAI 发文解释了聊天里可交互的答案界面是怎么做出来的：服务器先编译，再由各端原生渲染。这是工程复盘，不是新一轮上线。

[查看官方来源](https://openai.com/index/how-we-built-intelligent-ui/)

### 03 Qwen4 × Pi

Hugging Face 放出适用于 Pi 编程助手的 Qwen4-35B-A3B LoRA：一个适配器覆盖三档推理强度，还公开了训练配方。这不是新的基础模型。

[查看官方来源](https://huggingface.co/blog/qwen4-harness-adapters)

### 04 LangGraph Prebuilt 1.2.0

LangGraph Prebuilt 1.2.0 给 ToolNode 的每次工具执行配置标上调用名称，方便区分具体是哪一次调用。

[查看官方来源](https://github.com/langchain-ai/langgraph/releases/tag/prebuilt%3D%3D1.2.0)

*话题标签：AI早报 · ChatGPT · 语音助手 · HuggingFace · LangGraph*

---

## AI Brief｜Voice Meets Video

![AI Brief｜Voice Meets Video](/images/ai-briefing/2026-12-19/vanyu-ai-2026-12-19-en.png)

### 01 GPT-Live-1.2

ChatGPT Voice can now talk through what your phone camera or shared screen shows. OpenAI says live video and screen sharing are available on iOS and Android for Plus, Pro, Business and Enterprise. Developers can also use live video in the API.

[Official source](https://openai.com/index/introducing-gpt-live-1-2/)

### 02 Intelligent UI

OpenAI’s engineering write-up explains how a server-side compiler and native renderers turn an answer into interactive UI. This is a behind-the-scenes article, not a new rollout.

[Official source](https://openai.com/index/how-we-built-intelligent-ui/)

### 03 Qwen4 × Pi

Hugging Face shared one LoRA adapter for Qwen4-35B-A3B across three reasoning settings in Pi, plus the recipe for training it. This is an adapter, not a new base model.

[Official source](https://huggingface.co/blog/qwen4-harness-adapters)

### 04 LangGraph Prebuilt 1.2.0

LangGraph Prebuilt 1.2.0 gives each ToolNode tool run the name of its tool call in the configuration, making individual calls easier to identify.

[Official source](https://github.com/langchain-ai/langgraph/releases/tag/prebuilt%3D%3D1.2.0)

*Topics: AINews · ChatGPTVoice · OpenAI · HuggingFace · LangGraph*

---

## 一手来源 / Source audit

Window: [2026-12-18T00:00Z, 2026-12-19T00:00Z). CST = UTC+8.

- [OpenAI · GPT-Live-1.2](https://openai.com/index/introducing-gpt-live-1-2/) — 16:00 CST / 08:00 UTC (official RSS; developer forum follow-up 16:44:26 UTC).
- [OpenAI · Intelligent UI](https://openai.com/index/how-we-built-intelligent-ui/) — 16:00 CST / 08:00 UTC (official RSS; engineering article, not first launch).
- [Hugging Face · Qwen4 harness adapters](https://huggingface.co/blog/qwen4-harness-adapters) — 08:00 CST / 00:00:00.796 UTC (article datePublished; model repo created 05:28:08 UTC).
- [LangChain · LangGraph Prebuilt 1.2.0](https://github.com/langchain-ai/langgraph/releases/tag/prebuilt%3D%3D1.2.0) — 00:06:58 CST on Dec 19 / 16:06:58 UTC on Dec 18 (GitHub tag published_at).

Original timing records: https://openai.com/news/rss.xml ; https://api.github.com/repos/langchain-ai/langgraph/releases/tags/prebuilt%3D%3D1.2.0 ; https://huggingface.co/api/models/harness-hub/Qwen4-35B-A3B-pi-adapted . Metadata is distinguished from independent live-access verification. Codex 0.179.0 was excluded: December 17 22:51:58 UTC. Vercel Gemini Live was dated Dec 16 and excluded.
