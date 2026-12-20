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
  - "modded-nanogpt GPT-2 124M Speedrun (45 min → ~3 min → 39.9 s merged #92; 29.902 s open PR #407)"
  - nanochat (end-to-end ChatGPT DCLM CORE speedrun)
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
---

## Hardware Fleet & Interconnect Topology

Unlike hyperscale multi-thousand-GPU runs, the open speedrun community intentionally **freezes hardware** to isolate pure algorithmic and kernel gains:

- **`modded-nanogpt` (`github.com/KellerJordan/modded-nanogpt`):** Standardized on a single **`8× NVIDIA H100 80GB SXM5`** node communicating solely over intra-node NVLink/NVSwitch. Target metric: reach **FineWeb validation loss `≤3.28`** on a GPT-2-124M-class model as fast as wall-clock possible (ignoring compilation time under standardized rules).
  - **Headline compression:** Baseline `llm.c` hit `3.28` in **45 min (2,700 s)** → **~3 min** (Jan 2025) → **`0.665 min (~39.9 s)`** in the latest merged official Track 1 Record **#92** (`08/30/26`). An **open/unmerged** submission (**`PR #407`**, Amund Tveit; alongside open `PR #406`) reports **`29.902 s`** (`n=12; −0.145 s vs #404 on the same node`) but is not yet merged onto the official leaderboard.
- **`nanochat` (`github.com/karpathy/nanochat`):** Sibling **`8× H100 SXM5`** track covering the **full ChatGPT pipeline** (tokenization → pre-training → mid-training → SFT → evaluation), optimizing wall-clock time to a target **DCLM CORE** score rather than raw next-token cross-entropy alone.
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

- **Single-node speedrun transferability caveat:** Tricks that cut GPT-2 124M time-to-`3.28` on `8× H100` from 45 min to `~39.9 s` (merged #92; `29.902 s` in open `PR #407`) operate in the **`tiny-speedrun` (`<500M`)** regime where data reuse, embedding overhead (notably the sharded `84.6M`-row / `65B`-param hashed n-gram table), and optimizer-step latency behave differently from **10B–1T+ frontier runs**. Frontier labs routinely test `Muon` / `NorMuon` / `Value Embeds` independently at mid-scale (`1B–16B`) before adopting them (compare Kimi K2 / Qwen / DeepSeek ablations).
- **Determinism & fair-leaderboard discipline:** `modded-nanogpt` requires exact wall-clock timing scripts, public PR diffs, and strict validation-loss gates (`≤3.28` over fixed FineWeb validation shards) — creating arguably the cleanest public `T1_replicated_ablation` log in pre-training research, though multi-node fault-tolerance/SDC concerns are out of scope on a single SXM5 node.
- **Beyond val-loss Goodharting:** Karpathy's `nanochat` explicitly transitions speedrun scoring toward **DCLM CORE** (downstream task bundle) to guard against architectures that over-optimize FineWeb cross-entropy without improving reasoning or instruction-following transfer.

## Disclosure Boundaries

- **Primary verified disclosures (`T1`–`T2`):**
  - `modded-nanogpt` standardized `8× H100 SXM5` rules, FineWeb `3.28` target, full PR history of Muon, Polar Express, NorMuon, Value Embeddings, SmearGate, Bigram Hash, U-Net skips, Backout, FlexAttention window warmup, and FP8 `lm_head` at `github.com/KellerJordan/modded-nanogpt`.
  - `nanochat` end-to-end `8× H100` DCLM CORE speedrun at `github.com/karpathy/nanochat`.
  - `GPT-NeoX-20B` (`arXiv:2204.06745`) and `Pythia` (`arXiv:2304.01373`).
- **Secondary / community progression note (`T4`):**
  - Record progression from 45 min (2,700 s) → ~3 min (Jan 2025) → `0.665 min (~39.9 s)` in merged Track 1 Record #92 (`08/30/26`); `29.902 s` (`PR #407`, Amund Tveit; `PR #406` also open) is an **open/unmerged** submission as of Dec 2026. Always inspect the latest commit log in `KellerJordan/modded-nanogpt` for exact current record times and PR attributions.
- **Out-of-scope / unverified at frontier scale:**
  - Multi-node fault tolerance, SDC rates, and direct transferability of every stacked `modded-nanogpt` micro-trick to `>70B` / `>10T`-token frontier runs.
