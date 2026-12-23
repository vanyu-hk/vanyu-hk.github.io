# 项目修改说明

## 2026-12-23 · V1.2 知识库阅读与检索升级（`v1.2.0`）

**目标**：落实 [docs/ROADMAP.md](docs/ROADMAP.md) 阶段 V1.2，将文章流升级为可按顺序学习的知识库，并改善长图查看与国内网络字体首屏加载。

- **统一教程 Frontmatter 与元信息条**：在 [content.config.ts](src/content.config.ts) 扩展可选字段（`series`、`seriesOrder`、`level`、`sourceType`、`verifiedAt`、`testEnv`），向后兼容全部历史文章；在文章头部展示轻量化难度、实测/整理状态、核查日期与验证环境标签。
- **系列教程与章节导航**：在 [posts.ts](src/utils/posts.ts) 与 [posts/[...slug].astro](src/pages/posts/[...slug].astro) 增加系列章节目录卡片、右侧栏系列索引，以及优先按系列顺序串联的上下章导航；首批为 5 篇网络与 VPS 运维文章配置「网络与 VPS 实战入门」系列（第 1–5 篇），并为 Orca 教程补充官方文档核查元信息。
- **按年 / 月归档视图**：在 [posts/index.astro](src/pages/posts/index.astro) 保持全站时间倒序文章流不变的前提下，新增按年月筛选标签与可折叠「按年 / 月折叠目录」，与专栏、标签和关键词筛选组合联动，并在列表条目中展示系列标识。
- **阅读交互微调**：文章页新增面包屑导航、原生 `<dialog>` 轻量图片灯箱（点击或 `Enter`/`Space` 放大，`ESC`/遮罩/关闭按钮退出并恢复焦点）、全站长文一键回顶部按钮（尊重 `prefers-reduced-motion`）与可键盘聚焦的表格横滑容器。
- **字体加载降阻**：移除 [BaseLayout.astro](src/layouts/BaseLayout.astro) 中阻塞首屏的重型中文字体（`Noto Sans SC` / `Noto Serif SC`），优先使用系统中文无衬线/衬线字体栈，并将精简后的拉丁/等宽字体改为 `media="print" onload="this.media='all'"` 非阻塞加载。
- **验收**：`npm run build && node scripts/check-pages.mjs` 通过（84 页、3141 个内部链接与图片、V1.2 系列/归档/灯箱/字体门禁全绿）；Playwright 实测阻断 `fonts.googleapis.com` 下首屏即时渲染无阻塞，390px / 768px / 1440px 下首页、归档、系列文章与宽表页零横向溢出，图片灯箱键盘与鼠标交互、一键回顶部及年月归档筛选均通过。

## 2026-12-23 · V1.1 地基补漏与性能止血（`v1.1.0`）

**目标**：落实 [docs/ROADMAP.md](docs/ROADMAP.md) 阶段 V1.1，补齐 404 与爬虫配置、修正社交分享元信息、将搜索全文索引从 HTML DOM 剥离、细化统计拦截粒度并补齐 PR CI。

