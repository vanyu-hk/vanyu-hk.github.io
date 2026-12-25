---
title: "别再做背词软件了：一份 2 周末可落地的雅思输出复盘工具 PRD"
description: "面向雅思写作与口语输出复盘的 Local-first 工具 MVP 设计：双栏 Diff 对照、口语卡顿词日志、自动沉淀表达库与博客 Markdown 一键导出，附数据结构与 2 周末开发排期。"
pubDate: "2026-12-25"
publishedAt: "2026-12-25T14:54:00+08:00"
tags: ["雅思", "PRD", "工具", "前端", "Local-first"]
category: "technology"
series: "雅思备考与自建工具"
seriesOrder: 2
level: "intermediate"
sourceType: "conceptual"
verifiedAt: "2026-12-25"
testEnv: "MVP 产品需求与技术选型草案（React + Vite + IndexedDB 方案，尚未进入实现阶段）"
draft: false
---

准备雅思的过程中，大家最容易陷入一种错觉：**分数卡住，是因为单词背得不够多。**

但只要真把写完的作文或口语录音交给 AI 改过几轮，很快就会发现一个更扎心的现实——**卡住输出分数的往往不是缺输入，而是「改完即忘」**。聊天记录一关，当时频频点头的地道替换词和逻辑衔接，三天后写下一篇 Task 2 时又原封不动打回原形。

这篇文档是一份 **Local-first（本地优先）的雅思输出复盘工具 MVP PRD**（暂定代号 `IELTS Output Review`）。目标非常克制：**不造又一个背词软件，用 2 个周末搭出一个自用优先、零运维、能把每次批改沉淀成专属表达库并导出 Markdown 的工作台。**

## 先说取舍：为什么不做背词 / 刷卡软件？

- **不和成熟工具硬拼**：Anki、墨墨等通用记忆工具已经非常完善，自己从零重写一套间隔重复算法既耗时又没有差异化。
- **对准真正丢分的地方**：雅思 7 分考核的是任务回应、连贯衔接、词汇资源与语法准确性（TR / CC / LR / GRA），孤立背单词很难直接转化成考场输出。
- **坚持「以错促学、以改沉淀」**：只收割自己真实输出中暴露的短板与升级表达，不维护随机大词表。

---

## 一、要解决的 4 个核心痛点与差异化设计

日常用 AI 或老师批改雅思输出时，通常有四个断点：

1. **改完即忘**：批改散落在聊天记录、备忘录和不同文档里，很难集中回看「自己到底反复错在哪」。
2. **输入输出脱节**：收藏了很多高频词和句型，动笔或开口时依然习惯用 `use`、`very good` 这类泛用低阶表达。
3. **口语复盘零散**：音频、转写文本、卡顿词（filler words）和可复用句型彼此分离，复盘阻力极大。
4. **学习记录无法复用**：每次练习只服务当次，很难低成本整理成公开学习笔记或内容创作素材。

对应的 **4 个核心亮点** 也全部围绕这四个断点设计：

1. **双栏 / 行内 Diff 复盘视图**：把「原始草稿」与「润色版本」并排或行内对照，每处改动附带简短原因与评分维度标签（`TR` / `CC` / `LR` / `GRA`）。
2. **口语结构化日志**：绑定本地音频（文件引用或拖入试听）与转写文本，集中记录高频口头禅（如 `actually`、`you know`、`um`）和语速节奏备注。
3. **自动沉淀的「我的表达库（My Expression Bank）」**：直接从复盘记录按「原表达 → 升级表达 → 场景与原因」一键入库，并且能反向跳回原题目上下文。
4. **干净的 Markdown 导出**：一键生成带 Frontmatter 的 `.md` 文件，直接适配 Astro / Jekyll / Hugo 等静态博客，或作为后续口播提纲素材。

---

## 二、目标场景与节奏

核心使用者定位非常清晰：平时工作节奏紧、利用周末和晚间碎片时间备考与做 Side Project 的开发者——偏好**轻量、离线可用、数据本地可控、无多余社交和游戏化干扰**的纯文本工作流。

