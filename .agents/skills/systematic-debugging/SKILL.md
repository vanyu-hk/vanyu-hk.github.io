---
name: systematic-debugging
description: "Use when the blog build, UI, search, navigation, content order or workflow behaves unexpectedly; investigate the cause before changing implementation."
---

<!-- Project-specific adaptation of Agentic Awesome Skills v23.1.0; upstream c0e36876e87bf399b51a19adbfd9fb903f864b9d; MIT. See LICENSE. Adapted and shortened for this blog; no third-party scripts bundled. -->

# Systematic debugging

1. Reproduce the failure in an isolated checkout or local preview. Capture the exact command, relevant commit, environment, error and expected behavior. Do not expose personal paths, real endpoints, cookies, tokens or logs containing sensitive data.
2. Inspect recent changes, the affected files and known working cases. Trace the data from its origin through each boundary to the symptom. Use only redacted, allowlisted diagnostics; a timeout or missing reply is not proof of root cause.
3. Form one evidence-backed hypothesis and test the smallest reversible change. If disproved, return to investigation; do not pile on speculative fixes. Distinguish a temporary workaround from a verified root-cause repair.
4. Add a focused regression assertion if appropriate, implement the smallest fix, rerun the failing case, then run npm run build and node scripts/check-pages.mjs. For interactive UI bugs, also perform a real browser check through the affected page.
5. Report what was reproduced, what changed, which tests passed and what remains uncertain. Reassess the design after repeated failed attempts.

Example: if the tag page title differs, inspect shared heading components and compare markup across articles/tags before changing CSS. If same-day order is wrong, inspect publishedAt and sorting rather than converting dates by guesswork.
