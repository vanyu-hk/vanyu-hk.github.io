---
title: "AI 早报｜Kimi K3.2 Flash 接入 OpenRouter"
description: "Kimi Flash API 上架、Ling-3.3-flash 模型卡、vLLM、LiteLLM 与 OpenClaw 更新。"
pubDate: "2026-12-26"
publishedAt: "2026-12-26T08:00:50+08:00"
tags: ["AI", "AI 早报", "Kimi", "Agent"]
category: "ai"
draft: false
featured: false
cover: "/images/ai-briefing/2026-12-26/vanyu-ai-2026-12-26-zh.png"
coverAlt: "AI 科技早报 2026-12-26"
---

> 采编窗口：北京时间 12 月 25 日 08:00 至 12 月 26 日 08:00（不含结束时刻）。

## AI Brief | Kimi K3.2 Flash arrives on OpenRouter

![AI Brief | Kimi K3.2 Flash arrives on OpenRouter](/images/ai-briefing/2026-12-26/vanyu-ai-2026-12-26-en.png)

Kimi K3.2 Flash joins OpenRouter (Dec 25, 21:57 Beijing): text/image/video in, text out, 1M context. $0.30 input/$1.20 output per 1M tokens; API access, not open weights.

Ling-3.3-flash model card (Dec 25, 18:20): 560B MoE, 25B active, 1M context, MIT. Weights uploaded Dec 24; large serving hardware needed.

vLLM 0.36.0 (Dec 25, 18:21): Qwen4 MoE support across NVIDIA, AMD ROCm and Intel XPU.

LiteLLM 1.115.1 (Dec 25, 10:10): fixes Claude thinking-signature errors in multi-step tool calls.

OpenClaw 2026.12.21 (Dec 26, 07:17): eligible monitors request repairs; later runs verify the fix.

## AI 早报｜Kimi K3.2 Flash 接入 OpenRouter

![AI 早报｜Kimi K3.2 Flash 接入 OpenRouter](/images/ai-briefing/2026-12-26/vanyu-ai-2026-12-26-zh.png)

1. Kimi K3.2 Flash 于12月25日21:57（北京时间）被 OpenRouter 收录。支持文本、图片、视频输入，文本输出，1,048,576 Token 上下文；挂牌每百万 Token 输入 $0.30、输出 $1.20。本次为 OpenRouter API 上架，不是开放权重。

2. inclusionAI 于12月25日18:20发布 Ling-3.3-flash 模型卡，权重此前一天已上传。官方介绍总参数约5600亿、激活250亿、百万级上下文，MIT 许可；部署仍需大规模硬件。

3. vLLM 0.36.0（12月25日18:21）扩展 Qwen4 MoE 的 NVIDIA、AMD ROCm、Intel XPU 部署支持。

4. LiteLLM 1.115.1（12月25日10:10）修复 Claude 多步工具调用中出现的思考签名错误。

5. OpenClaw 2026.12.21（12月26日07:17）支持符合条件的监控任务向原对话请求修复，并通过后续定时执行核验。

## Sources / 一手来源

- [Kimi K3.2 Flash via OpenRouter](https://openrouter.ai/moonshotai/kimi-k3.2-flash): 2026-12-25T13:57:46Z (OpenRouter catalog created); [official timing evidence](https://openrouter.ai/api/v1/models).
- [Ling-3.3-flash model card](https://huggingface.co/inclusionAI/Ling-3.3-flash): 2026-12-25T10:20:21Z model card; weights uploaded 2026-12-24T09:50:25Z; [official timing evidence](https://huggingface.co/inclusionAI/Ling-3.3-flash/commits/main).
- [vLLM v0.36.0](https://github.com/vllm-project/vllm/releases/tag/v0.36.0): 2026-12-25T10:21:27Z; [official timing evidence](https://api.github.com/repos/vllm-project/vllm/releases/tags/v0.36.0).
- [LiteLLM v1.115.1](https://github.com/BerriAI/litellm/releases/tag/v1.115.1): 2026-12-25T02:10:08Z; [official timing evidence](https://api.github.com/repos/BerriAI/litellm/releases/tags/v1.115.1).
- [OpenClaw v2026.12.21](https://github.com/openclaw/openclaw/releases/tag/v2026.12.21): 2026-12-25T23:17:27Z; [official timing evidence](https://api.github.com/repos/openclaw/openclaw/releases/tags/v2026.12.21).

> GitHub times are release publication timestamps (UTC), not tag names or creation times. API prices are listed rates, not a billing test.