| 场景 | 时间与环境（UTC+8） | 核心动作 | 期望耗时 |
| --- | --- | --- | --- |
| **周末集中复盘** | 周六/周日上午，离线或弱网环境 | 录入 1 篇 Writing 草稿或 1～2 段 Speaking 转写，贴入润色结果，逐条确认 Diff 与修改原因并打标 | 30～45 分钟/次 |
| **碎片时间回顾** | 工作日午休或晚间 | 翻看表达库里的高频易错条目，或给刚录完的口语短音频补录转写与卡顿词 | 5～10 分钟/次 |
| **周回顾与导出** | 周日晚上 | 筛选本周复盘记录，一键导出汇总 Markdown 同步到博客，顺手导出 JSON 备份 | 15～20 分钟/次 |

---

## 三、MVP 功能边界（严格锁定 P0）

为了避免「工具还没写完，热情先耗光」，先把功能严格切分为 P0 / P1 / P2——**2 个周末内只做 P0，其余一律冻结**：

| 优先级 | 模块 | 功能描述 | 边界说明 |
| --- | --- | --- | --- |
| **P0（必做）** | 练习记录录入 | 新建 Writing（Task 1 / 2）与 Speaking（Part 1 / 2 / 3）记录，录入题目、日期、原稿/转写 | 表单极简，纯文本粘贴即可 |
| **P0（必做）** | Diff 复盘对照 | Side-by-side / Inline 展示「原稿 vs. 润色版」，记录修改原因与维度标签（TR/CC/LR/GRA） | 润色版手动粘贴外部 AI/老师结果，MVP 不直连 API |
| **P0（必做）** | 口语基础日志 | 关联本地音频文件名/拖入本地试听，记录转写文本、卡顿词次数与节奏备注 | 纯本地引用或浏览器 Blob 播放，不建云存储 |
| **P0（必做）** | 我的表达库 | 从改动卡片一键沉淀「原表达 → 升级表达 → 例句/原因」，按主题与错误维度筛选 | 半自动提取 + 一键入库 |
| **P0（必做）** | Markdown 导出 | 单篇或按周汇总导出干净 `.md`（含 Frontmatter） | 兼容常见静态博客仓库 |
| **P0（必做）** | 本地持久化与备份 | IndexedDB 本地存储 + 一键导出/导入全量 JSON | 零服务器与零运维成本 |
| **P1（迭代）** | 一键复制批改 Prompt | 按当前题目与原稿拼装结构化 Prompt，支持把 AI 返回的 JSON 直接回填 | 减少复制粘贴机械操作 |
| **P1（迭代）** | 轻量统计与 Frontmatter 定制 | 统计本周复盘次数与高频错因分布；自定义博客导出模板字段 | 保持克制，不引入重型图表库 |
| **P2（远期）** | 音频转写 / 直连 LLM / 口播视图 | 接入本地 Whisper、自定义 Key 批改、多条口语拼装双语脚本、易错项轻量抽查 | 等真实用满几周后再按痛点决定是否做 |

---

## 四、核心闭环与 4 个关键页面

```text
今日练习 / 录入  ──▶  Diff 复盘对照（原因 + 标签）  ──▶  一键沉淀表达库  ──▶  周回顾 & Markdown 导出
```

1. **首页 / 今日练习（List & Quick Add）**：顶部展示本周复盘数与新增表达数；按全部 / Writing / Speaking / 待复盘筛选，快速新建或进入本周导出。
2. **录入与复盘对照页（Review Studio）**：上方为题目信息与口语音频播放器/卡顿词输入；中部切换双栏或行内 Diff；下方为改动说明卡片列表，每张卡片带「一键加入表达库」。
3. **我的表达库（Expression Bank）**：按关键词、话题标签、评分维度和掌握状态筛选，展示「原表达 → 升级表达 → 场景说明」，支持一键跳回原始复盘上下文。
4. **周回顾与导出页（Weekly Export）**：按时间范围（默认本周，UTC+8）勾选条目，实时预览 Markdown，支持一键复制、下载 `.md` 或导出全量 JSON 备份。

