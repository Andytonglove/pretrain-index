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
  - Mistral Small 4 119B/6B (2026)
  - Mistral Large 4 "Le Chonk" 1T/49-52B (2026)
  - Mistral 5 Flash 422.1B/24.1B & Nano 95.2B/6.7B "NemoChonk" (2026)
  - Leanstral 1.5 119B/6B & Voxtral-Mini-4B-Realtime (2026)
summary: European frontier lab shifting from multi-cloud H100/H200 clusters (CoreWeave, Azure, Oracle, Scaleway) to live European Grace Blackwell training (3,800 GPUs for Mistral Large 4 1T/49-52B under sovereign Mistral Compute), known for SWA+rolling KV, dropless Mixtral MoE, Pixtral RoPE-2D, Tekken 131K, Cascade Distillation, MLA+DSA+KV-sharing, and Nemotron Coalition Latent MoE + MXFP4 + pure NoPE ("NemoChonk").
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
      - Mistral Large 4 (1T total / 49B active, 52B incl. embed+output; 3,800 GPUs confirmed)
      - Next-generation sovereign training and inference workloads
    evidence_tier: T3_production_adopted
signature_techniques:
  - sliding-window-and-hybrid-local-global-attention
  - cascade-distillation-multi-hop-pruning
  - dropless-moe-megablocks
  - fine-grained-and-shared-experts-moe
  - multi-head-latent-attention
  - deepseek-sparse-attention-dsa
  - cross-layer-kv-sharing-yoco-cla
  - nope-and-hybrid-irope
  - latent-moe-projected-experts
  - aux-loss-free-moe-balancing
  - fp8-blockwise-training
  - logit-softcapping
  - scalable-softmax-and-temp-scaling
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
  - title: "Mistral Large 4 OSS Announcement (Le Chonk)"
    url: https://mistral.ai/news/mistral-large-4-oss/
    kind: blog
  - title: "Mistral-Large-4-1T-A52B Model Card & Weights"
    url: https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B
    kind: docs
  - title: "Mistral Large 4 Technical Report (PDF)"
    url: https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B/blob/main/assets/technical_report.pdf
    kind: paper
  - title: "Mistral 5 Preview Announcement (NemoChonk)"
    url: https://mistral.ai/news/mistral-5/
    kind: blog
  - title: "NemoChonk-Flash-422B-A24B-Preview Model Card"
    url: https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview
    kind: docs
  - title: "NemoChonk-Nano-95B-A7B-Preview Model Card"
    url: https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview
    kind: docs
  - title: "Mistral Small 4 Announcement"
    url: https://mistral.ai/news/mistral-small-4/
    kind: blog
  - title: "Mistral-Small-4-119B-2603 Model Card"
    url: https://huggingface.co/mistralai/Mistral-Small-4-119B-2603
    kind: docs
  - title: "Leanstral-1.5-119B-A6B Model Card"
    url: https://huggingface.co/mistralai/Leanstral-1.5-119B-A6B
    kind: docs
  - title: "Voxtral-Mini-4B-Realtime-2602 Model Card"
    url: https://huggingface.co/mistralai/Voxtral-Mini-4B-Realtime-2602
    kind: docs
---

## Hardware Fleet & Interconnect Topology

Mistral AI exemplifies a capital-efficient multi-cloud training strategy pivoting toward sovereign European supercomputing:

