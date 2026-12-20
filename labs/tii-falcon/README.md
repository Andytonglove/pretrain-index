---
id: tii-falcon
name: Technology Innovation Institute (TII / Falcon)
region: United Arab Emirates (Abu Dhabi)
openness: open-weights
primary_accelerators:
  - NVIDIA A100 40GB (Falcon-40B / 180B)
  - NVIDIA H100 80GB (Falcon 3)
interconnects:
  - AWS SageMaker P4d EFA (Falcon-40B / 180B)
  - Undisclosed H100 cluster fabric (Falcon 3)
flagship_models:
  - Falcon-40B / 180B (2023)
  - Falcon-Mamba-7B (2024, pure SSM)
  - Falcon 3 (1B / 3B / 7B / 10B, 2024)
  - Falcon-H1 0.5B–34B (2025, parallel hybrid Mamba-2 + Transformer heads)
  - Falcon-H1R-7B & Falcon-H1-Arabic (2026)
  - Falcon-Perception & Falcon-OCR (2026)
summary: Pioneered large-scale web-only pre-training (RefinedWeb), Falcon-180B on 4,096 AWS P4d A100-40G GPUs, pure Mamba-1 stabilization via internal B/C/Δ RMSNorm, Falcon 3 depth up-scaling + healing, and parallel hybrid-head Mamba-2+Transformer models (Falcon-H1, H1R-7B with µP, H1-Arabic) plus Falcon-Perception/OCR and 1.58-bit Falcon3 releases.
hardware_fleet:
  - cluster_or_fleet: AWS SageMaker P4d Cluster (Falcon-180B)
    accelerators: NVIDIA A100 40GB
    scale: Up to 4,096 GPUs
    interconnect: AWS P4d EFA fabric (exact bandwidth undisclosed in summary)
    frameworks:
      - Gigatron (custom 3D parallelism + ZeRO)
      - FlashAttention
    models:
      - Falcon-40B
      - Falcon-180B
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Falcon 3 H100 Cluster
    accelerators: NVIDIA H100
    scale: 1,024–2,048 GPUs
    interconnect: Undisclosed
    frameworks:
      - PyTorch / distributed stack (exact version undisclosed)
    models:
      - Falcon 3 (1B / 3B / 7B / 10B)
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Falcon-Mamba-7B Run
    accelerators: Undisclosed
    scale: Undisclosed (5.8T tokens)
    interconnect: Undisclosed
    frameworks:
      - Custom Mamba-1 + internal RMSNorm stack
    models:
      - Falcon-Mamba-7B
    evidence_tier: T3_production_adopted
signature_techniques:
  - heuristic-and-url-rule-filtering
  - ssm-internal-rmsnorm-stabilization
  - mamba-2-structured-state-space
  - hybrid-ssm-transformer-interleaving
  - mup-and-completep
  - bitnet-158-qat-from-scratch
  - minhash-and-exact-deduplication
  - parallel-transformer-blocks
  - grouped-query-attention
  - minitron-structured-pruning-distillation
  - solar-depth-up-scaling
  - zero-fsdp-sharding
  - flash-attention-training-backward
recipes: []
sources:
  - title: "The RefinedWeb Dataset for Falcon LLM: Outperforming Curated Corpora with Web Data, and Web Data Only"
    url: https://arxiv.org/abs/2306.01116
    kind: paper
  - title: "The Falcon Series of Open Language Models"
    url: https://arxiv.org/abs/2311.16867
    kind: paper
  - title: "Falcon Mamba: The First Competitive Attention-free 7B Language Model"
    url: https://arxiv.org/abs/2410.05355
    kind: paper
  - title: "Falcon-H1: A Family of Hybrid-Head Language Models Redefining Efficiency and Performance"
    url: https://arxiv.org/abs/2507.22448
    kind: paper
  - title: "Falcon-H1 Official Project Site"
    url: https://tiiuae.github.io/Falcon-H1/
    kind: docs
  - title: "tiiuae/Falcon-H1 Repository"
    url: https://github.com/tiiuae/Falcon-H1
    kind: repository
  - title: "tiiuae/Falcon-H1R-7B Model Card"
    url: https://huggingface.co/tiiuae/Falcon-H1R-7B
    kind: docs
  - title: "Falcon-H1-Arabic Official Page"
    url: https://falconllm.tii.ae/falcon-h1-arabic.html
    kind: docs
  - title: "tiiuae/Falcon-Perception Model Card"
    url: https://huggingface.co/tiiuae/Falcon-Perception
    kind: docs
  - title: "tiiuae/Falcon-OCR Model Card"
    url: https://huggingface.co/tiiuae/Falcon-OCR
    kind: docs
  - title: "tiiuae/Falcon3-10B-Base-1.58bit-prequantized Model Card"
    url: https://huggingface.co/tiiuae/Falcon3-10B-Base-1.58bit-prequantized
    kind: docs
