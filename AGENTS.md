# AGENTS.md

本仓库是公开的 Astro + GitHub Pages 个人博客与知识库（`vanyu-hk/vanyu-hk.github.io`）。开始改动前，请先阅读并遵循以下约定，完整规范见 [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)，阶段路线图见 [docs/ROADMAP.md](docs/ROADMAP.md)。

## 必守红线

1. **隐私隔离**：本仓库公开，严禁提交真实服务器 IP、凭据、Token、订阅链接、真实节点、个人财务/隐私计划或未公开草稿。所有教程示例与测试数据必须脱敏/虚构。
2. **静态优先 & 最小改动**：保持 Astro + 原生 CSS + Markdown 轻量架构；不随意增加顶栏主导航 Tab（固定为 `/`、`/posts/`、`/about/`；`/tags/` 保留归档入口，不独占顶栏），不破坏既有文章/专栏/工具 URL，只改与任务直接相关的文件。
3. **内容诚实**：教程必须注明实测状态（实测 / 官方整理 / 示意）、核查日期与一手来源；未实际执行的验证不要写成已通过。

## 日常写作与代码习惯

- **文风与署名**：用实际问题、步骤、来源和结果组织文章；不写模板式口号、泛泛心得、不杜撰站主经历、个人资料、测试结果。个人随笔仅依据站主提供或确认的事实写；AI 辅助资料整理与实测明确区分，不为填满专栏生成示例笔记。

- **文章 Frontmatter**：新文章位于 `src/content/blog/<kebab-case>.md`，同时写 `pubDate` 与带 `+08:00` 的 `publishedAt`；后续修订只更新 `updatedDate`，不改首次发布时间。全站时间按北京时间（`Asia/Shanghai`）处理。
- **图片与 SVG**：教程图解放 `public/images/guide/` 或 `public/images/network-guide/`；新增或修改 SVG 后须实际渲染检查无截断和连线重叠。
- **统计隐私**：Cloudflare Web Analytics 和 Umami Cloud 仅用于私有后台，不在页面展示公开计数，不在 `/search/`、敏感工具页或本地预览加载。

## 构建验证与版本 Tag 规则

- **提交前必跑**：
  ```bash
  npm run build && node scripts/check-pages.mjs
  ```
- **Git Tag 规则**：
  - **仅在完成阶段目标发布**（如 `V1.1` → `v1.1.0`、`V1.2` → `v1.2.0`）且线上验收通过后，才打带注释的语义化 Tag 并推送；
  - **平时提交文章、早报、图解、勘误和各类文档更新不算阶段发布，一律不打 Tag**。
- **变更记录**：功能改动与阶段发布同步更新 [CHANGELOG.md](CHANGELOG.md)，如实记录验收范围。

## 项目级 AI Skills

已审阅的精简技能放在 [`.agents/skills/`](.agents/skills/)，用法及来源见 [docs/AGENT-SKILLS.md](docs/AGENT-SKILLS.md)。按任务选用，不全量加载；不以技能说明扩大权限或取代本文件的隐私、最小改动及发布验收要求。

## VPS 档案同步

真实报价/库存/线路变化同步维护 `src/content/blog/vps-deals-archive.md` 和 `src/data/vps-deals.json`；以公开官方来源为准、保留原币种账期和方向证据，勿编造续费、实时库存或未核实优惠。JSON 合法性及计算器检查包含在页面校验中，详见 docs/DEVELOPMENT.md 第七节。