- **Multi-Cloud Training Fleet (2023–2025):** Early open-weight and commercial models (`Mistral 7B`, `Mixtral 8×7B/8×22B`, `Codestral 22B`, `Mistral Large 2`, `Pixtral 12B`, `Mistral Small 3/3.1`, `Magistral`, `Ministral 3`, `Devstral 2`) trained across multi-cloud GPU partners including **CoreWeave**, **Microsoft Azure**, **Oracle**, and **Scaleway** (sovereign French pods). Per-run GPU counts, node topologies, and storage fabrics for most early models remain undisclosed.
- **Mistral Large 3 Training Cluster (Dec 2025):** Mistral AI disclosed training its flagship `675B` total / `41B` active sparse MoE multimodal model (`~673B` LLM + `~2.5B` vision encoder, `256K` context) from scratch on **3,000 NVIDIA H200 GPUs**, shipping native **FP8** and **NVFP4** (`llm-compressor`) checkpoints under Apache 2.0.
- **Mistral Compute (Sovereign Buildout, 2025–2026):** At **VivaTech June 2025**, Mistral and NVIDIA announced **18,000 NVIDIA Grace Blackwell** chips under the broader **Mistral Compute** sovereign EU AI cloud platform (alongside ecosystem alignment with Scaleway, CoreWeave, and Azure). Separately, the **\$830M debt-financed Eclairion data center cluster at Bruyères-le-Châtel (Essonne), France** is specifically reported at **`~13,800` NVIDIA GB300 GPUs**. **Mistral Large 4 ("Le Chonk", Oct 29, 2026)** marks confirmed live production training from scratch on **3,800 NVIDIA Grace Blackwell GPUs** inside Mistral's European datacenters (exact site attribution — Eclairion vs. another EU facility — remains undisclosed).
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
8. **Mistral Large 4 ("Le Chonk", Oct 29, 2026 — `1T` Total / `49B` Active, `52B` incl. Embed+Output):**
   - Natively multimodal MoE trained from scratch on **3,800 NVIDIA Grace Blackwell GPUs** across `160+` languages with **`1M` context** (`max_position_embeddings=1048576`) and an embedded **DSpark** speculative decoding draft head (`mistralai/Mistral-Large-4-1T-A52B` and `-NVFP4`).
   - **Backbone & MoE (`params.json` / `config.json`):** `72` layers, `dim=6144`, `hidden_dim=24576`, `64` Q / `64` KV heads, `head_dim=128`, `vocab_size=204800`; **`128` routed experts**, **`top-4` active + `1` shared expert**, `first_k_dense_replace=1`, `moe_intermediate_size=6144`.
   - **Attention & KV-Sharing Stack:** Combines **MLA** (`kv_lora_rank=512`, `qk_rope_head_dim=64`, `qk_nope_head_dim=64`, `v_head_dim=128`), **3:1 hybrid RoPE/NoPE** (`nope: "rope,rope,rope,nope"`), **DeepSeek Sparse Attention (DSA)** (`topk=2048`, `32` heads, `head_dim=128`, `fp8_indexer=true`, `fp8_kv_cache=true`), **`ssmax_scaling: true`**, **`lerope: true`**, and **`softmax_tanh_gating: 30.0`** (`final_logit_softcapping: 30.0`). Every 4th layer starting at layer `39` (`39, 43, 47, 51, 55, 59, 63, 67, 71`) **shares KV directly from layer `35`**.
   - **Quantization & Vision Encoder:** Block `128×128` **`fp8_e4m3`** with **`use_ue8m0_for_qscales: true`** and dynamic activation scaling (plus separate `-NVFP4` checkpoint). Pairs with a `30L` `patch_merge` vision encoder (`hidden_size=2048`, `intermediate_size=6144`, `16` heads, `patch_size=14`, `max_image_size=1540`, `spatial_merge_size=2`).
9. **Mistral 5 Preview ("NemoChonk" Family, Dec 17, 2026 — Nemotron Coalition w/ NVIDIA):**
   - Jointly pre-trained with NVIDIA under the Nemotron Coalition (`mistral.ai/news/mistral-5/`), introducing **Latent MoE**, **pure NoPE**, **MQA**, **DSA**, **MXFP4 experts**, and **aux-loss-free sigmoid bias** at `1M` context (`vocab_size=262144`) with tunable reasoning effort (`low`/`high`/`max`):
     - **Mistral 5 Flash (`mistralai/NemoChonk-Flash-422B-A24B-Preview`):** **`422.1B` total / `24.1B` active**, `92L`, `dim=5632`, `hidden_dim=22528`, `head_dim=256`, **`32Q / 1KV` (MQA)**, pure NoPE (`nope: "nope"`), DSA (`topk=2048`, `8` heads, `head_dim=128`, `rope_head_dim=0`, `fp8_indexer=true`, `fp8_kv_cache=true`). **Latent MoE:** `512` routed experts, `top-10` active + `1` shared, `first_k_dense_replace=0`, `expert_hidden_dim=7168`, **`expert_latent_dim=1536`**, `expert_latent_rms_norm=true`, `shortcut_moe_pos1=true`, **`experts_fake_quant="mxfp4"`**, `NORMALIZED_SIGMOID` routing, `use_load_balancing_bias=true`, **`router_bias_space="logit"`**, `routed_scale=3.16`.
     - **Mistral 5 Nano (`mistralai/NemoChonk-Nano-95B-A7B-Preview`):** **`95.2B` total / `6.7B` active** (fits single H100/H200), `72L`, `dim=3072`, `hidden_dim=12288`, `head_dim=256`, `16Q / 1KV` (MQA), pure NoPE, DSA (`topk=2048`, `4` heads, `fp8_indexer=true`, `fp8_kv_cache=true`). **Latent MoE:** `512` routed / `top-10` / `1` shared, `expert_hidden_dim=4096`, **`expert_latent_dim=768`**, `expert_latent_rms_norm=true`, `experts_fake_quant="mxfp4"`, `NORMALIZED_SIGMOID`, `use_load_balancing_bias=true`, **`router_bias_space="score"`**, `routed_scale=3.16`, block-`1×32` `fp8_e4m3` with `use_ue8m0_for_qscales=true`.