---

## Hardware Fleet & Interconnect Topology

TII's Falcon lineage spans cloud-scale A100-40G training on AWS SageMaker and subsequent H100 clusters for Falcon 3:

- **Falcon-40B / 180B (`arXiv:2311.16867`):** Trained on **AWS SageMaker** using up to **4,096 NVIDIA A100 (40GB) GPUs** in **P4d instances**, orchestrated by TII's custom **Gigatron** codebase combining 3D parallelism (tensor/pipeline/data) with ZeRO sharding and FlashAttention.
- **Falcon 3 (Dec 2024):** Trained on **1,024–2,048 NVIDIA H100 GPUs**; exact interconnect fabric (IB vs. Ethernet/EFA) and storage subsystem are undisclosed in the scouted primary summaries.
- **Falcon-Mamba-7B (`arXiv:2410.05355`):** Pure selective-SSM pre-training across **5.8 trillion tokens**; exact hardware SKU/count is not disclosed in the scouted summary.

## Niche & Signature Pre-Training Techniques

1. **RefinedWeb — Web-Only Pre-Training Hypothesis (`arXiv:2306.01116`):**
   - Demonstrated that aggressively filtered and deduplicated Common Crawl web text **alone** outperforms heavily curated multi-source corpora like The Pile.
   - Comprised **~85%** of Falcon-180B's **3.5 trillion tokens**, establishing the modern web-centric filtering blueprint (strict heuristic/URL rules + exact and MinHash deduplication).

2. **Early Open-Weights MQA & Parallel Attention/MLP Blocks (`Falcon-40B / 180B`):**
   - Adopted **Multi-Query Attention (MQA)** (multigroup variant in 40B/180B to shrink KV-cache and balance tensor-parallel sharding) alongside **parallel attention + MLP blocks** and FlashAttention early among open 40B–180B-class LLMs.

3. **Pure SSM Stabilization via Internal `B, C, Δ` RMSNorm (`Falcon-Mamba-7B`, `arXiv:2410.05355`):**
   - Built on the **Mamba-1** selective SSM backbone (state size `N = 16`, **not** Mamba-2 SSD) — making it the first competitive **pure attention-free 7B** language model trained on **5.8T tokens** (RefinedWeb + code + math + technical data).
   - **Critical niche fix:** Naive large-scale pure Mamba-1 runs suffer unpredictable loss spikes and divergence at aggressive learning rates. TII inserted **extra `RMSNorm` layers directly inside each SSM block after the input-dependent `B`, `C`, and `Δ` projections**, bounding parameter dynamics and eliminating catastrophic training spikes across 5.8T tokens. *(Candidate standalone technique entry `ssm-internal-rmsnorm-stabilization` is not yet in the index.)*

4. **Falcon 3 Asymmetric Family Construction (Dec 2024):**
   - Instead of pre-training four dense models independently from scratch, TII trained **one large anchor run** — **Falcon3-7B-Base** on **14 trillion tokens** (web, code, STEM, multilingual EN/FR/ES/PT) — and derived the rest of the family asymmetrically:
     - **Scale up (`10B`):** **Depth up-scaling** (layer duplication) + **2T tokens** of continued pre-training.
     - **Shrink down (`1B`, `3B`):** **Structured pruning + knowledge distillation "healing"** completed in **`<80–100B` tokens** — cutting small-model family compute by **>100×** relative to independent from-scratch runs.

