---
id: nvidia
name: NVIDIA
region: United States / Global
openness: open-weights-and-data
primary_accelerators:
  - NVIDIA A100 80GB SXM4
  - NVIDIA H100 80GB SXM5
  - NVIDIA B200 / GB200 NVL72
  - NVIDIA GB300 NVL72 (Blackwell Ultra)
  - NVIDIA Vera Rubin NVL72 (7-chip platform incl. Groq 3 LPU)
interconnects:
  - NVLink 4 (900 GB/s bidir/GPU)
  - NVLink 5 (1.8 TB/s bidir/GPU, 130 TB/s NVL72 domain)
  - NVLink 6 Switch + ConnectX-9 SuperNIC + BlueField-4 DPU + Spectrum-6 Ethernet
  - HDR InfiniBand (200G)
  - Quantum-2 NDR InfiniBand (400G) + SHARP
  - Quantum-X800 InfiniBand (800G) / Spectrum-X
flagship_models:
  - Nemotron-4 340B (2024)
  - Nemotron-H 8B / 47B / 56B (2025)
  - Llama-Nemotron Super 49B / Ultra 253B (2025)
  - Nemotron Nano 2 9B (2025)
  - Nemotron 3 Nano 30B-A3B & Nano Omni (2025–2026)
  - Nemotron 3 Super 120B-A12B & Ultra 550B-A55B (2026)
  - Nemotron 3.5 Super VL 120B-A12B / Lightning 30B-A3B / Bolt / Decision 8B / Embed & Rerank / Content Safety (2026)
  - Nemotron-Labs-Diffusion-8B (2026)
  - Cosmos World Foundation Models (2025) & Cosmos 3 Omnimodal World Models (2026)
  - Nemotron 4 Super / Ultra / Lightning (announced early 2027, unreleased)
summary: Full-stack GPU, interconnect, and open training-stack vendor spanning Blackwell GB300 and the 7-chip Vera Rubin platform (incl. Groq 3 LPU), Megatron-Core MoE (1,233 TFLOPS/GPU on GB300), native NVFP4, hybrid Mamba-2 + LatentMoE, Star Elastic + 2-bit QAD, diffusion-base decision models, and Cosmos 3 MoT omnimodels.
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
      - Nemotron 3 Super 120B-A12B / Ultra 550B-A55B
      - Nemotron 3.5 Super VL (4,856 output tok/s/GPU)
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Blackwell Ultra GB300 NVL72
    accelerators: NVIDIA GB300 NVL72 (72 Blackwell Ultra GPUs, 288 GB HBM/GPU)
    scale: Internal/benchmark fleet (total count undisclosed)
    interconnect: NVLink 5 + ConnectX-8 800G SuperNICs + Quantum-X800 IB / Spectrum-X
    frameworks:
      - Megatron-Core (Parallel Folding, Grouped GEMM, CUDA Graphs)
      - Transformer Engine (FP8, NVFP4)
      - NCCL
    models:
      - DeepSeek-V3-685B Megatron-Core benchmark (1,233 TFLOPS/GPU)
      - Qwen3-235B Megatron-Core benchmark (974 TFLOPS/GPU)
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Vera Rubin 7-Chip Platform (GA 2026)
    accelerators: Vera CPU, Rubin GPU, integrated Groq 3 LPU (5 rack classes incl. Vera Rubin NVL72, Vera CPU, Groq 3 LPX, BlueField-4 STX, Spectrum-6 SPX)
    scale: In production (AWS Vera Rubin EC2 GA Dec 1, 2026; Meta San Miguel rack spec reports 288 GB HBM4, 2.52 EFLOPS FP4, 1.26 EFLOPS FP8 training/rack)
    interconnect: NVLink 6 Switch + ConnectX-9 SuperNIC + BlueField-4 DPU + Spectrum-6 Ethernet switch
    frameworks:
      - Megatron-Core
      - Transformer Engine
      - NCCL
    models:
      - Up to 10x inference throughput/watt at 1/10th token cost vs Blackwell
    evidence_tier: T3_production_adopted
