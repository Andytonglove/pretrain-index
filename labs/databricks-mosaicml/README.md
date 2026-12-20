---
id: databricks-mosaicml
name: Databricks / MosaicML
region: United States
openness: open-weights
primary_accelerators:
  - NVIDIA H100
interconnects:
  - InfiniBand (3.2 Tbps per node on DBRX cluster)
flagship_models:
  - DBRX (132B total / 36B active MoE, 2024)
  - MPT-30B (2023)
  - MPT-7B / StoryWriter-65K (2023)
summary: Built the widely adopted Composer and StreamingDataset training stack, pioneered permissive ALiBi + QK-Norm open models (MPT), and trained DBRX (132B/36B, 16e/top-4 dropless MegaBlocks MoE, 12T curriculum) on 3,072 H100 GPUs with 3.2 Tbps InfiniBand.
hardware_fleet:
  - cluster_or_fleet: Databricks / Mosaic AI DBRX Cluster
    accelerators: NVIDIA H100 80GB
    scale: 3,072 GPUs
    interconnect: 3.2 Tbps InfiniBand (per 8-GPU node)
    frameworks:
      - Composer
      - StreamingDataset (MDS)
      - MegaBlocks
      - FlashAttention
    models:
      - DBRX (132B total / 36B active)
    evidence_tier: T3_production_adopted
signature_techniques:
  - dropless-moe-megablocks
  - fine-grained-and-shared-experts-moe
  - alibi-linear-position-biases
  - qk-norm
  - stateful-dataloader-resumption-bugs
  - flash-attention-training-backward
recipes: []
sources:
  - title: "Introducing DBRX: A New State-of-the-Art Open LLM"
    url: https://www.databricks.com/blog/introducing-dbrx-new-state-art-open-llm
    kind: blog
  - title: "MegaBlocks: Efficient Sparse Training with Mixture-of-Experts"
    url: https://arxiv.org/abs/2211.15841
    kind: paper
  - title: "MegaBlocks GitHub Repository"
    url: https://github.com/stanford-futuredata/megablocks
    kind: repository
  - title: "MosaicML StreamingDataset Repository"
    url: https://github.com/mosaicml/streaming
    kind: repository
  - title: "MosaicML Composer Repository"
    url: https://github.com/mosaicml/composer
    kind: repository
  - title: "MosaicML LLM Foundry Repository"
    url: https://github.com/mosaicml/llm-foundry
    kind: repository
  - title: "TAO: Using test-time compute to train efficient LLMs without labeled data"
    url: https://www.databricks.com/blog/tao-using-test-time-compute-train-efficient-llms-without-labeled-data
    kind: blog
  - title: "KARL: Knowledge Agents via Reinforcement Learning"
    url: https://arxiv.org/abs/2603.05218
    kind: paper
---

## Hardware Fleet & Interconnect Topology

Databricks / MosaicML is known for transparent systems engineering aimed at reproducible, elastic multi-node pre-training on standard NVIDIA clusters:

- **DBRX Cluster (`databricks.com/blog/introducing-dbrx`):** **3,072 NVIDIA H100 GPUs** connected via **3.2 Tbps InfiniBand** per node (8× 400G NDR links).
- **Software stack:**
  - **Composer:** PyTorch training library integrating fused kernels, algorithmic speedups, and FSDP orchestration.
  - **StreamingDataset (`github.com/mosaicml/streaming`):** Streams **Mosaic Data Shards (MDS)** directly from cloud object storage (S3 / R2 / GCS) without requiring full local dataset replication on Lustre/NVMe scratch tiers.
  - **MegaBlocks (`github.com/stanford-futuredata/megablocks`, `arXiv:2211.15841`):** Custom block-sparse GPU kernels for dropless MoE training.
- **Undisclosed details:** Exact storage cluster throughput specs, switch topology/oversubscription ratio, and MPT-7B/30B cluster sizes are not detailed in the scouted primary sources.

## Niche & Signature Pre-Training Techniques