5. **Falcon-H1 Parallel Hybrid-Head Architecture (`arXiv:2507.22448`, Jul 2025):**
   - Unlike sequential layer interleaving (IBM Granite 4.0 / Jamba / Nemotron-H), **Falcon-H1** runs **Mamba-2 SSM heads and Transformer attention heads in parallel within every layer** across `0.5B, 1.5B, 1.5B-Deep, 3B, 7B, 34B` (`256K` context, 18 core languages).
   - **Verified `Falcon-H1-34B-Base/config.json`:** `model_type: "falcon_h1"`, `72L`, `hidden_size=5120`, `intermediate_size=21504`, `20Q/4KV`, `head_dim=128`, `mamba_n_heads=32`, `mamba_d_state=256`, `vocab_size=261120`, `max_position_embeddings=262144`, `rope_theta=1e11`.

6. **2026 `tiiuae` Releases (H1R-7B µP, H1-Arabic, Perception/OCR, 1.58-bit):**
   - **`Falcon-H1R-7B` (+ `-FP8`, Feb 2026) & `Falcon-H1-Tiny-R-0.6B`:** Parallel hybrid (`24` Mamba heads, `d_state=256`, `mamba_rms_norm=true`, `mamba_use_mlp=true`, `262K` ctx) with explicit **µP multipliers** (`embedding_multiplier=5.656854` ≈ 4√2, `attention_out_multiplier`, `key_multiplier`, `lm_head_multiplier`, `mlp_multipliers`).
   - **`Falcon-H1-Arabic` (`3B`/`7B`/`34B`, Jan 2026):** Natively trained parallel hybrid models for MSA and regional Arabic dialects (`256K` ctx; HF `34B` repo is gated).
   - **`Falcon-Perception` (`~600M`, Aug 2026; `300M`, Apr 2026) & `Falcon-OCR` (`~270–300M`, Oct 2026):** Early-fusion single dense transformer for grounding/segmentation and its spun-out OCR model.
   - **1.58-bit & experimental:** `Falcon3-10B-Base-1.58bit-prequantized` (Apr 30, 2026), `Falcon-E-3B-Base-prequantized` (Apr 22, 2026), and `siglino-*` (`30M/70M/0.6B` & small MoE variants, Apr 2026).

## Operational Reliability & Cluster Lessons

- **Training 180B on 40GB A100s:** Scaling Falcon-180B on **A100-40G** P4d instances (half the per-GPU HBM of A100-80G) demanded aggressive Gigatron 3D parallelism + ZeRO memory sharding and reliable AWS SageMaker recovery over multi-month execution.
- **Internal SSM normalization beats LR timidity:** In Falcon-Mamba-7B, inserting RMSNorm directly on `B`, `C`, and `Δ` projections resolved pure-SSM instability structurally rather than forcing overly conservative learning rates across 5.8T tokens.
- **Compute amortization across model families:** Falcon 3 shows that investing the bulk of H100 budget into a single **14T-token 7B base** and deriving siblings via depth up-scaling (`+2T`) and pruned/distilled healing (`<80–100B`) sharply improves family-wide frontier quality per GPU-hour.

## Disclosure Boundaries

- **Primary verified disclosures (`T3`):**
  - RefinedWeb filtering/dedup findings (~85% of Falcon-180B's `3.5T` tokens) from `arXiv:2306.01116`.
  - Falcon-40B/180B AWS SageMaker P4d fleet (up to `4,096` A100-40G GPUs), Gigatron 3D+ZeRO codebase, MQA/multigroup attention, and parallel blocks from `arXiv:2311.16867`.
  - Falcon-Mamba-7B pure Mamba-1 SSM architecture (`N = 16`, `5.8T` tokens, extra RMSNorm after `B, C, Δ` projections) from `arXiv:2410.05355`.
  - **Falcon-H1** parallel hybrid-head Mamba-2 + Transformer family (`arXiv:2507.22448`, `tiiuae.github.io/Falcon-H1/`), **`Falcon-H1R-7B`** (µP multipliers, Feb 2026), **`Falcon-H1-Arabic`** (`falconllm.tii.ae/falcon-h1-arabic.html`), **`Falcon-Perception`**, **`Falcon-OCR`**, and **`Falcon3-10B-Base-1.58bit-prequantized`**.
- **Reported family specs:**
  - Falcon 3 (`1,024–2,048` H100s, `14T`-token 7B base, depth up-scaled 10B + `2T` CPT, pruned/distilled 1B/3B healed in `<80–100B` tokens).
- **Undisclosed details:**
  - Exact MFU, checkpointing cadence, GPU fault/MTBF rates, SDC detection strategies, exact Falcon 3 interconnect fabric, and exact Falcon-Mamba-7B GPU count.
