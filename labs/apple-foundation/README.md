---
id: apple-foundation
name: Apple Foundation Models
region: United States
openness: hybrid
primary_accelerators:
  - Google Cloud TPU v4
  - Google Cloud TPU v5p
  - Apple Silicon (on-device & PCC inference)
interconnects:
  - Google Cloud TPU Optical ICI & 3D-MEMS OCS
  - Jupiter DCN across multi-slice TPU pods
  - Track-parallel periodic boundary sync (PT-MoE)
flagship_models:
  - MM1 / MM1.5 (2024)
  - OpenELM 270M–3B (2024)
  - AFM-on-device ~3B (2024–2025)
  - AFM-server (2024)
  - AFM-server PT-MoE (2025)
summary: TPU-first frontier pre-trainer (notably not NVIDIA H100/B200) running its open AXLearn JAX/XLA framework across 8,192-chip TPU v4/v5p slices, pioneering Parallel-Track MoE (up to 16x fewer sync ops), asymmetric 62.5%/37.5% KV-cache sharing, 2-bit on-device QAT, and OpenELM non-isotropic layer-wise scaling.
hardware_fleet:
  - cluster_or_fleet: Google Cloud TPU v4 Slices (AFM-server 2024)
    accelerators: Google Cloud TPU v4 (32 GiB HBM2/chip)
    scale: 8,192 chips (8 x 1,024-chip slices across DCN)
    interconnect: Optical ICI 3D torus + Google Cloud DCN
    frameworks:
      - AXLearn (JAX + XLA + GSPMD)
    models:
      - AFM-server (2024)
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Google Cloud TPU v5p Slices (AFM-server 2025 & AFM-on-device)
    accelerators: Google Cloud TPU v5p (95 GiB usable HBM, 459 TFLOPs BF16)
    scale: 8,192 chips (4 x 2,048-chip slices for AFM-server 2025; 2,048-chip slices for AFM-on-device / companions)
    interconnect: 1,200 GB/s ICI 3D torus + OCS + DCN
    frameworks:
      - AXLearn (DP + FSDP + TP/SP + Track Parallelism)
    models:
      - AFM-server PT-MoE (2025)
      - AFM-on-device ~3B (2024–2025)
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: AXLearn Multi-Vendor Portability Fleet
    accelerators: Google TPU + NVIDIA GPU + AWS Trainium (heterogeneous research/training portability)
    scale: Undisclosed
    interconnect: Multi-vendor (ICI / NVLink / NeuronLink)
    frameworks:
      - AXLearn (JAX / XLA / GSPMD)
      - CoreNet (+ MLX export for OpenELM)
    models:
      - MM1 / MM1.5
      - OpenELM 270M–3B
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Private Cloud Compute (PCC) Serving Fleet
    accelerators: Custom Apple Silicon servers
    scale: Undisclosed fleet size
    interconnect: Hardened PCC inference stack
    frameworks:
      - Apple PCC serving stack
    models:
      - AFM-server production inference
    evidence_tier: T3_production_adopted
signature_techniques:
  - parallel-track-moe-and-pt-transformers
  - cross-layer-kv-sharing-yoco-cla
  - late-stage-qat-paretoq-cooldown
  - anyres-dynamic-tiling-vlm
  - sliding-window-and-hybrid-local-global-attention
  - batch-invariant-deterministic-kernels
  - rope-and-context-extension
  - sequence-length-curriculum
recipes: []
sources:
  - title: MM1 — Methods, Analysis & Insights from Multimodal LLM Pre-training
    url: https://arxiv.org/abs/2403.09611
    kind: paper
  - title: OpenELM — An Efficient Language Model Family with Open Training and Inference Framework
    url: https://arxiv.org/abs/2404.14619
    kind: paper
  - title: Apple Intelligence Foundation Language Models (2024 Technical Report)
    url: https://arxiv.org/abs/2407.21075
    kind: paper
  - title: MM1.5 — Methods, Analysis & Insights from Multimodal LLM Fine-tuning
    url: https://arxiv.org/abs/2409.20566
    kind: paper
  - title: AXLearn — Modular, Hardware-Agnostic Large Model Training
    url: https://arxiv.org/abs/2507.05411
    kind: paper
  - title: Apple Intelligence Foundation Language Models — Tech Report 2025
    url: https://arxiv.org/abs/2507.13575
    kind: paper
  - title: Parallel Track Transformers — Enabling Fast GPU Inference with Reduced Synchronization
    url: https://arxiv.org/abs/2602.07306
    kind: paper
