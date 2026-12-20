---
id: open-speedrun-community
name: Open Speedrun Community (modded-nanogpt, nanochat & EleutherAI)
region: Global (Open Source)
openness: open-weights-and-data
primary_accelerators:
  - Single-node 8× NVIDIA H100 SXM5 (modded-nanogpt, nanochat)
  - Commodity / cloud A100 clusters (EleutherAI Pythia / GPT-NeoX-20B)
interconnects:
  - Intra-node NVLink 4.0 (900 GB/s bidirectional per H100)
flagship_models:
  - "modded-nanogpt GPT-2 124M Speedrun (45 min → ~3 min → 39.9 s merged #92; 26.968 s open PR #433)"
  - "nanochat (2026 Time-to-GPT-2 DCLM CORE speedrun: 3.04 hr → 1.65 hr)"
  - Pythia Scaling Suite (70M–12B, 2023)
  - GPT-NeoX-20B (2022)
summary: Drives rapid, strictly benchmarked pre-training discovery on single-node 8× H100 SXM5 (modded-nanogpt and nanochat) built on EleutherAI's reproducible scaling lineage (GPT-NeoX-20B and Pythia), pioneering Muon/Polar Express/NorMuon, Value Embeds, SmearGate, Bigram Hash, and FP8 lm_head.
hardware_fleet:
  - cluster_or_fleet: modded-nanogpt Standard Speedrun Rig
    accelerators: 8× NVIDIA H100 80GB SXM5
    scale: 1 node (8 GPUs)
    interconnect: Intra-node NVLink (NVSwitch)
    frameworks:
      - PyTorch (torch.compile, FlexAttention)
      - Custom Triton / CUDA kernels (FP8, Muon/Polar Express)
    models:
      - GPT-2 124M (FineWeb val loss 3.28 target)
    evidence_tier: T1_replicated_ablation
  - cluster_or_fleet: nanochat Standard Speedrun Rig
    accelerators: 8× NVIDIA H100 80GB SXM5
    scale: 1 node (8 GPUs)
    interconnect: Intra-node NVLink (NVSwitch)
    frameworks:
      - PyTorch
    models:
      - nanochat (end-to-end pretrain → midtrain → SFT → DCLM CORE)
    evidence_tier: T2_single_ablation
  - cluster_or_fleet: EleutherAI Pythia / GPT-NeoX-20B Suite
    accelerators: Multi-node NVIDIA A100 GPUs (exact run allocations varied by size)
    scale: 70M–12B (Pythia, identical data ordering); 20B (GPT-NeoX-20B)
    interconnect: Multi-node HPC / cloud fabric (varies per run)
    frameworks:
      - GPT-NeoX (Megatron/DeepSpeed lineage)
    models:
      - GPT-NeoX-20B
      - Pythia (70M–12B)
    evidence_tier: T1_replicated_ablation
signature_techniques:
  - muon-optimizer
  - polar-express-and-normuon
  - smear-gate-embedding-mixing
  - bigram-hash-sign-trick
  - value-residual-learning
  - residual-skip-connections-and-unet-skips
  - residual-backout-subtraction
  - dynamic-yarn-window-warmup
  - flex-attention-and-regional-compile
  - logit-softcapping
  - exclusive-self-attention-xsa
  - partial-key-offset-1layer-induction
  - wsd-schedule
  - parallel-transformer-blocks
  - engram-and-hashed-ngram-memory
  - cuda-graphs-and-expandable-segments
  - shampoo-and-soap-preconditioning
recipes:
  - modded-nanogpt-speedrun
