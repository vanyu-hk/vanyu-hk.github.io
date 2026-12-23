---
title: "Orca 多 Agent 编程入门：总指挥如何调度 Codex、Claude Code"
description: "从零理解本地 Agent、CLI、模型服务、Git worktree 和跨 Agent 调度，用三张原创流程图及一个实操演练串起完整工作流。"
pubDate: "2026-12-22"
publishedAt: "2026-12-22T18:49:13+08:00"
tags: ["AI", "Orca", "Codex", "Claude Code", "Git", "技术笔记"]
category: "technology"
draft: false
cover: "/images/guide/orca-architecture.svg"
coverAlt: "Orca 本地工作台、协调 Agent、执行 Agent 和云端模型的关系"
level: "beginner"
sourceType: "official-docs"
verifiedAt: "2026-12-22"
testEnv: "官方文档核查（无实机运行）"
---

## 一分钟看懂 Orca

假设你在管理一个小型开发团队：你提出需求，技术负责人拆分工作，程序员分别完成后端、界面和测试。最终负责人汇总成果，你签字决定是否上线。

Orca 就是这个团队的工作台。**它不是新模型，也不是免费的 AI 算力提供商。** 它让你原本已经使用的 Codex、Claude Code、Gemini CLI 等工具在一台电脑中协作，也能把工作移到你自己的远程机器。

这里最容易混淆的是：「调度者」和「调度工具」不是一回事。

![架构图：用户向协调 Agent 提需求，Orca 管理本地工作进程，Codex 和 Claude 各自调用模型服务](/images/guide/orca-architecture.svg)

[查看清晰原图](/images/guide/orca-architecture.svg)

| 名词 | 用生活中的例子理解 | 实际负责什么 |
| --- | --- | --- |
| Agent（智能体） | 程序员 | 接收任务，读代码、执行命令、修改文件、测试 |
| Coordinator（协调 Agent） | 技术负责人 | 判断任务怎么拆、交给谁、何时复核 |
| Worker（执行 Agent） | 负责某项工作的程序员 | 实际完成指定工作并反馈 |
| Orca runtime（运行环境） | 项目管理系统 | 创建任务、启动会话、传递消息、跟踪状态 |
| Model（模型） | 程序员使用的 AI 大脑 | 理解提示词、生成决策和代码 |
| Git worktree | 独立的工作桌 | 同一个项目的不同分支和工作目录 |

例如总指挥可以是 Codex，负责后端的人也是另一个 Codex，负责页面的人可以是 Claude Code。相同软件不代表相同会话，它们的任务、上下文和工作目录可以独立。

## 1. Orca 怎样调用其他 AI 服务？

先在本机安装各家工具，并通过它们自己的授权方式完成登录。Orca 通过适配器启动本地的 Agent CLI（命令行工具）或受支持的原生聊天会话，不必打开 AI 网页模拟点击。

以 Codex 调度 Claude Code 为例：

1. 总指挥阅读需求，认为页面任务可以交给 Claude。
2. 它使用 Orca 的调度接口创建任务并指定执行者类型。
3. Orca 为执行者准备工作目录，启动 Claude Code，传入任务说明。
4. Claude Code 使用本机已配置的 Anthropic 授权向模型服务发起请求，在本地读取和修改项目文件。
5. 执行者报告结果，由 Orca 送回协调者；协调者决定下一步。

对于 Codex，同理使用本机 Codex 的登录，按已选账户启动会话。若使用 API 密钥，应按该工具的官方方式配置，不能把密钥写进仓库或发进提示词。

| 情况 | 本机发生什么 | 谁承担推理费用 |
| --- | --- | --- |
| Codex 为总指挥 | Codex 进程/会话分析任务 | Codex 对应的账号额度或 API |
| Codex 为执行者 | 新会话处理分配的任务 | 同一账号的额度会被共同使用（若用同一账号） |
| Claude Code 为执行者 | Claude Code 在任务目录中运行 | Anthropic 对应的账号或 API |

**本地执行不等于本地模型推理。** 常规情况下代码操作在 Mac 上，模型请求会发送给各自的服务商；如果单独配置了兼容的本地模型引擎，则取决于具体 Agent 的支持方式。