---

## Hardware Fleet & Interconnect Topology

A striking fact in Apple's primary technical disclosures is that it trains its flagship foundation models primarily on **Google Cloud TPUs (v4 and v5p)** via its open-source **AXLearn** JAX/XLA framework — **not** on large NVIDIA H100/B200 clusters — while deploying inference onto **Apple Silicon** (on-device) and custom Apple Silicon **Private Cloud Compute (PCC)** servers.

| Model / System | Year | Hardware Accelerator | Exact Slice Topology | Framework & Parallelism | Evidence |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **OpenELM (270M–3B)** | 2024 | Research GPUs (exact cluster undisclosed) | Public 1.8T-token recipe | **CoreNet** (+ **MLX** export) | T2/T3 |
| **MM1 / MM1.5** | 2024 | Disclosed training in AXLearn stack | Undisclosed exact count | **AXLearn** (JAX/XLA) | T2/T3 |
| **AFM-server (2024)** | 2024 | **Google Cloud TPU v4** | **8,192 chips** (`8 × 1,024`-chip slices across DCN) | **AXLearn** (JAX + XLA + GSPMD) | T3 |
| **AFM-on-device (2024)** | 2024 | **Google Cloud TPU v5p** | e.g., **2,048-chip** TPU v5p slices | **AXLearn** (JAX + XLA + GSPMD) | T3 |
| **AFM-server PT-MoE (2025)** | 2025 | **Google Cloud TPU v5p** | **8,192 chips** (`4 × 2,048`-chip slices) | **AXLearn** (DP + FSDP + TP/SP + **Track Parallelism**) | T3 |
| **Private Cloud Compute (PCC)** | 2024–25 | Custom Apple Silicon servers | Undisclosed fleet size | Hardened PCC inference stack | T3/T4 |

### AXLearn Multi-Vendor Architecture (`arXiv:2507.05411`)
- **Configuration Encapsulation:** Solves nested subclass explosion ("subtyping hell", reducing variant code complexity from $O(NM)$ to $O(1)$ LoC) via strict child-config injection across **TPU, NVIDIA GPU, and AWS Trainium** targets using JAX/XLA + GSPMD automatic sharding.
- **Determinism:** Exploits TPU systolic array fixed accumulation order inside JAX/XLA. Apple's downstream RL (`RLAX`) and multimodal pipelines also employ deterministic interleaved modality-sampling schedules (strict alternation between audio and text chunks) to eliminate stochastic batch-order variance.

## Niche & Signature Pre-Training Techniques

- **Parallel-Track MoE (PT-MoE) & Parallel Track Transformers (`arXiv:2507.13575`, `arXiv:2602.07306`):**
  - Replaces a monolithic tensor-parallel Transformer stack with **multiple independent parallel "tracks"** (each with its own Transformer + sparse MoE layers) that **synchronize only periodically at track-block boundaries**, paired with interleaved global-local attention to exchange cross-track context.
  - *Verified quantitative gains (`arXiv:2602.07306`, Feb 2026):* **Up to 16× reduction in synchronization operations** vs standard tensor parallelism; integrated into **vLLM and TensorRT-LLM**, cutting **TTFT by 15–30%**, **TPOT by 2–12%**, and boosting **serving throughput by up to ~31.9%** with minimal-to-no accuracy degradation.
- **Asymmetric 2-Block KV-Cache Sharing (`AFM-on-device`, `arXiv:2507.13575`):**
  - Splits the ~3B on-device Transformer sequentially into two blocks: **Block 1 (first 62.5% of layers)** computes standard K/V projections and writes the KV cache; **Block 2 (remaining 37.5% of layers)** **drops K/V projections entirely** and reuses Block 1's KV cache directly.
  - Cuts **KV-cache memory by 37.5%** while eliminating Block 2 prefill K/V projection FLOPs for faster time-to-first-token on mobile SRAM/unified memory budgets.