signature_techniques:
  - nvfp4-fp4-pretraining
  - mxfp8-microscaling-pretraining
  - fp8-delayed-vs-current-scaling-recipes
  - hybrid-ssm-transformer-interleaving
  - mamba-2-structured-state-space
  - latent-moe-projected-experts
  - nested-elastic-supernet-pretraining
  - late-stage-qat-paretoq-cooldown
  - puzzle-minipuzzle-blockwise-nas
  - minitron-structured-pruning-distillation
  - synthetic-textbook-rephrasing
  - nope-and-hybrid-irope
  - multi-token-prediction
  - causal-3d-spatiotemporal-vae
  - discrete-visual-tokenizers-vqgan-lfq-fsq
  - world-action-models-joint-video-action
  - action-conditioned-world-models-genie
  - diffusion-forcing-and-causal-world-rollout
  - personaplex-role-conditioned-duplex-speech
  - cuda-graphs-and-expandable-segments
  - dropless-moe-megablocks
  - expert-parallelism-deepep
  - selective-activation-checkpointing
  - pipeline-parallelism-1f1b-interleaved
  - tensor-sequence-parallelism
  - preflight-burn-in-and-automated-remediation
recipes:
  - nemotron-h-stack
  - nemotron-3-stack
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
  - title: Scalable Training of Mixture-of-Experts Models with Megatron Core
    url: https://arxiv.org/abs/2603.07685
    kind: paper
  - title: "Nemotron 3 Nano Omni: Efficient and Open Multimodal Intelligence"
    url: https://arxiv.org/abs/2604.24954
    kind: paper
  - title: "Star Elastic: Many-in-One Reasoning LLMs with Efficient Budget Control"
    url: https://arxiv.org/abs/2605.07182
    kind: paper
  - title: "Nemotron 3.5 Content Safety Moderator: A Compact Multimodal, Multilingual, and Reasoning Enabled Content Safety Moderator"
    url: https://arxiv.org/abs/2608.27548
    kind: paper
  - title: "Nemotron 3.5 Bolt 74B-A9B 24GB: A Hybrid Vision-Language Model for Local AI"
    url: https://arxiv.org/abs/2610.33039
    kind: paper
  - title: "Nemotron 3.5 Super and Lightning: Open, Efficient Mixture-of-Experts Hybrid Mamba-Transformer Models for Agentic AI"
    url: https://arxiv.org/abs/2610.38095
    kind: paper
  - title: "Nemotron 3.5 Bolt E4B 4GB: An Open and Efficient Small Language Model for Fast Conversational Agents"
    url: https://arxiv.org/abs/2611.20771
    kind: paper
  - title: "Nemotron 3.5 Embed and Rerank: Open State-of-the-Art Models for Multimodal and Multilingual Retrieval"
    url: https://arxiv.org/abs/2612.02850
    kind: paper
  - title: "Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning"
    url: https://arxiv.org/abs/2601.16163
    kind: paper
  - title: "Cosmos 3: Omnimodal World Models for Physical AI"
    url: https://arxiv.org/abs/2606.02800
    kind: paper
  - title: "Interactive World Simulation with Cosmos for Physical AI"
    url: https://arxiv.org/abs/2611.06627
    kind: paper
  - title: NVIDIA Vera Rubin Platform Announcement (GTC Mar 2026)
    url: https://nvidianews.nvidia.com/news/nvidia-vera-rubin-platform
    kind: blog
  - title: AWS Vera Rubin General Availability (Dec 2026)
    url: https://blogs.nvidia.com/blog/aws-vera-rubin-general-availability-amazon-ec2-agentic-physical-ai/
    kind: blog
  - title: NVIDIA Launches Cosmos 3 (GTC Taipei May 2026)
    url: https://nvidianews.nvidia.com/news/nvidia-launches-cosmos-3-the-open-frontier-foundation-model-for-physical-ai
    kind: blog
  - title: nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16
    url: https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16
    kind: repository
  - title: nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16
    url: https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16
    kind: repository
  - title: nvidia/Nemotron-Labs-Diffusion-8B
    url: https://huggingface.co/nvidia/Nemotron-Labs-Diffusion-8B
    kind: repository
---

## Hardware Fleet & Interconnect Topology

NVIDIA validates every generation of its own silicon, NVLink switch fabric, NICs, and collective/precision software stack directly through the Nemotron and Cosmos frontier model families.

