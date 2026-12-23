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

示例：在本仓库的新 Codex 会话中输入“使用 brainstorming 为文章目录设计方案，再使用 webapp-testing 和 verification-before-completion 做页面回归验收”；客户端若提供技能选择器，也可显式选择对应技能。工作流仍应遵守 AGENTS.md、开发规范与用户授权；技能不能扩大权限。

## 来源与许可

对 [Agentic Awesome Skills v23.1.0](https://github.com/sickn33/agentic-awesome-skills/releases/tag/v23.1.0) 的五项技能进行逐项审阅后，按本项目约定精简和适配，不是完整原版分发。固定原始提交 `c0e36876e87bf399b51a19adbfd9fb903f864b9d`，原始文件如下：

- [brainstorming](https://github.com/sickn33/agentic-awesome-skills/blob/c0e36876e87bf399b51a19adbfd9fb903f864b9d/skills/brainstorming/SKILL.md)：MIT，AAS 适配自 obra/superpowers，原许可 Copyright (c) 2025 Jesse Vincent
- [systematic-debugging](https://github.com/sickn33/agentic-awesome-skills/blob/c0e36876e87bf399b51a19adbfd9fb903f864b9d/skills/systematic-debugging/SKILL.md)：MIT，AAS 适配自 obra/superpowers，原许可 Copyright (c) 2025 Jesse Vincent
- [webapp-testing](https://github.com/sickn33/agentic-awesome-skills/blob/c0e36876e87bf399b51a19adbfd9fb903f864b9d/skills/webapp-testing/SKILL.md)：Apache-2.0，AAS 标注为适配版，保留 Apache 许可文本
- [using-git-worktrees](https://github.com/sickn33/agentic-awesome-skills/blob/c0e36876e87bf399b51a19adbfd9fb903f864b9d/skills/using-git-worktrees/SKILL.md)：MIT，AAS 适配自 obra/superpowers，原许可 Copyright (c) 2025 Jesse Vincent
- [verification-before-completion](https://github.com/sickn33/agentic-awesome-skills/blob/c0e36876e87bf399b51a19adbfd9fb903f864b9d/skills/verification-before-completion/SKILL.md)：MIT，AAS 适配自 obra/superpowers，原许可 Copyright (c) 2025 Jesse Vincent

仅保留已审阅的项目级 Markdown 方法和许可证；未引入第三方辅助脚本、安装器、Hooks、MCP、全局用户配置或网络访问权限。后续升级须重新审查具体文件与许可，不自动同步全部技能。即使是纯文本指令也不是安全证明；始终使用最小权限、脱敏测试数据与项目规范。
