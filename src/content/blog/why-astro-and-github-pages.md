---
title: "用 Astro + GitHub Pages 搭建零成本个人网站"
description: "对比常见静态博客方案，聊聊为什么 Astro 搭配 GitHub Pages 非常适合现代个人博客，以及自动化构建的核心配置。"
pubDate: 2026-12-18
tags: ["技术", "Astro", "GitHub Pages"]
category: "technology"
---

如果想长期维护一个个人博客，**低心智负担**和**高可控性**是最核心的两个指标。如果每次写文章前都要先修服务器、升级数据库或者处理依赖冲突，写作热情很快就会被消磨殆尽。

## 为什么选择静态网站生成器？

相比传统动态博客，静态网站在构建阶段就把 Markdown 渲染成纯 HTML 与 CSS，具备几个天然优势：

- **访问极快**：没有服务端查询开销，配合 CDN 几乎瞬间首屏渲染。
- **零运维成本**：直接托管在 GitHub Pages、Cloudflare Pages 或 Vercel，免费且稳定。
- **内容完全归自己所有**：所有文章都是本地纯文本 `.md` 文件，随时可以迁移到任何平台。

## 主流工具简明对比

| 工具 | 语言生态 | 适合场景 | 上手体验 |
| --- | --- | --- | --- |
| **Astro** | JavaScript / TypeScript | 现代个人博客、主页、作品集 | 默认零 JS，自由度高，Markdown 支持极佳 |
| **Hugo** | Go | 专注纯写作、千篇以上大站点 | 单文件编译飞快，配置简洁 |
| **VitePress** | Vue / Vite | 技术文档、知识库、学习笔记 | 开箱即用文档风，自带本地搜索 |
| **Hexo** | Node.js | 传统中文博客主题生态 | 中文教程多，主题丰富 |

## GitHub Actions 自动部署示例

在仓库中放入 `.github/workflows/deploy.yml` 后，每次推送到 `main` 分支都会触发自动构建与发布：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist
```

### 本地预览与调试

在推送之前，你可以在本地运行开发服务器实时预览排版效果：

```bash
npm install
npm run dev
```

打开终端提示的本地地址，保存任意 `.md` 文件即可立刻看到页面刷新。确认无误后 `git push`，剩下的交给 GitHub Actions 就好。