| System | Node / Rack Configuration | Intra-Node / Rack Domain | Scale-Out Fabric | Software Stack | Primary Workloads |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Selene** (2020–2022) | 280 initial → 560 DGX A100 (**4,480 A100 80GB**) | NVLink / NVSwitch | 8× HDR 200G InfiniBand (1:1 GPU-to-NIC rail) | Megatron-LM, NCCL | Megatron-Turing / A100 pre-training |
| **Eos** (2023–2024) | 576 baseline (**4,608 H100**); MLPerf **10,752 H100** | NVLink 4 (**900 GB/s** bidir/GPU) + NVSwitch | Quantum-2 NDR **400G IB** + ConnectX-7 + **SHARP** in-network `AllReduce` | Megatron-Core, Transformer Engine, NCCL, NVSentinel | **Nemotron-4 340B** (6,144 H100s: TP=8, PP=12 interleaved 1F1B), Nemotron-H |
| **Blackwell GB200 NVL72** (2025–2026) | Liquid-cooled ~120 kW rack: **36 Grace CPUs + 72 B200 GPUs**; 576-GPU (8× NVL72) scalable units | **NVLink 5**: 18 links/GPU (**1.8 TB/s** bidir/GPU); **130 TB/s** non-blocking 72-GPU copper domain | **Quantum-X800 800G IB** or Spectrum-X + ConnectX-8 SuperNICs + **SHARP** | Megatron-Core, TE 2nd-gen (**MXFP8**, **NVFP4**), NCCL, NVSentinel | NVFP4 12B/10T ablation, **Nemotron 3 Super** (120B-A12B, 25T), **Nemotron 3 Ultra** (550B-A55B, 20T), **Nemotron 3.5 Super VL** |
| **Blackwell Ultra GB300 NVL72** (2026) | Liquid-cooled rack: **72 GB300 GPUs** (`288 GB` HBM/GPU) | **NVLink 5** copper domain | **Quantum-X800 800G IB** / Spectrum-X + ConnectX-8 | Megatron-Core (**Parallel Folding**, Grouped GEMM, CUDA Graphs), TE (**FP8 / NVFP4**) | **`arXiv:2603.07685`** MoE benchmarks: **1,233 TFLOPS/GPU** (DeepSeek-V3-685B) |
| **Vera Rubin 7-Chip Platform** (2026 GA) | 5 rack classes: **Vera Rubin NVL72**, **Vera CPU**, **Groq 3 LPX**, **BlueField-4 STX** storage, **Spectrum-6 SPX** | **NVLink 6 Switch** *(Meta San Miguel rack spec reports `288 GB HBM4`, `2.52 EFLOPS FP4`, `1.26 EFLOPS FP8` training/rack)* | **ConnectX-9 SuperNIC** + **BlueField-4 DPU** + **Spectrum-6 Ethernet** + integrated **Groq 3 LPU** | Megatron-Core, TE, NCCL | AWS EC2 GA (Dec 1, 2026); up to **10× inference throughput/watt** at **1/10th token cost** vs Blackwell |

### Software Stack Mechanics
- **Megatron-LM / Megatron-Core (`arXiv:2603.07685`, Mar 2026):** Provides composable 5D parallelism (TP, PP interleaved 1F1B, SP, CP, MoE EP), Distributed Optimizer, distributed async checkpointing, and auto-restart/fault hooks. The 2026 MoE scaling paper adds **Parallel Folding**, fine-grained recompute/offloading, overlapped dispatchers, **Grouped GEMM**, **CUDA Graphs**, and FP8 + **NVFP4** — measuring **DeepSeek-V3-685B** at **`1,233 TFLOPS/GPU` on GB300** (vs `1,048` on GB200) and **Qwen3-235B** at **`974 TFLOPS/GPU` on GB300** (vs `919` on GB200).
- **Transformer Engine (TE):** Implements **Delayed Scaling** (`DelayedScaling`, sliding window `amax_history_len=1024`, hybrid `E4M3` fwd / `E5M2` bwd — avoids extra read pass but lags behind activation spikes), **Current Scaling** (`Float8CurrentScaling`, computes live per-tensor `amax` right before quantization), **MXFP8** (OCP 1×32 block scaling), and **NVFP4** (`sm_100` `E2M1` 1×16 / 2D 16×16 micro-blocks + `E4M3` micro-scales + FP32 global scale).
- **NVSentinel:** Open-source Kubernetes health monitor and remediation controller tracking GPU XIDs, uncorrectable ECC, NVLink errors, and fabric faults for automated cordon/drain/eviction.

## Niche & Signature Pre-Training Techniques

- **Nemotron-H Hybrid + Per-Tensor Current-Scaling FP8 (`arXiv:2504.03624`):**
  - Uses only **~8% self-attention layers**: the 56B model interleaves **10 attention, 54 Mamba-2, and 54 standalone MLP layers** (118 total) with **NoPE**, delivering up to **3× higher inference throughput** than dense 70B-class peers.
  - **Crucial precision detail:** Pre-trained natively in **per-tensor dynamic (current) scaling FP8** (`scale = FP8_MAX / max(|X|)`) — *not* delayed scaling and *not* blockwise FP8. Uses `E4M3` weights/activations (fwd) and `E5M2` gradients (bwd), keeps the **first 4 and last 4 GEMMs in BF16**, and relies on **round-towards-zero** (authors noted downstream sensitivity to rounding mode!).
