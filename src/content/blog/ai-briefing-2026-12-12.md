---
title: "AI 早报｜随机森林能直接读类别了"
description: "scikit-learn 1.10 支持决策树与随机森林原生类别特征，Docling、Haystack、Playwright MCP 与 LeRobot 同步发布实用更新。"
pubDate: "2026-12-12"
tags: ["AI", "AI 早报"]
category: "ai"
draft: false
featured: false
cover: "/images/ai-briefing/2026-12-12/vanyu-ai-2026-12-12-zh.png"
coverAlt: "AI 早报｜随机森林能直接读类别了"
---

## AI 早报｜随机森林能直接读类别了

![AI 早报｜随机森林能直接读类别了](/images/ai-briefing/2026-12-12/vanyu-ai-2026-12-12-zh.png)

用随机森林分析表格时，「行业」这类字段现在可以直接当作类别输入，不用先手动编码。scikit-learn 的官方示例演示了怎么标记类别列。

1. [scikit-learn 1.10](https://github.com/scikit-learn/scikit-learn/releases/tag/1.10.0)：决策树和随机森林可直接处理类别特征，不必先单独做编码。
2. [Docling 2.158.0](https://github.com/docling-project/docling/releases/tag/v2.158.0)：解析 Apple Numbers 表格时，现在能读取文本框和单元格批注。
3. [Haystack 3.6.0](https://github.com/deepset-ai/haystack/releases/tag/v3.6.0)：智能体达到步数上限还没作答时，可用实验性功能补一条最终回答。
4. [Playwright MCP 0.0.87](https://github.com/microsoft/playwright-mcp/releases/tag/v0.0.87)：每次浏览器操作后，智能体除了看页面快照，还能看到这次变了什么。
5. [LeRobot 0.7.1](https://github.com/huggingface/lerobot/releases/tag/v0.7.1)：登录后训练记录默认同步到 Hugging Face 私有 Space，也可设置为仅保存在本地。

想动手试试，可以从 [scikit-learn 官方示例](https://scikit-learn.org/stable/auto_examples/release_highlights/plot_release_highlights_1_10_0.html#native-categorical-support-in-decision-trees-and-random-forests)开始。这五项里，哪一个最能帮你省时间？

*话题标签：AI早报 · 数据分析 · 开源工具 · 人工智能 · Vanyu科技早报*

---

## AI Brief | Random forests can read categories directly

![AI Brief | Random forests can read categories directly](/images/ai-briefing/2026-12-12/vanyu-ai-2026-12-12-en.png)

In scikit-learn 1.10, you can feed a random forest a column such as “industry” without encoding it separately. The official example shows how to mark a column as categorical.

1. [scikit-learn 1.10](https://github.com/scikit-learn/scikit-learn/releases/tag/1.10.0): Decision trees and random forests now handle categorical features directly, without a separate encoding step.
2. [Docling 2.158.0](https://github.com/docling-project/docling/releases/tag/v2.158.0): The document parser can now read text boxes and cell comments in Apple Numbers spreadsheets.
3. [Haystack 3.6.0](https://github.com/deepset-ai/haystack/releases/tag/v3.6.0): An experimental fallback drafts a final answer if an agent hits its step limit before responding.
4. [Playwright MCP 0.0.87](https://github.com/microsoft/playwright-mcp/releases/tag/v0.0.87): Agents get a short summary of what changed after a browser action, alongside the full page snapshot.
5. [LeRobot 0.7.1](https://github.com/huggingface/lerobot/releases/tag/v0.7.1): Signed-in training runs now sync to a private Hugging Face Space by default; you can keep them local instead.

[Try the official scikit-learn example](https://scikit-learn.org/stable/auto_examples/release_highlights/plot_release_highlights_1_10_0.html#native-categorical-support-in-decision-trees-and-random-forests). Which update would save you the most time?

*Topics: AIBrief · scikitlearn · DataScience · OpenSource · AIAgents*

---

## 一手来源 / Source audit

Window: 2026-12-11 00:00–2026-12-12 00:00 UTC (12 月 11 日 08:00 至 12 月 12 日 08:00，北京时间，截点不含)。

GitHub release timestamps (not commit or tag creation time) checked from the publisher API and release pages. All times below UTC+8. Features are from maintainers’ English notes; no independent testing claimed.

- 2026-12-10 15:10:44 — scikit-learn 1.10 — https://github.com/scikit-learn/scikit-learn/releases/tag/1.10.0
  - Official example: https://scikit-learn.org/stable/auto_examples/release_highlights/plot_release_highlights_1_10_0.html#native-categorical-support-in-decision-trees-and-random-forests
- 2026-12-11 00:23:53 — Docling 2.158.0 — https://github.com/docling-project/docling/releases/tag/v2.158.0
- 2026-12-10 23:04:44 — Haystack 3.6.0 — https://github.com/deepset-ai/haystack/releases/tag/v3.6.0
- 2026-12-11 06:52:22 — Playwright MCP 0.0.87 — https://github.com/microsoft/playwright-mcp/releases/tag/v0.0.87
- 2026-12-10 23:58:04 — LeRobot 0.7.1 — https://github.com/huggingface/lerobot/releases/tag/v0.7.1

Excluded: GPT-6.3 Astra, Dify 1.21.0, AnythingLLM 1.21.0, Chatbox 1.25.0 and Hermes Agent 1.0.2 were not verified as available by the cutoff (the latter two GitHub release timestamps are 12-11 10:14:03 and 08:05:57 UTC). Anthropic December risk update was date-stamped only on the official page; not enough to substantiate its place within this edition's window.
