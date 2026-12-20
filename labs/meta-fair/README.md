---
id: meta-fair
name: Meta FAIR & GenAI
region: United States / France / Global
openness: open-weights
primary_accelerators:
  - NVIDIA A100 80GB
  - NVIDIA H100 80GB SXM5 (Grand Teton)
interconnects:
  - NVLink 4 + NVSwitch
  - 400G RoCEv2 (E-ECMP, 16 flows/pair, no-DCQCN deep-buffer spines)
  - Quantum-2 NDR InfiniBand (400G)
  - NCCLX / CTran host-driven collective transport
flagship_models:
  - LLaMA 1 (2023)
  - Llama 2 70B (2023)
  - DINOv2 (2023)
  - Chameleon 7B / 34B (2024)
  - Llama 3 / 3.1 405B (2024)
  - Movie Gen 30B / 13B (2024)
  - Byte Latent Transformer 8B (2024)
  - Llama 4 Scout / Maverick / Behemoth (2025)
  - V-JEPA 2 (2025)
  - DINOv3 7B (2025)
summary: Open-weights leader pairing twin 24,576-H100 Grand Teton RoCEv2 vs InfiniBand parity engineering with 100k+ GPU NCCLX/CTran collectives, PyTorch-native TorchTitan/FSDP2, transparent Llama 3 fault telemetry, iRoPE/MetaP/Behemoth codistillation, DINOv3 Gram anchoring, and BLT byte patching.
hardware_fleet:
  - cluster_or_fleet: RSC (Research SuperCluster)
    accelerators: NVIDIA A100 80GB (2,000 DGX A100 nodes)
    scale: 16,000 A100 GPUs (~5 exaflops mixed-precision)
    interconnect: NVIDIA Quantum InfiniBand (up to 16 Tb/s fabric throughput)
    frameworks:
      - PyTorch
      - FSDP
    models:
      - LLaMA 1 (2,048 A100s, 21 days)
      - Llama 2 (3,311,616 total A100 GPU-hrs)
      - DINOv2
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Twin Grand Teton H100 Clusters (RoCEv2 vs IB)
    accelerators: NVIDIA H100 80GB SXM5 in open OCP Grand Teton chassis (700W)
    scale: Two separate 24,576-H100 clusters (Llama 3 405B ran on up to 16,384 H100s on the RoCEv2 cluster)
    interconnect: Cluster A — 400G RoCEv2 (Arista 7800 spine + Wedge400/Minipack2 OCP leaf, E-ECMP, 16 flows/pair, no DCQCN); Cluster B — Quantum-2 NDR 400G IB
    frameworks:
      - PyTorch FSDP / 4D parallelism ([TP, CP, PP, DP])
      - NCCLX
      - MAST scheduler
      - Tectonic distributed FS
    models:
      - Llama 3 / 3.1 405B
      - Movie Gen (30B video / 13B audio)
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: 100k+ H100 Multi-Pod Training Fleet
    accelerators: NVIDIA H100 80GB SXM5
    scale: 100,000+ H100 GPUs across multi-pod clusters (Llama 4 Behemoth disclosed on 32,000 H100s)
    interconnect: High-radix 400G RoCEv2 / InfiniBand fabrics with custom collective scheduling
    frameworks:
      - NCCLX + CTran
      - torchcomms
      - TorchTitan / FSDP2
    models:
      - Llama 4 Scout / Maverick / Behemoth
      - DINOv3 (7B teacher)
      - V-JEPA 2
    evidence_tier: T3_production_adopted
signature_techniques:
  - rdma-congestion-control-rail-fabrics
  - ncclx-ctran-host-driven-collectives
  - silent-data-corruption-and-straggler-mitigation
  - zero-fsdp-sharding
  - nope-and-hybrid-irope
  - pretraining-logit-distillation
  - early-fusion-native-multimodal-chameleon
  - qk-norm
  - z-loss
  - dinov3-gram-anchoring
  - byte-latent-and-dynamic-patching
  - v-jepa-2-latent-video-world-models
  - sequence-length-curriculum
  - checkpoint-averaging-wsm