- **NVFP4 From-Scratch 4-Bit Pre-Training (`arXiv:2509.25149`):** Validated on a **12B model over 10T tokens** matching FP8 validation loss and downstream benchmarks. Five pillars make it stable: (1) `E2M1` 16-element micro-blocks + `E4M3` scales + FP32 tensor scale, (2) **2D `16×16` weight block scaling** so forward and transposed backward quantizations match, (3) **16×16 Random Hadamard Transform (RHT)** applied **only to `Wgrad` inputs** to spread block outliers (applying RHT to `Fprop`/`Dgrad` degraded loss), (4) **stochastic rounding** on backward gradients (unbiased; RTN on fwd weights/activations), and (5) keeping **~15% sensitive layers in BF16/FP8** (concentrated toward the end of the network, plus embeddings, norms, output head, and attention softmax/QK/AV) with FP32 master weights and optimizer states.
- **LatentMoE (`arXiv:2601.18089`, Nemotron 3 Super/Ultra):** Shared projection compresses incoming hidden state $d \to \ell$ with factor $\alpha = d/\ell$ (validated at **α = 4** on 16B/95B, also explored `α = 8`). Routing dispatch, combine, and expert FFNs all execute inside the compressed latent dim before projecting back $\ell \to d$, slashing both **all-to-all communication and expert weight bandwidth by ~α**.
- **Nemotron 3 Scaling Progression (see [nemotron-3.md](models/nemotron-3.md)):** **Nano 2** (9B hybrid reasoning) → **Nano** (31.6B total / 3.2B active, 3.6B incl. embeddings, **25T tokens**, 1M ctx) → **Nano Omni** (`arXiv:2604.24954`, 30B-A3B backbone, first Nemotron multimodal model with **native audio** + text/images/video + multimodal token reduction, BF16/FP8/FP4) → **Super** (`120B` total / `12B` active, **25T tokens**, native **NVFP4**, LatentMoE + MTP, 1M ctx) → **Ultra** (`550B` total / `55B` active, **20T tokens**, 108-layer hybrid Mamba-2 + LatentMoE + attention, native NVFP4, 2 MTP blocks, 1M ctx).
- **Nemotron 3.5 Family, Star Elastic & Diffusion-Base Decision Modeling (see [nemotron-3-5.md](models/nemotron-3-5.md)):**
  - **Star Elastic (`arXiv:2605.07182`, May 2026):** Trains **N nested submodels** inside a single parent reasoning run (N-fold compute savings for budget control).
  - **Nemotron 3.5 Super VL & Lightning (`arXiv:2610.38095`, Oct 2026):** **Super VL** (`120B-A12B`, OpenMDW-1.1) combines Indic CPT (`+9.82 pp`), agentic SWE mid-training (`51.78%` SWE-bench Pro, beating Nemotron 3 Ultra with `~4.6×` fewer active params), MOPD + RLVR + RLHF, **MTP boosting** (`+21.8%` spec-decode acceptance length), **NVFP4 `99.62%` median recovery** vs BF16, and **`4,856` output tok/s/GPU on GB200** (≥50 tok/s/user). **Lightning** is the companion `30B-A3B` text model (plus `-SoloSpec` variant).
  - **Bolt 74B-A9B 24GB (`arXiv:2610.33039`) & Bolt E4B 4GB (`arXiv:2611.20771`):** Applies **Star Elastic compression + 2-bit QAD + LiLiCorr** speculative drafter (`84 TPS` on RTX Spark) to Super VL, and **DFlash** drafting post-trained from `Gemma-4-E4B-it` (`2.74×` per-user decode speed at `c=1`).
  - **Diffusion-Base Decision Modeling:** `nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16` (+ `-NVFP4`, Dec 2026, OpenMDW-1.1) is fine-tuned **from `nvidia/Nemotron-Labs-Diffusion-8B`** (`34L`, `h=4096`, `32Q/8KV`, `262K` ctx, `vocab=131,072`) for single-pass bounded routing, classification, and tool selection. Rounding out 3.5: **Embed & Rerank** (`arXiv:2612.02850`, 8B/1B multilingual + visual doc retrieval) and **Content Safety Moderator** (`arXiv:2608.27548`, 4B VLM, 12 languages).