---

## 五、数据结构与导出模板草案

数据结构兼顾前端直存（IndexedDB）与纯文本备份可读性。

### 1. 单条复盘记录（JSON）

```json
{
  "id": "rev_20261226_001",
  "type": "speaking",
  "subType": "Part 2",
  "title": "Describe a useful app you often use",
  "topicTags": ["technology", "daily-life"],
  "createdAt": "2026-12-26T10:30:00+08:00",
  "status": "reviewed",
  "originalText": "I use a note app every day. It is very good for me because I can remember many things and it helps me save time.",
  "polishedText": "I rely on a note-taking app on a daily basis. It has become indispensable to me because it keeps my thoughts organized and helps me stay productive.",
  "audioMeta": {
    "fileName": "speaking_part2_app_20261226.m4a",
    "localPath": "./audio/speaking_part2_app_20261226.m4a",
    "durationSec": 118
  },
  "speakingNotes": {
    "fillerWords": [
      { "word": "actually", "count": 4 },
      { "word": "you know", "count": 3 }
    ],
    "pacingNote": "前 30 秒语速偏快，结尾收束略显仓促"
  },
  "revisions": [
    {
      "id": "chg_01",
      "category": "LR",
      "before": "use a note app every day",
      "after": "rely on a note-taking app on a daily basis",
      "reason": "用 rely on 替代高频泛用词 use，用 on a daily basis 丰富时间状语表达",
      "savedToBank": true
    },
    {
      "id": "chg_02",
      "category": "LR",
      "before": "very good for me",
      "after": "indispensable to me",
      "reason": "避免空洞的 very good，直接表达「不可或缺」的精确含义",
      "savedToBank": true
    }
  ],
  "exportMeta": {
    "blogReady": true,
    "videoAngle": "如何用 30 秒改写把口语中的 very good 升级成自然表达"
  }
}
```

### 2. 表达库条目（JSON）

```json
{
  "id": "exp_001",
  "sourceReviewId": "rev_20261226_001",
  "category": "LR",
  "topicTags": ["technology", "daily-life"],
  "originalPhrase": "very good for me",
  "upgradedPhrase": "indispensable to me",
  "reason": "避免口语和写作中的泛化评价词，提升词汇精确度",
  "exampleSentence": "A reliable calendar app has become indispensable to my weekend planning.",
  "masteryStatus": "learning",
  "createdAt": "2026-12-26T10:45:00+08:00"
}
```

### 3. 导出的 Markdown 模板示例

```markdown
---
title: "雅思输出复盘：2026 第 52 周（写作与口语）"
pubDate: "2026-12-27"
publishedAt: "2026-12-27T21:00:00+08:00"
tags: ["IELTS", "OutputReview", "English"]
---

## 本周复盘概览
- 完成复盘：1 篇口语 Part 2
- 新增高阶表达：2 条
- 重点关注：替换高频泛用词（`use`、`very good`），减少口头禅 `actually`

## Speaking Part 2：Describe a useful app you often use
**原始表达**：I use a note app every day. It is very good for me because I can remember many things and it helps me save time.

**润色版本**：I rely on a note-taking app on a daily basis. It has become indispensable to me because it keeps my thoughts organized and helps me stay productive.

**核心改动原因**：
1. **词汇升级（LR）**：`use a note app every day` → `rely on a note-taking app on a daily basis`
2. **精准表达（LR）**：`very good for me` → `indispensable to me`

**口语备忘**：
- 高频卡顿词：`actually`（4 次）、`you know`（3 次）
- 节奏建议：前 30 秒语速偏快，结尾收束略显仓促
```

---

## 六、轻量技术选型与 2 周末排期

