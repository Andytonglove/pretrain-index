---
id: cohere
name: Cohere (Command & Aya)
region: North America (Canada) / Global
openness: hybrid
primary_accelerators:
  - Google Cloud TPU v4
  - Google Cloud TPU v5p
  - NVIDIA A100
  - NVIDIA H100
interconnects:
  - Google Cloud ICI (TPU Pods)
  - NVLink
flagship_models:
  - Aya 101 (2024)
  - Command R / R+ (2024)
  - Aya 23 (2024)
  - Aya Expanse 8B/32B (2024)
  - Command A 111B (2025)
summary: Enterprise- and multilingual-first lab combining Google Cloud TPU v4/v5p training (FAX/JAX for Aya 23 / Command R lineage) with NVIDIA A100/H100 inference co-design, highlighted by Command A (111B, 64L, 256K ctx, 3:1 SWA-RoPE + Global NoPE, parallel blocks) engineered to serve on just 2x A100/H100 GPUs.
hardware_fleet:
  - cluster_or_fleet: Google Cloud TPU Pods (TPU v4 documented for Aya 23 / Command R base; TPU v5p reported across Cohere fleet)
    accelerators: Google Cloud TPU v4 / v5p
    scale: Undisclosed pod sizes
    interconnect: Google Cloud ICI (TPU Pod mesh/torus)
    frameworks:
      - FAX (Cohere JAX-based distributed framework)
    models:
      - Command R / R+
      - Aya 23
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: NVIDIA GPU Fleet (Training & Enterprise 2-GPU Target)
    accelerators: NVIDIA A100 / H100
    scale: Undisclosed training cluster size; 2x A100/H100 serving target for Command A
    interconnect: NVLink (exact training cluster fabric undisclosed)
    frameworks:
      - Undisclosed (Command A training stack not publicly detailed)
    models:
      - Command A (111B, 256K ctx)
    evidence_tier: T3_production_adopted
signature_techniques:
  - sliding-window-and-hybrid-local-global-attention
  - nope-and-hybrid-irope
  - parallel-transformer-blocks
  - grouped-query-attention
  - swiglu-and-gated-ffns
  - rope-and-context-extension
recipes: []
sources:
  - title: "Command A: An Enterprise-Ready Large Language Model"
    url: https://arxiv.org/abs/2504.00698
    kind: paper
  - title: "Aya Model: An Instruction Finetuned Open-Access Multilingual Language Model (Aya 101)"
    url: https://arxiv.org/abs/2402.07827
    kind: paper
  - title: "Aya 23: Open Weight Releases to Further Multilingual Progress"
    url: https://arxiv.org/abs/2405.15032
    kind: paper
  - title: "Aya Expanse: Combining Research Breakthroughs for a New Multilingual Frontier"
    url: https://arxiv.org/abs/2412.04261
    kind: paper
---

## Hardware Fleet & Interconnect Topology

Cohere pairs a **multi-accelerator training heritage (Google Cloud TPUs + NVIDIA GPUs)** with unusually strict **deployment-hardware co-design**:

- **Google Cloud TPU Pods (`TPU v4`, `FAX`/`JAX`):** Documented explicitly for `Aya 23` base models derived from the `Command R / R+` lineage, trained on **Google Cloud TPU v4 Pods** via **FAX**, Cohere's internal JAX-based distributed framework over Google Cloud ICI. While `TPU v5p` usage is widely associated with Cohere's cloud fleet, `arXiv:2504.00698` does **not** disclose exact TPU v4 vs. v5p vs. GPU counts for `Command A`.
- **NVIDIA A100 / H100 Fleet & Enterprise `2`-GPU Co-Design:** Every architectural ratio in **`Command A` (`111B` parameters, `64` layers, `256K` context, `23` languages)** was explicitly co-designed to fit and serve efficiently on **just `2× A100/H100` GPUs**, delivering **~150% higher throughput** than `Command R+` (up to `156 tok/s` cited in official announcements).
- **Storage & Network Topology:** Exact pod counts, training cluster sizes, checkpoint fabrics, and cross-host interconnect specs for `Command A` and `Command R+` remain **undisclosed**.

## Niche & Signature Pre-Training Techniques

1. **`3:1` Interleaved Hybrid Attention (SWA-RoPE + Global NoPE, `Command A`):**
   - Alternates **`3` local Sliding Window Attention (SWA) layers with RoPE** (e.g., `4,096`-token window) followed by **`1` global full-attention layer with No Positional Embeddings (NoPE)** across `64` layers (`arXiv:2504.00698`).
   - Slashes KV-cache footprint at `256K` context length — directly unlocking **2-GPU enterprise serving** for a `111B`-parameter model — while preserving long-range retrieval without RoPE position-bias degradation (an independent parallel to Meta Llama 4 `iRoPE` and Hugging Face SmolLM3).
2. **Parallel Transformer Blocks + GQA + SwiGLU (Counter-Trend Production Adopter):**
   - While most 2024–2026 frontier dense labs reverted from PaLM-style parallel blocks back to sequential attention→MLP blocks, Cohere **retained parallel transformer blocks** alongside **GQA** and **SwiGLU** in `Command A` to fuse projections and maximize training/serving throughput on `2×` GPUs.
3. **Multilingual-First Lineage (`Aya 101` → `Aya 23` → `Aya Expanse`):**
   - **`Aya 101` (`arXiv:2402.07827`):** `mT5` encoder-decoder spanning `101` languages.
   - **`Aya 23` (`arXiv:2405.15032`):** Decoder-only `Command R` base trained via `FAX` on TPU v4 Pods targeting `23` languages.
   - **`Aya Expanse` (`8B`/`32B`, `arXiv:2412.04261`):** Combines **multilingual data arbitrage**, preference optimization, and model merging across languages.
4. **Decentralized Post-Training Note:**
   - `Command A` pairs its pre-trained base with decentralized post-training using **Self-Improving Robust Preference Optimization (SRPO)** and model merging (post-training alignment, distinct from core pre-training losses).

## Operational Reliability & Cluster Lessons

- **Serving Footprint as a First-Class Architecture Constraint:** Rather than scaling KV caches and layer counts purely to win dense FLOP-efficiency curves, Cohere constrained `Command A` (`111B`, `256K` ctx) around a hard **`2× A100/H100`** enterprise deployment envelope — directly driving the adoption of `3:1` SWA-RoPE / Global NoPE, GQA, and parallel blocks.
- **Undisclosed Training Operations:** Cohere has **not** publicly disclosed TPU/GPU failure rates, preemptibility/checkpoint cadence, silent-data-corruption (SDC) mitigations, MFU/goodput figures, or data-pipeline scale metrics for `Command R/R+` or `Command A`.

## Disclosure Boundaries

- **Primary Verified Disclosures (`T3`):** `Command A` architectural specs (`111B`, `64` layers, `256K` ctx, `23` languages, `3:1` SWA-RoPE + Global NoPE, parallel block + GQA + SwiGLU, `2× A100/H100` serving target, `arXiv:2504.00698`), `Aya 101` (`arXiv:2402.07827`), `Aya 23` TPU v4 / `FAX` heritage (`arXiv:2405.15032`), and `Aya Expanse` `8B`/`32B` (`arXiv:2412.04261`).
- **Undisclosed:** Exact `Command A` pre-training token budget, batch size, optimizer/LR schedule, training cluster size, exact TPU v4 vs. TPU v5p vs. H100 split, internal data mixture, and operational fault/goodput telemetry.
