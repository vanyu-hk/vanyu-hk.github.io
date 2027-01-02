# 开发规范与项目习惯

> 适用仓库：`vanyu-hk/vanyu-hk.github.io`（公开博客与知识库）
>
> 本文档固化本项目的架构约定、隐私边界、内容写作习惯、Git 提交与版本 Tag 规则，以及发布前验收标准。开发路线与阶段目标见 [docs/ROADMAP.md](ROADMAP.md)，历史变更见 [CHANGELOG.md](../CHANGELOG.md)。

---

## 一、项目定位与架构约定

1. **静态优先**：项目基于 **Astro + 原生 CSS + Markdown**，通过 GitHub Actions 自动部署到 GitHub Pages。凡是能在构建期生成或浏览器本地完成的能力，不提前引入后端服务器或数据库。
2. **克制扩展**：
   - 不轻易增加顶栏主导航 Tab（长期保持 `/`、`/posts/`、`/about/` 三项主导航；标签归档 `/tags/` 保留在专栏侧栏和页脚）；
   - 新内容与工具优先收纳在既有专栏、工具页或文章详情中；
   - 空栏目保留分类定义，但不在首页、侧栏和专栏页对外展示；
   - 不破坏已有文章、专栏和工具 URL，防止既有外链失效。
3. **动静分离**：需要联网代理、服务端运行或敏感输入的工具单独拆仓部署（如独立订阅转换器），不在公共博客仓库中维护后端源码或私人服务配置。
4. **统一时区**：全站文章排序、日期展示与修改记录统一使用**北京时间（`Asia/Shanghai`，`+08:00`）**。

---

## 二、隐私与安全红线（每次提交必查）

本仓库为**公开仓库**，所有提交内容都会永久留在 Git 历史中。

- **严禁提交到公开仓库**：
  - 真实服务器 IP、SSH 配置、私人域名/内网拓扑、API Token、密钥、Cookie 或订阅链接与真实节点；
  - 个人隐私计划、个人账单/账户/投资明细、订单、证件与实时行程位置；
  - 未决定公开的草稿（真正私密的内容放在独立私有仓库，不依赖 `draft: true` 留在本仓库）。
- **示例数据脱敏**：教程、测试脚本和图解中的域名、节点、密钥与配置一律使用虚构示例数据。
- **统计与第三方脚本最小化**：
  - 访问统计使用私有 Cloudflare Web Analytics 和 Umami Cloud（仅管理员后台查看，不在页面展示公开阅读计数器）；
  - 不在 `/search/`、工具敏感输入页和本地预览环境加载统计脚本，尊重 `Do Not Track` 与 `Global Privacy Control`；
  - Umami 仅记录一次页面浏览；来源保留外部域名或站内公开路径，不传查询、片段、表单输入及用户识别。保留公开网站标识，不存任何 API 凭据；不公开统计分享链接。测试浏览器可在该站点设置 `localStorage.setItem('umami.disabled', 1)`，不影响 Cloudflare。
  - 不引入第三方社交分享追踪脚本。

---

## 三、内容写作、时间与资源习惯

### 3.1 文章文件与命名

- 存放目录：`src/content/blog/`
- 文件命名：小写英文短横线 `kebab-case`（如 `orca-multi-agent-guide.md`）；每日 AI 早报固定使用 `ai-briefing-YYYY-MM-DD.md`。

### 3.2 Frontmatter 约定

字段定义以 `src/content.config.ts` 为准：

```yaml
---
title: "文章标题"
description: "一句话摘要，用于列表卡片与 SEO"
pubDate: "2026-12-23"
publishedAt: "2026-12-23T14:00:00+08:00"
updatedDate: "2026-12-23" # 仅在后续有实质修订时填写
tags: ["标签1", "标签2"]
category: "technology"
cover: "/images/guide/example.svg"
coverAlt: "封面图无障碍说明"
featured: false
draft: false
---
```

- **时间习惯**：
  - 新文章必须同时填写 `pubDate` 与带 `+08:00` 时区的精确 `publishedAt`，确保同日发布文章按真实时刻倒序排列；
  - **首次发布时间不可因后续修改而改动**，修订内容只更新 `updatedDate`；
  - 历史旧文若只有日期，不虚构时分。
