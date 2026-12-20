---
id: nvidia
name: NVIDIA
region: United States / Global
openness: open-weights-and-data
primary_accelerators:
  - NVIDIA A100 80GB SXM4
  - NVIDIA H100 80GB SXM5
  - NVIDIA B200 / GB200 NVL72
interconnects:
  - NVLink 4 (900 GB/s bidir/GPU)
  - NVLink 5 (1.8 TB/s bidir/GPU, 130 TB/s NVL72 domain)
  - HDR InfiniBand (200G)
  - Quantum-2 NDR InfiniBand (400G) + SHARP
  - Quantum-X800 InfiniBand (800G) / Spectrum-X
flagship_models:
  - Nemotron-4 340B (2024)
  - Nemotron-H 8B / 47B / 56B (2025)
  - Llama-Nemotron Super 49B / Ultra 253B (2025)
  - Nemotron Nano 2 9B (2025)
  - Nemotron 3 Nano 30B-A3B (2025)
  - Nemotron 3 Super 120B-A12B (2026)
  - Nemotron 3 Ultra 550B-A55B (2026)
  - Cosmos World Foundation Models (2025)
summary: Full-stack GPU, interconnect, and open-source training-stack vendor (Megatron-Core, Transformer Engine, NVSentinel) proving out native FP8 current scaling, NVFP4 4-bit pre-training, hybrid Mamba-2 + Attention + LatentMoE, Minitron/Puzzle compression, Nemotron-CC rephrasing, and Haar-wavelet FSQ video tokenizers.
hardware_fleet:
  - cluster_or_fleet: Selene (DGX SuperPOD A100)
    accelerators: NVIDIA A100 80GB SXM4
    scale: Initial 280 DGX A100 (2,240 GPUs); full deployment 560 DGX A100 (4,480 GPUs)
    interconnect: 8x HDR InfiniBand 200G/node (1:1 rail mapping) + NVLink / NVSwitch intra-node
    frameworks:
      - Megatron-LM
      - NCCL
    models:
      - Early Megatron-Turing / A100 benchmarks
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Eos (DGX SuperPOD H100)
    accelerators: NVIDIA H100 80GB SXM5
    scale: Baseline 576 DGX H100 (4,608 GPUs); expanded MLPerf build 10,752 H100s (Nemotron-4 340B trained on 6,144 H100s)
    interconnect: NVLink 4 (900 GB/s bidir/GPU) + Quantum-2 NDR 400G InfiniBand + ConnectX-7 + SHARP
    frameworks:
      - Megatron-Core
      - Transformer Engine (Delayed & Current Scaling FP8)
      - NCCL
      - NVSentinel
    models:
      - Nemotron-4 340B
      - Nemotron-H 8B / 56B
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Blackwell GB200 NVL72 / B200 SuperPOD
    accelerators: NVIDIA GB200 NVL72 (36 Grace CPUs + 72 Blackwell B200 GPUs, ~120 kW/rack liquid-cooled)
    scale: Scalable units e.g. 576 GPUs (8x NVL72 racks); full internal SuperPOD total undisclosed
    interconnect: NVLink 5 (1.8 TB/s bidir/GPU; 130 TB/s non-blocking 72-GPU copper domain) + Quantum-X800 800G IB / Spectrum-X + ConnectX-8 + SHARP
    frameworks:
      - Megatron-Core
      - Transformer Engine 2nd-gen (MXFP8, NVFP4)
      - NCCL
      - NVSentinel
    models:
      - NVFP4 12B / 10T ablation
      - Nemotron 3 Super 120B-A12B
      - Nemotron 3 Ultra 550B-A55B
    evidence_tier: T3_production_adopted
signature_techniques:
  - nvfp4-fp4-pretraining
  - mxfp8-microscaling-pretraining
  - fp8-delayed-vs-current-scaling-recipes
  - hybrid-ssm-transformer-interleaving
  - mamba-2-structured-state-space
  - latent-moe-projected-experts
  - puzzle-minipuzzle-blockwise-nas
  - minitron-structured-pruning-distillation
  - synthetic-textbook-rephrasing
  - nope-and-hybrid-irope
  - multi-token-prediction
  - causal-3d-spatiotemporal-vae
  - discrete-visual-tokenizers-vqgan-lfq-fsq
  - pipeline-parallelism-1f1b-interleaved
  - tensor-sequence-parallelism
  - preflight-burn-in-and-automated-remediation
