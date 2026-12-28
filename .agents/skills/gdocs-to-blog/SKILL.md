---
name: gdocs-to-blog
description: "Use when syncing, summarizing, polishing, and publishing Google Docs notes from Google Drive to this Astro blog (vanyu-hk.github.io). Covers Drive discovery, privacy redlines, de-aggregated editorial polish, Astro frontmatter and series mapping, build checks, and live GitHub Pages verification."
---

# Google Docs to Astro Blog Workflow

Use this skill to turn new Google Docs notes into readable, privacy-safe, verified posts on `vanyu-hk.github.io`. Never expand permissions beyond `AGENTS.md`, never commit private data, and never tag routine article syncs.

## 1. Sync Repo & Discover Candidate Docs

1. Pull the latest `main` branch before reading or writing:
   ```bash
   git pull --ff-only
   ```
2. Find target Google Docs:
   - If the user gave a specific Doc URL, Doc ID, or Drive folder (for example, a dedicated `Blog-Publish/` folder), inspect only that target.
   - Otherwise, run `gdrive readonly recent` and `gdrive readonly ls` to locate newly created or updated Google Docs not yet published in `src/content/blog/`.
3. **Skip non-publishable items immediately** (do not read or expose their contents):
   - Already-published Google Docs (unless the user explicitly asks to update an existing post).
   - Binary/reference PDFs and clearly private files (immigration/ID records, eSIM/billing files, credentials, personal finance/private plans).

## 2. Read Full Source Without Truncation

For each candidate Doc ID, export metadata and full content individually into a temporary scratch file (outside the repo) so long output is never truncated:

```bash
gdocs readonly get-url "<DOC_ID>"
gdocs readonly list-tabs "<DOC_ID>"
gdocs readonly list-images "<DOC_ID>"
gdocs readonly read "<DOC_ID>"
```

- If `gdocs readonly read` warns about unresolved smart chips or complex tables/code blocks, also run `gdocs readonly export "<DOC_ID>" --format md --output /tmp/<slug>.md` to verify no content is lost.
- If the doc contains publishable diagrams/images, download and inspect them before saving under `public/images/guide/` with kebab-case names; never hotlink private Google Drive image URLs.

## 3. Privacy & Honesty Audit (Hard Gate)

Before drafting any public Markdown, verify every item against `AGENTS.md`:

- **Private content gate**: Strip or reject real server IPs, tokens, credentials, subscription URLs, company-confidential remarks, private personal plans, and raw Google Doc IDs/URLs. If the entire document is private/personal, **do not publish to the public blog**—stop, report why, and offer the private notes repo or ask the user.
- **Factuality gate**: Never fabricate personal experiences, exam scores, benchmarks, or test runs. Calibrate stale technical claims against the actual repository state when referencing this blog.

## 4. Summarize & Polish ("去汇总化" Editorial Pass)

1. Prepare a concise structured summary of each source document (core thesis, structure, key takeaways) to include in the user report (or show before publishing if the user asks for review-first).
2. Adapt raw notes into engaging, scannable blog prose while staying 100% faithful to the source:
   - Open with the concrete pain point/friction and an upfront conclusion or trade-off ("保留什么 / 刻意不做什么") instead of a dry manual header.
   - Use crisp comparison tables, compact text flow diagrams, and copyable Markdown templates; fix source typos, broken fenced code blocks, and escaped table checkboxes (`\[ \]` → `☐`).
   - Generalize private tool nicknames/shorthand so external readers understand without insider context.
   - Cross-link related existing posts in `src/content/blog/` and attach matching `series` / `seriesOrder` when extending an existing theme.

## 5. Write Astro Post (`src/content/blog/<kebab-case>.md`)

Follow `src/content.config.ts` and `src/utils/posts.ts`:

```yaml
---
title: "清晰且有具体判断的中文标题"
description: "一句话说明核心问题、方法取舍与读者能带走什么。"
pubDate: "YYYY-MM-DD"
publishedAt: "YYYY-MM-DDTHH:MM:SS+08:00"
tags: ["标签1", "标签2"]
category: "learning" # ai | network | technology | learning | life | notes | games | travel | finance | personal-finance | investing
series: "可选系列名"
seriesOrder: 1
level: "beginner" # beginner | intermediate | advanced
sourceType: "conceptual" # tested | official-docs | conceptual | mixed
verifiedAt: "YYYY-MM-DD"
testEnv: "如实注明整理来源与未实测边界"
draft: false
---
```

- Always use Beijing time (`+08:00`) and ensure `publishedAt` is not in the future and does not collide with another post.
- When updating an already-published post, keep its original `pubDate` and `publishedAt` unchanged and set `updatedDate` instead.
- Add a brief closing scope note stating the curation date and verification boundary.

## 6. Build Gate, Commit & Live Verification

1. Run the mandatory local verification gate and a privacy scan on new/changed post files:
   ```bash
   npm run build && node scripts/check-pages.mjs
   rg -n "docs\.google\.com|1[A-Za-z0-9_-]{25,}|IMMI|机密" src/content/blog/<kebab-case>.md || echo "Clean"
   ```
2. Stage only the intended file(s), commit to `main` (or open a PR if running in review-first automation mode), and push:
   - **Never create a Git tag** for routine article syncs.
   - If `origin/main` moved while working, run `git pull --rebase origin main` and re-run `npm run build && node scripts/check-pages.mjs` before pushing.
3. Verify live deployment:
   - Watch `Deploy Astro Blog to GitHub Pages` (`gh run list --workflow=deploy.yml --limit 5` → `gh run watch <run-id> --exit-status`).
   - Fetch each live URL (`https://vanyu-hk.github.io/posts/<slug>/`) and confirm `HTTP 200` and expected `<title>`.

## 7. Report Back

Always include:
1. Clickable Google Docs UI link(s) (`https://docs.google.com/document/d/<DOC_ID>/edit`) and concise source summary.
2. Key editorial polish and privacy/factuality adjustments made.
3. Local file path(s), live blog URL(s), commit hash, and exact build/Actions/HTTP 200 verification evidence (plus any skipped private docs).
