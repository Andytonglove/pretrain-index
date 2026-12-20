---
id: mistral
name: Mistral AI
region: Europe (France)
openness: hybrid
primary_accelerators:
  - NVIDIA H100
  - NVIDIA H200
  - NVIDIA Grace Blackwell
interconnects:
  - NVLink
  - InfiniBand
flagship_models:
  - Mistral 7B (2023)
  - Mixtral 8x7B / 8x22B (2024)
  - Mistral NeMo 12B (2024)
  - Pixtral 12B (2024)
  - Magistral Small / Medium (2025)
  - Mistral Large 3 675B/41B (2025)
  - Ministral 3 3B/8B/14B (2025-2026)
  - Devstral 2 24B/123B (2025)
summary: European frontier lab shifting from multi-cloud H100/H200 clusters (CoreWeave, Azure, Oracle, Scaleway) to sovereign Mistral Compute (18K Grace Blackwell VivaTech platform announcement; ~13.8K GB300 at Eclairion, France), known for SWA+rolling KV, dropless Mixtral MoE, Pixtral RoPE-2D, Tekken 131K, Cascade Distillation, and the 3,000-H200 Mistral Large 3 MoE+MLA pivot.
hardware_fleet:
  - cluster_or_fleet: Multi-Cloud Training Fleet (CoreWeave, Microsoft Azure, Oracle, Scaleway)
    accelerators: NVIDIA A100 / H100 / H200
    scale: Undisclosed per-run counts (except Mistral Large 3 below)
    interconnect: NVLink intra-node + InfiniBand / cloud RDMA inter-node
    frameworks:
      - Custom PyTorch / FP8 stack
      - NVIDIA Megatron-LM / NeMo (Mistral NeMo 12B)
      - MegaBlocks / grouped-GEMM dropless MoE
      - mistral-common
    models:
      - Mistral 7B
      - Mixtral 8x7B / 8x22B
      - Codestral 22B
      - Mistral NeMo 12B
      - Mistral Large 2
      - Pixtral 12B
      - Mistral Small 3 / 3.1
      - Magistral Small / Medium
      - Ministral 3 3B/8B/14B
      - Devstral / Devstral 2
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Mistral Large 3 Training Slice
    accelerators: NVIDIA H200
    scale: 3,000 GPUs
    interconnect: NVLink + InfiniBand (exact topology undisclosed)
    frameworks:
      - Custom PyTorch FP8/NVFP4 MoE stack
      - llm-compressor (NVFP4 release)
    models:
      - Mistral Large 3 (675B total / 41B active)
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Mistral Compute (Sovereign EU AI Cloud, France; incl. Eclairion, Bruyeres-le-Chatel / Essonne)
    accelerators: NVIDIA Grace Blackwell (incl. ~13,800 GB300 GPUs at Eclairion)
    scale: 18,000 Grace Blackwell chips (VivaTech June 2025 platform announcement); ~13,800 GB300 GPUs financed for Eclairion facility
    interconnect: Blackwell NVLink + InfiniBand
    frameworks:
      - Sovereign EU bare-metal / PaaS stack
    models:
      - Next-generation sovereign training and inference workloads
    evidence_tier: T4_practitioner_lore
signature_techniques:
  - sliding-window-and-hybrid-local-global-attention
  - cascade-distillation-multi-hop-pruning
  - dropless-moe-megablocks
  - fine-grained-and-shared-experts-moe
  - multi-head-latent-attention
  - vit-and-navit-native-resolution
  - bpe-and-vocab-scaling
  - fp8-delayed-vs-current-scaling-recipes
  - nvfp4-fp4-pretraining
  - minitron-structured-pruning-distillation
  - grouped-query-attention
  - fill-in-the-middle-fim
  - repository-level-code-packing-toposort
  - rope-and-context-extension
recipes: []
sources:
  - title: Mistral 7B
    url: https://arxiv.org/abs/2310.06825
    kind: paper
  - title: Mixtral of Experts (Mixtral 8x7B)
    url: https://arxiv.org/abs/2401.04088
    kind: paper
  - title: "MegaBlocks: Efficient Sparse Training with Mixture-of-Experts"
    url: https://arxiv.org/abs/2211.15841
    kind: paper
  - title: Pixtral 12B
    url: https://arxiv.org/abs/2410.07073
    kind: paper
  - title: Magistral
    url: https://arxiv.org/abs/2506.10910
    kind: paper
  - title: "Ministral 3 (Cascade Distillation)"
    url: https://arxiv.org/abs/2601.08584
    kind: paper
  - title: "mistralai/mistral-common (Tekkenizer & multimodal packing)"
    url: https://github.com/mistralai/mistral-common
    kind: repository
  - title: "Compact Language Models via Pruning and Knowledge Distillation (Minitron)"
    url: https://arxiv.org/abs/2407.14679
    kind: paper
  - title: "LLM Pruning and Distillation in Practice: The Minitron Approach"
    url: https://arxiv.org/abs/2408.11796
    kind: paper
