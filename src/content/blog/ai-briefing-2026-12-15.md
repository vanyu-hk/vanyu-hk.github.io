---
title: "AI 早报｜DeepSeek 更新 Flash 模型"
description: "DeepSeek V4.1 Flash-1214 上线并增强并行工具调用，Fish Audio 开源实时语音模型，Claude Code 试行审查规则评测。"
pubDate: "2026-12-15"
tags: ["AI", "AI 早报"]
category: "ai"
draft: false
featured: false
cover: "/images/ai-briefing/2026-12-15/vanyu-ai-2026-12-15-zh.png"
coverAlt: "AI 早报｜DeepSeek 更新 Flash 模型"
---

## AI 早报｜DeepSeek 更新 Flash 模型

![AI 早报｜DeepSeek 更新 Flash 模型](/images/ai-briefing/2026-12-15/vanyu-ai-2026-12-15-zh.png)

12.14 08:00 → 12.15 08:00 (UTC+8)

1. **DeepSeek V4.1 Flash-1214**：Flash 新版已上线网页、App 和 API，原有 API 调用方式不变。 DeepSeek 称，并行调用工具缩短了复杂任务的完成时间。 [官方说明](https://api-docs.deepseek.com/news/news261214/)
2. **Fish Audio Realtime1-Mini**：Fish Audio 发布语音助手模型权重和轮次检测模型，让助手能在用户打断时停下。 组件采用 Fish Audio 的研究许可，商用前先核对条款。 [官方说明](https://fish.audio/blog/fish-audio-realtime1-mini/)
3. **Claude Code 2.1.347**：付费 Claude 方案可试用代码审查测试功能，用过去的 PR 验证审查规则。 可以用 /eval-builder 检查修改 REVIEW.md 后，审查效果有没有改善。 [官方说明](https://github.com/anthropics/claude-code/releases/tag/v2.1.347)
4. **ComfyUI Frontend 1.61.21**：导出工作流图片时，编辑器会跳过跨域图片，不再因此中断整个导出。 工作流引用外站图片时，记得检查导出图有没有缺图。 [官方说明](https://github.com/Comfy-Org/ComfyUI_frontend/releases/tag/v1.61.21)

*话题标签：AI早报 · DeepSeek · 语音AI · 开发工具*

---

## AI Briefing | DeepSeek updates Flash

![AI Briefing | DeepSeek updates Flash](/images/ai-briefing/2026-12-15/vanyu-ai-2026-12-15-en.png)

12.14 08:00 → 12.15 08:00 (UTC+8)

1. **DeepSeek V4.1 Flash-1214:** The Flash update is live on web, app and API. Existing API calls stay the same. DeepSeek attributes shorter completion times on complex tasks to parallel tool calls. [Official notes](https://api-docs.deepseek.com/news/news261214/)
2. **Fish Audio Realtime1-Mini:** Fish Audio publishes voice-agent weights and turn detection for handling interruptions. The components are available under Fish Audio’s research license; review it before using them commercially. [Official notes](https://fish.audio/blog/fish-audio-realtime1-mini/)
3. **Claude Code 2.1.347:** A new beta tests code review against past pull requests on paid Claude plans. Use /eval-builder to see whether a change to REVIEW.md improves /code-review. [Official notes](https://github.com/anthropics/claude-code/releases/tag/v2.1.347)
4. **ComfyUI Frontend 1.61.21:** When exporting a workflow image, the editor skips cross-origin images instead of failing. Check the exported image if the workflow contains externally hosted assets. [Official notes](https://github.com/Comfy-Org/ComfyUI_frontend/releases/tag/v1.61.21)

*Topics: AIBriefing · DeepSeek · VoiceAI · DeveloperTools*

---

## 一手来源 / Source audit

Window: [2026-12-14T00:00:00Z, 2026-12-15T00:00:00Z).

- [DeepSeek V4.1 Flash-1214](https://api-docs.deepseek.com/news/news261214/) · 2026-12-14T11:39:37.000Z · official launch notes, with named Hugging Face release commit as timestamp (not repository creation) · [timestamp evidence](https://huggingface.co/api/models/deepseek-ai/DeepSeek-V4.1-Flash-1214/commits/main)
- [Fish Audio Realtime1-Mini](https://fish.audio/blog/fish-audio-realtime1-mini/) · 2026-12-14T11:40:02.666000Z · official announcement article:published_time; not the earlier model repo creation time · [timestamp evidence](https://fish.audio/blog/fish-audio-realtime1-mini/)
- [Claude Code 2.1.347](https://github.com/anthropics/claude-code/releases/tag/v2.1.347) · 2026-12-14T19:55:28Z · official Releases API published_at and tag notes · [timestamp evidence](https://api.github.com/repos/anthropics/claude-code/releases?per_page=15)
- [ComfyUI Frontend 1.61.21](https://github.com/Comfy-Org/ComfyUI_frontend/releases/tag/v1.61.21) · 2026-12-14T22:08:24Z · official Releases API published_at and tag notes · [timestamp evidence](https://api.github.com/repos/Comfy-Org/ComfyUI_frontend/releases?per_page=15)

Excluded: Aleph Alpha model card and announcement date December 12; Claude Design closure day confirmed, but not an exact independent UTC timestamp. Nightlies/prereleases and narrow maintenance patches not selected.