recipes:
  - llama-3-stack
  - llama-4-stack
  - dinov3-stack
  - v-jepa-2-stack
sources:
  - title: LLaMA — Open and Efficient Foundation Language Models
    url: https://arxiv.org/abs/2302.13971
    kind: paper
  - title: Llama 2 — Open Foundation and Fine-Tuned Chat Models
    url: https://arxiv.org/abs/2307.09288
    kind: paper
  - title: The Llama 3 Herd of Models
    url: https://arxiv.org/abs/2407.21783
    kind: paper
  - title: The Llama 4 Herd Release Blog
    url: https://ai.meta.com/blog/llama-4-multimodal-intelligence/
    kind: blog
  - title: Llama 4 Model Card (meta-llama/llama-models)
    url: https://github.com/meta-llama/llama-models/blob/main/models/llama4/MODEL_CARD.md
    kind: repository
  - title: Building Meta's GenAI Infrastructure (Twin 24,576-H100 Clusters)
    url: https://engineering.fb.com/2024/03/12/data-center-engineering/building-metas-genai-infrastructure/
    kind: blog
  - title: TorchTitan — One-Stop PyTorch Native Solution for Production LLM Pre-Training
    url: https://arxiv.org/abs/2410.06511
    kind: paper
  - title: TorchTitan Repository
    url: https://github.com/pytorch/torchtitan
    kind: repository
  - title: Collective Communication for 100k+ GPUs (NCCLX + CTran)
    url: https://arxiv.org/abs/2510.20171
    kind: paper
  - title: Chameleon — Mixed-Modal Early-Fusion Foundation Models
    url: https://arxiv.org/abs/2405.09818
    kind: paper
  - title: DINOv2 — Learning Robust Visual Features without Supervision
    url: https://arxiv.org/abs/2304.07193
    kind: paper
  - title: DINOv3 (Gram Anchoring)
    url: https://arxiv.org/abs/2508.10104
    kind: paper
  - title: V-JEPA 2 — Self-Supervised Video Models Enable Understanding, Prediction and Planning
    url: https://arxiv.org/abs/2506.09985
    kind: paper
  - title: Movie Gen — A Cast of Media Foundation Models
    url: https://arxiv.org/abs/2410.13720
    kind: paper
  - title: Byte Latent Transformer — Patches Scale Better Than Tokens
    url: https://arxiv.org/abs/2412.09871
    kind: paper
---

## Hardware Fleet & Interconnect Topology

Meta uniquely ran controlled hyperscale A/B experiments between commodity Ethernet (**RoCEv2**) and **Quantum-2 InfiniBand** at twin **24,576-GPU** scale using its open OCP **Grand Teton** server chassis before expanding past 100,000+ GPUs.

| Cluster | Hardware | Scale | Interconnect & Fabric | Software / Storage / Scheduler | Key Models |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **RSC** (2022–2023) | 2,000 DGX A100 (80GB) | **16,000 A100** (~5 EF mixed) | Quantum InfiniBand (up to 16 Tb/s fabric) | PyTorch, FSDP | LLaMA 1 (2,048 A100s, ~380 tok/s/GPU on 65B), Llama 2 (**3,311,616 A100 GPU-hrs**), DINOv2 |
| **Grand Teton Cluster A (RoCEv2)** (2024) | OCP Grand Teton (700W H100 SXM5) | **24,576 H100** | 400G Ethernet, Arista 7800 spine + Wedge400/Minipack2 OCP leaf (**no DCQCN**) | **NCCLX**, PyTorch FSDP/4D (`[TP,CP,PP,DP]`), **MAST**, **Tectonic** | **Llama 3 405B** (16,384 H100s) |
| **Grand Teton Cluster B (IB)** (2024) | OCP Grand Teton (700W H100 SXM5) | **24,576 H100** | Quantum-2 NDR 400G InfiniBand | Same PyTorch/MAST/Tectonic stack | Parity baseline & GenAI runs (Movie Gen) |
| **100k+ Multi-Pod Fleet** (2025) | H100 SXM5 multi-pod | **100,000+ H100** (Behemoth disclosed on **32,000 H100s**) | High-radix 400G RoCEv2 / IB | **NCCLX + CTran**, `torchcomms`, **TorchTitan / FSDP2** | Llama 4 Scout/Maverick/Behemoth (~**390 TFLOPs/GPU** FP8), DINOv3, V-JEPA 2 |

