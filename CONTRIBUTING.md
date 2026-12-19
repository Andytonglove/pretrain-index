# Contributing to pretrain-index

`pretrain-index` is designed so both humans and autonomous agents can contribute in parallel with **zero merge conflicts** and **fast compiler-style validation**.

## Core Rules

1. **One file per entry.** Add or edit only the relevant Markdown file in `techniques/`, `recipes/`, `playbooks/`, or `open-problems/`. Never hand-edit `.generated/` or central indexes.
2. **Only 8 required YAML fields** for a technique (`id`, `name`, `category`, `modalities`, `era`, `summary`, `optimizes`, `evidence_tier`). Rich fields (`scale_regimes`, `edges`, `observations`, `symptoms_addressed`, `assumptions`, `sources`) are optional and can be enriched incrementally in follow-up PRs.
3. **Provenance over completeness.** Never guess numbers, dates, or citations. Every entry in `observations[]` must cite a `source_url` and a `locator` (e.g., `Table 2`, `Section 3.1`, `PR #84`, or `local-repro`). If a claim is tribal knowledge without controlled numbers, mark `evidence_tier: T4_practitioner_lore` or `T5_hypothesis_untested`.
4. **Record negative results.** Failed ablations, scale inversions, and regressions are first-class citizens.
5. **Clean-room prose (CC0 1.0).** Write original explanations and independent minimal pseudocode. Do not paste copyrighted paper text, figures, or non-permissive code.
6. **Public sources only.** Never include confidential, NDA-protected, or private internal material.

## Quick Workflow

```sh
# 1. Copy a template
cp templates/technique.md techniques/<category>/<kebab-id>.md

# 2. Edit the file, then validate & build locally
npm run check
```

See [AGENTS.md](AGENTS.md) for full agent instructions and [taxonomy.yaml](taxonomy.yaml) for all valid enums.
