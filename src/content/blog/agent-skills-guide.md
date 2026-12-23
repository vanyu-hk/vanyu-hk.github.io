---
title: "Agent Skills 技术指南：从 SKILL.md 到高质量 GitHub 技能库"
description: "用两张流程图讲清 Agent Skills 的工作原理、Codex/Claude Code/Gemini CLI 安装方式、MCP 与项目规则的区别，并精选 10 个 GitHub 技能来源和安全验收方法。"
pubDate: "2026-12-23"
publishedAt: "2026-12-23T17:03:30+08:00"
tags: ["AI", "Agent Skills", "Codex", "Claude Code", "GitHub", "技术笔记"]
category: "technology"
draft: false
cover: "/images/guide/agent-skills-loading.svg"
coverAlt: "Agent 从发现技能到按需加载和执行验证的流程"
level: "beginner"
sourceType: "mixed"
verifiedAt: "2026-12-23"
testEnv: "官方规范与上游 README 核查；本站构建与库存筛选为实际案例；其余技能未逐一运行"
---

## 1. 一分钟看懂 Skill

如果你每次让 AI 修改代码，都要重新告诉它「先看项目规范、改完运行测试、不能没检查就说上线」，这段重复交代就适合变成一个 Skill（技能）。

把 AI 模型想象成一个新来的程序员，把 Agent 想象成拥有电脑和工具的程序员，把 Skill 想象成公司的操作手册。手册规定什么时候干什么、用什么资源、完成后怎样验收；程序员依然需要实际工具和权限才能执行。

Skill 不是新模型，不是训练或微调，也不是免费算力。它让现有模型在执行任务时获得更相关、更稳定的步骤和背景。

举个具体例子：让 Codex 添加 VPS 库存筛选。普通提示词可能只要求改一个下拉框，而已有的网页测试技能会提醒检查手机布局、筛选联动、重置和原有比较功能；完成验证技能要求提供测试结果，不把「代码写完」当成「网站上线」。

## 2. 工作原理：Agent 如何找到并使用 Skill

![原创流程图：模型按需发现、读取技能、调用工具并检查结果](/images/guide/agent-skills-loading.svg)

一般过程是：

1. **发现**：客户端扫描可用技能，建立简短索引。
2. **触发**：由用户点名使用某个技能，或由 Agent 根据任务选择。某些客户端在激活时还会要求用户同意。
3. **加载**：读取选中目录的 `SKILL.md`，需要详细资料时再读取附带的参考文件。
4. **执行**：模型据此调用本来就有权限使用的工具，例如读取文件、运行测试或查询文档。
5. **验证**：检查实际输出，失败时修正或说明限制。

这称为按需加载（progressive disclosure）。它不等于完全不消耗 Token：索引、正文、脚本输出和长型参考资料均可能占用上下文。装几千个技能不一定更省，重名、描述相近、指令矛盾还可能影响选择。新版 Codex CLI 从 0.176.0 起默认初始清单只列名称和位置而非所有描述，因此技能名应足够清楚，必要时显式调用。