recipes:
  - nemotron-h-stack
sources:
  - title: Nemotron-4 340B Technical Report
    url: https://arxiv.org/abs/2406.11704
    kind: paper
  - title: Nemotron-H Technical Report
    url: https://arxiv.org/abs/2504.03624
    kind: paper
  - title: Llama-Nemotron — Efficient Reasoning Models
    url: https://arxiv.org/abs/2505.00949
    kind: paper
  - title: NVIDIA Nemotron Nano 2 Technical Report
    url: https://arxiv.org/abs/2508.14444
    kind: paper
  - title: Nemotron 3 Nano Technical Report
    url: https://arxiv.org/abs/2512.20848
    kind: paper
  - title: Nemotron 3 Super Technical Report
    url: https://arxiv.org/abs/2604.12374
    kind: paper
  - title: Nemotron 3 Ultra Technical Report
    url: https://arxiv.org/abs/2606.15007
    kind: paper
  - title: "LatentMoE: Toward Optimal Accuracy per FLOP and Parameter in Mixture of Experts"
    url: https://arxiv.org/abs/2601.18089
    kind: paper
  - title: Pretraining Large Language Models with NVFP4
    url: https://arxiv.org/abs/2509.25149
    kind: paper
  - title: FP8 Formats for Deep Learning
    url: https://arxiv.org/abs/2209.05433
    kind: paper
  - title: Nemotron-CC — Transforming Common Crawl into a Refined Long-Horizon Pretraining Dataset
    url: https://arxiv.org/abs/2412.02595
    kind: paper
  - title: Compact Language Models via Pruning and Knowledge Distillation (Minitron)
    url: https://arxiv.org/abs/2407.14679
    kind: paper
  - title: "LLM Pruning and Distillation in Practice: The Minitron Approach"
    url: https://arxiv.org/abs/2408.11796
    kind: paper
  - title: Puzzle — Distillation-Based NAS for Inference-Optimized LLMs
    url: https://arxiv.org/abs/2411.19146
    kind: paper
  - title: Cosmos World Foundation Model Platform for Physical AI
    url: https://arxiv.org/abs/2501.03575
    kind: paper
  - title: Cosmos-Tokenizer Repository
    url: https://github.com/NVIDIA/Cosmos-Tokenizer
    kind: repository
  - title: Megatron-LM / Megatron-Core Repository
    url: https://github.com/NVIDIA/Megatron-LM
    kind: repository
  - title: Transformer Engine Repository
    url: https://github.com/NVIDIA/TransformerEngine
    kind: repository
  - title: NVSentinel Repository
    url: https://github.com/NVIDIA/NVSentinel
    kind: repository
---

## Hardware Fleet & Interconnect Topology

NVIDIA validates every generation of its own silicon, NVLink switch fabric, NICs, and collective/precision software stack directly through the Nemotron and Cosmos frontier model families.

| System | Node / Rack Configuration | Intra-Node / Rack Domain | Scale-Out Fabric | Software Stack | Primary Workloads |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Selene** (2020–2022) | 280 initial → 560 DGX A100 (**4,480 A100 80GB**) | NVLink / NVSwitch | 8× HDR 200G InfiniBand (1:1 GPU-to-NIC rail) | Megatron-LM, NCCL | Megatron-Turing / A100 pre-training |
| **Eos** (2023–2024) | 576 baseline (**4,608 H100**); MLPerf **10,752 H100** | NVLink 4 (**900 GB/s** bidir/GPU) + NVSwitch | Quantum-2 NDR **400G IB** + ConnectX-7 + **SHARP** in-network `AllReduce` | Megatron-Core, Transformer Engine, NCCL, NVSentinel | **Nemotron-4 340B** (6,144 H100s: TP=8, PP=12 interleaved 1F1B), Nemotron-H |
| **Blackwell GB200 NVL72** (2025–2026) | Liquid-cooled ~120 kW rack: **36 Grace CPUs + 72 B200 GPUs**; 576-GPU (8× NVL72) scalable units | **NVLink 5**: 18 links/GPU (**1.8 TB/s** bidir/GPU); **130 TB/s** non-blocking 72-GPU copper domain | **Quantum-X800 800G IB** or Spectrum-X + ConnectX-8 SuperNICs + **SHARP** | Megatron-Core, TE 2nd-gen (**MXFP8**, **NVFP4**), NCCL, NVSentinel | NVFP4 12B/10T ablation, **Nemotron 3 Super** (120B-A12B, 25T), **Nemotron 3 Ultra** (550B-A55B, 20T) |

