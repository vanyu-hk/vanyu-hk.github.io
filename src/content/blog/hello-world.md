---
title: "你好，欢迎来到我的个人博客"
description: "这是博客的第一篇示例文章，带你快速了解如何新增 Markdown 文章、修改站点配置，并通过 Git push 自动更新线上页面。"
pubDate: 2026-12-22
publishedAt: "2026-12-22T10:45:34+08:00"
tags: ["博客指南", "随笔", "GitHub Pages"]
category: "notes"
cover: "/images/writing-notes.jpg"
coverAlt: "阳光斜照在棉纸卡片、黄铜书签与黑色钢笔上的极简桌面"
featured: false
---

欢迎来到你的个人博客 Demo！

这个站点采用 **Astro + 原生 CSS + Markdown** 构建，并配好了 **GitHub Actions** 自动部署工作流。你不需要维护任何服务器或数据库，只需要把文章当作代码一样交给 Git 管理即可。

## 如何写一篇新文章？

所有文章都存放在 `src/content/blog/` 目录下。想发布新文章时，只需要新建一个 `.md` 文件（例如 `my-first-note.md`），并在文件顶部加上 Frontmatter 元信息：

```markdown
---
title: "我的新文章标题"
description: "用一两句话概括文章主题，会展示在首页列表和搜索结果中。"
pubDate: 2026-12-23
tags: ["技术", "笔记"]
featured: false
---

这里开始写正文内容，支持标准 **Markdown** 语法、代码块、表格和引用。
```

保存后推送到 GitHub：

```bash
git add .
git commit -m "post: add my first note"
git push
```

大约 1 分钟后，GitHub Actions 会自动完成静态构建并更新你的线上站点。

## 常见自定义入口

你可以通过修改下面几个文件，把这座 Demo 快速改成完全属于你自己的站点：

| 想修改的内容 | 对应文件 |
| --- | --- |
| 站点名称、简介、GitHub 链接、导航栏 | `src/site.config.ts` |
| 配色主题（浅色/深色）、字体与间距 | `src/styles/global.css` |
| 首页文案与展示结构 | `src/pages/index.astro` |
| 「关于我」页面内容 | `src/pages/about.astro` |
| 封面图片与静态资源 | `public/images/` |

## 下一步可以拓展什么？

> 先把网站上线、开始写第一篇文章，比一开始堆砌十几个插件重要得多。

等以后文章多起来，你可以随时按需扩展：

1. **接入评论系统**：使用 [Giscus](https://giscus.app/zh-CN)，基于 GitHub Discussions，完全免费且无需数据库。
2. **绑定自定义域名**：在仓库的 `Settings → Pages` 中填入自己的域名，GitHub 会自动签发免费 HTTPS 证书。
3. **补充作品集页面**：在 `src/pages/` 下新建 `projects.astro`，展示你的开源项目或个人作品。

祝写作愉快！
