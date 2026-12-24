---
title: "Codex 与 ChatGPT 命令速查：斜杠命令、终端指令和 Skill 的区别"
description: "分清 ChatGPT 输入框、Codex 桌面端、Codex CLI 交互界面和系统终端；按用途查命令、理解触发方式，并用安全示例串起计划、开发、审查与自动化。"
pubDate: "2026-12-24"
publishedAt: "2026-12-24T11:42:14+08:00"
tags: ["AI", "Codex", "ChatGPT", "Agent Skills", "开发工具"]
category: "technology"
draft: false
cover: "/images/guide/codex-command-surfaces.svg"
coverAlt: "ChatGPT 输入框、桌面 Codex 与终端 CLI 命令的入口区分"
level: "beginner"
sourceType: "mixed"
verifiedAt: "2026-12-24"
testEnv: "官方文档核查；Codex CLI 0.172.0-alpha.2 本地版本与帮助语法核对，未逐条执行交互命令"
---

同一句「先做计划」，可以直接发给 ChatGPT、在 Codex 里输入 `/plan`，也可以写进项目的 `SKILL.md`。结果看起来相似，但实际上是三种不同的机制。如果把 `/plan` 写在技能里，它不会因此自动切换客户端的计划模式。

这篇速查手册按照输入位置和场景分类，方便需要时直接找命令。核对日期为 **2026 年 12 月 24 日**。命令菜单会随客户端版本、账号权限、模型和工作区设置改变，不能把截图中的菜单当成所有用户都能使用的功能。

![原创示意图：ChatGPT 普通输入框、Codex 桌面和 CLI 的入口区别](/images/guide/codex-command-surfaces.svg)

## 1. 先弄清命令在哪里输入

| 输入位置 | 例子 | 用途 |
| --- | --- | --- |
| ChatGPT 网页或手机聊天框 | `@study`、`/Deepresearch`、`+` 菜单 | 搜索、学习、研究、文件处理 |
| ChatGPT 桌面应用的 Codex 开发会话 | `/plan`、`/status`、`/review` | 控制客户端的当前开发会话 |
| 终端内已经启动的 Codex CLI（TUI） | `/diff`、`/skills`、`/hooks` | 管理当前开发会话、文件变更及工具 |
| 系统终端（还未进入 Codex CLI） | `codex --help`、`codex resume --last` | 启动、恢复、配置及自动化 |

在系统终端看到普通 shell 提示符时，运行的是 `codex ...` 系统命令。进入 Codex 的交互界面以后，才在它的输入框使用 `/...`。ChatGPT 网页端有自己的斜杠菜单，不是 Codex 桌面端或 CLI 的命令全集。IDE 扩展也可能有独立入口，不要假设所有命令一致。

