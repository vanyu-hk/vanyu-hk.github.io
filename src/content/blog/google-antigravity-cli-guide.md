---
title: "Google Antigravity 命令使用手册"
description: "整理 Google Antigravity 的 agy CLI 终端启动参数、对话斜杠命令（规划、多代理、上下文管理与配置）、Agent Skills 迁移及高频实战快捷键。"
pubDate: "2026-12-24"
publishedAt: "2026-12-24T12:12:00+08:00"
tags: ["AI", "Antigravity", "Agent Skills", "开发工具", "效率"]
category: "technology"
draft: false
level: "beginner"
sourceType: "official-docs"
verifiedAt: "2026-12-24"
testEnv: "个人笔记整理；具体命令与功能随客户端版本与套餐略有差异"
---

> 本篇整理自个人使用手册，按终端 CLI、对话斜杠命令、Skills 迁移与常用快捷键归类，方便日常速查。具体可用命令与套餐权限以当前客户端版本为准。

## 一、终端启动与管理命令（agy CLI）

- **`agy`**：在当前项目目录启动交互式 CLI 会话（日常进入项目协作）。
- **`agy -i 任务描述`**：携带初始提示词进入交互模式并保持会话。
- **`agy -p 任务描述`**：无头模式单次执行并输出结果，可加 `--output-format json`。
- **`agy -c`**：继续最近一次对话。
- **`agy --conversation ID`**：按对话 ID 恢复指定历史会话。
- **`agy --mode plan`**：以指定模式启动，可选 `accept-edits`、`auto`、`plan`。
- **`agy --model 名称 --effort high`**：指定模型与推理强度，先用 `agy models` 查看可用模型。
- **`agy --sandbox`**：开启操作系统级终端沙箱。
- **`agy mcp` / `agy plugin` / `agy update`**：管理 MCP 服务、安装插件或更新 CLI。

## 二、对话斜杠命令（Slash Commands）

### 1. 规划与需求对齐

- **`/grill-me`**：动手前逐题追问需求细节、边界和异常情况并给推荐选项。适用：想法还很模糊时。
- **`/plan`**：先扫描代码库，生成文件清单、改动步骤和验证方式的可审阅计划，确认后再改代码。适用：需求清楚，想先审核改动范围时。

### 2. 委派、多代理与自动化

- **`/goal`**：设定最终目标后持续自主推进直到验证完成，减少中途确认。
- **`/swarm`**：拆给多个具名 Agent 与校验者通过共享消息板协同完成。
- **`/browser`**：交给浏览器子代理做网页检查、截图和 UI 交互测试。
- **`/schedule`**：在当前对话里设置单次或周期性唤醒。
- **`/automation`**：创建由 Automations 标签页管理的后台周期任务（App / Web）。
- **`/run-workflow`**：编写并运行编排并行或串行多代理的脚本（App / CLI）。
- **`/teamwork`**：多日项目、大型迁移与深度调研（付费套餐向）。
- **`/boost`**：疑难 Bug、竞态与算法的深度推理模式（付费套餐向）。

### 3. 会话、上下文与代码核对

- **`/btw`**：在只读分支里顺便问旁支问题，不打断主 Agent 也不污染主历史。
- **`/context`**：查看当前上下文窗口占用情况（CLI）。
- **`/compact`**：把当前对话压缩为检查点释放上下文，可附带下一步指令。
- **`/fork`**：把当前会话分叉为并行分支（别名 `/branch`），适合对比 A/B 方案。
- **`/diff`**：在交互式差异视图中查看文件改动、轮次变化和提交历史（CLI）。
- **`/resume`**：检索并重新打开历史会话。
- **`/clear`**：清空终端并重置当前对话上下文（别名 `/new`）。

### 4. 定制、配置与配额

- **`/learn`**：把本轮纠正过的问题提炼为规则或 Skill（需确认提案）。
- **`/agy-customizations`**：加载规则、Skills、插件、Hooks 与 MCP 的定制参考文档。
- **`/migrate-agent-settings`**：把 Claude Code、Codex、Cursor、Gemini CLI 配置迁移成 Antigravity 插件。
- **`/model` / `/effort`**：切换模型与推理强度。
- **`/permissions`**：调整工具执行与确认权限。
- **`/mcp` / `/plugin`**：管理 MCP 服务与插件市场。
- **`/generative_ui`**：在侧边栏或对话内生成图表、示意图等交互组件（App）。
- **`/antigravity-guide`**：基于官方文档回答配置与用法问题。
- **`/usage` / `/credits` / `/changelog`**：查看配额消耗、额度余额与版本更新日志。

## 三、自定义工作流（Workflows）与 Skills

- 旧版 Workflows 已标记弃用，推荐迁移为 Agent Skills（App 2.12.0+ 可用 `/migrate-workflows`）。Skills 即使不手敲命令，任务匹配描述时也会按需自动加载。

## 四、高频实战组合与快捷键

- **从 0 到 1 做新功能**：`/grill-me` 锁边界 → `/plan` 审清单 → `/goal` 执行 → `/diff` 核对 → `/browser` 测页面。
- **长会话防翻车**：`/compact` 压缩上下文 → `/btw` 查旁支 → `/learn` 固化规范。
- **快捷键**：
  - **`Shift+Tab`**：切换执行模式
  - **`Esc` 或 `Ctrl+C`**：中断
  - **`Ctrl+O`**：折叠或展开步骤详情
  - **`Ctrl+R`**：打开或关闭 Artifact 审阅

*注：本文基于 2026-12-24 整理的命令速查笔记，未逐条执行全部交互指令；实际可用项以所用客户端与账号权限为准。*