sources:
  - title: "GPT-NeoX-20B: An Open-Source Autoregressive Language Model"
    url: https://arxiv.org/abs/2204.06745
    kind: paper
  - title: "Pythia: A Suite for Analyzing Large Language Models Across Training and Scaling"
    url: https://arxiv.org/abs/2304.01373
    kind: paper
  - title: "Keller Jordan modded-nanogpt Speedrun Repository"
    url: https://github.com/KellerJordan/modded-nanogpt
    kind: repository
  - title: "Andrej Karpathy nanochat Repository"
    url: https://github.com/karpathy/nanochat
    kind: repository
  - title: "modded-nanogpt PR #360 (Official Merged Record #92, 0.665 min / 39.9 s)"
    url: https://github.com/KellerJordan/modded-nanogpt/pull/360
    kind: repository
  - title: "modded-nanogpt PR #433 (Open Track 1, 26.968 s, Dec 19, 2026)"
    url: https://github.com/KellerJordan/modded-nanogpt/pull/433
    kind: repository
  - title: "modded-nanogpt PR #427 (Open Track 2, 17.13 min, Dec 16, 2026)"
    url: https://github.com/KellerJordan/modded-nanogpt/pull/427
    kind: repository
  - title: "modded-nanogpt PR #429 (Open Track 3, 2,275 steps, Dec 17, 2026)"
    url: https://github.com/KellerJordan/modded-nanogpt/pull/429
    kind: repository
---

## Hardware Fleet & Interconnect Topology

Unlike hyperscale multi-thousand-GPU runs, the open speedrun community intentionally **freezes hardware** to isolate pure algorithmic and kernel gains:

