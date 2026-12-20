---
id: meta-fair
name: Meta FAIR & Meta Superintelligence Labs (MSL)
region: United States / France / Global
openness: hybrid
primary_accelerators:
  - NVIDIA A100 80GB
  - NVIDIA H100 80GB SXM5 (Grand Teton)
  - NVIDIA GB200 NVL72 (Catalina)
  - NVIDIA GB300 NVL72 (Clemente)
  - NVIDIA Vera Rubin NVL72 (San Miguel, upcoming)
  - AMD Instinct (up to 6 GW multi-year agreement)
  - Meta MTIA 300 / 400 / 450 / 500
interconnects:
  - NVLink 4 / NVLink 5 + NVSwitch
  - 400G RoCEv2 (E-ECMP, 16 flows/pair, no-DCQCN deep-buffer spines)
  - MetaRoCE (lossy commodity Ethernet, 256-bit SACK, no PFC)
  - Backend Aggregation (BAG, 16–48 Pbps bridging DSF/NSF)
  - Quantum-2 NDR InfiniBand (400G)
  - NCCLX / CTran host-driven collective transport + HCCL (MTIA 300)
flagship_models:
  - LLaMA 1 (2023)
  - Llama 2 70B (2023)
  - DINOv2 (2023)
  - Chameleon 7B / 34B (2024)
  - Llama 3 / 3.1 405B (2024)
  - Movie Gen 30B / 13B (2024)
  - Byte Latent Transformer 8B (2024)
  - Llama 4 Scout / Maverick (2025; Behemoth internal/unreleased)
  - V-JEPA 2 (2025) & V-JEPA 2.1 (2026)
  - DINOv3 7B (2025)
  - Fast Byte Latent Transformer (2026)
  - Muse Spark / Muse Wonder / Muse Image 2 & Video 2 (2026, MSL closed frontier)
  - Muse-Spark-Open-816B-A42B (2026, HF-gated)
  - Muse-Glimmer-30B / Muse-Glimmer-1.5-30B (2026, Apache 2.0)
summary: Meta FAIR and MSL span twin 24,576-H100 Grand Teton parity tests, the gigawatt-scale Prometheus supercluster (GB200 Catalina, GB300 Clemente, Vera Rubin San Miguel, BAG), lossy MetaRoCE Ethernet, MTIA 300–500 custom silicon, NCCLX/CTran, TorchTitan/FSDP2, TLX, Monarch, and the Llama, DINOv3, V-JEPA 2.1, Fast BLT, and Muse model families.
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
      - Llama 4 Scout / Maverick / Behemoth (internal)
      - DINOv3 (7B teacher)
      - V-JEPA 2
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Prometheus Gigawatt-Scale Supercluster (New Albany, OH)
    accelerators: NVIDIA GB200 NVL72 (Catalina, 2-rack Ariel), GB300 NVL72 (Clemente, 1-rack), Vera Rubin NVL72 (San Miguel, upcoming)
    scale: Phase 1 complete; scaling toward ~1 million GPUs (32,768 active-GPU run uses 523 NVL72 racks / 37,656 GPUs with 64-of-72 redundancy)
    interconnect: NVLink 5 / Vera Rubin NVLink copper domains + Backend Aggregation (BAG, 16–48 Pbps bridging DSF/NSF) + MetaRoCE / 800G ConnectX-8 SuperNICs
    frameworks:
      - NCCLX + CTran
      - PAFT (Parallelism-Aware Fault Tolerance)
      - TLX + PyTorch Monarch
      - Dynamo Dimmer power capping
    models:
      - Muse Spark
      - Muse Wonder
      - Muse Image 2 / Muse Video 2
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Meta Custom Silicon & Follow-On Fleet (MTIA / Hyperion / AMD)
    accelerators: MTIA 300 (R&R training, production) / MTIA 400, 450, 500 (GenAI inference-first + training); Hyperion follow-on site (Richland Parish, LA)
    scale: 4 MTIA generations in 2 years; up to 6 GW AMD Instinct agreement; up to 6.6 GW nuclear energy agreements
    interconnect: MTIA 300 on-chip NIC chiplets + HCCL collective library; Hyperion follows Prometheus closed-loop liquid-cooled blueprint
    frameworks:
      - HCCL (MTIA 300)
      - TLX (NVIDIA & AMD GPUs)
    models:
      - Ranking & Recommendation (R&R) production models
      - GenAI inference & future training workloads
    evidence_tier: T3_production_adopted