- **Minitron, Teacher Correction & Puzzle / miniPuzzle:** Activation-based structured pruning + logit KD recovers performance in **<3% of original training tokens** (up to 40× cheaper than training from scratch), improved further by **Teacher Correction**. **Puzzle** applies hardware-aware NAS with blockwise local distillation (BLD) for heterogeneous layer compression (`Llama-70B → Nemotron-51B`, `Llama-Nemotron Super 49B / Ultra 253B`), while **miniPuzzle** restricts the search to homogeneous blocks (`Nemotron-H-56B → 47B`, +20% inference speed).
- **Nemotron-CC & v2/v2.1 Grounded Synthetic Rephrasing:** Instead of discarding ~90% of Common Crawl via rigid heuristics, NVIDIA pairs classifier ensembling with lighter filtering and **grounded LLM rephrasing** (cleaning low/medium text into Wikipedia-style prose and expanding high-quality seeds into QA/distillation formats), producing ~1.9T synthetic tokens. v2/v2.1 upgrades the rephraser to `Qwen3-30B-A3B` and adds 15-language Diverse QA.
- **Cosmos Tokenizers & Cosmos 3 Omnimodal World Models (see [cosmos-3.md](models/cosmos-3.md)):** Cosmos 1 (`arXiv:2501.03575`) pairs a **2-level Haar wavelet transform** with continuous/discrete causal tokenizers (swapping VQ-VAE for **FSQ**, up to **2,048× total compression**). **Cosmos Policy (`arXiv:2601.16163`, Jan 2026)** adapts Cosmos-Predict2 for visuomotor control via latent frame injection. **Cosmos 3 (`arXiv:2606.02800`, Jun 2026; OpenMDW-1.1)** unifies language, image, video, audio, and action sequences in a **mixture-of-transformers (MoT)** architecture (`Cosmos3-Super`, `Cosmos3-Edge`, `Cosmos3-H-Dreams`), extended by **Interactive World Simulation (`arXiv:2611.06627`, Nov 2026)**.

## Operational Reliability & Cluster Lessons

- **Precision Rounding Sensitivity:** Both `Nemotron-H` (round-towards-zero in per-tensor FP8 current scaling) and `NVFP4` (stochastic rounding *only* on backward gradients plus RHT outlier smearing) demonstrate that subtle rounding bias dominates loss divergence over 10T–25T token horizons.
- **Automated Hardware Triage:** Running multi-thousand-GPU training jobs on Eos and Blackwell motivated open-sourcing **NVSentinel** to convert XID/ECC/NVLink failures into automated cordon-drain-remediate loops rather than manual operator intervention.
- **Stale-Scale Vulnerability in Delayed FP8:** Delayed scaling (`amax_history_len=1024`) removes a reduction pass but clips sudden activation spikes; NVIDIA moved Nemotron-H production runs onto **current scaling** to eliminate stale-scale clipping at 20T-token scale.

## Disclosure Boundaries

- **Primary verified (`T1`–`T3`):** Selene/Eos hardware specs, GB200/GB300 NVL72 specs, **Vera Rubin 7-chip platform** (incl. Groq 3 LPU, AWS EC2 GA Dec 2026), Megatron-Core MoE GB300/GB200 benchmarks (`arXiv:2603.07685`), Nemotron-4 340B parallelism (`6,144` H100s, TP=8, PP=12), Nemotron-H exact per-tensor current-scaling FP8 recipe, NVFP4 12B/10T recipe, LatentMoE (`α=4`), Nemotron 3 Nano/Nano Omni/Super/Ultra architectures, **Nemotron 3.5** suite (`2608.27548`, `2610.33039`, `2610.38095`, `2611.20771`, `2612.02850`), **Star Elastic (`2605.07182`)**, `Nemotron-Labs-Diffusion-8B` / `Nemotron-3.5-Decision-8B`, **Cosmos 3 (`2606.02800`)**, **Cosmos Policy (`2601.16163`)**, **Interactive World Simulation (`2611.06627`)**, Minitron/Puzzle/miniPuzzle, Nemotron-CC, and open-source Megatron-Core/TE/NVSentinel implementations.
- **Announced / unreleased (`T4`):** **Nemotron 4** (`Super`, `Ultra`, `Lightning`) was previewed at GTC Washington, D.C. (late 2026) for long-running coding/enterprise agents with `Nemotron 4 Super` slated for early 2027; no official arXiv technical report or release weights exist as of Dec 2026.
- **Genuinely undisclosed:** Total internal GB200/GB300/Vera Rubin SuperPOD GPU counts deployed for Nemotron 3/3.5 and Cosmos 3 runs, full multi-month fault-rate/MTBF telemetry logs comparable to Meta's Llama 3 Table 5 snapshot, exact NVFP4 layer-exclusion lists for Nemotron 3 Ultra beyond the published 12B/10T ablation, and complete pre-training dataset proportions.