- **404、robots.txt 与 Sitemap 过滤**：新增自定义中文 [404.astro](src/pages/404.astro)（`noindex`、复用全站布局并提供搜索与主要入口）、[public/robots.txt](public/robots.txt)；在 [astro.config.mjs](astro.config.mjs) 中过滤 `/search/`、`/tools/subscription-converter/` 和 `/404`。
- **Open Graph 社交分享修复**：在 [BaseLayout.astro](src/layouts/BaseLayout.astro) 与文章模板中为文章页输出 `og:type="article"`、`article:published_time` / `article:modified_time`；当封面为 `.svg` 时自动回退到栅格图 `/images/hero-desk.jpg`，避免社交卡片裂图。
- **搜索索引按需外置**：新增构建期接口 [search-index.json.ts](src/pages/search-index.json.ts)，将 [search.astro](src/pages/search.astro) 内联在 HTML DOM 中的全文正文剥离（HTML 体积降至约 37 KB），页面保留无 JS 基础文章列表，用户聚焦/输入或携带 `?q=` 访问时按需加载 `/search-index.json`。
- **统计拦截粒度细化**：调整 [BaseLayout.astro](src/layouts/BaseLayout.astro) 中的私有 Cloudflare Web Analytics 守卫，排除 404 页并继续拦截敏感查询参数（`q` / `token` / `secret` / `sub` 等）、搜索与转换器来源、`localhost`、`DNT` / `GPC`，同时放行带普通筛选/分享参数的公开页面。
- **PR CI 与 Actions 升级**：新增 [.github/workflows/ci.yml](.github/workflows/ci.yml) 在 PR 阶段自动跑构建与 `check-pages.mjs`；升级 [.github/workflows/deploy.yml](.github/workflows/deploy.yml) 至 `checkout@v7`、`setup-node@v7`、`upload-pages-artifact@v5`、`deploy-pages@v5`。
- **验收**：`npm run build && node scripts/check-pages.mjs` 通过（84 个 HTML 页面、OG 元信息、33 篇 `search-index.json`、404/robots/sitemap、统计守卫与 3036 个站内链接/图片校验）；Playwright 本地实测 390px / 768px / 1440px 无横向溢出，404 浅/深色主题正常，`/search/` 懒加载全文索引与中英文多词/正文搜索通过。

## 2026-12-23 · 私有网站访问统计

- 通过 Cloudflare Web Analytics 的免费浏览器统计服务，在管理员后台查看浏览量、访问量、热门路径、来源与性能；不增加公开计数器，不改 DNS、不占用 VPS。
- 在公共博客生产页面加载官方 beacon；本地预览、搜索页、订阅转换入口及带查询参数的页面不加载，尊重 Do Not Track / Global Privacy Control。第三方转换工具仓库不改动，不采集表单、节点或订阅链接。
- 验收：构建后检查统计载入条件、既有页面导航与布局、站内链接，以及上线后官方统计资源的加载情况。

## 2026-12-23 · 发布时间与文章归档排序

- 保留原有发布日期，新增可核实的 `publishedAt`（含时区的 ISO 8601 时间）。同一天按首次发布/入库提交时刻倒序，老文章只有日期时保持原日期、不虚构时分；批量同刻归档保留稳定排序。展示采用北京时间。
- 首页「最新文章」按全站真实发布时间倒序，置顶精选仍独立展示；全部文章改为统一时间流，左侧专栏筛选、标签、搜索、移动端导航及独立专栏入口保留。
- 新文章创建时写入实际 `publishedAt`，后续修订使用 `updatedDate`，不修改首次发布时间。历史迁移只有日期时可省略精确时间。
- 验收：构建、全站链接检查、首页与全部文章排序、专栏/标签/搜索组合筛选、桌面及手机宽度布局。

## 2026-12-22 · Orca 多 Agent 调度图解

- 新增技术与工具文章，解释调度者、执行者、Orca CLI、模型服务、Git worktree 和权限边界；提供无敏感数据的实操演练及可复制提示词。
- 增加 3 张原创 SVG 流程图，已渲染检查；全站本地构建 68 个页面，文章内 3 张图及引用均通过。保持现有导航、分类与网站结构不变。
- 内容基于官方文档；演练未声称在真实 Orca 客户端执行。

## 2026-12-22 · 工具箱接入独立在线订阅转换器

- 主入口跳转已部署的 Cloudflare Tunnel HTTPS 应用，支持多客户端完整配置与自动更新订阅链接；管理及在线托管仍需授权。
- 保留离线转换和源码仓库入口，不在博客保存或发布源站 IP、私有订阅链接、节点或令牌。

## 2026-12-22 · 工具箱统一入口

- 订阅转换已独立维护，工具箱直接链接至简洁版，默认自动更新和分流；保留旧页面路径作为迁移入口，不再展示重复的复杂旧表单。
- 清除旧工具实现与独立测试，博客不再重复维护转换器源码。私有托管独立部署，公开博客不包含私人服务器地址。

## 2026-12-22 · 工具箱：订阅规则转换

**目标**：在原站独立工具箱提供适合 Mihomo / Clash Meta 的自有订阅转换工具。保留原站和文章链接，不复制第三方实现。