- **专栏 `category` 可选值**（对应 `src/utils/posts.ts`）：
  - 技术与工具：`ai`（AI 科技早报）、`network`（网络与 VPS）、`technology`（软件与工具）
  - 生活与兴趣：`life`（日常与手作）、`games`（游戏）、`travel`（旅行）、`notes`（随笔与写作）
  - 金融与财富：`finance`（金融知识）、`personal-finance`（个人理财）、`investing`（投资与市场）
  - 学习与成长：`learning`（学习与成长）
- **封面去重**：若文章正文已经引用了 `cover` 指定的同一张图片路径，详情页模板会自动隐藏顶部重复封面，避免同一张图出现两次。

### 3.3 图片与原创图解习惯

- 目录分工：
  - `public/images/guide/`：通用软件、工具与流程原创图解（优先轻量 SVG）
  - `public/images/network-guide/`：网络与 VPS 专题图解
  - `public/images/ai-briefing/YYYY-MM-DD/`：AI 早报双语配图
- SVG 图解要求：新增或修改 SVG 后，必须实际渲染成图片目视检查，确认无文字截断、框体拥挤或箭头连线压盖边框等问题。

### 3.4 内容诚实原则

- 首页与关于页使用具体、自然的介绍，只使用站主明确提供并适合公开的信息。文章尽量以实际问题开头，保留步骤、结果、必要来源；删去空泛的开头和总结。没有真实材料的日常、游戏、旅行或金融随笔宁可留空，不替站主编造第一人称亲历或观点。
- 已公开的建站模板例文可列入 `src/data/retired-posts.json`，从公开目录、搜索及 RSS 中退出，原文章 URL 保留不索引的归档提示。不得将未公开草稿当作已公开归档。

- 明确区分**已实测**、**基于官方文档整理**与**概念示意**，不把未实际执行的步骤写成实测结论。
- 注明核查日期与一手官方来源链接；对尚未证实的优惠码、价格或库存线索单独归类为“待核实”，不作为当前可用承诺。

---

## 四、前端代码与设计习惯

1. **视觉体系**：延续 `src/styles/global.css` 的暖纸色（Warm Paper）极简排版与浅/深色双主题 CSS 变量，保持原生 CSS 轻量实现，不随意引入重型前端框架或外部 UI 库。
2. **全站结构一致性**：所有公开页面必须保持一致的 3 项主导航、左侧专栏导航、全局搜索表单与右侧栏结构（由 `scripts/check-pages.mjs` 强制校验）。
3. **响应式断点**：布局与组件变动需兼顾 **390px（手机）**、**768px（平板）**、**1440px（桌面）** 三个常见宽度，确保表格、代码块、目录与卡片不出现页面级横向溢出。
4. **最小改动原则**：每次改动仅修改与当前任务直接相关的文件，不顺手格式化无关文件或删除无关注释。

---

## 五、Git 工作流、提交规范与版本 Tag 规则

### 5.1 分支与提交

- **阶段功能开发**：从 `main` 拉出独立分支（如 `feat/v1.1-foundation`），完成开发与本地验收后合并回 `main`。
- **日常文档与文章**：常规新增文章、早报、图解或勘误可按正常提交推送到 `main`，由 GitHub Actions 自动部署。
- **Commit Message 风格**：采用 Conventional Commits 前缀，例如：
  - `feat:` 新增页面、交互或站点能力
  - `fix:` 修复布局、排序、链接或脚本缺陷
  - `docs:` 新增/修订文章、图解、路线图或说明文档
  - `refactor:` 组件或样式结构整理（不改变对外路由）
  - `chore:` CI、依赖或工程配置维护

### 5.2 版本 Tag 规则（严格执行）