- **`modded-nanogpt` (`github.com/KellerJordan/modded-nanogpt`, last pushed `2026-09-28`):** Standardized on a single **`8× NVIDIA H100 80GB SXM5`** node communicating solely over intra-node NVLink/NVSwitch. Target metric: reach **FineWeb validation loss `≤3.28`** on a GPT-2-124M-class model as fast as wall-clock possible (ignoring compilation time under standardized rules).
  - **Official merged Track 1 Record #92:** Baseline `llm.c` hit `3.28` in **45 min (2,700 s)** → **~3 min** (Jan 2025) → **`0.665 min (39.9 s)`** via **`PR #360`** (`@DevenPzak`, run date `08/30/26`, **merged `2026-09-28`**; **`−27.7 s` / `−40.9%`** vs. #91 `1.126 min` / `~67.6 s`). Stack: **ANVIL2 optimizer, sampled softmax over early stages, `84.6M`-row / `65B`-param hashed n-gram table, full FP8 MLP fwd+bwd, depth reduction + mixed-width QK attention, and full CUDA-graph capture of the training step**. (`PR #373` refactored into `track_1_short`, `PR #374` updated README.)
  - **Open / unmerged Track 1 PR wave (Sept–Dec 19, 2026 — NOT yet merged to leaderboard):**
    - **`PR #433`** (`2026-12-19`, `yigitkucuk`): **`26.968 s`** (`−636 ms` vs `#430`'s `27.604 s`; PR reports `−948 ms`, `n=16, p=6.07e-7`) — `PS3_64 moe_bank` + merged `#422`/`#430` `512w` kernels.
    - **`PR #430`** (`2026-12-18`, `kimmichtank`): **`27.604 s`** (`−1,859 ms` vs `#416`'s `29.463 s`; PR reports `−1,475 ms`, `n=16, p=2.21e-9`) — `1523-step V/O momentum spectrum`.
    - **`PR #422`** (`2026-12-13`, `bangzhehuang`): **`27.837 s`** (`−5.52%` vs `#416`'s `29.463 s`; PR reports `−5.07%, n=16`) — H100 attention, MoE, and FP8 kernels + n-gram overlap on `#416`.
    - **`PR #416`** (`2026-12-03`, `Steve8323`): **`29.463 s`** (`n=21, p=0.00116; −587 ms` vs `#414`) — stratified 256-LUT CPLM, Stage-4 LR cooldown, H100 kernels.
    - **`PR #407`** (`2026-11-22`, `atveit`): **`29.902 s`** (`n=12; −0.145 s` vs `#404`).
  - **Active open / unmerged Track 2 & Track 3 PRs (Dec 2026):**
    - Track 2 (`GPT-2 Medium`): **`PR #427`** (`2026-12-16`, `ErstinAn`): `17.57 → 17.13 min` (`−26.5 s`, compute-optimal attention-window schedule).
    - Track 3 (fixed-arch step minimization): **`PR #429`** (`2026-12-17`, `zabr1314`): **`2,275 steps`** (`n=16`, contiguous lookahead handoff + lighter-cadence cooldown K-FAC / exact-eigh SOAP); **`PR #424`** (`2026-12-14`, `jn2clark`): `2,280 steps` (`n=16`); **`PR #432`/`#431`** (`2026-12-18`, `jacknzheng`): K-FAC + cooldown outer LM ramp on Muon (`2,925` / `3,100` steps).
- **`nanochat` (`github.com/karpathy/nanochat`, last pushed `2026-09-07`):** Sibling **`8× H100 SXM5`** track covering the **full ChatGPT pipeline** (tokenization → pre-training → mid-training → SFT → evaluation), optimizing wall-clock time to **DCLM CORE ≥ `0.256525`** (GPT-2 baseline = `168 hr` / \$43K). Major Jul 3, 2026 cleanup stripped Hugging Face / `datasets` / UI bloat and unified optimizer code.

| # | Hours | `val_bpb` | CORE | Description | Date | Commit |
|---|-------|-----------|------|-------------|------|--------|
| 1 | `3.04` | `0.74833` | `0.2585` | `d24` baseline, slightly overtrained | Jan 29, 2026 | `348fbb3` |
| 2 | `2.91` | `0.74504` | `0.2578` | `d26` slightly undertrained **+fp8** | Feb 2, 2026 | `a67eba3` |
| 3 | `2.76` | `0.74645` | `0.2602` | bump total batch size to 1M tokens | Feb 5, 2026 | `2c062aa` |
| 4 | `2.02` | `0.71854` | `0.2571` | switch dataset to **NVIDIA ClimbMix** | Mar 4, 2026 | `324e69c` |
| 5 | `1.80` | `0.71808` | `0.2690` | **autoresearch round 1** | Mar 9, 2026 | `6ed7d1d` |
| 6 | **`1.65`** | `0.71800` | `0.2626` | **autoresearch round 2** | Mar 14, 2026 | `a825e63` |
- **EleutherAI open-science foundation (`GPT-NeoX-20B` `arXiv:2204.06745`, `Pythia` `arXiv:2304.01373`):** Released reproducible tokenizers, training logs, and checkpoint trajectories (**70M–12B**, identical data ordering across scales), supplying both the community baseline infrastructure and the mechanistic-interpretability substrate that modern speedrun tricks build upon.

## Niche & Signature Pre-Training Techniques

1. **Matrix-Orthogonalized Optimizers (`Muon` → `Polar Express` + `NorMuon`):**
   - **`Muon`:** Applies Newton-Schulz orthogonalization to 2D linear-layer momentum matrices, decoupling directional updates from singular-value imbalance.
   - **`Polar Express`:** Replaces heuristic Newton-Schulz coefficients with optimal polynomial matrix-sign orthogonalization coefficients, improving convergence speed per step.
   - **`NorMuon`:** Adds per-neuron adaptive second-moment normalization on top of Muon updates.

2. **Micro-Architectural & Embedding Alchemy (`modded-nanogpt`):**
   - **Value Embeddings (`value-residual-learning`):** Learned auxiliary token embeddings injected directly into attention `V` projections across layers to strengthen token-identity transport.
   - **SmearGate (`smear-gate-embedding-mixing`):** Lightweight 1-token lookback gate mixing the previous token's embedding into the current input stream, accelerating bigram/induction formation.
   - **Bigram / Trigram Hash Embedding (`bigram-hash-sign-trick`):** Hashed local n-gram lookup table supplying cheap positional/lexical capacity without blowing up attention FLOPs. While early bigram hashes were small, the current speedrun implementation scales this to an **`84.6M`-row, `65B`-parameter** hashed bigram+trigram embedding table (with sign trick, sharded across GPUs) — a major transferability caveat outside the speedrun regime.
   - **U-Net Skip Connections & Residual Backout (`residual-skip-connections-and-unet-skips`, `residual-backout-subtraction`):** Cross-depth encoder-decoder skips paired with zero-initialized output projections and backout subtraction to preserve early-layer signal and stabilize deep optimization.
   - **Exclusive Self-Attention (`exclusive-self-attention-xsa`) & Partial Key Offset (`partial-key-offset-1layer-induction`):** Speedrun-discovered attention tweaks enhancing single-layer induction circuits and reducing redundant self-copying.

3. **Kernel, Precision & Attention-Window Tricks:**
   - **FP8 `lm_head` + Logit Soft-Capping:** Quantizes the massive vocab-projection head to FP8 with asymmetric rescaling and `tanh` soft-capping to keep final logits well-behaved without sacrificing throughput.
   - **FlexAttention Long-Short Sliding-Window Warmup + Dynamic YaRN:** Starts early training with short local attention windows (cutting quadratic FLOPs drastically) and progressively widens windows alongside dynamic YaRN RoPE scaling.
   - **Aggressive WSD / Trapezoidal Schedules:** Short, steep cooldown phases maximizing validation-loss drop within tiny wall-clock budgets.

4. **EleutherAI Parallel Blocks & Reproducible Checkpoints:**
   - **GPT-NeoX-20B** popularized parallel attention + MLP blocks and the GPT-NeoX tokenizer (still reused across open ecosystems like MPT and early Pythia benchmarks), while **Pythia** proved that publishing fixed-order intermediate checkpoints enables rigorous science on memorization, grokking, and scaling laws.

## Operational Reliability & Cluster Lessons

- **Single-node speedrun transferability caveat:** Tricks that cut GPT-2 124M time-to-`3.28` on `8× H100` from 45 min to `39.9 s` (merged #92, `PR #360`; `26.968 s` in open `PR #433`) operate in the **`tiny-speedrun` (`<500M`)** regime where data reuse, embedding overhead (notably the sharded `84.6M`-row / `65B`-param hashed n-gram table), and optimizer-step latency behave differently from **10B–1T+ frontier runs**. Frontier labs routinely test `Muon` / `NorMuon` / `Value Embeds` independently at mid-scale (`1B–16B`) before adopting them (compare Kimi K2 / Qwen / DeepSeek ablations).
- **Determinism & fair-leaderboard discipline:** `modded-nanogpt` requires exact wall-clock timing scripts, public PR diffs, and strict validation-loss gates (`≤3.28` over fixed FineWeb validation shards) — creating arguably the cleanest public `T1_replicated_ablation` log in pre-training research, though multi-node fault-tolerance/SDC concerns are out of scope on a single SXM5 node.
- **Beyond val-loss Goodharting:** Karpathy's `nanochat` explicitly transitions speedrun scoring toward **DCLM CORE** (downstream task bundle) to guard against architectures that over-optimize FineWeb cross-entropy without improving reasoning or instruction-following transfer.

## Disclosure Boundaries

- **Primary verified disclosures (`T1`–`T2`):**
  - `modded-nanogpt` standardized `8× H100 SXM5` rules, FineWeb `3.28` target, full PR history of Muon, Polar Express, NorMuon, Value Embeddings, SmearGate, Bigram Hash, U-Net skips, Backout, FlexAttention window warmup, and FP8 `lm_head` at `github.com/KellerJordan/modded-nanogpt`.
  - `nanochat` end-to-end `8× H100` DCLM CORE speedrun at `github.com/karpathy/nanochat`.
  - `GPT-NeoX-20B` (`arXiv:2204.06745`) and `Pythia` (`arXiv:2304.01373`).
- **Secondary / community progression note (`T4`):**
  - Record progression from 45 min (2,700 s) → ~3 min (Jan 2025) → **`0.665 min (39.9 s)`** in merged Track 1 Record #92 (`PR #360`, run `08/30/26`, merged `2026-09-28`); open/unmerged Track 1 PRs (`#407` `29.902 s`, `#416` `29.463 s`, `#422` `27.837 s`, `#430` `27.604 s`, `#433` **`26.968 s`**), Track 2 (`#427` `17.13 min`), and Track 3 (`#429` `2,275 steps`) remain **unmerged** as of Dec 20, 2026. Always inspect the latest commit log in `KellerJordan/modded-nanogpt` and `karpathy/nanochat` for current record times and PR attributions.
- **Out-of-scope / unverified at frontier scale:**
  - Multi-node fault tolerance, SDC rates, and direct transferability of every stacked `modded-nanogpt` micro-trick to `>70B` / `>10T`-token frontier runs.