- 双模式：推荐客户端直接更新（生成含 `proxy-providers` 的 YAML，订阅地址由客户端读取，网站无需请求）；另支持浏览器直接读取允许 CORS 的 HTTPS 订阅、导入本地 YAML/Base64/节点 URI 并生成静态快照。
- 用户可编辑基础 YAML 与目标策略组；订阅的节点与自己的规则解耦。可组合多个来源，不导入第三方订阅全局控制器、DNS 或规则。只处理支持的输入，不承诺任意格式均可转换。
- 权限与隐私：页面不使用公共 Worker、跟踪脚本、Cookie 或持久化订阅历史；不将 URL、凭据或输出发送到 GitHub。直接拉取禁用重定向和跨站 Cookie，设大小及超时限制；跨域失败提示客户端模式/文件导入。
- 仅客户端模式可周期更新，生成的是本地 YAML 文件，不是公网托管订阅链接。不部署公开抓取服务，避免 SSRF、密钥泄漏或服务端日志。
- 验收：虚构域名与示例凭据测试 URI、Base64、YAML、去重、规则保留、非支持类型告警、跨域失败、自动更新配置、复制和下载；检查新页面移动端与既有网站路由。

### 本地验收结果

- 全站构建 63 个页面，2421 个内部链接与图片引用通过。
- `node scripts/check-subscription-converter.mjs`：provider、混合 URI/Base64/YAML、IPv6/REALITY/WS/XHTTP、规则、去重、非法数据与拉取限制通过。
- 390px、1440px Chromium 页面交互：本地/客户端模式零额外网络请求、模拟源直拉、阻断后的提示、复制、保存 YAML、清空均通过；未使用真实订阅或真实节点。
- 未在实际 Mihomo 客户端验证运行连接；应以客户端导入测试为准。

## 2026-12-22 · 内容门户第一版

**目标**：借鉴 [Limbopro](https://limbopro.com/) 的信息结构，以原创 Astro 组件把个人博客整理成便于长期阅读、检索和扩展的知识门户。保留现有暖纸色视觉、文章内容、分类、URL 和自动部署流程，不移植其他网站的代码、图片或数据。

### 本轮改动

- 首页：缩小介绍区，突出置顶精选和按日期排列的最新文章；保留专栏入口；以实际教程取代原示例文章的置顶位置，旧链接不删除。
- 左侧：全站统一的分组专栏导航，显示已发布文章数量；组内可折叠，空栏目不显示。
- 右侧：首页及列表页展示精选、最近更新与常用标签；文章详情显示目录和同专栏相关阅读。
- 搜索：顶栏提供全站搜索入口；支持已发布文章标题、摘要、标签和正文的中文/英文关键词匹配，保留文章归档现有标签筛选。不依赖外部搜索服务。
- 移动端：折叠专栏入口、简化为单列正文，保留四项顶栏、深色切换和可折叠文章目录。
- 维护：保持 Markdown 内容集合、RSS、Sitemap 和 GitHub Pages 构建；不上传私密笔记或未发布草稿。

### 验收标准

1. 全站构建、已有路由与站内链接/图片检查通过；原文章链接不变。
2. 桌面首页与文章页呈三栏；手机不横向溢出，导航和目录可操作。
3. 搜索可查中英文及正文词，空结果与清空可用；归档的专栏与标签筛选仍正常。
4. 检查浅色/深色主题及关键页面标题一致性。
5. 确认发布成功后检查实际网站。未核验的内容不声称已完成。

**后续规划**：独立工具箱、按年/月归档、进一步的文章更新索引及评论；本轮不引入账户系统、统计服务或外部评论插件。

### 本地验收结果

- 构建并检查 61 个 HTML 页面，2284 个站内链接与图片引用均通过。
- Chromium 在 1440、1024、390、320 像素宽度验证 8 类关键入口，无横向溢出；桌面与手机浅色/深色截图已抽查。
- 全站搜索验证标题、正文词（LuCI）、中英混合查询、空结果与清空；文章专栏筛选、重置、手机折叠菜单、文章目录和主题持久化均通过。
- 浏览器验收使用系统字体回退；线上部署完成后另行检查实际页面链接。