参考：[OpenAI Developer commands](https://learn.chatgpt.com/docs/developer-commands?surface=cli) · [桌面端斜杠命令](https://learn.chatgpt.com/docs/reference/slash-commands)。

## 2. ChatGPT：查资料、学习与工作

| 命令或入口 | 功能 | 什么时候用 |
| --- | --- | --- |
| `/` | 打开当前对话支持的命令菜单（网页端） | 不确定当前能做什么时 |
| `@` → Web search 或 `+` → Web search | 选择联网搜索 | 查最新软件版本、产品价格或官方公告 |
| `/Deepresearch` 或 `+` → Deep research | 进行多来源的深入研究并整理出处 | 对比不同服务、调查一项技术或政策 |
| `@study` → Study | 学习模式，采用逐步引导和问答 | 练语法、填空或检查知识点理解 |
| `+` → 上传文件 | 附加图片、PDF、文档等 | 分析题目截图、比较开发文档 |
| `@` → 已启用的技能或应用 | 显式选择支持的扩展 | 希望指定某个已安装、可用的工作流程 |
| 直接描述工作任务（如仍有 Chat/Work 分栏，先选 Work） | 在获授权的情况下使用工具完成工作 | 查公开网页、整理资料、制作文件 |

**旧教程中的 `/agent`：已停用。** 现行官方说明要求在 ChatGPT 中直接提出任务，或在提供独立 Work 分栏的客户端先选 Work；涉及浏览器操作仍受账号权限和网站限制。并不是把 `/agent` 换成 `/goal`。学习模式适用于普通聊天/临时聊天；当前官方说明不支持 Work、项目或自定义 GPT。选择 `@study` 后务必看到 Study 已选中，不能只把这几个字符当普通文本发出去。

官方出处：[联网搜索](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt) · [深入研究](https://help.openai.com/en/articles/10500283-deep-research-in-chatgpt) · [学习模式](https://help.openai.com/en/articles/11780217-using-study-mode-in-chatgpt) · [ChatGPT 工具与 Agent 模式变更](https://help.openai.com/en/articles/20001275-agentic-tools-in-chatgpt#faq)。

**示例：** 选中 Deep research 后，发出下面的调查任务（普通示例，不涉及任何私有项目）。

```text
比较三种开源博客框架对静态部署和 Markdown 的支持。
请给出维护成本、学习难度和迁移限制，并对每个关键结论附官方链接。
区分已经核实的事实、推测和待确认信息。
```

## 3. Codex 桌面端和 CLI 都有的常用斜杠命令

以下命令在当前官方桌面端和 CLI 参考中均有记载；具体表现、选项和可用性仍以当前界面为准。

### 3.1 开发、规划和审查

| 命令 | 功能 | 什么时候用 |
| --- | --- | --- |
| `/init` | 在当前项目创建 AGENTS.md 的初稿 | 第一次组织代码规范、运行方式和测试要求 |
| `/plan` | 切换计划模式；先讨论实施方案 | 涉及多个文件、迁移或风险较大的改动 |
| `/goal` | 设置持续目标；桌面端支持的模型可能进入 Persistent 模式 | 跨多步完成、有明确验收条件的任务 |
| `/review` | 进入专用代码审查流程 | 提交前找缺陷；选择适合的审查范围 |
| `/worktree` | 在本地 Git 独立工作树中开展任务 | 同时开发不同功能，避免工作树互相干扰 |
| `/mcp` | 查看 MCP（模型上下文协议）服务状态/可用工具 | 确认 GitHub、数据库等工具是否已连接 |

### 3.2 会话、模型与用量

| 命令 | 功能 | 什么时候用 |
| --- | --- | --- |
| `/status` | 查看会话状态，包括上下文及限制；CLI 可检查配置 | 开工前确认实际环境，长对话检查上下文 |
| `/usage` | 查看用量；桌面端通常打开相关设置 | 接近额度时确认消耗和重置情况 |
| `/model` | 选择当前可用模型 | 根据任务复杂度、费用和账号能力调整 |
| `/fast` | 切换模型目录提供的快速档位 | 支持该档位且需要缩短响应时；不等于无额外开销 |
| `/memories` | 管理是否使用/生成记忆（支持时） | 希望控制新会话的个性化背景 |
| `/compact` | 压缩当前会话的上下文 | 长日志、修改记录很多，还需要继续做同一任务 |
| `/side` | 单独开一个临时侧边对话 | 不打断当前开发主线，问一个独立问题 |
| `/fork` | 从已有聊天另开对话；桌面端可涉及新 worktree | 保留原讨论，尝试另一方案 |
| `/new` | 在当前工作环境新建空白会话 | 切换新的工作任务，不继承原长对话 |
| `/rename` | 修改对话名称 | 方便查找对应项目或故障记录 |
| `/archive` | 从活跃列表归档会话 | 任务结束，保留记录而非删除 |

重点区分：

- `/compact` 是客户端的上下文管理机制；总结可能省略细节，也不会恢复账号使用额度。
- `/fork` 创建/复制聊天历史；`/worktree` 是 Git 的独立文件工作区。复制聊天不一定复制文件；使用 worktree 时先确认分支和未提交文件。
- `/goal` 不是无限运行、免权限或不限额。CLI 可使用 `/goal <目标>`、`/goal pause`、`/goal resume`、`/goal edit` 和 `/goal clear`（以版本支持为准）。桌面端可能通过目标进度栏中的暂停、恢复、编辑和清除按钮管理；在支持 Persistent 模式的模型上，`/goal` 与 `/persistent` 可启用该模式。

### 3.3 从计划到执行的示例

先在支持的 Codex 输入框选择 `/plan`，再发送：

```text
分析当前网站的文章列表与分类页面。
先列出修改范围、方案、风险和测试方法，暂时不要改文件。
```

确认计划后，在客户端退出计划模式或接受它给出的实施选项，再发起目标：

```text
/goal 完成文章分类筛选；检查桌面与手机版，运行构建和相关测试，报告未验证事项。
```

这个示例只用于支持内联目标参数的客户端。若为 Persistent 模式，按界面要求选择该模式再输入目标。目标完成不表示代码已经自动提交或部署；发布仍需要实际测试和明确授权。

来源：[桌面端命令](https://learn.chatgpt.com/docs/reference/slash-commands) · [CLI 参考（命令与会话管理）](https://learn.chatgpt.com/docs/developer-commands?surface=cli)。

## 4. 桌面 Codex 的额外入口

这些是桌面端官方命令文档中列出的入口。普通网页端不是同一个菜单。

| 命令 | 功能 | 什么时候用 |
| --- | --- | --- |
| `/reasoning` | 选择推理强度 | 复杂调试时权衡分析深度与用量 |
| `/local` | 在选定的本地项目运行 | 读取尚未推送的本地代码 |
| `/cloud` | 启用可用的云端执行 | 在已经配置的远程环境中跑任务 |
| `/cloud-environment` | 选择云环境 | 需要指定仓库、构建和依赖环境 |
| `/project` | 为新对话选择项目 | 在不同代码仓库之间切换 |
| `/pin` | 置顶/取消置顶 | 高频使用的开发对话 |
| `/persistent` | 对支持的模型开启持续工作模式 | 需要模型持续推进复杂任务时 |

资料：[桌面端 Slash commands](https://learn.chatgpt.com/docs/reference/slash-commands)。切换执行位置会影响能读到的文件、环境变量、登录会话、网络和工具，不会自动同步本地所有内容。

## 5. Codex CLI 交互界面的额外命令

先在系统终端运行 `codex`，进入交互界面再输入下面的斜杠命令。

| 命令 | 功能 | 什么时候用 |
| --- | --- | --- |
| `/permissions` | 检查/调整当前审批与操作范围 | 服务器检查、代码审查前收紧权限 |
| `/skills` | 浏览、选择可用技能 | 明确指定已安装的项目工作流程 |
| `/presets` | 保存或运行常用提示词及受支持的命令 | 复用每次都要执行的检查要求 |
| `/hooks` | 查看、审阅、信任或禁用可管理的钩子 | 某个事件为何执行脚本或新钩子待授权 |
| `/mention` | 指定要纳入上下文的文件或目录 | 让 Codex 优先检查某个配置文件 |
| `/diff` | 展示当前 Git 文件差异，包括未跟踪文件 | 人工逐项核对写入内容 |
| `/ps` | 查看当前会话后台终端及最近输出 | 构建或测试很久，需要确认进度 |
| `/stop` | 停止本会话全部后台终端 | 已确认相关任务都可停止时（不是只停一个） |
| `/recap` | 生成对话摘要，不主动压缩上下文 | 回到较久以前的开发对话快速回顾 |
| `/resume` | 从已保存的会话选择恢复 | 仍在 CLI 中，接着上次任务做 |
| `/export` | 保存/复制会话 Markdown 记录 | 整理开发记录；公开前删除隐私/密钥 |
| `/exit` 或 `/quit` | 退出交互界面 | 结束工作，回到系统终端 |
| `/agents`、`/subagents` | 浏览会话或切换专项 agent | 多 Agent 并行时查看任务进度 |
| `/pwd` 或 `/cwd` | 显示当前工作目录 | 执行任务前避免改错仓库 |
| `/cd` | 在满足条件的空闲会话中切目录 | 切换工作目录但保留当前会话 |

CLI 没有直接照搬桌面端 `/reasoning` 的必要：官方支持在 `/model` 选择模型和可用推理强度；新版本也可以用 `/model --reasoning=high`（模型支持时）。`/diff` 是查看改动，`/review` 是让模型针对改动发现潜在问题，两者互补；专用审查通常不修改工作树。需要修复时再单独决定。

参考：[CLI 斜杠命令及工作流说明](https://learn.chatgpt.com/docs/developer-commands?surface=cli)。以上为文档核查，不代表在本次整理中逐条运行了这些交互动作。

## 6. 在系统终端运行 Codex 命令

安装时优先打开 [Codex CLI 官方安装页](https://learn.chatgpt.com/docs/codex/cli#get-started-with-codex-cli)，根据 macOS、Linux、Windows 或当前的包管理器选择对应方式，确认下载来源。不要从来历不明的帖子复制安装脚本。

| 命令 | 功能 | 什么时候用 |
| --- | --- | --- |
| `codex` | 启动交互会话 | 在项目目录里边讨论边开发 |
| `codex --help` | 查看本版本的命令/参数 | 不确定命令是否支持 |
| `codex --version` | 查看本机安装版本 | 教程命令找不到时，先检查版本 |
| `codex login` | 管理登录 | 首次配置或需要重新认证 |
| `codex logout` | 清除本机 Codex 登录凭据 | 更换账号或共享电脑使用完毕 |
| `codex update` | 更新支持该命令的安装版本 | 使用自更新前确认安装方式，避免打断任务 |
| `codex mcp list` | 查看 CLI 配置中的 MCP 服务 | 确认本机配置，不等于所有服务都已联通 |
| `codex resume` | 提供历史会话选择器 | 重新进入之前的任务 |
| `codex resume --last` | 从当前目录过滤后的会话中继续最近一次 | 回到同一项目接着工作；跨目录可检查 `--all` |
| `codex fork` | 选择历史会话并建立分支 | 保留原对话探索另一思路 |
| `codex --sandbox read-only` | 以只读沙箱配置启动交互 CLI | 先检查代码/环境，不直接改文件 |
| `codex exec "任务"` | 非交互执行任务 | 自动化脚本、CI 或报告 |
| `codex review` | 非交互代码审查 | 需要用命令行审查本地改动 |
| `codex --worktree` | 以新 managed Git worktree 启动（当前版本支持且本地 Git 仓库可用） | 独立实现功能 |

本次只执行了 `codex --version`、`codex --help`、`codex exec --help`、`codex resume --help`、`codex review --help` 和 `codex mcp list --help`，环境显示 Codex CLI **0.172.0-alpha.2**；确认所列主要启动和子命令的帮助语法。较新功能仍需对照官方参考与自己的安装版本，不声称已执行付费任务、修改模型、登录、更新或部署。

### 6.1 安全的检查示例

在合法授权、已有 Git 仓库的目录中，先确认所在位置：

```bash
pwd
git status --short
codex --version
codex --sandbox read-only "检查当前项目的目录结构，输出问题清单，不修改文件。"
```

只读沙箱限制本地写入，但不等于关闭网络或所有已连接工具的权限。检查 `/status` 和 `/permissions`，不要在只想检查时批准额外的写操作或外部服务修改。

脚本场景建议明确只读（不要直接使用默认权限作出变更）：

```bash
codex exec --sandbox read-only "查看代码结构，给出潜在维护风险"
codex review --uncommitted
```

`codex exec` 与人工交互模式不同；不要放宽审批来追求全自动。真实项目运行可能需要登录、网络、项目受信任及适当额度；先查看对应命令的 `--help`。

## 7. Skill 中写斜杠命令，为什么不会自动执行？

这是最容易混淆的部分。客户端的命令解析器、模型的语义理解和钩子事件并不相同。

| 场景 | 能否触发 |
| --- | --- |
| 手动在 Codex 交互框选择 `/plan` | 可以进入客户端计划模式（可用时） |
| 直接说「先列方案，不改文件」 | 模型可按要求规划，但不保证客户端真的切换到计划模式 |
| Skill 文本中写 `/plan`、`/review` | 只是指导内容，不会自动送入客户端命令解析器 |
| Skill 文本中写「用 git diff 检查代码，运行测试」 | 技能被加载后，Agent 可以在授权范围内执行对应步骤 |
| 直接说「审查代码」 | 可完成语义上的审查，但不保证进入官方专用 review 模式 |
| Skill 或普通聊天中写 `/compact`、`/model`、`/fast` | 不保证/不能据此触发客户端状态切换；需用可用的真实入口 |
| 指定已启用技能，或直接描述适合的任务 | 可显式调用；适合的任务也可能隐式匹配技能 |
| 配置且受信任的 Hook | 当对应生命周期事件触发时执行其配置操作；需实际支持以及权限/信任 |

### 7.1 Skill 明确和隐式调用

在桌面 Codex 输入 `$`，CLI/IDE 支持的地方通过 `/skills` 或 `$` 选择已安装的技能；ChatGPT 在支持的输入框可用 `@` 选择技能。一次自然语言任务也可能触发匹配的技能，不代表每次都保证选择。

新版 Codex CLI 自 **0.176.0** 起默认初始技能清单只包含名称与位置，描述仍保留在 SKILL.md 并按需加载。因此最好使用有指向性的技能名，比如 `review-web-changes`，而不是 `tool`；特别重要的任务建议显式选择。

想让某个技能**只能手动调用**，在其目录下的 `agents/openai.yaml` 配置：

```yaml
policy:
  allow_implicit_invocation: false
```

该配置关闭隐式选择，不影响显式调用，也不是工具权限设置。更完整的目录和加载机制见 [Agent Skills 技术指南](/posts/agent-skills-guide/) 与 [OpenAI 技能官方文档](https://learn.chatgpt.com/docs/build-skills)。

### 7.2 写成可重复执行的工作步骤

不要只写「/plan → /goal → /review → /diff → /compact」，而应该描述期望的工作结果。例如：

```markdown
---
name: review-web-changes
description: 检查网站改动的安全性、正确性和实际测试结果。
---

1. 阅读项目规则与当前修改。
2. 使用 git status 和 git diff 查看变更范围。
3. 分析潜在错误，检查是否误改无关文件。
4. 运行项目文档中规定的构建和测试，核查移动端显示。
5. 报告实际通过、失败和未执行的检查。
6. 不自动提交、部署或泄露敏感配置；涉及额外授权时询问。
```

这段 Skill 可以让 Agent 按相同步骤工作，但没有赋予它新的系统权限，也不能保证一定进入客户端的专用计划或审查模式。如果确实需要某个客户端命令，用户手动选择该命令是更可控的方式。需要真正自动化的确定性检查，优先用测试脚本、GitHub Actions 或受审查 Hook。

## 8. 项目长期规范应该放在哪里？

| 机制 | 负责什么 | 实际使用 |
| --- | --- | --- |
| AGENTS.md | 项目范围内的长期工作约定 | 构建命令、测试门槛、隐私禁止项、提交策略 |
| SKILL.md | 按需加载的专业工作步骤 | 网站核查、代码审查、技术文档整理 |
| config.toml | Codex 的受支持配置 | 默认模型、推理强度、权限等；按工具版本和组织政策验证 |
| Hooks | 在指定生命周期事件触发自动操作 | 只运行已审阅的确定性校验，检查 /hooks 和信任状态 |
| Slash commands | 手动控制宿主程序和当前会话 | 选择模型、计划模式、会话管理、独立工作树 |
| 自然语言提示 | 这次工作需要完成什么 | 明确任务和验收标准、禁止范围 |
| CI（如 GitHub Actions） | 在提交/PR 等事件真正运行脚本 | 执行构建和自动测试，保留日志 |

Hook 与 Skill 最大的差异是触发时机。Skill 是模型读到的说明；Hook 是配置的事件处理规则。例如命令结束时进行检查、会话启动时加载上下文。仅在客户端支持、项目可信且对应钩子已审查/授权的情况下才执行；新建或修改的非受管钩子通常需要重新信任。不要为省一次确认盲目启用来源不明的 Hook，也不要把权限绕过写成项目默认规范。[Hooks 官方说明](https://learn.chatgpt.com/docs/hooks)。

## 9. 最值得先记住的十个命令

新手不必背完全部表格。更实用的是记住这一套日常工作顺序：

| 阶段 | 用哪个入口 |
| --- | --- |
| 开始工作 | `/status` 验证会话环境；CLI 可 `/permissions` 收紧操作 |
| 初次进入项目 | `/init` 生成项目规范草稿，人工检查后再使用 |
| 较复杂的任务 | `/plan` 先计划，确认后用 `/goal` 推进 |
| 明确工作方法 | `/skills`（CLI）或 `$` 选择相关技能 |
| 准备提交 | `/diff`（CLI）核对改动，再用 `/review` 找风险 |
| 历史上下文很长 | `/recap`（CLI）了解进度，确实需释放上下文再 `/compact` |
| 保存进度记录 | `/export`（CLI）导出记录，或在系统终端使用 Git 提交代码 |

最后注意：不论用哪个命令，都不能凭指令让模型自行提升账户权限、获取不存在的连接或重置用量。文档中的可用性更新会改变菜单，遇到不支持的命令时，先用当前界面的 `/`、工具菜单或 `codex --help` 确认，而不是照抄过时的截图。

## 10. 官方文档与后续阅读

- [OpenAI Codex CLI 入门与安装](https://learn.chatgpt.com/docs/codex/cli)
- [Codex CLI 命令与参数参考](https://learn.chatgpt.com/docs/developer-commands?surface=cli)
- [桌面应用 Slash commands](https://learn.chatgpt.com/docs/reference/slash-commands)
- [Build skills](https://learn.chatgpt.com/docs/build-skills)
- [Hooks](https://learn.chatgpt.com/docs/hooks)
- [ChatGPT 联网搜索](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt)、[深度研究](https://help.openai.com/en/articles/10500283-deep-research-in-chatgpt)、[学习模式](https://help.openai.com/en/articles/11780217-using-study-mode-in-chatgpt)
- [Agent Skills 技术指南](/posts/agent-skills-guide/) · [Orca 多 Agent 编程入门](/posts/orca-multi-agent-guide/)

本文为官方文档整理及本地帮助语法核查，不是对全部操作的实机演示；命令名称、支持情况及界面以读者自己的账号和安装版本为准。