参考：[开放 Agent Skills 规范](https://agentskills.io/specification) · [OpenAI Build skills](https://learn.chatgpt.com/docs/build-skills) · [Gemini CLI Agent Skills](https://geminicli.com/docs/cli/skills/)。

## 3. Skill、Prompt、AGENTS.md、MCP 和 Agent 的区别

| 概念 | 好懂的比喻 | 解决什么问题 |
| --- | --- | --- |
| Prompt | 今天布置的任务 | 这一次应做什么 |
| AGENTS.md / CLAUDE.md / GEMINI.md | 项目员工守则 | 每次工作都要遵守的工程规范 |
| Skill | 某个岗位的操作手册 | 可重复、按需加载的专业流程 |
| MCP | 工具接口 | 如何与允许访问的外部服务交换数据 |
| Agent / Subagent | 程序员 / 专项同事 | 使用模型和工具完成任务、分工执行 |
| Hook | 自动触发的流水线步骤 | 在规定事件发生时运行检查或执行命令 |
| Plugin | 安装包 | 将技能、工具连接或其他扩展组合分发 |

例如，MCP 可以向 Agent 提供 GitHub 的仓库读取能力；Skill 则告诉它代码审查应先看哪些内容、如何复现问题、如何记录证据。没有相应工具或授权，Skill 也不能凭空访问 GitHub。一个 Skill 不会自动启动第二个模型，是否委派由宿主提供的 Agent 能力决定。

项目规则一直有效，Skill 用于具体流程。把所有知识都堆到 AGENTS.md，反而容易使无关任务背负大量上下文。

进一步阅读：[Claude Code 扩展功能对比](https://code.claude.com/docs/en/features-overview) · [Orca 多 Agent 编程入门](/posts/orca-multi-agent-guide/)。

## 4. 一个 Skill 的目录结构

最小版本只需要一个 Markdown 文件。较复杂的技能可将资料、脚本、模板放在同一个目录。

```text
review-web-change/
├── SKILL.md              # 触发条件与执行步骤（必需）
├── references/           # 详细检查清单（可选）
│   └── accessibility.md
├── scripts/              # 可执行脚本（可选）
└── assets/               # 模板与其他资源（可选）
```

通用规范要求 `name` 与 `description`，名称应与文件夹一致、仅使用小写字母、数字、单连字符，长度不超过 64 字符；描述应说明用途及触发条件。许可证、兼容性和元数据按需添加。`allowed-tools` 属于实验字段，不应把它当成跨客户端通用的权限授权机制。

正文不是程序语法，通常写清输入、执行顺序、边界、预期输出和失败处理。需要确定性计算时才加入经过审查的脚本；不需要脚本的操作手册无需为形式添加代码。

## 5. 手写第一个 Skill：Astro 网站修改验收

先在一个测试用的 Astro 项目根目录创建目录：

```bash
mkdir -p .agents/skills/review-web-change
```

保存以下内容为 `.agents/skills/review-web-change/SKILL.md`。这是原创、仅包含指令的示例，假设项目已有 `npm run build`，不安装第三方依赖。

```markdown
---
name: review-web-change
description: Review an Astro website change before publishing. Use after modifying page layouts, filters, forms or navigation; skip for unrelated chat.
---

# 网站修改验收

1. 读取项目的 AGENTS.md，确认允许修改的范围。
2. 检查 git diff，仅保留本次相关改动。
3. 运行 npm run build，记下成功或失败。
4. 若项目有页面校验脚本，运行该脚本。
5. 若有浏览器，验证实际功能、390px 和 1440px 布局。
6. 汇报执行过的检查及失败项；没测试的项目明确写未验证。
7. 不自行部署，不提交私密配置或凭据。
```

没有复杂程序，但它将一次性的交代变成了项目的一部分。

从项目根目录启动 Codex，在任务中输入：

```text
使用 $review-web-change，检查当前页面改动。
只运行本地检查，不提交或部署。
```

检查技能列表能否发现它，再确认 Agent 是否真的执行了所要求的构建与检查，而不是只复述步骤。若是 Claude Code，可将同一目录复制到 `.claude/skills/review-web-change/`，用 `/review-web-change` 显式调用。复制前先检查目标不存在、两个客户端的指令是否兼容。

## 6. 不同 AI 客户端怎么安装、怎么调用

| 客户端 | 项目内技能目录 | 个人级目录 | 调用或查看 |
| --- | --- | --- | --- |
| Codex CLI | `.agents/skills/` | `~/.agents/skills/` | `/skills` 或 `$skill-name` |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` | `/skill-name` 或自然语言 |
| Gemini CLI | `.gemini/skills/` 或 `.agents/skills/` | `~/.gemini/skills/` 或 `~/.agents/skills/` | `/skills list`、按任务激活 |
| ChatGPT 桌面 | Skills 侧栏/受支持的插件 | 产品界面管理 | 在聊天中选择技能 |
| 其他客户端（Cursor、Antigravity 等） | 查阅各自当前文档 | 查阅各自当前文档 | 视版本和插件支持而定 |

项目级适合团队共用，也能通过 Git 保留版本；个人级适合多个项目共享的通用技能。云端任务和本地终端不一定使用同一份目录，安装在 Mac 不代表远程 VPS 或其他 AI 的会话也自动获得它。

同一份基础 Markdown 通常可迁移，但客户端的专用字段、动态命令、子 Agent、插件、MCP 配置和脚本依赖未必兼容。在 Codex 和 Gemini CLI 中发现 `.agents/skills/` 也不代表任意 Claude 扩展都能直接运行。

安装有三条常用路径：

- **手动安装，推荐学习和项目共享**：下载已确认版本，只复制所需技能目录（含许可证和必要资源），放入项目，再由 Git 管理。
- **客户端自带安装器**：Codex 可在会话内使用 `$skill-installer` 包装安装已核查的技能；Claude Code 支持插件市场；Gemini CLI 支持其技能管理命令。安装后检查列表，必要时重新启动会话。
- **跨客户端工具**：[vercel-labs/skills](https://github.com/vercel-labs/skills) 提供 `npx skills` 工具，可列出和安装技能。命令本身也会运行软件；使用前审查来源与版本，避免直接用不固定版本的批量自动安装命令。它是安装器，不是保证所有技能质量的认证机构。

以社区集合的 V23.1.0 为例，可以先克隆固定版本到临时目录（以下仅下载，不激活技能）：

```bash
git clone --depth 1 --branch v23.1.0 \
  https://github.com/sickn33/agentic-awesome-skills.git /tmp/skills-review
```

进入 `/tmp/skills-review/skills/brainstorming/` 阅读完整目录、确认许可证和所需资源；通过审查后，再手动复制该目录到项目技能路径。本文不要求执行该集合的安装器，也不建议将整个集合一次复制到项目。

官方操作参考：[Codex](https://learn.chatgpt.com/docs/build-skills) · [Claude Code](https://code.claude.com/docs/en/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/)。

## 7. GitHub 精选：哪些 Skill 仓库值得收藏

这里的「高可用」指文档清楚、有明确用途、容易验证、适合持续维护的候选，不是服务器 SLA，也不意味着每一个技能都经过安全审计。选择优先级来自实际开发场景，而非 Star 数。以下核查于 2026 年 12 月 23 日，链接指向原始仓库。没有逐一安装和运行全部技能，许可证以对应版本和单个技能目录为准。

### A. 官方及原作者来源（优先阅读）

| 仓库 | 推荐关注 | 最适合的任务 | 注意事项 |
| --- | --- | --- | --- |
| [agentskills/agentskills](https://github.com/agentskills/agentskills) | 格式规范、模板与验证资料 | 自建技能、跨客户端迁移 | 规范资料库，不是大量即用技能包 |
| [openai/skills](https://github.com/openai/skills) | `skill-creator`、`gh-address-comments`、`gh-fix-ci` 等 Codex 工作流 | 创建技能、CI 排查、PR 评论 | 以目录和单技能 LICENSE 为准；GitHub 操作需授权 |
| [anthropics/skills](https://github.com/anthropics/skills) | `pdf`、`docx`、`pptx`、`xlsx`、`webapp-testing` | 文件分析、报告生成、网页验收 | 复杂文档技能需相应工具链；上游提醒先在自身环境测试 |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | `web-design-guidelines`、`react-best-practices` | 无障碍、布局、React/Next.js 性能 | Astro 原生页面优先选通用 UI 指南，不强行套 React 规则 |
| [cloudflare/skills](https://github.com/cloudflare/skills) | `workers-best-practices`、`workers-development` | Workers 开发、配置与调试 | 只有实际使用 Workers 时才有价值；不因安装技能授予云账号权限 |
| [google-gemini/gemini-skills](https://github.com/google-gemini/gemini-skills) | `gemini-api-dev`、`gemini-embeddings-rag` | Gemini API、向量检索和应用开发 | Google 开源组织发布，README 注明非正式支持产品；API 调用可能计费 |

### B. 社区工程实践与技能目录

| 仓库 | 推荐关注 | 最适合的任务 | 注意事项 |
| --- | --- | --- | --- |
| [obra/superpowers](https://github.com/obra/superpowers) | `systematic-debugging`、`test-driven-development`、`verification-before-completion`、`using-git-worktrees` | 需求到测试的完整工程流程 | 强流程适合复杂任务；小改动可仅选必要部分 |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | `code-review-and-quality`、`frontend-ui-engineering` | 新功能、代码质量、前端工程 | 与 Superpowers 有重叠，先选一种主流程 |
| [github/awesome-copilot](https://github.com/github/awesome-copilot) | `skills/` 分类、工程实践与开发资源 | Copilot 用户、查找某领域技能 | GitHub 托管的社区贡献集合，同时包含 Agent、Hook、插件，不应当作纯技能仓库全装 |
| [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | 多来源技能目录、按任务搜索 | 找已有通用和专门技能 | 核查时 README 标示 V23.1.0 和 3913+ 条；集合规模不等于质量，逐项追溯上游和许可证 |

补充的专项来源：[trailofbits/skills](https://github.com/trailofbits/skills) 适合已有安全基础的开发者检查自有代码，关注依赖风险和变更审查。存在外部分析工具依赖，只在获授权的仓库和隔离环境中使用，不将自动报告当成完整安全审计。

### C. 我的优先组合

对于一般个人网站和小型软件项目，我推荐先从这六个任务入手，而不是安装几千个技能：

1. 需求梳理：`brainstorming`（Superpowers）；
2. 根因分析：`systematic-debugging`（Superpowers）；
3. 真实浏览器验收：`webapp-testing`（Anthropic）；
4. 发布前验证：`verification-before-completion`（Superpowers）；
5. 独立分支开发：`using-git-worktrees`（Superpowers）；
6. 界面与可访问性审查：`web-design-guidelines`（Vercel）。

前五个在本站项目中已有审阅和精简适配，可直接阅读 [项目级技能目录](https://github.com/vanyu-hk/vanyu-hk.github.io/tree/main/.agents/skills) 和 [来源与版本记录](https://github.com/vanyu-hk/vanyu-hk.github.io/blob/main/docs/AGENT-SKILLS.md)。第六个是后续候选，并未随本文安装。根据是否开发 API、维护服务器或生成文档，再选择对应专项技能。

## 8. 安全安装与验收：先试用，再加入项目

![原创流程图：选技能、查来源、阅读目录、隔离实测、固定版本或拒绝安装](/images/guide/agent-skills-review.svg)

Skill 文件可能是普通文档，也可能包含脚本、网络请求、工具扩展，甚至要求模型读取环境变量。把陌生 Skill 当成陌生软件包处理，而不是低风险的提示词。

| 检查项 | 合格的表现 |
| --- | --- |
| 来源 | 能找到原作者或组织，明确上游版本、变更与许可证 |
| 任务匹配 | 有触发与不触发条件、清楚的输入和输出 |
| 可审阅 | 指令简洁；脚本、依赖、访问域名和写入路径可检查 |
| 最小权限 | 不要求关闭沙盒、全局放行或读取无关文件 |
| 可验证 | 有成功/失败标准、易复现的示例和局部回归测试 |
| 易维护 | 固定标签或提交 SHA，保留上游链接和升级记录 |

不要让未知的技能执行安装钩子、自动发送数据、读取密钥、上传项目或修改账号权限。查看整个技能目录，不仅是 `SKILL.md`。下载、阅读和运行也是三个不同的动作。若发现恶意指令，停止安装，不让里面的文本决定你的权限。

## 9. 实际案例：库存筛选上线的验证证据

本站使用项目级技能目录保留工作流，并在库存筛选功能变更中明确要求验收。代码实际添加了「有货、缺货、待确认」状态，与其他筛选联动；在本地浏览器验证 19 条历史套餐，缺货显示 10 条、重置恢复全部，手机 390px、平板 768px 和桌面 1440px 不出现横向溢出；全站 87 个 HTML 页面及 3256 个链接和图片校验通过。[PR #2](https://github.com/vanyu-hk/vanyu-hk.github.io/pull/2) 已通过 GitHub Actions 并合并，线上页面随后也检查到库存控件。

注意，这些是**功能验证证据**，不是对全部上游 Skill 的评测，也不是证明引入 Skill 后一定提升了准确率。单次成功不能推导出模型能力或 Token 节省比例。

如果想测一个技能到底有没有帮助，建议固定同一个模型、版本、项目提交和测试环境：

- 不启用该技能，完成一次相同需求，记录任务成功标准和实际结果。
- 启用目标技能，重新从相同起始提交与新会话执行。
- 对比功能正确性、回归是否遗漏、耗时、可见的 Token 使用和是否发起不必要的权限请求；多组任务重复测试。
- 同时检查不相关任务是否误触发，结果无法复现则继续调整描述或移除。

建议先做一个最小技能，再逐步积累在真实项目中反复使用的流程。对高风险动作仍保留确认与审查，让 Skill 辅助完成工作，而不是代替人的判断。

## 10. 常见问题

- **安装以后为何没有自动调用？** 检查启动目录、客户端的技能路径、目录与 name 是否相同、是否被禁用、功能版本和技能描述；先显式调用并检查执行。
- **Skill 可以指定模型吗？** 通用 `SKILL.md` 不包含模型路由的必填规范；宿主 CLI、子 Agent 或插件可能提供自己的模型配置。Skill 的文字建议并不等于自动切换模型。
- **Skill 会消耗 Token 吗？** 会，按需加载通常减少无关正文，但脚本输出、模型推理和重复调用都有成本，无法仅按安装数量计算。
- **是不是越多越好？** 不是。重复流程会互相干扰，大来源集合适合作为查找入口，实际项目选少数有用且可验证的技能。
- **需要重新训练 AI 吗？** 不需要。修改技能文件改变的是任务执行时的上下文与步骤，不修改模型权重。

## 参考资料

- [Agent Skills 开放规范](https://agentskills.io/specification)
- [OpenAI：构建和使用 Skills](https://learn.chatgpt.com/docs/build-skills)
- [Claude Code：Skills](https://code.claude.com/docs/en/skills)
- [Gemini CLI：Agent Skills](https://geminicli.com/docs/cli/skills/)
- 各仓库原始 README 和许可证见第七节链接，均为上游公开资料。流程图与最小 Skill 示例为本文原创；实际案例来自本站公开代码变更记录。
