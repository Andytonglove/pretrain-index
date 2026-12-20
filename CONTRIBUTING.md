# Contributing to pretrain-index

`pretrain-index` is designed so both humans and autonomous agents can contribute in parallel with **zero merge conflicts**, **compiler-style schema validation**, and **live citation verification**.

## Core Rules

1. **One file per entry.** Add or edit only the relevant Markdown file in `techniques/`, `recipes/`, `labs/<lab-id>/`, `playbooks/`, or `open-problems/`. Never hand-edit `.generated/` or `SOURCES.md` (they are compiled automatically).
2. **Only 8 required YAML fields** for a technique (`id`, `name`, `category`, `modalities`, `era`, `summary`, `optimizes`, `evidence_tier`). Rich fields (`scale_regimes`, `edges`, `observations`, `symptoms_addressed`, `assumptions`, `sources`) are optional and can be enriched incrementally in follow-up PRs.
3. **Provenance over completeness.** Never guess numbers, dates, or citations. Every entry in `observations[]` must cite a `source_url` and a `locator` (e.g., `Table 2`, `Section 3.1`, `PR #84`, or `local-repro`). If a claim is tribal knowledge without controlled numbers, mark `evidence_tier: T4_practitioner_lore` or `T5_hypothesis_untested`.
4. **Record negative results.** Failed ablations, architectural reversals (e.g., MiniMax-M2 reverting from linear attention back to full GQA), scale inversions, and regressions are first-class citizens.
5. **Clean-room prose (CC0 1.0).** Write original explanations and independent minimal pseudocode. Do not paste copyrighted paper text, figures, or non-permissive code.
6. **Public sources only & honest disclosure boundaries.** Never include confidential, NDA-protected, leaked, or unverified rumor specs. For closed-frontier labs, document what is publicly verified (`T1`–`T3`) and explicitly list what remains undisclosed.

## Contributing to Frontier Labs (`labs/<lab-id>/`)

Each frontier lab lives in its own directory under `labs/<lab-id>/` so contributors can track hardware fleets, cluster ops, and individual model runs cleanly without colliding on a single giant file:

```text
labs/
└── <lab-id>/
    ├── README.md              # Required: org overview, hardware_fleet[], signature_techniques[], disclosure boundaries
    ├── hardware.md            # Optional: deep cluster / interconnect / storage dossier (kind: hardware)
    ├── ops.md                 # Optional: reliability, SDC, fault-tolerance & checkpointing notes (kind: ops)
    └── models/
        └── <model-slug>.md    # Optional: per-model pre-training deep dive (kind: model)
```

### Add a new frontier lab folder
```sh
mkdir -p labs/<lab-id>
cp templates/lab.md labs/<lab-id>/README.md
# Set id: <lab-id> to match the directory name, add hardware_fleet[], signature_techniques[], and primary sources[]
npm run check && npm test && npm run verify:sources
```

### Add a model, hardware, or ops sub-dossier to an existing lab
```sh
mkdir -p labs/<lab-id>/models
cp templates/lab-doc.md labs/<lab-id>/models/<model-slug>.md
# Set id: <model-slug>, lab: <lab-id>, kind: model | hardware | ops | data | note
npm run check && npm test && npm run verify:sources
```

- **When to add a `models/<model-slug>.md` sub-dossier:** Only when there are verified public technical disclosures (arXiv report, model card, official engineering post, or open-source repo) for that specific model run. Do **not** create speculative model files for closed models whose architecture/training hyperparameters are undisclosed.
- Every sub-dossier is automatically validated by `src/parser.ts`, compiled into `GET /api/v1/labs/:id` (`documents[]`), exposed to MCP (`get_lab`), rendered in the Web UI's **Labs & Hardware** tab, and included in `SOURCES.md` and `npm run verify:sources`.

## Quick Workflow (Techniques, Recipes, Labs & Verification)

```sh
# 1. Copy the relevant template
cp templates/technique.md techniques/<category>/<kebab-id>.md
# or: cp templates/lab-doc.md labs/<lab-id>/models/<model-slug>.md

# 2. Validate schema, lite-graph integrity, SQLite/Worker parity & tests
npm run check && npm test

# 3. Regenerate SOURCES.md (when adding new URLs) and run live arXiv + HTTP/DOI citation checks
npm run generate:sources
npm run verify:sources
```

See [AGENTS.md](AGENTS.md) for full agent instructions and [taxonomy.yaml](taxonomy.yaml) for all valid enums.