---

## Hardware Fleet & Interconnect Topology

Mistral AI exemplifies a capital-efficient multi-cloud training strategy pivoting toward sovereign European supercomputing:

- **Multi-Cloud Training Fleet (2023–2025):** Early open-weight and commercial models (`Mistral 7B`, `Mixtral 8×7B/8×22B`, `Codestral 22B`, `Mistral Large 2`, `Pixtral 12B`, `Mistral Small 3/3.1`, `Magistral`, `Ministral 3`, `Devstral 2`) trained across multi-cloud GPU partners including **CoreWeave**, **Microsoft Azure**, **Oracle**, and **Scaleway** (sovereign French pods). Per-run GPU counts, node topologies, and storage fabrics for most early models remain undisclosed.
- **Mistral Large 3 Training Cluster (Dec 2025):** Mistral AI disclosed training its flagship `675B` total / `41B` active sparse MoE multimodal model (`~673B` LLM + `~2.5B` vision encoder, `256K` context) from scratch on **3,000 NVIDIA H200 GPUs**, shipping native **FP8** and **NVFP4** (`llm-compressor`) checkpoints under Apache 2.0.
- **Mistral Compute (Sovereign Buildout, 2025–2026):** At **VivaTech June 2025**, Mistral and NVIDIA announced **18,000 NVIDIA Grace Blackwell** chips under the broader **Mistral Compute** sovereign EU AI cloud platform (alongside ecosystem alignment with Scaleway, CoreWeave, and Azure). Separately, the **\$830M debt-financed Eclairion data center cluster at Bruyères-le-Châtel (Essonne), France** is specifically reported at **`~13,800` NVIDIA GB300 GPUs**.
- **Training Stack:** Combines a custom PyTorch/FP8 stack, **NVIDIA Megatron-LM / NeMo** (co-developed `Mistral NeMo 12B` with NVIDIA), **MegaBlocks / grouped-GEMM** dropless MoE kernels, and the open **`mistral-common`** repository housing the Tekken tokenizer and multimodal packing rules.

## Niche & Signature Pre-Training Techniques

1. **Sliding Window Attention (SWA) + Rolling Buffer KV Cache + Chunked Pre-Fill (`Mistral 7B`):**
   - Each of the `32` layers attends to a local window `W = 4,096` (theoretical receptive field `~131K` tokens across stacked layers).
   - Stores KV states modulo `W` (`i mod W`), bounding cache memory to constant `W` (up to **8× smaller KV cache** at `32K` sequence length), paired with `W`-sized chunked pre-fill to prevent quadratic memory spikes.
2. **Dropless Coarse-to-Granular MoE Evolution (`Mixtral` → `Mistral Large 3`):**
   - **Mixtral 8×7B (`~47B/13B`) & 8×22B (`141B/39B`):** Popularized dropless top-2 sparse MoE via `MegaBlocks`-style block-sparse / grouped GEMM kernels (zero capacity-factor token dropping).
   - **Mistral Large 3 Architectural Pivot (`675B/41B`, Dec 2025):** Pivoted away from both coarse 8-expert Mixtral FFNs and dense `123B` Mistral Large 2 to a **DeepSeek-V3-style fine-grained MoE** (`128` routed experts, **top-4 active + `1` shared expert**, `first_k_dense_replace=3` per `params.json`) paired with **Multi-head Latent Attention (MLA)** (`kv_lora_rank=512`) and `256K` served context (`max_position_embeddings=294912`) — trained on `3,000 H200` GPUs.
3. **Pixtral-ViT Native Variable-Aspect-Ratio `RoPE-2D` Packing (`Pixtral 12B`):**
   - Trained a **`400M` vision encoder from scratch** (`16×16` patches, up to `1024×1024`+ native resolution with **zero square resizing or tiling distortion**).
   - Replaces fixed learned positional grids with **2D Rotary Position Embeddings (`RoPE-2D`)** across `(x, y)` coordinates, inserts explicit **`[IMAGE BREAK]`** row delimiters and **`[IMAGE END]`** markers into flattened sequences, and applies **block-diagonal attention masks** so packed images never cross-attend.
4. **Tekken (`V3-Tekken`) 131K `tiktoken` Multilingual/Code BPE (`mistral-common`):**
   - Replaced SentencePiece with a `131,072`-token (`2^17`) `tiktoken` BPE trained over `100+` languages.
   - Achieves **~30% better compression** on source code and European/CJK languages and **2×–3× better compression** on Arabic and Korean, while removing SentencePiece's implicit leading-whitespace prefix (preventing subtle tool-calling and chat-template boundary bugs).