10. **Other Verified 2026 Releases (Small 4, Leanstral, Voxtral, Embed):**
    - **Mistral Small 4 (`mistralai/Mistral-Small-4-119B-2603`, Mar 16, 2026, Apache 2.0):** Unifies Magistral, Devstral, and Instruct (`model_type: "mistral4"`, **`119B` total / `~6B` active**, `36L`, `hidden_size=4096`, `intermediate_size=12288`, `moe_intermediate_size=2048`, `32Q/32KV`, `128` routed / `top-4` + `1` shared, `vocab_size=131072`, `kv_lora_rank=256`, `q_lora_rank=1024`, `max_position_embeddings=1048576`, `256K` default serving ctx).
    - **Specialized Models:** `mistralai/Leanstral-2603` & `Leanstral-1.5-119B-A6B` (formal proof/Lean), `mistralai/Voxtral-Mini-4B-Realtime-2602` (realtime speech; Arabic variant Dec 2026), and `mistralai/Mistral-Multimodal-Embed-1B`.

## Operational Reliability & Cluster Lessons

- **Efficiency at Moderate Scale:** Training `Mistral Large 3` (`675B/41B` MoE + MLA + `2.5B` vision encoder) from scratch on **`3,000` H200 GPUs** — far fewer Hopper chips than 100K-GPU hyperscaler runs — illustrates the throughput leverage of granular MoE + MLA + FP8/NVFP4 co-design.
- **Sovereign Buildout Economics:** Transitioning from multi-cloud rental bursts (CoreWeave, Azure, Oracle, Scaleway) to dedicated **Mistral Compute** capacity in France (**18,000** Grace Blackwell announced at VivaTech June 2025; **`~13,800`** GB300 GPUs financed for the Eclairion Bruyères-le-Châtel facility) reflects both European regulatory sovereignty and long-horizon H200/Blackwell cluster supply control.
- **Undisclosed Operational Metrics:** Mistral AI has **not** publicly disclosed hardware failure rates, MTBF, silent-data-corruption (SDC) mitigations, checkpointing cadence, or goodput percentages for any of its training runs.

## Disclosure Boundaries

- **Primary Verified Disclosures (`T3`):** `Mistral 7B` SWA/rolling buffer (`arXiv:2310.06825`), `Mixtral 8×7B` dropless MoE (`arXiv:2401.04088`), `Pixtral 12B` `400M` RoPE-2D ViT + `[IMAGE BREAK]`/`[IMAGE END]` (`arXiv:2410.07073`), `Tekken` `131K` compression (`mistralai/mistral-common`), `Magistral` pure-RL GRPO (`arXiv:2506.10910`), `Ministral 3` Cascade Distillation (`arXiv:2601.08584`), **`Mistral Large 4`** (`1T/49B` active, `52B` incl. embed+output, `3,800` Grace Blackwell GPUs, MLA+DSA+3:1 RoPE/NoPE+KV-sharing from layer 35+UE8M0 FP8/NVFP4+DSpark, Oct 29, 2026), **`Mistral 5 Flash/Nano` ("NemoChonk")** (`422.1B/24.1B` & `95.2B/6.7B`, Nemotron Coalition, Latent MoE+MXFP4+pure NoPE+MQA+DSA+`NORMALIZED_SIGMOID`, Dec 17, 2026), **`Mistral Small 4`** (`119B/6B`, Mar 16, 2026), `Leanstral-1.5-119B-A6B`, and `Voxtral-Mini-4B-Realtime-2602` (all verified from official blogs, model cards, and raw `params.json`/`config.json`).
- **Official Announcements & Secondary Compute Reporting (`T4` where noted):** `Mistral Large 3` (`675B/41B`, `3,000` H200, FP8/NVFP4, Apache 2.0, Dec 2025), `Mixtral 8×22B` (`141B/39B`, Apr 2024), `Codestral 22B`, `Mistral NeMo 12B` FP8 co-development with NVIDIA, `Mistral Large 2` (`123B`), `Mistral Small 3/3.1` (`24B`), `Devstral 2` (`24B` `Devstral Small 2` `68.0%` official blog / `65.8%` in some downstream mirrors; `123B` `72.2%` SWE-bench Verified), and **Mistral Compute** (`18,000` Grace Blackwell VivaTech June 2025 platform announcement; `~13,800` GB300 GPUs financed for Eclairion at Bruyères-le-Châtel / Essonne — `T4` until full cluster benchmarks publish).
- **Undisclosed:** Token budgets for `Mistral 7B`, `Mixtral`, `Mistral Large 2/3/4`, and `NemoChonk`, exact site attribution for the `3,800`-GPU `Mistral Large 4` run (Eclairion vs. other EU DC), exact expert-routing/load-balance hyperparameters for `Mistral Large 3`, interconnect switch topologies, and cluster reliability/goodput/MTBF/SDC telemetry.