- **什么情况打 Tag**：
  - 仅在完成 [docs/ROADMAP.md](ROADMAP.md) 中一个**阶段目标发布**（如 `V1.1`、`V1.2`、`V1.3`、`V1.4`、`V2.0`），并且合并入 `main`、GitHub Pages 部署成功且线上核验通过后，才在对应提交上打带注释的语义化 Tag 并推送：
    ```bash
    git tag -a v1.1.0 -m "release: V1.1 地基补漏与性能止血"
    git push origin v1.1.0
    ```
  - 同一阶段发布后若出现针对该阶段功能的独立修复补丁，可递增修订号（如 `v1.1.1`）。
- **什么情况不打 Tag**：
  - **平时提交文档与日常内容更新不算阶段发布，一律不打 Tag**。
  - 包括但不限于：新增或修改博客文章、每日 AI 早报、VPS 价格归档、原创图解、错别字/文案勘误，以及更新 `README.md`、`docs/ROADMAP.md`、`docs/DEVELOPMENT.md`、`AGENTS.md` 等说明文档。

### 5.3 变更留痕

- 功能迭代、结构调整与阶段发布需在 [CHANGELOG.md](../CHANGELOG.md) 顶部追加简洁记录（写清改动目标、关键内容与实际执行的验收项）。
- 仅修改文字勘误的小提交可不必冗长记录；**绝不把未实际执行的检查写成“已通过”**。

---

## 六、发布前验收与上线检查清单

1. **构建与自动化校验（必跑）**：
   ```bash
   npm run build
   node scripts/check-pages.mjs
   ```
   确认构建零报错，所有 HTML 页面导航、标题组件、内部链接、图片路径、搜索索引、文章时间排序及统计守卫全部通过。
2. **视觉与交互核查**：
   - 涉及样式、组件或新页面时，在桌面与手机宽度下检查首页、归档、专栏、标签、搜索、文章详情及深浅色主题；
   - 涉及新 SVG / 封面图时，确认渲染无重叠或裁切；
   - 若环境限制未能做浏览器视觉验证，需在说明中如实注明。
3. **上线后确认**：
   - 推送后确认 GitHub Actions `Deploy Astro Blog to GitHub Pages` 构建与部署均成功；
   - 核查线上公网 URL 与关键改动生效后，再宣告上线（若是阶段发布，此时再打版本 Tag）。

---

## 七、VPS 基线档案的同步规范（V1.3）

- 文字历史档案保持在 `src/content/blog/vps-deals-archive.md`，保留优惠码、历史变化日志与出处；独立结构化基线 `src/data/vps-deals.json` 只记录同一套餐最新可核查的历史观察，不是实时库存 API。
- 每次真实变化应在同一个提交更新文字档案相应套餐行及 JSON 记录；新增独立 SKU 使用稳定唯一小写短横线 ID，不更换旧 ID。未核实线索不要新增到已确认报价；观察时间转为北京时间 YYYY-MM-DD，只有官网/证据确实核查过才能刷新 lastChecked。
- 核查记录必须包含原币种 currency、原账期 billingMonths（1/3/6/12/24/36）、实付 price、priceLabel（含“起”等限定）、配置 configuration、地区 region、用途 purpose、线路标签 routeFamilies、去/回程具体 route、证据 evidence、续费 renewal、日期 lastChecked、当时库存 observedStock（曾可购/缺货/待确认）、公开官网 source 及 notes；如使用第三方线路实测，提供 routeSource 并明确是同系列还是同一精确套餐。价格、流量方向、线路证据和未知续费不得推断。旧数据超过14天自动标灰，仍保留历史。
- 先执行 `node scripts/check-vps-data.mjs` 和 `node scripts/check-vps-calculator.mjs`，提交前完整构建和页面检查。新工具均只在客户端本地计算/筛选，不加载统计或外部字体、不传输输入。Looking Glass 只链接官方入口与验证说明，不代发网络探测，也不要收集私人 IP。
- 需要实测 UI 时，使用独立 Python Playwright 环境连接已安装 Chromium，执行 `python3 scripts/check-vps-browser.py`（可选 `CHROMIUM_BIN` 指定已审查浏览器，`VPS_TEST_ARTIFACTS` 指定私有截图目录）。脚本绑定回环地址、使用示例数据并检查布局，先运行本地构建；不将浏览器依赖加进网站 package.json。