signature_techniques:
  - rdma-congestion-control-rail-fabrics
  - ncclx-ctran-host-driven-collectives
  - silent-data-corruption-and-straggler-mitigation
  - async-checkpointing-and-elastic-recovery
  - in-memory-p2p-and-unified-checkpointing
  - triton-tile-compiler-kernel-codesign
  - zero-fsdp-sharding
  - nope-and-hybrid-irope
  - pretraining-logit-distillation
  - early-fusion-native-multimodal-chameleon
  - transfusion-and-bagel-unified-ar-diffusion
  - qk-norm
  - z-loss
  - logit-softcapping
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
  - title: "Building Prometheus: How Backend Aggregation Enables Gigawatt-Scale AI Clusters"
    url: https://engineering.fb.com/2026/02/09/data-center-engineering/building-prometheus-how-backend-aggregation-enables-gigawatt-scale-ai-clusters/
    kind: blog
  - title: "Inside Prometheus: Meta's Gigawatt-Scale Supercluster"
    url: https://engineering.fb.com/2026/10/19/data-center-engineering/inside-prometheus-meta-gigawatt-scale-supercluster/
    kind: blog
  - title: "MetaRoCE: A Clean-Sheet RDMA Transport for AI Ethernet"
    url: https://engineering.fb.com/2026/08/24/networking-traffic/metaroce-rdma-transport-ai-ethernet/
    kind: blog
  - title: "OCP Summit 2026: Powering AI with Open Innovations in Scale-Up, Scale-Out, and Scale-Across Networks"
    url: https://engineering.fb.com/2026/10/12/open-source/ocp-summit-2026-powering-ai-with-open-innovations-in-scale-up-scale-out-and-scale-across-networks/
    kind: blog
  - title: "OCP Summit 2026: Meta Networking Talks"
    url: https://engineering.fb.com/2026/10/26/open-source/ocp-summit-2026-meta-networking-talks/
    kind: blog
  - title: "Expanding Meta's Custom Silicon to Power Our AI Workloads (MTIA 300–500)"
    url: https://about.fb.com/news/2026/03/expanding-metas-custom-silicon-to-power-our-ai-workloads/
    kind: blog
  - title: "MTIA 300: Meta's Training Chip with Built-In NICs"
    url: https://engineering.fb.com/2026/08/24/networking-traffic/mtia-300-meta-training-chip-built-in-nics/
    kind: blog
  - title: Meta and AMD Partner on Long-Term AI Infrastructure Agreement (up to 6 GW)
    url: https://about.fb.com/news/2026/02/meta-amd-partner-longterm-ai-infrastructure-agreement/
    kind: blog
  - title: Meta Partners with Arm to Develop New Class of Data Center Silicon
    url: https://about.fb.com/news/2026/03/meta-partners-with-arm-to-develop-new-class-of-data-center-silicon/
    kind: blog
  - title: Meta Partners with Broadcom to Co-Develop Custom AI Silicon
    url: https://about.fb.com/news/2026/04/meta-partners-with-broadcom-to-co-develop-custom-ai-silicon/
    kind: blog
  - title: Meta Nuclear Energy Projects Power American AI Leadership (up to 6.6 GW)
    url: https://about.fb.com/news/2026/01/meta-nuclear-energy-projects-power-american-ai-leadership/
    kind: blog
  - title: "TLX: A Hardware-Native GPU Compiler for Production ML"
    url: https://engineering.fb.com/2026/11/10/open-source/tlx-a-hardware-native-gpu-compiler-for-production-ml/
    kind: blog
  - title: PyTorch Monarch Repository
    url: https://github.com/meta-pytorch/monarch
    kind: repository
  - title: Introducing Muse Spark from Meta Superintelligence Labs
    url: https://about.fb.com/news/2026/04/introducing-muse-spark-meta-superintelligence-labs/
    kind: blog
  - title: Introducing Muse Personal AI Agent
    url: https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/
    kind: blog
  - title: Introducing Muse Wonder Models
    url: https://about.fb.com/news/2026/10/introducing-muse-wonder-models/
    kind: blog
  - title: Introducing Muse Image 2 and Muse Video 2
    url: https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/
    kind: blog
  - title: Meta 2026 Highlights (AI Glasses, Data Centers, Muse)
    url: https://about.fb.com/news/2026/12/meta-2026-highlights-ai-glasses-data-centers-muse-youth-well-being/
    kind: blog
  - title: meta-models/Muse-Glimmer-30B (Apache 2.0)
    url: https://huggingface.co/meta-models/Muse-Glimmer-30B
    kind: repository
  - title: meta-models/Muse-Glimmer-1.5-30B (Apache 2.0)
    url: https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B
    kind: repository
  - title: "Beyond Language Modeling: An Exploration of Multimodal Pretraining"
    url: https://arxiv.org/abs/2603.03276
    kind: paper
  - title: "V-JEPA 2.1: Unlocking Dense Features in Video Self-Supervised Learning"
    url: https://arxiv.org/abs/2603.14482
    kind: paper
  - title: "Fast Byte Latent Transformer"
    url: https://arxiv.org/abs/2605.08044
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
| **Prometheus (New Albany, OH)** (2026) | **Catalina** (GB200 NVL72, 2-rack Ariel), **Clemente** (GB300 NVL72, 1-rack), **San Miguel** (Vera Rubin NVL72, upcoming) | Phase 1 complete; scaling toward **~1M GPUs** (32,768 active = 523 NVL72 racks / 37,656 GPUs) | **Backend Aggregation (BAG)** 16–48 Pbps bridging DSF/NSF + **MetaRoCE** + 800G ConnectX-8 | **NCCLX/CTran**, **PAFT**, **Dynamo Dimmer**, **TLX**, **Monarch** | **Muse Spark**, **Muse Wonder**, Muse Image 2 / Video 2 |
| **Hyperion (Richland Parish, LA)** (upcoming) | Closed-loop liquid-cooled Prometheus blueprint | Multi-GW follow-on (Entergy grid tie-in) | Prometheus BAG / MetaRoCE blueprint | Same MSL training stack | Future frontier training |