- **Aggressive 2-Bit On-Device QAT (`arXiv:2507.13575`):** Compresses the ~3B multimodal on-device model to **2 bits/weight (~1 GB footprint)** using quantization-aware training with **iterative initialization and learnable scaling factors** tailored for Apple Silicon unified memory bandwidth.
- **3-Stage Pre-Training Curriculum (`AFM-server 2024/2025`):**
  1. *Core Pre-Training:* Bulk web crawl + general text (`AFM-server 2024`: **6.3T tokens**, seq len `4,096`, batch size `4,096` sequences, **RoPE base `500,000`**).
  2. *Refinement / Continued Pre-Training:* Down-weights raw web crawl and up-weights high-quality code, math, and licensed publisher corpora.
  3. *Context-Lengthening:* Extends to **32K tokens** using synthetic long-context data + scaled RoPE base frequency.
- **OpenELM Non-Isotropic Layer-Wise Scaling (`arXiv:2404.14619`):** Allocates **different attention head counts and FFN dimensions per layer** (narrower early layers, wider later layers) instead of uniform width across depth across 270M, 450M, 1.1B, and 3B models trained on 1.8T open tokens (`RefinedWeb`, deduped `Pile`, `RedPajama`, `Dolma v1.6`).
- **MM1 → MM1.5 Multimodal Ratio Reversal & OCR Continual Pre-Training (`arXiv:2403.09611`, `arXiv:2409.20566`):**
  - *MM1 core ablation:* Vision encoder, resolution, and visual token count dominate multimodal quality; connector design matters comparatively little.
  - *Mixture reversal:* Shifted from **`45% caption : 45% interleaved : 10% text-only`** (MM1) → **`50% caption : 10% interleaved : 40% text-only`** (MM1.5) to protect core language and reasoning accuracy.
  - *OCR continual pre-training:* **45M high-quality OCR samples + 7M synthetic captions** with AnyRes dynamic splitting up to **4 MP (`1344×1344`)**.

## Operational Reliability & Cluster Lessons

- **Tensor Parallelism Sync Bottleneck:** Standard per-layer all-reduce synchronization creates severe interconnect stalls on multi-device PCC serving — directly motivating **PT / PT-MoE** (`arXiv:2602.07306`) to cut sync ops by up to 16× while staying deployable in vLLM and TensorRT-LLM.
- **Continual Pre-Training Resolution Trap:** In MM1.5 (`arXiv:2409.20566`), dropping image resolution during continual pre-training actively degraded fine-grained OCR, chart, and document comprehension.
- **Operational Telemetry Gap:** Apple has **not** disclosed TPU goodput, SDC incidence, hardware failure rates, checkpointing recovery latency, or loss-spike post-mortems for its 8,192-chip TPU v4/v5p runs.

## Disclosure Boundaries

- **Primary verified (`T1`–`T3`):** Exact TPU v4/v5p slice topologies (`8 × 1,024` v4, `4 × 2,048` v5p, `2,048` v5p), AFM-server 2024 6.3T-token / RoPE-500k core stage, AFM-on-device 62.5%/37.5% KV sharing + 2-bit QAT, PT-MoE & Parallel Track Transformer benchmarks (`16×` fewer sync ops, `+31.9%` throughput), OpenELM layer-wise scaling, MM1/MM1.5 mixture ratios, and AXLearn multi-vendor architecture (`arXiv:2507.05411`).
- **Secondary / incomplete (`T4`):** Private Cloud Compute (PCC) aggregate server fleet size and specific Apple Silicon chip ratios deployed in production.
- **Genuinely undisclosed:** Exact parameter counts, expert counts, and track counts in production `AFM-server` PT-MoE, token budgets for AFM 2025, precision recipes (BF16/FP8) on TPU v5p, and all fault-rate / SDC / goodput telemetry.