1. **Fine-Grained 16e/Top-4 MoE + Dynamic Curriculum (`DBRX`):**
   - **132B total / 36B active parameters**, routing each token to **4 out of 16 experts** — producing **65× more possible expert combinations** than coarse 8e/top-2 designs (e.g., Mixtral-8x7B / Grok-1).
   - Trained over **12 trillion tokens** using a dynamic **curriculum learning** schedule that shifts domain and quality mixes over the course of training.

2. **Dropless MoE via Block-Sparse Kernels (`MegaBlocks`, `arXiv:2211.15841`):**
   - Traditional capacity-factor MoE implementations either **drop tokens** (hurting gradient quality and long-tail learning) or **pad wasted FLOPs** when experts are imbalanced.
   - **MegaBlocks** reformulates MoE routing as **block-sparse matrix multiplications** executed by custom GPU kernels, eliminating token dropping and capacity-factor tuning overhead while maintaining high hardware efficiency on H100s.

3. **Elastic Deterministic Object-Store Streaming (`StreamingDataset` / MDS):**
   - Solves silent dataloader corruption and non-reproducible resumption across preemptions or cluster resizing.
   - **MDS format** guarantees **elastic determinism** (identical sample ordering even when resuming with a different GPU count / world size) and **instant mid-epoch resumption** directly from S3/R2/GCS.

4. **Early Permissive Open-Weights Architecture Choices (`MPT-7B / 30B`):**
   - Pioneered combining **ALiBi** (linear attention biases extrapolating cleanly to **65K+ context** in `MPT-7B-StoryWriter`), **QK LayerNorm** (preventing attention logit spikes at BF16 scale), FlashAttention, and EleutherAI's GPT-NeoX-20B tokenizer in commercially permissive Apache 2.0 base models.

## Operational Reliability & Cluster Lessons

- **Preemption & world-size changes without corrupting data order:** StreamingDataset's deterministic shard indexing was specifically engineered to prevent duplicate/skipped tokens during long runs when failed nodes force restarts on smaller or larger allocations.
- **No token-dropping silent regressions:** Replacing fixed-capacity MoE routing with MegaBlocks removes a fragile hyperparameter (`capacity_factor`) whose mis-tuning silently discards critical code, math, or rare-language tokens.
- **High-bandwidth IB requirement for 16e/top-4 routing:** DBRX provisioned full **3.2 Tbps InfiniBand** per node across 3,072 H100s to keep fine-grained MoE all-to-all dispatch from stalling training throughput.

## Disclosure Boundaries

- **Primary verified disclosures (`T3`):**
  - DBRX scale (`3,072` H100 GPUs, `3.2 Tbps` IB, `132B` total / `36B` active, `16` experts / top-`4`, `12T` tokens, curriculum learning, MegaBlocks) from `databricks.com/blog/introducing-dbrx`.
  - MegaBlocks block-sparse dropless MoE design from `arXiv:2211.15841` and `github.com/stanford-futuredata/megablocks`.
  - StreamingDataset / MDS elastic determinism from `github.com/mosaicml/streaming`.
- **2026 Research & Maintenance Status (as of Dec 20, 2026):**
  - **No `DBRX 2` pre-training technical report** surfaced through Dec 20, 2026. Public Databricks AI Research shifted toward post-training and RL agent optimization — notably **TAO** (*Test-time Adaptive Optimization*, test-time compute + RL on unlabeled enterprise data) and **KARL** (*Knowledge Agents via Reinforcement Learning*, `arXiv:2603.05218`, March 2026: `KARLBench` + agentic synthesis + large-batch off-policy RL for enterprise grounded search/RAG).
  - **Open-source maintenance:** `mosaicml/composer` last pushed `2026-04-29`; `mosaicml/llm-foundry` last pushed `2026-03-25`.
  - **Excluded false positives:** Unrelated 2026 data-constrained scaling papers by external academic groups and Apple are **not** Databricks/MosaicML research and are intentionally excluded.
- **Undisclosed details:**
  - Exact DBRX wall-clock training duration, MFU, loss curves, GPU failure/MTBF rates, checkpoint cadence, and exact token-mix percentages across each curriculum stage (Databricks discloses total `12T` tokens and qualitative curriculum shifts, not the exact dataset manifest).