### Network, Storage & Framework Stack
- **No-DCQCN Deep-Buffer RoCEv2:** Contrary to standard lossless Ethernet recipes relying on DCQCN (ECN + rate-limiting), Meta disabled DCQCN to avoid cascading backpressure and firmware pathologies. Instead, it achieved parity with Quantum-2 InfiniBand via three pillars: **16 network flows per GPU pair** in NCCLX, **Enhanced ECMP (E-ECMP)** hashing on extra RoCE packet headers to spray elephant flows, and **deep-buffer spine switches** absorbing synchronized collective bursts.
- **NCCLX & CTran (`arXiv:2510.20171`):** Meta's 100k+ GPU fork/extension of NCCL. **CTran** offloads collective scheduling onto **CPU background threads**, providing zero-copy, **SM-free transfers** across NVLink, IB, RoCE, and TCP without stealing GPU SMs for small/medium messages. It shrinks communicator **init/recovery from minutes to seconds** and supports GPU-resident dynamic `AllToAllv` for MoE.
- **TorchTitan & FSDP2 (`arXiv:2410.06511`):** PyTorch-native 4D parallelism (`FSDP2/HSDP + TP/SP + PP + CP/EP`) built on `DTensor` and `DeviceMesh`. Switching from FSDP1 flat parameters to per-parameter `DTensor` sharding lowers per-GPU memory overhead by **~7%** and speeds training by **~1.5%** (measured on Llama 2 7B).
- **Storage & Scheduling:** **Tectonic** distributed filesystem handles PB-scale datasets and multi-TB/s burst checkpoints; **MAST** provides global ML job scheduling and automated eviction.

## Niche & Signature Pre-Training Techniques

- **Llama 3 6-Stage Context Extension & Final Annealing (`arXiv:2407.21783`):** Data mix of **50% general knowledge, 25% math/reasoning, 17% code, 8% multilingual**. Initial 8K pre-training (~15T tokens) → **8K → 128K in 6 incremental stages** over ~800B tokens (gating each jump on short-context recovery + needle-in-a-haystack checks) → **final annealing** over the last ~40M tokens at 128K with linear LR decay to 0, upsampled HQ math/code, and **Polyak checkpoint averaging**.
- **Llama 4 Herd (`Scout / Maverick / Behemoth`):**
  - *Scout* (`109B` total / `17B` active, 16 routed + 1 shared expert, 10M ctx, ~40T tokens per official `meta-llama/llama-models` model card), *Maverick* (`400B` total / `17B` active, 128 routed + 1 shared expert, alternating dense/MoE, 1M ctx, ~22T tokens per official model card), and *Behemoth* (`~2T` total / `288B` active, 16 experts, teacher).
  - **iRoPE + Inference Attention Temperature Scaling:** Interleaves RoPE (chunked/local) and **NoPE** layers, paired with position-dependent inference-time temperature scaling on NoPE layers to keep softmax entropy sharp to 10M context.
  - **Online Codistillation from Behemoth:** Amortizes forward passes of the ~2T teacher across student training using a **dynamic loss function** balancing soft teacher logits and hard token targets.
  - **MetaP:** Internal hyperparameter transfer rule (analogous to µP) transferring per-layer LRs/inits across widths, depths, and batch sizes (*equations undisclosed*).
