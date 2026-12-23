---
title: "用 WordPress Playground 试做杂志式个人博客"
description: "不买主机、不动现有网站，用浏览器进行一次独立的 WordPress 成品演练。"
pubDate: "2026-12-22"
publishedAt: "2026-12-22T14:20:07+08:00"
tags: ["技术", "工具", "WordPress"]
category: "technology"
draft: false
cover: "/images/guide/wordpress-layout.svg"
coverAlt: "杂志式个人博客首页结构示意"
---

## 一分钟理解 WordPress

WordPress 管文章和分类；主题控制外观；托管主机负责正式网站持续在线。这个指南整理自既有知识笔记，是**演练方案，不是生产站的实测报告**。

先做可以丢弃的浏览器试验站，不买主机，也不动现在的网站。参考杂志式首页结构，不复制其他站点的名称、标识、文章或图片。

![杂志式首页结构示意：头部菜单、精选主文章、栏目分组、侧栏与最近文章](/images/guide/wordpress-layout.svg)

[查看清晰原图](/images/guide/wordpress-layout.svg)（原创布局示意，不是后台截图。）

## 第一步：用三篇文章做出首页

1. 在正常的 Safari 或电脑浏览器打开 [WordPress Playground](https://playground.wordpress.net/)。它可在浏览器内运行 WordPress。
2. 从管理界面进入「外观 → 主题」，找 [Newspaperup（Themeansar）](https://wordpress.org/themes/newspaperup/)。如果试验环境不能在线下载，可从官方主题目录获取主题 ZIP，通过后台上传。
3. 用「文章 → 分类」创建三个测试栏目，再写三篇自己的示例文章：例如工具教程、阅读笔记和旅行构想。每篇指定分类、获授权的特色图和摘要。
4. 配置首页导航：只保留几个真正的入口。不要把每篇文章都放到菜单里。

不同主题版本的菜单名称可能有差异。先查看实际后台，再决定是否改代码；演练数据不要使用真实账号或个人资料。

## 第二步：检查首页

让一篇代表作放在上方，下方按时间或栏目更新，其余空间留给搜索和分类。

| 遇到的现象 | 先检查 |
| --- | --- |
| 首页仍是默认文章 | 设置 → 阅读：最新文章还是指定页面 |
| 栏目不显示 | 是否有已发布且归类正确的文章 |
| 缩略图为空 | 是否设定特色图、图片能否加载 |
| 手机上的标题挤成一团 | 菜单数量、页面宽度、长标题和图片大小 |
| 关闭浏览器后试验内容消失 | 练习环境的持久保存选项；重要内容先导出 |

手机与电脑至少分别检查首页、分类、文章详情、菜单、搜索及深色模式（如果主题支持）。

## 第三步：决定是否上线

只有满意后才需要挑主机。核对能否安装主题、绑定域名和 HTTPS、续费金额，以及是否有可恢复的备份。先用临时地址安装相同主题，再按 [WordPress 内容导出说明](https://wordpress.org/documentation/article/tools-export-screen/) 导入文章及分类，并检查媒体、菜单与主题设置。

内容导出不是完整站点镜像。更改正式域名或替换旧站前，先做可恢复的完整备份，并在临时地址验收。未验证之前不覆盖现有网站。

进一步阅读：[WordPress Playground 官方文档](https://developer.wordpress.org/playground/)。