选型只看四件事：**低心智负担、零运维、离线能用、方便纯文本备份**。

| 层级 | 首选方案 | 备选方案 | 选型理由 |
| --- | --- | --- | --- |
| **前端框架** | React + Vite + TypeScript（纯静态构建） | Next.js 静态导出 / SvelteKit | 上手快、热更新快，构建产物可直接部署 GitHub Pages 或本地运行 |
| **样式方案** | Tailwind CSS | 原生 CSS Modules | 搭双栏 Diff 与卡片布局效率高，无需折腾重型组件库 |
| **Diff 库** | `diff` (`jsdiff`) 或 `react-diff-viewer-continued` | 轻量自定义词级对比 | 成熟稳定，几行代码即可覆盖 Inline 与 Side-by-side 两种视图 |
| **本地存储** | IndexedDB（Dexie.js 封装） | 本地 SQLite（需轻后端） | 纯浏览器持久化，不启后端进程，离线环境打开即用 |
| **音频处理** | 原生 `<audio>` + 本地文件拖入 | 当次会话 Blob URL | 不占云端存储，省去对象存储和鉴权成本 |
| **备份同步** | 全量 JSON 导入/导出 + Markdown 下载 | 本地 Git 同步目录 | 纯文本不怕数据库升级损坏，可直接纳入版本控制 |

### 2 个周末拆解（按每周末 6～8 小时专注时间计，UTC+8）

- **第 1 周末：跑通数据流与 Diff 核心视图**
  - 周六上午（2.5h）：初始化 Vite + React + TS + Tailwind；建好 Dexie.js 表结构与 2 条内置样例数据。
  - 周六下午（3h）：完成 Writing / Speaking 录入表单与 `jsdiff` 双栏/行内对照视图。
  - 周日下午（2h）：补齐改动原因卡片（TR/CC/LR/GRA）、本地音频试听与卡顿词记录。
- **第 2 周末：补齐表达库、导出与首次实练**
  - 周六上午（2.5h）：打通「一键入库表达库」与搜索、标签筛选、反向跳转上下文。
  - 周六下午（2.5h）：开发单篇与按周 Markdown 导出器、全量 JSON 备份导入/导出。
  - 周日下午（2h）：修边界问题（空状态、长文本、窄屏适配），用真实题目完整跑通一次。

---

## 七、验收标准与防翻车提醒

一个自用小工具，最容易翻车的地方往往不是技术太难，而是**范围失控**或**拿「写工具」替代「真学习」**：

| 风险项 | 应对策略 |
| --- | --- |
| **功能膨胀（Scope Creep）** | 死守 P0 清单；润色与转写统一先用「外部生成 + 手动粘贴」，跑满闭环再碰 P1 |
| **浏览器清理缓存丢数据** | 顶栏醒目显示「上次备份时间」，每周日导出周报时顺手导一份 JSON |
| **本地音频路径失效** | 记录中同时保存文件名、转写文本和卡顿词备注，即便音频移动，文字复盘依然完整 |
| **开发替代学习** | 设死 2 周末时间盒，上线 v1.0 即封版进入使用期，后续迭代只由真实备考痛点触发 |

### MVP 过线标准（全部满足即封版）

- [ ] **离线可用**：断网状态下能录入、看 Diff、保存并在刷新后数据不丢。
- [ ] **5 分钟闭环**：能流畅跑完「新建 → 贴入润色版 → 标 2 条原因 → 入库表达库 → 导出 Markdown」。
- [ ] **表达可回溯**：表达库按关键词/标签可检索，且能跳回原题上下文。
- [ ] **导出可直接发布**：导出的 `.md` 排版与 Frontmatter 合法，几乎无需手动返工。
- [ ] **备份可恢复**：清空浏览器存储后，导入导出的 JSON 可完整还原全部记录。

*注：本文为 2026-12-25 整理的产品需求草案（v1.0 MVP），文中 JSON 样例与 2 周末排期均为设计示意，尚未进入代码实现与实测阶段。*