- **Chameleon Dual Stabilization (`arXiv:2405.09818`):** Early-fusion discrete-token multimodal AR models (7B/34B) experience severe logit explosion as text/image/code modalities compete via weight growth. Meta stabilized training by pairing **QK-Norm** with output softmax **`z-loss`**.
- **DINOv3 Gram Anchoring (`arXiv:2508.10104`):** Fixes **long-schedule dense feature degradation** in self-supervised ViTs (7B teacher on LVD-1689M, axial 2D RoPE with jitter). Global CLS metrics keep improving while dense patch features degrade past ~200K–1M steps; adding a Frobenius loss between L2-normalized student and earlier EMA "Gram teacher" patch Gram matrices ($\mathcal{L}_{\text{Gram}} = \|X_S X_S^T - X_G X_G^T\|_F^2$) around step 1M (synced periodically) restores crisp dense representations.
- **Byte Latent Transformer (`arXiv:2412.09871`):** Tokenizer-free byte-level LLM scaled to **8B params / 4T bytes** using a lightweight ~100M local byte-entropy model to form variable-length patches (long on predictable text, short on code/rare scripts) plus byte n-gram hash embeddings — matching Llama 3 8B quality at up to **50% fewer inference FLOPs**.
- **V-JEPA 2 & Movie Gen:** V-JEPA 2 scales action-free ViT-g latent predictive pre-training past 1M hrs of unlabeled video, enabling zero-shot MPC robot planning after <62 hrs of unlabeled DROID trajectories (`V-JEPA 2-AC`). Movie Gen trains 30B video + 13B audio flow-matching transformers over a temporal autoencoder (TAE).

## Operational Reliability & Cluster Lessons

Meta published the industry's most transparent frontier fault breakdown: a **54-day snapshot of Llama 3 405B on 16,384 H100s** (`arXiv:2407.21783` Section 3.3.4 / Table 5).

- **466 total interruptions in 54 days:** **47 planned** (firmware/maintenance) + **419 unexpected** (~1 crash every **3 hours**, ~7.8/day).
- **Automation payoff:** Automated diagnostics, fast checkpointing, and lemon-node eviction required only **3 manual human interventions** across 54 days, achieving **>90% effective training time**.
- **Hardware dominance:** **~78%** of unexpected crashes were hardware faults. Major buckets among the 419 unexpected events: **Faulty GPU** (148 events), **GPU HBM3 Memory** (72, 17.2%), **Software Bug** (54, 12.9%), **Network Switch / Cable** (35, 8.4%), **Host Maintenance** (32, 7.6%), **GPU SRAM Memory** (19, 4.5%), **GPU System Processor** (17, 4.1%), **NIC** (7, 1.7%), **NCCL Watchdog Timeouts** (7, 1.7%), **Silent Data Corruption** (6, 1.4%), and **Thermal Interface / Sensor** (6, 1.4%), plus **CPU** (2, 0.5%) and 14 events across **SSD** (3, 0.7%), **Power Supply** (3, 0.7%), **Server Chassis** (2, 0.5%), **IO Expansion Board** (2, 0.5%), **Dependency** (2, 0.5%), and **System Memory** (2, 0.5%). *(Note: Meta's published Table 5 prints `30.1%` for the 148-event `Faulty GPU` row, whereas `148 / 419 = 35.3%`; raw event counts are authoritative.)*
- **Lesson for 100k+ GPUs:** At 100k+ scale, communicator initialization/teardown becomes the dominant recovery bottleneck — directly motivating **NCCLX/CTran**'s minute-to-second communicator reset optimization.

## Disclosure Boundaries

- **Primary verified (`T1`–`T3`):** RSC/Grand Teton twin 24,576-H100 topology, E-ECMP + 16 flows/pair + no-DCQCN RoCEv2 design, Llama 1/2/3/Chameleon/DINOv2/DINOv3/V-JEPA 2/Movie Gen/BLT papers, exact Llama 3 54-day Table 5 failure counts, TorchTitan/FSDP2 benchmarks, NCCLX/CTran (`arXiv:2510.20171`), and Llama 4 `390 TFLOPs/GPU` FP8 on 32K H100s.
- **Secondary / release-blog disclosures (`T3`–`T4`):** Llama 4 Scout/Maverick/Behemoth architecture summary and ~40T/~22T token counts via the release blog and official `meta-llama/llama-models` model card (no full arXiv technical report yet).
- **Genuinely undisclosed:** Exact equations for **MetaP**, exact FP8 scaling granularity/recipe used in Llama 4, full pre-training token dataset recipes/sources for Llama 3 & 4, and fault-rate/MTBF telemetry for the 100k+ GPU Llama 4 runs (including Behemoth's final release status).
