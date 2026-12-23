---
name: using-git-worktrees
description: "Use when Orca or coding agents need isolated parallel branches or a clean checkout for testing this blog; preserve the user's current work."
---

<!-- Project-specific adaptation of Agentic Awesome Skills v23.1.0; upstream c0e36876e87bf399b51a19adbfd9fb903f864b9d; MIT. See LICENSE. Adapted and shortened for this blog; no third-party scripts bundled. -->

# Isolated Git worktrees

- Inspect git status, current branch, intended base commit and existing worktrees without changing the user's files. Do not infer that current HEAD equals remote main. Preserve dirty changes. Prefer the host's managed worktree capability if available.
- Use an already approved, isolated checkout/worktree location. For project-local worktrees, verify the directory is ignored with git check-ignore before creation; avoid nested worktrees tracked by Git. Use distinct task branches and validated names/paths; do not overwrite an existing branch or worktree.
- Inspect exact-base AGENTS.md, docs/DEVELOPMENT.md, package.json and lockfile. Use the project's locked dependencies and baseline npm run build plus node scripts/check-pages.mjs before development. Report baseline failures separately.
- Coordinate agents by non-overlapping files and clear acceptance criteria. Review the diff and tests independently before integrating changes. Never force-push main or merge/discard others' edits. Follow the repository branching/tag policy; a normal documentation update is not a release.
- Report the branch, base, changed files, tests and outstanding work. Remove only a worktree you created, after verifying no uncommitted work is lost and the requested integration is done.

Example: one agent updates the article list while another works on documentation, both start from the same verified commit; merge only after reviewing independent diffs and combined build.
