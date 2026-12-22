# Vanyu 的笔记（个人博客）

基于 **Astro + 原生 CSS + Markdown** 构建的极简个人博客，配置了 **GitHub Actions** 自动部署至 GitHub Pages。

## 功能特性

- Markdown 内容集合管理，支持文章草稿（`draft: true`）与精选推荐（`featured: true`）
- 纸感极简编辑排版，内置浅色 / 深色双主题切换与代码双主题高亮
- 文章页配备阅读进度条、右侧滚动高亮目录（TOC）、代码块一键复制、上下篇导航
- 归档页支持客户端即时关键词搜索与标签筛选
- 自动生成 RSS 订阅（`/rss.xml`）与 Sitemap（`/sitemap-index.xml`）

## 本地开发

```bash
npm install
npm run dev
```

## 发布新文章

在 `src/content/blog/` 目录新增 `.md` 文件并推送到 `main` 分支，GitHub Actions 将自动构建并发布上线。

### 文章专栏

文章保留原有链接 `/posts/<slug>/`，在 `/columns/` 按专栏独立浏览。新文章可在 Markdown front matter 中指定 `category`：

- `ai`：AI 科技早报
- `network`：VPS 与网络运维
- `technology`：技术与工具
- `learning`：学习与成长
- `life`：生活与手作
- `notes`：随笔与写作

未填写时会根据现有标签自动归类，不能匹配的文章进入随笔与写作。只显示含已发布文章的专栏。原标签、RSS、全文搜索及文章 URL 保留。


### 提交前检查

```bash
npm run build
node scripts/check-pages.mjs
```

检查所有生成页面的顶部导航链接是否一致、文章/专栏/标签页标题是否使用共同组件、内部链接与图片文件是否实际存在。提交前还应在可用的桌面与手机浏览器中分别检查首页、文章列表、专栏、标签、关于和任一文章详情；若浏览器未能打开预览，应记录未完成的视觉检查，而非将构建通过当作完整视觉验收。新增案例和图解必须标注实测或示意，避开真实私密配置。
