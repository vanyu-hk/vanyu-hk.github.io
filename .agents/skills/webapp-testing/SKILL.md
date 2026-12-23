---
name: webapp-testing
description: "Use when changed Astro pages, responsive layout, navigation, search or reading interactions require real local browser checks."
---

<!-- Project-specific adaptation of Agentic Awesome Skills v23.1.0; upstream c0e36876e87bf399b51a19adbfd9fb903f864b9d; Apache-2.0. See LICENSE.txt. Adapted and shortened for this blog; no third-party scripts bundled. -->

# Web application testing for Astro

- First read AGENTS.md, docs/DEVELOPMENT.md, package.json and relevant project scripts. Run the project build and page checker; inspect the resulting local preview using an available browser/Playwright. Keep the preview on loopback and use fictional sample data.
- Only interact with the intended local site. Identify controls by rendered roles, labels and DOM after navigation; assert application-specific readiness instead of sleeping or relying only on networkidle. Reuse the existing browser tools or reviewed project-native test scripts; no third-party helper, automatic downloads or new dependencies are needed by this skill.
- Check changed pages at 390, 768 and 1440 pixel widths for unintended page-level horizontal overflow, layout and typography consistency. Test affected navigation, category/tag filtering, search, keyboard controls, light/dark or lightbox behavior as relevant. Verify a real expected behavior, not just a successful HTTP status.
- Save screenshots privately and redact sensitive input values. Review visuals before declaring them correct. Clean up only the test preview/process that you started.
- Capture exact viewport, interactions, assertions and failures; distinguish automated page/link checks from visual/interactivity checks. Do not claim untested browser, accessibility or security coverage.

Example: for a search change, enter a known Chinese keyword and English term, assert matching titles, clear the input and check the default result list at mobile and desktop widths.
