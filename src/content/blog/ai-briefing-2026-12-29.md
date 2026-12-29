---
title: "AI 早报｜Orca 调度、HyperFrames 与本地推理工具"
description: "Orca 机器人调度设置、HyperFrames 并行渲染、OpenClaw 稳定分支维护及 llama.cpp 多模态兼容更新。"
pubDate: "2026-12-29"
publishedAt: "2026-12-29T08:05:00+08:00"
tags: ["AI", "AI 早报", "Agent", "开源工具"]
category: "ai"
draft: false
featured: false
cover: "/images/ai-briefing/2026-12-29/vanyu-ai-2026-12-29-zh.png"
coverAlt: "AI 科技早报 2026-12-29"
---

> 采编窗口：北京时间 12 月 28 日 08:00 至 12 月 29 日 08:00（不含结束时刻）。

## AI Brief | Orca and agent tools

![AI Brief | Orca and agent tools](/images/ai-briefing/2026-12-29/vanyu-ai-2026-12-29-en.png)

1. Orca 1.4.326 (Dec 29, 05:09 Beijing): terminal-crash patch on the 1.4.325 line, whose per-bot settings disable delegation and task tracking. Unified sidebar: experimental, off by default.

2. HyperFrames 0.10.80 (Dec 28, 19:12): parallel renders get distinct filenames. Scripts that infer names need explicit output paths.

3. OpenClaw 2026.11.35 (Dec 29, 04:28): gateway-only extended-stable update supports Claude 5.6 and Kimi K3.2 Flash, and preserves plugin tools during reload. Not a new model launch.

4. llama.cpp b13762 (Dec 29, 05:49): preview adds text and vision support for MiniCPM-o 5.5, including conversion. Audio not claimed.

## AI 早报｜Orca 调度

![AI 早报｜Orca 调度](/images/ai-briefing/2026-12-29/vanyu-ai-2026-12-29-zh.png)

1. Orca 1.4.326（12月29日05:09，北京时间）：在1.4.325功能线上修复终端崩溃。发布说明介绍逐个机器人关闭任务委派与任务跟踪；统一侧栏为实验功能，默认关闭。

2. HyperFrames 0.10.80（28日19:12）：并行渲染会生成不同默认文件名，依赖文件名推断的旧脚本需指定输出路径。

3. OpenClaw 2026.11.35（29日04:28）：仅网关的长期稳定分支更新，支持 Claude 5.6、Kimi K3.2 Flash，修复插件重载中断等问题；不代表模型新发布。

4. llama.cpp b13762（29日05:49）：预发布版增加 MiniCPM-o 5.5 文本和视觉支持及转换器；不宣称支持音频。

## Sources / 一手来源

- [Orca 1.4.326](https://github.com/stablyai/orca/releases/tag/v1.4.326): 2026-12-28T21:09:31Z; [official tag API](https://api.github.com/repos/stablyai/orca/releases/tags/v1.4.326).
- [HyperFrames 0.10.80](https://github.com/heygen-com/hyperframes/releases/tag/v0.10.80): 2026-12-28T11:12:36Z; [official tag API](https://api.github.com/repos/heygen-com/hyperframes/releases/tags/v0.10.80).
- [OpenClaw extended-stable 2026.11.35](https://github.com/openclaw/openclaw/releases/tag/v2026.11.35): 2026-12-28T20:28:40Z; [official tag API](https://api.github.com/repos/openclaw/openclaw/releases/tags/v2026.11.35).
- [llama.cpp b13762](https://github.com/ggml-org/llama.cpp/releases/tag/b13762): 2026-12-28T21:49:10Z; [official tag API](https://api.github.com/repos/ggml-org/llama.cpp/releases/tags/b13762).

Orca 1.4.326 is a terminal-crash patch on 1.4.325; features are from the described release line, not asserted to originate in the patch. OpenClaw 2026.11.35 is gateway-only extended-stable, not the newest feature branch. HyperFrames filenames have a breaking change for scripts. llama.cpp b13762 is prerelease text/vision support, not model launch or support for audio. No new model launch verified.
