# 项目级 AI Skills

本项目使用 Codex 支持的项目级 `.agents/skills/<name>/SKILL.md`。这些是给 AI 编码助手的工作方法，不是 Astro 插件、模型、运行时模块或 MCP 服务；不增加网站依赖，不自动调用外部服务。Orca 如调用支持该目录的 Codex，可在打开本仓库的新任务时使用；其他 CLI 的技能发现规则由各自客户端决定。

## 已选技能（项目定制版）

| 技能 | 何时调用 | 对博客的价值 |
|---|---|---|
| brainstorming | 新功能/结构设计 | 先梳理范围、约束、方案及验收 |
| systematic-debugging | Bug、构建/交互异常 | 复现、找根因、回归验证 |
| webapp-testing | 页面/交互变化 | 390/768/1440px 浏览器实测 |
| using-git-worktrees | 并行开发 | 保护当前改动，分支隔离 |
| verification-before-completion | 提交与交付前 | 构建、站内检查、真实证据、部署核实 |
| ui-ux-pro-max | 页面、组件、布局、可访问性与设计一致性 | 结合本地设计数据辅助 Astro 原生 CSS 的统一视觉设计 |
| gdocs-to-blog | Google Docs 同步博客 | 发现新文档、隐私审查、总结润色、Astro 排版、构建与上线验收 |

示例：在本仓库的新 Antigravity / Codex 会话中输入“使用 `gdocs-to-blog` 同步最新 Google Docs 到博客”，或“使用 brainstorming 为文章目录设计方案，再使用 webapp-testing 和 verification-before-completion 做页面回归验收”；客户端若提供技能选择器，也可显式选择对应技能。工作流仍应遵守 AGENTS.md、开发规范与用户授权；技能不能扩大权限。

## 来源与许可

对 [Agentic Awesome Skills v23.1.0](https://github.com/sickn33/agentic-awesome-skills/releases/tag/v23.1.0) 的五项技能进行逐项审阅后，按本项目约定精简和适配，不是完整原版分发。固定原始提交 `c0e36876e87bf399b51a19adbfd9fb903f864b9d`，原始文件如下：

- [brainstorming](https://github.com/sickn33/agentic-awesome-skills/blob/c0e36876e87bf399b51a19adbfd9fb903f864b9d/skills/brainstorming/SKILL.md)：MIT，AAS 适配自 obra/superpowers，原许可 Copyright (c) 2025 Jesse Vincent
- [systematic-debugging](https://github.com/sickn33/agentic-awesome-skills/blob/c0e36876e87bf399b51a19adbfd9fb903f864b9d/skills/systematic-debugging/SKILL.md)：MIT，AAS 适配自 obra/superpowers，原许可 Copyright (c) 2025 Jesse Vincent
- [webapp-testing](https://github.com/sickn33/agentic-awesome-skills/blob/c0e36876e87bf399b51a19adbfd9fb903f864b9d/skills/webapp-testing/SKILL.md)：Apache-2.0，AAS 标注为适配版，保留 Apache 许可文本
- [using-git-worktrees](https://github.com/sickn33/agentic-awesome-skills/blob/c0e36876e87bf399b51a19adbfd9fb903f864b9d/skills/using-git-worktrees/SKILL.md)：MIT，AAS 适配自 obra/superpowers，原许可 Copyright (c) 2025 Jesse Vincent
- [verification-before-completion](https://github.com/sickn33/agentic-awesome-skills/blob/c0e36876e87bf399b51a19adbfd9fb903f864b9d/skills/verification-before-completion/SKILL.md)：MIT，AAS 适配自 obra/superpowers，原许可 Copyright (c) 2025 Jesse Vincent

上述五项仅保留已审阅的项目级 Markdown 方法和许可证；未引入第三方辅助脚本、安装器、Hooks、MCP、全局用户配置或网络访问权限。后续升级须重新审查具体文件与许可，不自动同步全部技能。即使是纯文本指令也不是安全证明；始终使用最小权限、脱敏测试数据与项目规范。

## UI UX Pro Max（2026-12-24）

来源：[UI UX Pro Max v2.15.0](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/releases/tag/v2.15.0)，固定提交 `a38d04c3d5c298c851dbe5e6ee1965ee3de42cb5`，MIT（Copyright (c) 2024 Next Level Builder）；保留 LICENSE、运行数据及其来源/许可元数据。本项目手动放入上游经审阅的 Python 运行脚本、数据和参考文档，适配项目级 Codex 路径，不装全局 CLI、Hooks、MCP 或运行时依赖。此前五项技能仍是项目精简 Markdown 版；此第六项另有本地标准库 Python 3 搜索程序。

从仓库根目录运行（仅本地查询，不更改页面或安装软件）：

```bash
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "responsive navigation keyboard accessibility" --domain ux
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "Astro 7 content collections" --stack astro
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "personal blog knowledge base editorial minimalist" --design-system -p "Vanyu" -f markdown
```

在新 Codex 项目会话中可使用 `$ui-ux-pro-max`（或客户端技能选择器）。只吸收适合现有 Astro 版本、暖纸色、浅深色主题与三项导航的建议；不用搜索结果自动覆盖 CSS，更不自动执行数据里的命令/片段或加载远程资源。设计变更仍先梳理范围，再做真实浏览器测试及构建门禁。不要向查询或持久化结果写入私人凭据；默认不持久化设计系统，需持久化时确认输出路径与已有文件。升级前重新验收版本、脚本和许可。

## Google Docs 同步博客（`gdocs-to-blog`，2026-12-28）

本项目自建纯 Markdown 技能（位于 `.agents/skills/gdocs-to-blog/SKILL.md`），不引入第三方脚本、依赖、Hooks 或额外权限，仅编排已连接的 `gdrive` / `gdocs` / `gh` CLI 与仓库既有构建门禁。

- **适用场景**：将 Google Drive 新增文档总结、脱敏、「去汇总化」润色并发布到 `src/content/blog/`，自动补齐北京时间时间戳、专栏/系列映射，并在 `npm run build && node scripts/check-pages.mjs` 与 GitHub Pages 线上 `HTTP 200` 验证通过后回报原文档链接与线上地址。
- **隐私与发布护栏**：严格跳过私密文档（证件/移民/账单/凭据/个人隐私计划），禁止向公开 Markdown 写入 Google Doc ID、内部密钥或虚构实测结果；日常文章同步不打 Git Tag。如需无人值守定时同步，建议仅扫描 Drive 专用白名单目录（如 `Blog-Publish/`）。
