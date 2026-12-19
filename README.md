# pretrain-index

**Live:** [https://pretrain-index.pages.dev](https://pretrain-index.pages.dev) · **Scalar API Docs:** [/docs/](https://pretrain-index.pages.dev/docs/) · **Remote MCP:** `https://pretrain-index.pages.dev/mcp` · **Agent Playbook:** [/AGENTS.md](https://pretrain-index.pages.dev/AGENTS.md)

A Markdown-first, agent-optimized index and lite-graph of foundation model pre-training techniques—from classic foundations to bleeding-edge methods and practitioner lore, across all **8 pillars (27 categories)**, **9 modalities** (text, vision, audio, video, native multimodal, world models, robotics/VLA, bio/scientific), and **all scale regimes** (`<500M` speedruns to `100B+` frontier runs).

## Corpus Snapshot

- **118** primary-source pre-training technique specs (clean-room prose, code-vs-paper gotchas, knobs, 100-step smoke tests, verified observations)
- **401** typed lite-graph edges (`requires`, `synergizes_with`, `conflicts_with`, `evolved_from`) — `0` isolated nodes
- **14** end-to-end composed recipes (GPT-2, Chinchilla, Llama 3, DeepSeek-V3, Qwen 3, Kimi K2, Nemotron-H, OLMo 2, SmolLM 3, modded-nanogpt, SD3/Flux, Moshi, π0 VLA, Evo 2)
- **7** symptom-driven triage & hill-climbing playbooks
- **10** active frontier open problems & expired-bottleneck hypotheses
- **177** canonicalized primary sources

## What Makes It Different

- **Scale-regime explicit:** Every observation tracks parameter count, token horizon, and whether gains scale up or invert between `<500M` speedruns and `100B+` frontier runs.
- **5 optimization axes:** Separates sample efficiency, compute (IsoFLOP) efficiency, systems throughput/MFU, training stability, and downstream/inference coupling.
- **Typed lite-graph (zero graph-DB ops):** Four optional YAML edge lists (`requires`, `synergizes_with`, `conflicts_with`, `evolved_from`) compile into a SQLite edge table + `graph.json` for sub-millisecond stack conflict checks and historical lineage tracing.
- **Honest epistemic tiers (`T1`–`T5`):** Separates replicated ablations from frontier production adoptions, practitioner lore, and untested hypotheses.
- **Agent-native speed:** Static `/api/v1/manifest.json`, `/api/v1/index.jsonl`, `/api/v1/graph.json`, `/llms.txt`, `/AGENTS.md`, SQLite FTS5 REST API, interactive **Scalar OpenAPI 3.1 docs** at `/docs/`, a local CLI, and a **Model Context Protocol (MCP)** server over both `stdio` and Streamable HTTP (`/mcp`).

## Quickstart

Requires **Node.js 22.12+** (uses built-in `node:sqlite`, zero native builds).

```sh
npm install
npm run check        # validate schema + lite-graph + compile SQLite FTS5 & static artifacts
npm test             # run validation, SQLite/Worker parity, HTTP API, and MCP test suite
npm start            # serves workbench UI, REST API, Scalar docs, and /mcp at http://127.0.0.1:4174
```

### Local Agent CLI

```sh
npm run cli -- search "logit explosion" --scale frontier
npm run cli -- search "rectified flow" --modality robotics-action
npm run cli -- diagnose loss-spike
npm run cli -- check-stack muon-optimizer qk-norm fp8-blockwise-training
npm run cli -- lineage qk-norm
npm run cli -- diff-recipes llama-3-stack deepseek-v3-stack
```

### MCP Server (`stdio` & Remote Streamable HTTP)

Exposes **11 read-only tools** (`get_manifest`, `search_techniques`, `get_technique`, `check_stack`, `trace_lineage`, `diagnose_symptom`, `list_recipes`, `get_recipe`, `diff_recipes`, `list_playbooks`, `list_open_problems`) and **3 resources** (`manifest`, `agents-playbook`, `lite-graph`).

- **Local stdio:**
  ```json
  {
    "mcpServers": {
      "pretrain-index": {
        "command": "npm",
        "args": ["--prefix", "/path/to/pretrain-index", "run", "--silent", "mcp"]
      }
    }
  }
  ```
- **Remote Streamable HTTP:** Connect any MCP client directly to `https://pretrain-index.pages.dev/mcp` (or `http://127.0.0.1:4174/mcp` locally).

### HTTP API & Scalar Docs

- Workbench UI: `https://pretrain-index.pages.dev/`
- Scalar API Reference: `https://pretrain-index.pages.dev/docs/`
- Streamable HTTP MCP: `https://pretrain-index.pages.dev/mcp`
- Agent Playbook: `https://pretrain-index.pages.dev/AGENTS.md`
- Compact Index (JSONL): `https://pretrain-index.pages.dev/api/v1/index.jsonl`
- Lite-Graph JSON: `https://pretrain-index.pages.dev/api/v1/graph.json`

### Deploy to Cloudflare Pages / Workers

`pretrain-index` compiles into a single self-contained edge bundle (~506 KB gzipped) with zero external database latency:

```sh
npm run build:worker   # builds corpus + Cloudflare Vite edge bundle
npm run deploy:pages   # deploys UI, REST API, Scalar /docs/, and /mcp to pretrain-index.pages.dev
```

## Repository Layout

- `taxonomy.yaml` — Canonical pillars, categories, modalities, scale regimes, axes, evidence tiers, symptoms, and edge relations.
- `techniques/<category>/<id>.md` — Canonical technique entries (Markdown + YAML frontmatter).
- `recipes/<id>.md` — End-to-end composed pre-training stacks across eras, scales, and modalities.
- `playbooks/<id>.md` — Symptom-driven diagnostic trees and hill-climbing workflows.
- `open-problems/<id>.md` — Active bottlenecks, expired assumptions, and candidate hypotheses.
- `templates/` — Copy-paste templates for low-friction PRs.
- `src/` — Zero-bloat TypeScript validator, SQLite FTS5 + in-memory Worker compiler, Hono + Scalar API, MCP server, and CLI.
- `web/` — Zero-framework vanilla HTML/CSS/JS workbench.
- `tests/` — Automated `node:test` suite verifying schema, graph invariants, store parity, REST API, and MCP tools.

## License

Original prose, schemas, and code are dedicated to the public domain under [CC0 1.0 Universal](LICENSE). Cited papers, repositories, and external material remain under their respective licenses.