### Software Stack Mechanics
- **Megatron-LM / Megatron-Core:** Provides reference composable 5D parallelism (TP, PP interleaved 1F1B, SP, CP, MoE EP), Distributed Optimizer, distributed async checkpointing, and auto-restart/fault hooks.
- **Transformer Engine (TE):** Implements **Delayed Scaling** (`DelayedScaling`, sliding window `amax_history_len=1024`, hybrid `E4M3` fwd / `E5M2` bwd — avoids extra read pass but lags behind activation spikes), **Current Scaling** (`Float8CurrentScaling`, computes live per-tensor `amax` right before quantization), **MXFP8** (OCP 1×32 block scaling), and **NVFP4** (`sm_100` `E2M1` 1×16 / 2D 16×16 micro-blocks + `E4M3` micro-scales + FP32 global scale).
- **NVSentinel:** Open-source Kubernetes health monitor and remediation controller tracking GPU XIDs, uncorrectable ECC, NVLink errors, and fabric faults for automated cordon/drain/eviction.

## Niche & Signature Pre-Training Techniques

- **Nemotron-H Hybrid + Per-Tensor Current-Scaling FP8 (`arXiv:2504.03624`):**
  - Uses only **~8% self-attention layers**: the 56B model interleaves **10 attention, 54 Mamba-2, and 54 standalone MLP layers** (118 total) with **NoPE**, delivering up to **3× higher inference throughput** than dense 70B-class peers.
  - **Crucial precision detail:** Pre-trained natively in **per-tensor dynamic (current) scaling FP8** (`scale = FP8_MAX / max(|X|)`) — *not* delayed scaling and *not* blockwise FP8. Uses `E4M3` weights/activations (fwd) and `E5M2` gradients (bwd), keeps the **first 4 and last 4 GEMMs in BF16**, and relies on **round-towards-zero** (authors noted downstream sensitivity to rounding mode!).
