---
title: "AI 早报｜混元开放权重与 Agent 工具更新"
description: "Hy4.1 flash 开放权重，Ollama、Claude Agent ACP、OpenClaw 和 Hermes Agent 更新。"
pubDate: "2026-12-25"
publishedAt: "2026-12-25T08:01:54+08:00"
tags: ["AI", "AI 早报", "混元", "Agent"]
category: "ai"
draft: false
featured: false
cover: "/images/ai-briefing/2026-12-25/vanyu-ai-2026-12-25-zh.png"
coverAlt: "AI 早报｜混元开放权重与 Agent 工具更新"
---

> 采编窗口：北京时间 12 月 24 日 08:00 至 12 月 25 日 08:00（不含结束时刻）。

## AI Brief | Hy4.1 flash opens weights

![AI Brief | Hy4.1 flash opens weights](/images/ai-briefing/2026-12-25/vanyu-ai-2026-12-25-en.png)

1. Tencent published Hy4.1 flash open weights on Dec 24. The model accepts text and images and returns text, with 220B total parameters, around 12B active per token and a 1M-token context. Tencent reports 74.9% on OSWorld 2.1, up 6.8 percentage points. BF16 and INT4 weights are available under the Tencent Hy License; vLLM and SGLang support is documented. This is the open-weight release, not the first beta announcement.

2. Ollama 0.40.26 (Dec 24, 12:43 Beijing) includes a native agent runtime and JSON chat save/load in the experimental run -x interface.

3. Claude Agent ACP 0.120.0 (Dec 24, 19:52 Beijing) exposes token usage by call and session, plus more monitor controls. This is a connector update, not a new Claude model; the release warns of a missing macOS ARM64 archive.

4. OpenClaw 2026.12.20 (Dec 24, 21:03 Beijing) preserves queued work and waiting command results through gateway restarts, with partial Telegram attachment delivery when one file fails.

5. Hermes Agent 1.1.1 (Dec 25, 04:49 Beijing) fixes mobile authentication against the 1.1.0 gateway. Update the gateway rather than the phone app.

## AI早报｜混元开放模型权重

![AI早报｜混元开放模型权重](/images/ai-briefing/2026-12-25/vanyu-ai-2026-12-25-zh.png)

1. 腾讯于 12 月 24 日公开 Hy4.1 flash 权重。模型支持图文输入、文本输出，总参数 2200 亿，每个 Token 激活约 120 亿参数，上下文 100 万 Token。腾讯报告 OSWorld 2.1 成功率 74.9%，较上一版提高 6.8 个百分点。BF16 和 INT4 权重遵循 Tencent Hy License，提供 vLLM、SGLang 部署支持。本次是开放权重，不是此前 Beta 首发。

2. Ollama 0.40.26（12 月 24 日 12:43 北京时间）加入原生 Agent 运行时，实验性 run -x 交互模式支持 JSON 聊天保存和读取。

3. Claude Agent ACP 0.120.0（12 月 24 日 19:52）可报告单次调用与整个会话的 Token 用量，并增加监控任务控制能力。这是连接器升级，不是新 Claude 模型；发布说明提示 macOS ARM64 压缩包尚未附上。

4. OpenClaw 2026.12.20（12 月 24 日 21:03）支持在网关重启后保留排队的消息与等待中的命令结果；Telegram 某附件失败仍可发送其余内容。

5. Hermes Agent 1.1.1（12 月 25 日 04:49）修复 1.1.0 网关造成的移动端认证故障。升级网关即可恢复，不用升级手机 App。

## Original sources / 一手来源

- [Tencent Hy4.1 flash](https://github.com/Tencent-Hunyuan/Hy4.1-flash): 2026-12-24 04:05 UTC model-card commit; 04:30 UTC official announcement of open weights; [official timing evidence](https://huggingface.co/tencent/Hy4.1-flash/commits/main).
- [Ollama v0.40.26](https://github.com/ollama/ollama/releases/tag/v0.40.26): 2026-12-24T04:43:37Z; [official timing evidence](https://api.github.com/repos/ollama/ollama/releases/tags/v0.40.26).
- [Claude Agent ACP v0.120.0](https://github.com/agentclientprotocol/claude-agent-acp/releases/tag/v0.120.0): 2026-12-24T11:52:07Z; [official timing evidence](https://api.github.com/repos/agentclientprotocol/claude-agent-acp/releases/tags/v0.120.0).
- [OpenClaw v2026.12.20](https://github.com/openclaw/openclaw/releases/tag/v2026.12.20): 2026-12-24T13:03:28Z; [official timing evidence](https://api.github.com/repos/openclaw/openclaw/releases/tags/v2026.12.20).
- [Hermes Agent v1.1.1](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.1): 2026-12-24T20:49:16Z; [official timing evidence](https://api.github.com/repos/NousResearch/hermes-agent/releases/tags/v1.1.1).
