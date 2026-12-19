# pretrain-index

A Markdown-first, agent-optimized index and lite-graph of foundation model pre-training techniques—from classic foundations to bleeding-edge methods and practitioner lore, across all scales and modalities.

## What Makes It Different

- **Scale-regime explicit:** Every observation tracks parameter count, token horizon, and whether gains scale up or invert between `<500M` speedruns and `100B+` frontier runs.
- **5 optimization axes:** Separates sample efficiency, compute (IsoFLOP) efficiency, systems throughput/MFU, training stability, and downstream/inference coupling.
- **Typed lite-graph (zero graph-DB ops):** Four optional YAML edge lists (`requires`, `synergizes_with`, `conflicts_with`, `evolved_from`) compile into a SQLite edge table + `graph.json` for sub-millisecond stack conflict checks and historical lineage tracing.
- **Honest epistemic tiers (`T1`–`T5`):** Separates replicated ablations from frontier production adoptions, practitioner lore, and untested hypotheses.
- **Agent-native speed:** Static `/api/v1/manifest.json`, `/api/v1/index.jsonl`, `/api/v1/graph.json`, `/llms.txt`, `/AGENTS.md`, SQLite FTS5 REST API, interactive **Scalar OpenAPI 3.1 docs** at `/docs/`, and a local CLI.

## Quickstart

Requires **Node.js 22.12+** (uses built-in `node:sqlite`, zero native builds).

```sh
npm install
npm run check        # validate schema + lite-graph + compile SQLite FTS5 & static JSON
npm start            # serves workbench UI, API, and Scalar docs at http://127.0.0.1:4174
```

### Local Agent CLI

```sh
npm run cli -- search "attention stability" --scale large
npm run cli -- diagnose loss-spike
npm run cli -- check-stack muon qk-norm fp8-blockwise-training
npm run cli -- lineage qk-norm
npm run cli -- diff-recipes llama-3 deepseek-v3
```

### HTTP API & Scalar Docs

- Workbench UI: `http://127.0.0.1:4174/`
- Scalar API Reference: `http://127.0.0.1:4174/docs/`
- Agent Playbook: `http://127.0.0.1:4174/AGENTS.md`
- Compact Index (JSONL): `http://127.0.0.1:4174/api/v1/index.jsonl`
- Lite-Graph JSON: `http://127.0.0.1:4174/api/v1/graph.json`

## Repository Layout

- `taxonomy.yaml` — Canonical pillars, categories, modalities, scale regimes, axes, evidence tiers, symptoms, and edge relations.
- `techniques/<category>/<id>.md` — Canonical technique entries (Markdown + YAML frontmatter).
- `recipes/<id>.md` — End-to-end composed pre-training stacks across eras and scales.
- `playbooks/<id>.md` — Symptom-driven diagnostic trees and hill-climbing workflows.
- `open-problems/<id>.md` — Active bottlenecks, expired assumptions, and candidate hypotheses.
- `templates/` — Copy-paste templates for low-friction PRs.
- `src/` — Zero-bloat TypeScript validator, SQLite FTS5 + lite-graph compiler, Hono + Scalar API, and CLI.
- `web/` — Zero-framework vanilla HTML/CSS/JS workbench.

## License

Original prose, schemas, and code are dedicated to the public domain under [CC0 1.0 Universal](LICENSE). Cited papers, repositories, and external material remain under their respective licenses.
