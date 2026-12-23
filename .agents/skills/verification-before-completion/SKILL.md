---
name: verification-before-completion
description: "Use before declaring completion, posting a change or submitting edits to the Astro blog; require evidence for the exact revision and affected behavior."
---

<!-- Project-specific adaptation of Agentic Awesome Skills v23.1.0; upstream c0e36876e87bf399b51a19adbfd9fb903f864b9d; MIT. See LICENSE. Adapted and shortened for this blog; no third-party scripts bundled. -->

# Evidence before completion

1. Identify the claims to verify and their acceptance criteria. Use fresh checks for the exact content; reuse existing evidence only when relevant inputs have not changed.
2. Always run the repository's required commands:
   ```bash
   npm run build
   node scripts/check-pages.mjs
   ```
   Read the output and exit statuses; if a check fails, investigate before claiming success. Inspect git diff and check privacy, links, route compatibility and chronological metadata as relevant.
3. For UI/layout changes use webapp-testing for a real browser check at mobile/tablet/desktop sizes. For SVG edits render and view the results. If a check cannot run, state the limitation and do not claim it passed. For content-only changes distinguish fact-check and build verification from live browser validation.
4. Before commit, confirm only intended files are included, no private data, no unwanted dependency or runtime changes. Do not use stale or unrelated successful tests as a substitute. Do not tag routine changes.
5. After an authorized push, verify GitHub Actions status and relevant live pages. Report exact commit and observed deployment status separately from local checks; never treat queued deployment as completed. For a completed roadmap milestone release (e.g. `V1.3` → `v1.3.0`), once live verification succeeds, create and push the annotated Git tag (`git tag -a vX.Y.0 -m "..." && git push origin vX.Y.0`) and record the tag in `CHANGELOG.md` (still never tag routine article/doc commits).

Example: report “build passed, page checker found N valid links; mobile search tested; deployment is pending” rather than saying a deployment is complete without checking it.