- **NVFP4 From-Scratch 4-Bit Pre-Training (`arXiv:2509.25149`):** Validated on a **12B model over 10T tokens** matching FP8 validation loss and downstream benchmarks. Five pillars make it stable: (1) `E2M1` 16-element micro-blocks + `E4M3` scales + FP32 tensor scale, (2) **2D `16×16` weight block scaling** so forward and transposed backward quantizations match, (3) **16×16 Random Hadamard Transform (RHT)** applied **only to `Wgrad` inputs** to spread block outliers (applying RHT to `Fprop`/`Dgrad` degraded loss), (4) **stochastic rounding** on backward gradients (unbiased; RTN on fwd weights/activations), and (5) keeping **~15% sensitive layers in BF16/FP8** (concentrated toward the end of the network, plus embeddings, norms, output head, and attention softmax/QK/AV) with FP32 master weights and optimizer states.
- **LatentMoE (`arXiv:2601.18089`, Nemotron 3 Super/Ultra):** Shared projection compresses incoming hidden state $d \to \ell$ with factor $\alpha = d/\ell$ (validated at **$\alpha = 4$** on 16B/95B, also explored $\alpha = 8$). Routing dispatch, combine, and expert FFNs all execute inside the compressed latent dim before projecting back $\ell \to d$, slashing both **all-to-all communication and expert weight bandwidth by ~α**.
- **Nemotron 3 Scaling Progression:** **Nano 2** (9B hybrid reasoning) → **Nano** (31.6B total / 3.2B active, 3.6B incl. embeddings, **25T tokens**, 1M ctx) → **Super** (`120B` total / `12B` active, **25T tokens**, **first Nemotron 3 pre-trained natively in NVFP4**, LatentMoE + MTP layers, 1M ctx) → **Ultra** (`550B` total / `55B` active, **20T tokens**, 108-layer hybrid Mamba-2 + LatentMoE + attention, native NVFP4, 2 MTP blocks, 1M ctx).
- **Minitron, Teacher Correction & Puzzle / miniPuzzle:** Activation-based structured pruning + logit KD recovers performance in **<3% of original training tokens** (up to 40× cheaper than training from scratch), improved further by **Teacher Correction**. **Puzzle** applies hardware-aware NAS with blockwise local distillation (BLD) for heterogeneous layer compression (`Llama-70B → Nemotron-51B`, `Llama-Nemotron Super 49B / Ultra 253B`), while **miniPuzzle** restricts the search to homogeneous blocks (`Nemotron-H-56B → 47B`, +20% inference speed).
- **Nemotron-CC & v2/v2.1 Grounded Synthetic Rephrasing:** Instead of discarding ~90% of Common Crawl via rigid heuristics, NVIDIA pairs classifier ensembling with lighter filtering and **grounded LLM rephrasing** (cleaning low/medium text into Wikipedia-style prose and expanding high-quality seeds into QA/distillation formats), producing ~1.9T synthetic tokens. v2/v2.1 upgrades the rephraser to `Qwen3-30B-A3B` and adds 15-language Diverse QA.
- **Cosmos Haar-Wavelet + FSQ Video Tokenizers (`arXiv:2501.03575`):** Dual continuous (for diffusion world models) and discrete (for AR world models) causal tokenizers starting with a **2-level Haar wavelet transform** (4× spatiotemporal downsampling) and ending with its inverse; discrete variant swaps VQ-VAE codebooks for **Finite Scalar Quantization (FSQ)**. Achieves up to **2,048× total compression** (`8×` temporal × `16×16` spatial) and up to 12× faster tokenization than prior SOTA.

## Operational Reliability & Cluster Lessons

- **Precision Rounding Sensitivity:** Both `Nemotron-H` (round-towards-zero in per-tensor FP8 current scaling) and `NVFP4` (stochastic rounding *only* on backward gradients plus RHT outlier smearing) demonstrate that subtle rounding bias dominates loss divergence over 10T–25T token horizons.
- **Automated Hardware Triage:** Running multi-thousand-GPU training jobs on Eos and Blackwell motivated open-sourcing **NVSentinel** to convert XID/ECC/NVLink failures into automated cordon-drain-remediate loops rather than manual operator intervention.
- **Stale-Scale Vulnerability in Delayed FP8:** Delayed scaling (`amax_history_len=1024`) removes a reduction pass but clips sudden activation spikes; NVIDIA moved Nemotron-H production runs onto **current scaling** to eliminate stale-scale clipping at 20T-token scale.

## Disclosure Boundaries

- **Primary verified (`T1`–`T3`):** Selene/Eos hardware specs, GB200 NVL72 specs, Nemotron-4 340B parallelism (`6,144` H100s, TP=8, PP=12), Nemotron-H exact per-tensor current-scaling FP8 recipe, NVFP4 12B/10T recipe, LatentMoE (`α=4`), Nemotron 3 Nano/Super/Ultra architectures, Minitron/Puzzle/miniPuzzle, Nemotron-CC, Cosmos tokenizers, and open-source Megatron-Core/TE/NVSentinel implementations.
- **Genuinely undisclosed:** Total internal GB200 SuperPOD GPU counts deployed for Nemotron 3 Super/Ultra runs, full multi-month fault-rate/MTBF telemetry logs comparable to Meta's Llama 3 Table 5 snapshot, exact NVFP4 layer-exclusion lists for Nemotron 3 Ultra beyond the published 12B/10T ablation, and complete Nemotron 3 pre-training dataset proportions.