5. **Cascade Distillation (`Ministral 3`, `arXiv:2601.08584`):**
   - Distinct from single-hop Minitron pruning (tracked as candidate new technique `cascade-distillation-multi-hop-pruning`, pending indexing): avoids severe **"knowledge shock"** when compressing >3× directly (e.g., `24B → 3B`) by executing an iterative **prune → distill → repeat** step-down ladder starting from `Mistral Small 3.1` (`24B → 14B → 8B → 3B`).
   - Prunes layers with minimal input-change impact plus hidden/FFN widths, recovering each child model in only **`1–3T` tokens** (dramatically cheaper than `11T+` overtraining from scratch) while retaining the native multimodal vision encoder and `256K` (`Base`/`Instruct`) / `128K` (`Reasoning`) contexts under Apache 2.0.
6. **FP8 Co-Design & Shallow-Depth Latency Choices:**
   - **Mistral NeMo 12B:** Co-designed with NVIDIA (`40` layers, `hidden=5,120`, GQA) for native/quantization-aware **FP8 training and inference** with zero reported BF16 accuracy degradation.
   - **Mistral Small 3 (`24B`):** Intentionally favors **fewer sequential transformer layers** to minimize autoregressive per-token latency on single consumer GPUs.
7. **Magistral Pure-RL GRPO Pipeline (Post-Training Boundary Note):**
   - **Magistral Medium** trained via scalable online **GRPO** RL with verifiable rewards (no teacher reasoning traces), relaxing/omitting the reference-model KL penalty in certain configurations to expand exploration without hurting multilingual, function-calling, or multimodal quality (`Magistral Small` `24B` combines Medium cold-start SFT traces + RL). Listed strictly as adjacent post-training RLVR, not a pre-training objective.

## Operational Reliability & Cluster Lessons

- **Efficiency at Moderate Scale:** Training `Mistral Large 3` (`675B/41B` MoE + MLA + `2.5B` vision encoder) from scratch on **`3,000` H200 GPUs** — far fewer Hopper chips than 100K-GPU hyperscaler runs — illustrates the throughput leverage of granular MoE + MLA + FP8/NVFP4 co-design.
- **Sovereign Buildout Economics:** Transitioning from multi-cloud rental bursts (CoreWeave, Azure, Oracle, Scaleway) to dedicated **Mistral Compute** capacity in France (**18,000** Grace Blackwell announced at VivaTech June 2025; **`~13,800`** GB300 GPUs financed for the Eclairion Bruyères-le-Châtel facility) reflects both European regulatory sovereignty and long-horizon H200/Blackwell cluster supply control.
- **Undisclosed Operational Metrics:** Mistral AI has **not** publicly disclosed hardware failure rates, MTBF, silent-data-corruption (SDC) mitigations, checkpointing cadence, or goodput percentages for any of its training runs.

## Disclosure Boundaries

- **Primary Verified Disclosures (`T3`):** `Mistral 7B` SWA/rolling buffer (`arXiv:2310.06825`), `Mixtral 8×7B` dropless MoE (`arXiv:2401.04088`), `Pixtral 12B` `400M` RoPE-2D ViT + `[IMAGE BREAK]`/`[IMAGE END]` (`arXiv:2410.07073`), `Tekken` `131K` compression (`mistralai/mistral-common`), `Magistral` pure-RL GRPO (`arXiv:2506.10910`), and `Ministral 3` Cascade Distillation (`arXiv:2601.08584`).
- **Official Announcements (Titles/Summaries Search-Verified):** `Mistral Large 3` (`675B/41B`, `3,000` H200, FP8/NVFP4, Apache 2.0, Dec 2025), `Mixtral 8×22B` (`141B/39B`, Apr 2024), `Codestral 22B`, `Mistral NeMo 12B` FP8 co-development with NVIDIA, `Mistral Large 2` (`123B`), `Mistral Small 3/3.1` (`24B`), `Devstral 2` (`24B` `Devstral Small 2` `68.0%` official blog / `65.8%` in some downstream mirrors; `123B` `72.2%` SWE-bench Verified), and **Mistral Compute** (`18,000` Grace Blackwell VivaTech June 2025 platform announcement; `~13,800` GB300 GPUs financed for Eclairion at Bruyères-le-Châtel / Essonne — `T4` until cluster benchmarks publish).
- **Undisclosed:** Token budgets for `Mistral 7B`, `Mixtral`, `Mistral Large 2/3`, exact expert-routing/load-balance hyperparameters for `Mistral Large 3`, interconnect switch topologies, and cluster reliability/goodput telemetry.
