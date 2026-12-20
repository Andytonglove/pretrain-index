# Frontier Lab Dossiers (`labs/`)

Each frontier lab has its own directory under `labs/<lab-id>/` so contributors can add per-model breakdowns, cluster hardware specs, or operational lessons without merge conflicts:

```text
labs/
└── <lab-id>/
    ├── README.md              # Required: lab hub (hardware fleets, interconnects, signature techniques, disclosure boundaries)
    ├── hardware.md            # Optional: deep cluster / interconnect / storage dossier (kind: hardware)
    ├── ops.md                 # Optional: reliability, SDC, checkpointing & fault-tolerance notes (kind: ops)
    └── models/
        └── <model-slug>.md    # Optional: per-model pre-training deep dive (kind: model)
```

## Epistemic & Disclosure Policy

- **Closed-frontier labs** (e.g., `anthropic/`, `openai/`) intentionally stay concise in `README.md` with an explicit `## Disclosure Boundaries` section rather than creating speculative per-model files. Never pad undisclosed model runs with leaked or unverified parameter counts.
- **Open & hybrid labs** can add unlimited modular sub-dossiers under `labs/<lab-id>/models/`, `hardware.md`, `ops.md`, or `data.md` using [templates/lab-doc.md](../templates/lab-doc.md).
- Every source URL is checked mechanically via `npm run verify:sources` (live arXiv API title verification + HTTP/DOI Handle checks).

See [CONTRIBUTING.md](../CONTRIBUTING.md) for the full contribution checklist.
