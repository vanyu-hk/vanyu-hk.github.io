---
name: brainstorming
description: "Use for new or materially changed blog features, architecture, or workflow design; turn unclear requirements into a concise actionable plan before implementation."
---

<!-- Project-specific adaptation of Agentic Awesome Skills v23.1.0; upstream c0e36876e87bf399b51a19adbfd9fb903f864b9d; MIT. See LICENSE. Adapted and shortened for this blog; no third-party scripts bundled. -->

# Blog feature design

1. Read AGENTS.md, docs/DEVELOPMENT.md and the relevant section of docs/ROADMAP.md; inspect the current implementation and existing tests.
2. Define the goal, users, success criteria, constraints and non-goals in a compact plan. Prefer static Astro, existing navigation, native CSS and minimal dependencies. Consider privacy, mobile layout, performance and maintenance.
3. When there is a real design decision, compare two practical approaches and explain the preferred one. Resolve only material ambiguity with the owner; use reasonable reversible defaults for routine choices. If the owner already approved a direction, do not ask again.
4. Align on the chosen approach, scope, acceptance criteria and rollback plan before coding (keep roadmap-level stage plans in `docs/ROADMAP.md`; note `.gitignore` ignores other files under `docs/`). Only write actual changes and observed verification results to `CHANGELOG.md` after implementation and checks succeed.
5. Implement the approved plan with small changes; use systematic-debugging for failures and verification-before-completion for final evidence. No new backend, paid service, deployment or expanded permissions without applicable user authorization.

Example: for a new tutorial series, reuse existing category and article routes, specify ordering and mobile UI, build/check pages, and test the actual reading navigation.
