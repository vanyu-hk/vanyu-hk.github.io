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