参考：[Orca 的 Codex 集成](https://orca.dev/docs/agents/codex) · [官方运行模式](https://orca.dev/docs/ways-to-run)。

## 2. 调度方式：谁分配、谁执行、谁收结果？

Orca 有三种容易混淆的用法。先选择需要的自动化程度。

| 方式 | 谁分配任务 | 适合 |
| --- | --- | --- |
| 手动并行 | 你手动创建多个工作区并分别输入任务 | 入门、对照多个模型答案 |
| Bot（长期角色） | 你指定的 Bot 管理它收到的工作，可交给 Worker | 维护项目、固定职责、周期工作 |
| Orchestration（结构化调度） | 主 Agent 主动创建任务、分配 Worker、跟踪依赖与结果 | 复杂、大量或有依赖的开发任务 |

![流程图：总指挥拆任务，Orca启动独立执行者，执行者回报，再由总指挥审核和用户决定是否提交](/images/guide/orca-dispatch.svg)

[查看清晰原图](/images/guide/orca-dispatch.svg)

在结构化调度里，Run 相当于一次项目任务的文件夹及消息收件箱；Task 是具体工作；Dispatch 是将某项工作派给某个会话的一次尝试。执行者可以回报成功、失败、问题或进度。Run 自己不会思考，也不会自动调度或分配执行者，**决定下一步的是协调 Agent**。如果工作失败或测试未通过，应由协调 Agent 安排返工或重跑，不能把它当作完成。

三个常用调度策略：

- **并行分工**：后端、前端、文档互不阻塞时分别做。
- **串行依赖**：先完成 API 接口约定，再让前端接入，最后统一运行测试。
- **同题竞赛**：同一个 bug 交给不同 Agent 独立尝试，比较更改和测试，选择更好的方案，不是无条件合并两份答案。

这三种用法里，**手动并行和 Bot 是目前可以直接上手的起点**。官方将高级 Orchestration（结构化调度）标为实验性功能，且当前文档明确说明其实验设置面板与开关**暂时不可用**；因此入门阶段不必强行折腾旧命令去强开它，先用手动多工作区或 Bot 自带的 Worker 派单即可。

参考：[第一次三 Agent 演练](https://orca.dev/docs/first-session) · [Bots 入门](https://orca.dev/docs/bots) · [结构化调度](https://orca.dev/docs/cli/orchestration)。

## 3. 为什么多人同时修改代码不会立刻互相覆盖？

假设项目原本只有一个 main 分支。如果两个 Agent 同时在一个文件夹改同一段代码，就很容易干扰。

Git worktree 能让同一 Git 仓库同时拥有多个工作目录。例如后端使用 `worker-backend`，前端使用 `worker-ui`，测试使用 `worker-test`。三个工作目录各有自己的分支和文件，主分支不必在任务完成前改变。

![Git worktree 示意：main 并行分出后端与前端分支，整合处理冲突后在独立测试分支验证，审核通过后再合并 main](/images/guide/orca-worktrees.svg)

[查看清晰原图](/images/guide/orca-worktrees.svg)

注意：worktree 不是虚拟机，也不是安全沙箱。如果两个工作分支改变同一文件，合并时仍可能产生冲突；独立测试分支如果要验证完整功能，也需要基于整合后的变更，而不是直接从干净的 `main` 平行切出。执行者也可能访问本机其他具有权限的文件，务必明确分工、使用独立分支，并由人审核差异后再合并。

参考：[Orca worktree 文档](https://orca.dev/docs/model/worktrees)。

## 4. Mac 本地最小配置：第一次怎么做？

以下是依据官方文档整理的演练步骤，并非声称已在某一台实际 Mac 上完成测试。

1. 从 [Orca 官网](https://orca.dev/download) 下载适合系统的安装包。确认安装的是 Stably AI 的 Orca，而非同名软件（Mac 若用 Homebrew 安装，必须写完整名 `brew install --cask stablyai/orca/orca`，裸写 `orca` 会装成无关的 Plotly 软件包）。
2. 按各自官方指引准备 Codex CLI 或 Claude Code，确认在 Mac 的终端中可以正常运行、授权成功。先有一个 Agent 就足够开始。
3. **先收紧默认权限**：Orca 当前默认会为新启动的终端 Agent 附带跳过确认参数（如 Claude 的 `--dangerously-skip-permissions`、Codex 的 `--dangerously-bypass-approvals-and-sandbox`、Gemini 等的 `--yolo`），新建 Bot 与对话默认也是 **Full access**。入门测试前，建议先在 `Settings → Agents → Agent Permissions` 将默认模式切换为 **Manual**，避免 Agent 未经确认直接改文件或跑命令。
4. 在 Orca 左侧 Add Repo，选择一个无真实凭据的测试 Git 仓库。
5. 在仓库旁点加号创建工作区，选择起始分支和 Agent。先试两个 Codex 工作区，分别进行只读检查、简单修复；打开 diff（代码差异）确认结果独立。
6. 若需要长期总管，在 Bots 中新建 Bot（`+ → New bot → Start from scratch`）；填写名称和职责，选择本机 Mac、Codex 与相应模型，并在 Bot 设置里将权限改为 **Ask for approval**；任务所需的 Git 项目必须在执行主机可访问。如果没有 Bots 栏，查看 `Settings → Bots → Enable bots`。
7. 先给 Bot 一个低风险任务，观察它是否能在独立工作区启动 Worker、反馈状态、且代码只写入任务分支。这一步使用的是 **Bot 原生派单**，不需要开启实验性 Orchestration 开关；确认流程稳定后再扩大任务。

### 进阶：让总指挥认识 Orca 的调度工具

> **注意**：下面介绍的 `orca orchestration` 命令属于实验性结构化调度层，按官方文档需要先在 `Settings → Experimental` 中启用，但**当前版本的实验面板与开关暂时不可用**。本节用于理解多 Agent 编排的底层机制和后续可用后的参数结构；日常上手请优先使用上文的**手动多工作区**或 **Bot 原生派单**。

CLI 就是通过文字命令调用软件的方式。Skill 是给 Agent 的工具使用说明，让它知道如何正确启动 Worker，而不是靠猜命令。

在 Orca 的终端中，人类读者可以先检查运行状态和命令行帮助（Linux 下的 CLI 名称为 `orca-ide`）：

```bash
orca status --json
orca orchestration --help
```

而下面这条命令是给 **Agent（模型上下文）** 读取完整调度规范与参考文档用的，输出非常长，通常由协调 Agent 自行调用：

```bash
orca skills get orchestration --full
```

通常 Orca 的 Agent 初始化已经包含官方调度 Skill；缺少时，根据 [官方 Skill 安装说明](https://orca.dev/docs/cli/skills) 选择对应的安装范围和 Agent，重新启动会话。若 Orchestration 功能未启用或命令不可用，先检查版本，退回手动多工作区或 Bot 模式；不要误用已经废弃的旧 `orchestration run` 命令。

下面仅展示官方命令的结构，让读者理解 Agent 背后在做什么，并不是需要逐行复制执行的脚本：

```bash
# 建立本次调度任务的 Run
orca orchestration run-create --objective "完成演示项目的功能与测试"

# 在该 Run 中创建具体任务
orca orchestration task-create --task-title "前端检查" --spec "检查手机端布局"

# 使用上一步实际返回的 Task ID 启动一个新的 Codex Worker
orca orchestration worker-start --task <task-id> --worktree new-child --name ui-review --agent codex
```

`<task-id>` 是占位符，必须换成实际 ID；执行 Worker 时也可按支持的 Agent 标识更换 `--agent`，例如 `claude`。Orca 的调度会把 Worker 的完成或阻塞消息返回给协调 Agent，让它继续处理。详见 [官方调度命令](https://orca.dev/docs/cli/orchestration)。

### 调度时怎样指定模型和推理强度？

Agent 与 Model 是两层设置。比如 Codex 是执行工具，具体的 GPT 模型是这个工具调用的 AI 大脑。**选择模型原本就是各家 Agent CLI 的能力**，Orca 将支持的模型选择统一成工作区启动和调度参数；它不负责让不支持某个模型的 CLI 突然获得该模型，也不提供额外的模型使用权限。

- 总指挥：创建 Bot 时选运行电脑、Agent、Model 和推理选项；也可在 Bot 的聊天界面调整支持的启动设置。
- 执行者：总指挥通过 Orchestration 创建 Worker 时，可以针对该次启动选择 Agent、模型和推理强度，不必与总指挥的配置相同。
- 默认值：未显式覆盖时，使用相应 Agent 的默认或当前配置；支持范围取决于 Orca、CLI 版本、账号和模型服务。

| 参数 | 决定什么 | 示例 |
| --- | --- | --- |
| `--agent` | 调用哪个 AI 工具 | `codex`、`claude` |
| `--model` | 从该工具可用的模型中选择哪一个 | 使用实际模型 ID |
| `--effort` | 推理强度（并非所有工具/模型均支持） | `high` |

例如，假设你想让 Codex 用较强模型审查代码。下面是一条命令结构示例（两个尖括号都需要替换为实际值）：

```bash
orca orchestration worker-start --task <task-id> --worktree new-child --name review --agent codex --model <model-id> --effort high
```

截至本文核查日，官方文档说明支持在 `worker-start` 启动时覆盖 `--model` / `--effort` 的主要是 **Claude、Codex、Copilot、Cursor、Antigravity、Grok、Muse、Pi**（OpenCode 在既有工作区且主机校验通过时也支持）；其他 Agent（如 Gemini）仍沿用各自默认配置。`--effort` 必须搭配 `--model` 使用，且这两个覆盖项只影响这一次 Worker 启动，不能与 `--terminal`（复用现有终端）同时使用。具体模型 ID 应以当前 CLI 或 Orca 中显示的可用列表为准。

初学者不需要记这些命令。直接告诉总指挥：「用能力较强的模型制定方案，用常规模型完成简单修改，再用支持高推理的模型检查关键安全问题；启动前说明每项任务用哪个 Agent、哪种模型，结束后汇报实际配置。」如果没有相应权限或模型不支持，要求总指挥报告，而不是默默替换。

这也解释了为什么同一个 Codex 可以当总管和 Worker：它们是独立会话，各自可使用受支持的模型设置，但同账号的使用量仍共同计算。

参考：[Orca 调度的 Agent、模型与推理参数](https://orca.dev/docs/cli/orchestration) · [Bot 启动配置](https://orca.dev/docs/bots)。

## 5. 实操例子：让 AI 团队优化一个订阅管理工具

假设这是一个用虚构节点数据的演示应用，有前端表单、后端转换逻辑、单元测试。无需先给任何 Agent 生产服务器权限。

复制这段提示词给「项目总管」（可先在 Bot 中演练），按需要调整：

```text
你是项目总管。先阅读项目结构和已有测试，并说明计划。

1. 给一个 Codex Worker 分配后端任务：检查输入验证和错误处理。
2. 给另一个 Worker 分配前端任务：优化手机表单、提示文字和反馈。
3. 前后端分支完成并整合（或分别就绪）后，再安排一个独立 Worker 基于整合后的变更检查集成测试与隐私风险，而不是直接测试未改动的 main。
4. 每个 Worker 使用独立 Git worktree，不直接修改 main。
5. 使用虚构数据，不读取或传输真实订阅链接、密钥或生产凭据。
6. 汇总每个分支的改动、测试结果、未解决问题和合并顺序。
7. 只有我确认后，才能合并或部署。
```

如果没有 Claude Code 会员，就把所有 Worker 设成 Codex。总指挥和 Worker 可以是同一种 Agent，只要会话和工作内容独立。

### 怎么判断真的调度成功，而不是 AI 只写了一份计划？

| 检查项 | 预期可观察到的结果 |
| --- | --- |
| 创建任务 | Orca 出现可区分的新 Worker / 工作区 |
| 分工 | 每个执行者收到自己的任务说明 |
| 工作隔离 | 分支及变更记录可分别查看 |
| 测试 | 有真实运行的命令与退出状态，失败应列出 |
| 反馈 | 总管收到结果并能指出待解决项 |
| 最终提交 | 未批准前 main 和生产环境不变 |

这些是验收目标，不是本篇文章的实测成果；读者应使用自己的无敏感数据项目验证。

## 6. 费用、电脑性能和安全

- 同一个 Codex 账号中的多个会话可以承担不同角色，但不会凭空产生额外额度；并发用量仍受相同服务的限制。不同厂商的调用各自计费。
- 本机不必完整加载云端大模型，但每个 Agent、浏览器和依赖安装都会占用内存、CPU 与磁盘。第一次建议总管加一到两个 Worker，观察资源再加并发。
- 如果 Mac 休眠或断网，本地执行会停滞或无法及时接收请求。手机端可控制正在运行的主机，不等同于手机自己运行整个项目。长时间任务可考虑一直在线的自有主机，具体以官方远程设置为准。
- **默认权限就是自动放行**：Orca 默认为终端 Agent 注入跳过确认参数（如 `--dangerously-skip-permissions`、`--dangerously-bypass-approvals-and-sandbox`、`--yolo`），新建 Bot 与对话也默认处于 **Full access**。不要给未知 Agent、第三方 Skill 或外部消息直接赋予这类权限；开始前先在 `Settings → Agents → Agent Permissions` 切回 **Manual**，并为对外或高风险 Bot 开启 **Ask for approval**。
- Git worktree 只隔离工作目录，不是安全边界。代码或提示词可能被发送到所选模型提供方；外部连接器也有自己的数据处理路径。禁止把真实密钥、令牌、账号信息写到公开仓库。
- 不需要业务变更时，不要开启自动提交、自动部署或让协调者自动放行高风险权限。计划、改动、测试、审批、发布是不同阶段。

参考：[Bot 安全边界](https://orca.dev/docs/bots/security) · [支持的 Agent 与默认权限](https://orca.dev/docs/agents/supported) · [Agent 会话与权限](https://orca.dev/docs/model/agents-sessions)。

## 总结

如果只需要一个 AI 写代码，直接使用 Codex 往往已经足够。Orca 的价值在于：把任务拆解、多个 Agent 独立执行、消息反馈、代码审查与 Git 分支管理放到同一个界面。

初学者最适合从一次「总管 + 两个 Codex Worker」的测试开始。先确认任务真的被分发和执行，再考虑将其他 AI 服务、远程主机和自动化任务接入。

[Orca 官网](https://orca.dev/) · [开源仓库](https://github.com/stablyai/orca) · [完整官方文档](https://orca.dev/docs)

*本文基于 2026-12-22 可查的官方资料整理。流程图为原创概念图，不是应用截图。*
