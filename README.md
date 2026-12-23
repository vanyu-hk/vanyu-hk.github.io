# Vanyu 的笔记（个人博客）

基于 **Astro + 原生 CSS + Markdown** 构建的个人知识门户，配置了 **GitHub Actions** 自动部署至 GitHub Pages。

## 功能特性

- Markdown 内容集合管理，支持文章草稿（`draft: true`）与精选推荐（`featured: true`）
- 纸感极简编辑排版，内置浅色 / 深色双主题切换与代码双主题高亮
- 文章页配备阅读进度条、右侧滚动高亮目录（TOC）、代码块一键复制、上下篇导航
- 全站三栏布局、分组专栏、最新文章流与独立全文搜索；归档页保留标签筛选
- 自动生成 RSS 订阅（`/rss.xml`）与 Sitemap（`/sitemap-index.xml`）

项目版本变更见 [CHANGELOG.md](CHANGELOG.md)，开发规范与项目习惯见 [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)（AI 协作入口见 [AGENTS.md](AGENTS.md)），阶段路线图见 [docs/ROADMAP.md](docs/ROADMAP.md)。

## 本地开发

```bash
npm install
npm run dev
```

## 工具箱

- `/tools/subscription-converter/`：Mihomo 订阅规则转换。推荐客户端原生 provider 自动更新模式；静态快照可处理允许 CORS 的 HTTPS 订阅和本地文件。
- 工具不上传用户配置、不保留历史，不使用公共中转；输入和导出文件含密钥时严禁提交代码仓库。未知或不支持的节点格式默认阻止静态导出。
- 测试：`node scripts/check-subscription-converter.mjs`，仅使用虚构的示例数据。
- [Mihomo provider 文档](https://wiki.metacubex.one/en/config/proxy-providers/content/)。

## 发布新文章

在 `src/content/blog/` 目录新增 `.md` 文件并推送到 `main` 分支，GitHub Actions 将自动构建并发布上线。

### 文章专栏

文章保留原有链接 `/posts/<slug>/`，在 `/columns/` 按专栏独立浏览。新文章可在 Markdown front matter 中指定 `category`：

- **技术与工具**：`ai` AI 科技早报；`network` 网络与 VPS；`technology` 软件与工具。
- **生活与兴趣**：`life` 日常与手作；`games` 游戏；`travel` 旅行；`notes` 随笔与写作。
- **金融与财富**：`finance` 金融知识；`personal-finance` 个人理财；`investing` 投资与市场。只发布适合公开的内容，不提交个人账单、账户或投资明细。
- **学习与成长**：`learning` 学习与成长。

未填写时会根据现有标签自动归类，不能匹配的文章进入随笔与写作。首页、专栏页与文章侧栏只显示含已发布文章的专栏及其所属大组；空栏目保留分类，不对外展示入口。原标签、RSS、全文搜索及文章 URL 保留。


### 提交前检查

```bash
npm run build
node scripts/check-pages.mjs
```

检查所有生成页面的顶部导航链接是否一致、文章/专栏/标签页标题是否使用共同组件、内部链接与图片文件是否实际存在。提交前还应在可用的桌面与手机浏览器中分别检查首页、文章列表、专栏、标签、关于和任一文章详情；若浏览器未能打开预览，应记录未完成的视觉检查，而非将构建通过当作完整视觉验收。新增案例和图解必须标注实测或示意，避开真实私密配置。
