---
title: "AI 早报｜Qwen 多会话协同与代码审查"
description: "Qwen Code 0.35.0 实验性 Swarm、OpenCode 原生预览、代码审查及 LiteLLM LTS。"
pubDate: "2026-12-31"
publishedAt: "2026-12-31T08:06+08:00"
tags: ["AI", "AI 早报", "Agent", "开源工具"]
category: "ai"
draft: false
featured: false
cover: "/images/ai-briefing/2026-12-31/vanyu-ai-2026-12-31-zh.png"
coverAlt: "AI 科技早报 2026-12-31"
---

> 采编窗口：北京时间 12 月 30 日 08:00 至 12 月 31 日 08:00（不含结束时刻）。

## AI Brief | Qwen Code and agent tools

![AI Brief | Qwen Code and agent tools](/images/ai-briefing/2026-12-31/vanyu-ai-2026-12-31-en.png)

1. Qwen Code 0.35.0 (Dec 30, 13:02 Beijing): a live Web Shell Swarm panel coordinates several sessions, gated by the experimental.swarm setting (off by default). Learned SKILL.md drafts can be installed and rolled back with safety checks. Good for a trial workspace.

2. OpenCode native preview 11 (Dec 31, 05:05): completed replies appear while tools still run; revert messages while retaining edited files. Not a stable release; not every platform has been interactively tested.

3. Open Code Review 1.15.6 (Dec 30, 11:42): review summaries include renamed paths and file mode changes; scanning skips empty files.

4. LiteLLM 1.108.36 LTS (Dec 30, 09:20): fixes login timeouts with password or custom SSO on proxies, and specific Responses API errors with Claude 5.6. This is an LTS patch, not a model launch.

## AI 早报｜Qwen Code 与智能体工具

![AI 早报｜Qwen Code 与智能体工具](/images/ai-briefing/2026-12-31/vanyu-ai-2026-12-31-zh.png)

1. Qwen Code 0.35.0（12月30日13:02，北京时间）：Web Shell 新增多会话 Swarm 实时面板，experimental.swarm 默认关闭；学习生成的 SKILL.md 草稿支持带安全检查的安装与回滚。建议先在测试项目尝试。

2. OpenCode 原生客户端预览11（31日05:05）：工具仍在运行时可阅读已完成回复；撤回消息时可保留文件修改。仍是预览版，部分平台尚未实际交互测试。

3. Open Code Review 1.15.6（30日11:42）：审查摘要新增重命名路径、文件权限模式变化，扫描跳过空文件。

4. LiteLLM 1.108.36 LTS（30日09:20）：修复密码登录或自定义 SSO 代理的登录超时，以及 Claude 5.6 特定 Responses API 工具调用报错。属于长期支持分支补丁。

## Sources / 一手来源

- [Qwen Code 0.35.0](https://github.com/QwenLM/qwen-code/releases/tag/v0.35.0): 2026-12-30T05:02:05Z; [official tag API](https://api.github.com/repos/QwenLM/qwen-code/releases/tags/v0.35.0).
- [OpenCode native preview 11](https://github.com/anomalyco/opencode/releases/tag/cli-rs-v0.1.0-preview.11): 2026-12-30T21:05:08Z; [official tag API](https://api.github.com/repos/anomalyco/opencode/releases/tags/cli-rs-v0.1.0-preview.11).
- [Open Code Review 1.15.6](https://github.com/alibaba/open-code-review/releases/tag/v1.15.6): 2026-12-30T03:42:31Z; [official tag API](https://api.github.com/repos/alibaba/open-code-review/releases/tags/v1.15.6).
- [LiteLLM 1.108.36 LTS](https://github.com/BerriAI/litellm/releases/tag/v1.108.36): 2026-12-30T01:20:31Z; [official tag API](https://api.github.com/repos/BerriAI/litellm/releases/tags/v1.108.36).

Qwen Swarm is experimental and default-off even in the stable release. OpenCode native is preview only; platform testing is limited. Review summaries include rename paths/mode changes. LiteLLM is an LTS patch/backport, not a new model. Qwen Image news omitted: no verified precise first-publication timestamp. No claims about benchmark gains.