### Prometheus Rack Architectures (Oct 2026)
- **Catalina (GB200 NVL72, Ariel 2-rack variant):** 36 GPUs/rack linked via NVLink into a 72-GPU domain, **576 TB/s** peak aggregate memory bandwidth, **~120 kW** across the two-rack pair, ORv3 chassis.
- **Clemente (GB300 NVL72, single-rack):** **288 GB HBM/GPU** (`1.5×` vs GB200's 192 GB), **`1.5×` dense FP4 throughput**, **`~2×` attention/softmax acceleration**, native **800G ConnectX-8 SuperNICs**, 2:1 GPU:CPU ratio, modular AALC or FLC liquid cooling.
- **San Miguel (Vera Rubin NVL72, upcoming):** 72 Vera Rubin GPUs, **288 GB HBM4** (`19.2 TB/s`/GPU), **`2.52 peak EFLOPS FP4`** and **`1.26 peak EFLOPS FP8`** training/rack, **`216 TB/s` peak NVLink** (`3 TB/s` bidir/GPU), **~1,500 TB/s** aggregate memory bandwidth, **`>170 kW`/rack** fully liquid-cooled, **`10–20%` perf/watt** gain over GB300 NVL72. *(Note: Meta reports rack-deployment NVLink figures of `3 TB/s` / `216 TB/s`, versus NVIDIA's platform datasheet specs of `3.6 TB/s` / `260 TB/s` NVLink 6.)*

### Custom Silicon, Partnerships & Power (2026)
- **MTIA 300 / 400 / 450 / 500:** Four new MTIA generations planned on a ≤6-month cadence over 2 years. **MTIA 300** (in production for ranking & recommendation training) is Meta's first training chip with **on-chip built-in NIC chiplets and communication-offloading engines**, co-designed with the **HCCL** collective library to unblock embedding-table `AllReduce`/`AllToAll`/`AllGather` bottlenecks (>99% of R&R parameters). **MTIA 400/450/500** are GenAI inference-first chips capable of R&R and GenAI training with drop-in modular rack compatibility.
- **Strategic Silicon & Energy Agreements:** Multi-year **AMD Instinct** deal for **up to 6 GW** (Feb 2026), custom **Arm** data-center CPU co-development (Mar 2026), expanded multi-generation **Broadcom** MTIA co-development (Apr 2026), and **nuclear energy** agreements unlocking **up to 6.6 GW** (Jan 2026).

### Network, Storage & Framework Stack
- **No-DCQCN Deep-Buffer RoCEv2 (2024):** Contrary to standard lossless Ethernet recipes relying on DCQCN (ECN + rate-limiting), Meta disabled DCQCN to avoid cascading backpressure and firmware pathologies. Instead, it achieved parity with Quantum-2 InfiniBand via three pillars: **16 network flows per GPU pair** in NCCLX, **Enhanced ECMP (E-ECMP)** hashing on extra RoCE packet headers to spray elephant flows, and **deep-buffer spine switches** absorbing synchronized collective bursts.
- **Backend Aggregation (BAG, Feb 2026):** Centralized Ethernet super-spine layer bridging **Disaggregated Schedule Fabric (DSF)** and **Non-Scheduled Fabric (NSF)** across multiple buildings and regions, providing **16–48 Pbps** inter-BAG capacity per region pair.
- **MetaRoCE (Aug 2026):** Clean-sheet RDMA transport over **lossy commodity Ethernet** (**no PFC, no pause frames**), with specification, reference software, and compliance suite contributed to OCP. Built on four pillars: (1) **native out-of-order delivery** (no reorder buffer; direct-to-destination placement for Writes and Sends), (2) **native NIC-driven multipathing** (per-packet spraying via distinct UDP source-port ECMP entropy + multiplane selection), (3) **loss tolerance via 256-bit SACK bitvector** per ordered path (retransmitting only the exact missing packet), and (4) **dual-sided congestion control** (sender ECN-AIMD + receiver fair-share rate hints).
- **NCCLX & CTran (`arXiv:2510.20171`):** Meta's 100k+ GPU fork/extension of NCCL. **CTran** offloads collective scheduling onto **CPU background threads**, providing zero-copy, **SM-free transfers** across NVLink, IB, RoCE, and TCP without stealing GPU SMs for small/medium messages. It shrinks communicator **init/recovery from minutes to seconds** and supports GPU-resident dynamic `AllToAllv` for MoE.
- **TorchTitan & FSDP2 (`arXiv:2410.06511`):** PyTorch-native 4D parallelism (`FSDP2/HSDP + TP/SP + PP + CP/EP`) built on `DTensor` and `DeviceMesh`. Switching from FSDP1 flat parameters to per-parameter `DTensor` sharding lowers per-GPU memory overhead by **~7%** and speeds training by **~1.5%** (measured on Llama 2 7B).
- **TLX — Triton Low-Level Extensions (Nov 2026) & PyTorch Monarch:** **TLX** extends Triton with explicit warp-group specialization, async memory movement, tensor memory, and cluster-level execution across both **NVIDIA and AMD GPUs**, deployed in RecSys and large-scale LLM pre-training. **Monarch** (`meta-pytorch/monarch`) provides Meta's single-controller distributed PyTorch framework.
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
- **V-JEPA 2 / 2.1 & Movie Gen:** V-JEPA 2 scales action-free ViT-g latent predictive pre-training past 1M hrs of unlabeled video, enabling zero-shot MPC robot planning after <62 hrs of unlabeled DROID trajectories (`V-JEPA 2-AC`). **V-JEPA 2.1 (`arXiv:2603.14482`, Mar 2026)** unlocks dense features via four pillars: **dense predictive loss** (both visible and masked tokens contribute), **deep self-supervision** across intermediate encoder layers, **multi-modal tokenizers** (unified image+video), and model/data scaling — reaching `7.71 mAP` Ego4D STA, `40.8 R@5` EPIC-KITCHENS, **`+20 pt` real-robot grasping success over V-JEPA-2 AC**, `5.687 ATE` TartanDrive, `0.307 RMSE` NYUv2 linear-probe depth, and `77.7` SSv2. Movie Gen trains 30B video + 13B audio flow-matching transformers over a temporal autoencoder (TAE).
- **Fast Byte Latent Transformer (`arXiv:2605.08044`, May 2026):** Resolves BLT's slow byte-by-byte decoding via **BLT-D** (auxiliary block-wise diffusion loss for parallel multi-byte generation), **BLT-S** (local decoder self-speculation past patch boundaries with one full-model verification pass), and **BLT-DV** (diffusion + AR verification), cutting estimated generation memory-bandwidth cost by **>50%** vs BLT.
- **Beyond Language Modeling — Multimodal Pre-Training (`arXiv:2603.03276`, Mar 2026):** Controlled from-scratch **Transfusion** (AR text + diffusion vision) experiments showing: (i) **Representation Autoencoders (RAE)** excel at both understanding and generation, (ii) visual-language synergy, (iii) emergent world modeling, and (iv) **MoE harmonizes scaling asymmetry** (IsoFLOP curves show **vision is far more data-hungry than language**) via natural modality specialization.
- **2026 Muse Model Family (Meta Superintelligence Labs):** Meta pivoted its frontier branding from Llama to **Muse** — shipping closed frontier models **Muse Spark** (Apr 2026), **Muse Personal AI Agent** (Sep 2026), **Muse Wonder** (Oct 2026, trained on Prometheus Phase 1), and **Muse Image 2 / Muse Video 2** (Dec 2026). On Hugging Face, Meta released the gated **`meta-models/Muse-Spark-Open-816B-A42B`** (+ `-NVFP4`, Nov 2026) and the Apache 2.0 dense multimodal **`Muse-Glimmer-30B`** (Aug 2026, 128K ctx) / **`Muse-Glimmer-1.5-30B`** (Dec 2026, 1M ctx, 52L, strict 3:1 iRoPE, `final_logit_softcapping=20.0`, 50L vision 3:1 window:full; see [muse-glimmer.md](models/muse-glimmer.md)).

## Operational Reliability & Cluster Lessons

Meta published the industry's most transparent Hopper fault breakdown: a **54-day snapshot of Llama 3 405B on 16,384 H100s** (`arXiv:2407.21783` Section 3.3.4 / Table 5), followed by **2026 gigawatt-scale Prometheus telemetry**.

- **Prometheus Goodput & MTBI (Oct 2026):** Achieved **`>85%` pre-training goodput** and **`>90%` RL goodput** on **Muse Wonder**. Wall-clock **MTBI** improved from **~47k GPU-hours to `>54k GPU-hours`** after firmware fixes.
- **64-of-72 In-Rack Redundancy:** For a **32,768 active-GPU** job, Prometheus provisions **523 NVL72 racks (`37,656` GPUs, ~13% overhead)** — 11% from 64-of-72 slice geometry plus ~2% whole-rack spares. Each NVL72 domain contains **5,184** differential-pair 200 Gbps copper links.
- **PAFT, Async Checkpointing & Dynamo Dimmer:** **Parallelism-Aware Fault Tolerance (PAFT)** isolates single data-parallel replica faults onto spares while remaining replicas repeat the step rather than halting the entire job. Multi-tier storage combines **delta + in-memory async checkpointing**. **Dynamo Dimmer** enforces cluster-wide dynamic GPU power capping to ride multi-tens-of-MW swings in seconds, reinforced by rack BBUs, CBUs, and facility BESS.
- **466 total interruptions in 54 days (Llama 3 405B, 16,384 H100s):** **47 planned** (firmware/maintenance) + **419 unexpected** (~1 crash every **3 hours**, ~7.8/day).
- **Automation payoff:** Automated diagnostics, fast checkpointing, and lemon-node eviction required only **3 manual human interventions** across 54 days, achieving **>90% effective training time**.
- **Hardware dominance:** **~78%** of unexpected crashes were hardware faults. Major buckets among the 419 unexpected events: **Faulty GPU** (148 events), **GPU HBM3 Memory** (72, 17.2%), **Software Bug** (54, 12.9%), **Network Switch / Cable** (35, 8.4%), **Host Maintenance** (32, 7.6%), **GPU SRAM Memory** (19, 4.5%), **GPU System Processor** (17, 4.1%), **NIC** (7, 1.7%), **NCCL Watchdog Timeouts** (7, 1.7%), **Silent Data Corruption** (6, 1.4%), and **Thermal Interface / Sensor** (6, 1.4%), plus **CPU** (2, 0.5%) and 14 events across **SSD** (3, 0.7%), **Power Supply** (3, 0.7%), **Server Chassis** (2, 0.5%), **IO Expansion Board** (2, 0.5%), **Dependency** (2, 0.5%), and **System Memory** (2, 0.5%). *(Note: Meta's published Table 5 prints `30.1%` for the 148-event `Faulty GPU` row, whereas `148 / 419 = 35.3%`; raw event counts are authoritative.)*
- **Lesson for 100k+ GPUs:** At 100k+ scale, communicator initialization/teardown becomes the dominant recovery bottleneck — directly motivating **NCCLX/CTran**'s minute-to-second communicator reset optimization.

## Disclosure Boundaries

- **Primary verified (`T1`–`T3`):** RSC/Grand Teton twin 24,576-H100 topology, E-ECMP + 16 flows/pair + no-DCQCN RoCEv2 design, Prometheus **Catalina/Clemente/San Miguel**, **BAG** (16–48 Pbps), **`>85%` pre-train / `>90%` RL goodput**, **`47k → >54k` GPU-hr MTBI**, 64-of-72 rack redundancy, **PAFT**, **Dynamo Dimmer**, **MetaRoCE** (256-bit SACK, no PFC), **MTIA 300–500** (+ on-chip NIC/HCCL), AMD 6 GW / Arm / Broadcom / nuclear 6.6 GW deals, **TLX**, **Monarch**, Apache 2.0 `Muse-Glimmer-30B` / `1.5-30B` configs, Llama 1/2/3/Chameleon/DINOv2/DINOv3/V-JEPA 2/2.1/Movie Gen/BLT/Fast BLT/`2603.03276` papers, exact Llama 3 54-day Table 5 failure counts, TorchTitan/FSDP2 benchmarks, NCCLX/CTran (`arXiv:2510.20171`), and Llama 4 `390 TFLOPs/GPU` FP8 on 32K H100s.
- **Secondary / gated disclosures (`T3`–`T4`):** Llama 4 Scout/Maverick architecture summary and ~40T/~22T token counts via release blog and official model card (no full arXiv report). **`meta-models/Muse-Spark-Open-816B-A42B`** (+ `-NVFP4`) is **HF-gated** (returns HTTP 401 without a token), so `816B`/`42B` parameter counts reflect the official repo name and secondary summaries rather than raw public `config.json` inspection.
- **Genuinely undisclosed / unreleased:** **Llama 4 Behemoth (~2T / 288B active)** was never publicly released or issued as open weights in 2025 or 2026 (internal/delayed teacher). **No Llama 5 / "Avocado"** shipped publicly in 2026. Muse Spark / Muse Wonder parameter counts, architectures, and pre-training token budgets remain closed. Exact equations for **MetaP**, exact FP8 scaling granularity/recipe in Llama 4, and full dataset mixes for Llama 3/4/Muse also remain undisclosed.
