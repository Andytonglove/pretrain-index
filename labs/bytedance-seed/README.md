---
id: bytedance-seed
name: ByteDance Seed (Doubao / Volcengine)
region: China
openness: hybrid
primary_accelerators:
  - NVIDIA H800 (Hopper) GPUs (MegaScale-MoE 1,440 GPUs)
  - Heterogeneous GPU/CPU fleets (12,288-GPU MegaScale & 10,000-GPU COMET clusters)
interconnects:
  - High-speed RDMA / InfiniBand / NVLink (multi-plane datacenter fabrics)
  - BytePS host CPU/NIC hybrid transport
flagship_models:
  - Doubao-1.5-Pro (2025)
  - Seed1.5-Thinking (2025)
  - Seed-Coder (2025)
  - UltraMem / UltraMemV2 (2024–2025)
  - Hyper-Connections / Frac-Connections (2024–2025)
summary: Distributed-systems titan behind MegaScale (12,288 GPUs, 55.2% MFU, Redis PG init, >90% ETR), ByteCheckpoint (NSDI '25, distinct from Ant Group's FlashCheckpoint), COMET/Flux, MegaScale-MoE FP8 comm, veScale-FSDP RaggedShard, Doubao-1.5-Pro, UltraMemV2, and Frac-Connections.
hardware_fleet:
  - cluster_or_fleet: MegaScale 12K Production Cluster
    accelerators: Data-center NVIDIA GPUs (exact SKU not specified in NSDI '24 abstract)
    scale: 12,288 GPUs
    interconnect: High-speed RDMA fabric (exact switch model undisclosed)
    frameworks:
      - MegaScale (PyTorch/Megatron-LM co-design)
      - Redis non-blocking PG init
      - 2-layer shared-memory tree dataloader
      - CUDA Event Monitor
    models:
      - 175B dense LLM (55.2% MFU, 1.34x vs Megatron-LM)
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: MegaScale-MoE & COMET Hopper Clusters
    accelerators: NVIDIA H800 (Hopper) GPUs
    scale: 1,440 H800 GPUs (MegaScale-MoE); 10,000-GPU-scale production clusters (COMET/Flux)
    interconnect: NVLink + high-speed RDMA fabric
    frameworks:
      - MegaScale-MoE (FP8 E4M3 comm compression)
      - COMET / bytedance/flux
      - ByteCheckpoint (NSDI '25)
      - veScale / veScale-FSDP (RaggedShard)
    models:
      - 352B MoE (MegaScale-MoE, 1.41M tok/s)
      - Doubao-1.5-Pro
      - Seed1.5-Thinking (200B/20B)
      - Seed-Coder (8B, ~6T tokens)
      - UltraMemV2 (120B/2.5B)
    evidence_tier: T3_production_adopted
signature_techniques:
  - in-memory-p2p-and-unified-checkpointing
  - async-checkpointing-and-elastic-recovery
  - silent-data-corruption-and-straggler-mitigation
  - moe-fine-grained-comm-overlap-comet
  - ragged-shard-vescale-fsdp
  - parallel-transformer-blocks
  - sliding-window-and-hybrid-local-global-attention
  - lars-and-lamb-layerwise-adaptive
  - ultramem-sparse-memory-networks
  - hyper-connections-mhc
  - 5d-parallelism-topology-mapping
recipes: []
sources:
  - title: BytePS — A Unified Architecture for Accelerated Distributed DNN Training (OSDI '20)
    url: https://www.usenix.org/conference/osdi20/presentation/jiang
    kind: paper
  - title: BytePS Repository
    url: https://github.com/bytedance/byteps
    kind: repository
  - title: "MegaScale: Scaling Large Language Model Training to More Than 10,000 GPUs"
    url: https://arxiv.org/abs/2402.15627
    kind: paper
  - title: MegaScale USENIX NSDI '24 Presentation
    url: https://www.usenix.org/conference/nsdi24/presentation/jiang-ziheng
    kind: talk
  - title: "ByteCheckpoint: A Unified Checkpointing System for Large Foundation Model Development"
    url: https://arxiv.org/abs/2407.20143
    kind: paper
  - title: ByteCheckpoint USENIX NSDI '25 Presentation
    url: https://www.usenix.org/conference/nsdi25/presentation/wan-borui
    kind: talk
  - title: ByteCheckpoint Repository
    url: https://github.com/ByteDance-Seed/ByteCheckpoint
    kind: repository
  - title: "Comet: Fine-grained Computation-communication Overlapping for Mixture-of-Experts"
    url: https://arxiv.org/abs/2502.19811
    kind: paper
  - title: ByteDance Flux Repository (COMET)
    url: https://github.com/bytedance/flux
    kind: repository
  - title: "MegaScale-MoE: Large-Scale Communication-Efficient Training of Mixture-of-Experts Models in Production"
    url: https://arxiv.org/abs/2505.11432
    kind: paper
  - title: "veScale: Consistent and Efficient Tensor Programming with Eager-Mode SPMD"
    url: https://arxiv.org/abs/2509.07003
    kind: paper
  - title: "veScale-FSDP: Flexible and High-Performance FSDP at Scale"
    url: https://arxiv.org/abs/2602.22437
    kind: paper
  - title: Volcengine veScale Repository
    url: https://github.com/volcengine/veScale
    kind: repository
  - title: Ultra-Sparse Memory Network
    url: https://arxiv.org/abs/2411.12364
    kind: paper
  - title: "UltraMemV2: Memory Networks Scaling to 120B Parameters with Superior Long-Context Learning"
    url: https://arxiv.org/abs/2508.18756
    kind: paper
  - title: Hyper-Connections
    url: https://arxiv.org/abs/2409.19606
    kind: paper
  - title: "Frac-Connections: Fractional Extension of Hyper-Connections"
    url: https://arxiv.org/abs/2503.14125
    kind: paper
  - title: Doubao-1.5-Pro Official Technical Overview
    url: https://seed.bytedance.com/en/special/doubao_1_5_pro
    kind: blog
  - title: "Seed1.5-Thinking: Advancing Superb Reasoning Models with Reinforcement Learning"
    url: https://arxiv.org/abs/2504.13914
    kind: paper
  - title: "Seed-Coder: Let the Code Model Curate Data for Itself"
    url: https://arxiv.org/abs/2506.03524
    kind: paper
---

## Hardware Fleet & Interconnect Topology

ByteDance Seed and Volcengine publish some of the most rigorous systems papers in frontier pre-training — emphasizing end-to-end goodput, MoE communication overlap, and parallelism-agnostic checkpointing across 10,000+ GPU fleets:

- **BytePS (`OSDI '20`):** Foundational hybrid Parameter Server + All-Reduce engine reclaiming spare host CPU and NIC bandwidth on heterogeneous GPU/CPU clusters.
- **MegaScale (`arXiv:2402.15627`, USENIX NSDI '24):** Trained a **`175B` dense LLM on `12,288` GPUs** at **`55.2%` MFU** (`1.34x` vs. Megatron-LM), maintaining **`>90%` effective training time rate (ETR)** through algorithmic-system co-design, Redis non-blocking initialization, tree-based shared-memory data loading, and microsecond CUDA Event monitoring.
- **ByteCheckpoint (`arXiv:2407.20143`, USENIX NSDI '25, `ByteDance-Seed/ByteCheckpoint`):** Production unified checkpointing system using a parallelism-agnostic `.metadata`/`.distcp` layout for **load-time resharding** across TP/PP/FSDP and cluster sizes, plus pinned-RAM D2H copies and async I/O. Achieves an average **`54.20x`** reduction in runtime checkpoint stalls and up to **`9.96x` save / `8.80x` load** speedup. *(Explicit disambiguation: **ByteCheckpoint** is ByteDance's NSDI '25 system; **`FlashCheckpoint`** is a separate feature from **Ant Group / DLRover**, not ByteDance.)*
- **COMET / `bytedance/flux` (`arXiv:2502.19811`) & MegaScale-MoE (`arXiv:2505.11432`):** Deployed across **10,000-GPU-scale** MoE clusters (`COMET` targets MoE comm consuming up to **47%** of step time, delivering **`1.96x` MoE layer** / **`1.71x` end-to-end** speedup). `MegaScale-MoE` scaled a **`352B` MoE** on **`1,440` NVIDIA H800 (Hopper) GPUs** (abstract says Hopper; Figure 12 explicitly names `NVIDIA H800 GPUs`) to **`1.41M` tokens/s** (`1.88x` vs. Megatron-LM; Table 3 MFU drops `32.48% -> 27.89%` under **strong scaling up the GPU count** at fixed global batch size `720`, leaving fewer micro-batches per pipeline and increasing pipeline bubbles).
- **`veScale` (`arXiv:2509.07003`) & `veScale-FSDP` (`arXiv:2602.22437`):** Eager-mode SPMD with single-device-equivalent **distributed RNG** (up to **`2.2x`** vs. TorchTitan, **`-78.4%`** code complexity). `veScale-FSDP` introduces **`RaggedShard`** for zero-copy FSDP supporting block-wise quantization and non-element-wise optimizers (Shampoo, Muon), reaching **`+5% to +66%` throughput** and **`-16% to -30%` memory** across tens of thousands of GPUs.

## Niche & Signature Pre-Training Techniques

1. **MegaScale Co-Design (`arXiv:2402.15627`):** Pairs **Parallel Transformer Blocks (`PTB`) + Sequence Parallelism (`SP`)** to overlap attention/FFN collectives, **Sliding Window Attention (`SWA`)**, and **LAMB** optimizer for large-batch scaling at 12K+ GPUs. Prefetches DP `All-Gather` behind data loading and pipelines `Reduce-Scatter` with backward compute. Replaces `TCPStore` with **Redis** non-blocking PG init (`<5s` on 2,048 GPUs, **`<30s` on `>10,000` GPUs**) and uses a **2-layer shared-memory tree dataloader** (1 host loader -> shared memory -> GPU copies) to avoid redundant HDFS reads.
2. **MegaScale-MoE FP8 Communication Compression (`arXiv:2505.11432`):** Assigns customized parallelism separately to Attention vs. FFN sub-layers with inter- and intra-operator overlap, and compresses collectives via **`FP8 E4M3`** — replacing BF16 TP `reduce-scatter` with FP8 `all-to-all` + FP32 final reduction, and using FP8 `all-gather` for backward gradients.
3. **Doubao-1.5-Pro Ultra-Sparse MoE & 4-Quadrant Co-Design:** Reports **`~7x` performance leverage** (matching/exceeding `Llama-3.1-405B` with ~`1/7th` the active parameters of an equivalent dense model). Serves via **4-Quadrant Disaggregation** (`Prefill/Decode` x `Attention/FFN`) on heterogeneous hardware, **Chunk-PP prefill** (`~60%` Tensor Core utilization), **per-N-tokens per-sequence 8-bit FlashAttention** (MMA/WGMMA), and a native dynamic-resolution **Doubao ViT**.
4. **`UltraMem` & `UltraMemV2` (`arXiv:2411.12364`, `arXiv:2508.18756`):** V1 scaled sparse key-value memory tables to `20M` slots via Tucker-Decomposed Query-Key Retrieval (`TDQKR`) and Implicit Value Expansion (`IVE`) but only matched ~2-expert MoE quality. **UltraMemV2** (`120B` total / `2.5B` active) puts memory layers in *every* block with simplified linear value expansion, PEER-style FFN value processing, fixed init variance, and rebalanced memory-to-FFN compute — hitting **8-expert MoE parity** while beating it on **long-context memorization (`+1.6`)**, **multi-round memorization (`+6.2`)**, and **in-context learning (`+7.9`)**.
5. **`Hyper-Connections` & `Frac-Connections` (`arXiv:2409.19606`, `arXiv:2503.14125`):** ByteDance pioneered **Hyper-Connections (`HC`)** replacing single-stream residual addition with `n` parallel dynamically mixed lanes (which later motivated DeepSeek's Sinkhorn-constrained `mHC`). **Frac-Connections** solves HC's `n x` residual activation memory blowup by **partitioning** the hidden state into fractions instead of expanding width; validated up to a **`7B` MoE on `3T` tokens**.
6. **`Seed1.5-Thinking` & `Seed-Coder`:** **`Seed1.5-Thinking`** (`200B` total / `20B` active) hits `86.7` AIME 2024, `55.0` Codeforces, `77.3` GPQA, and `+8%` win rate vs. DeepSeek-R1 on non-reasoning tasks via dual-track RL + streaming rollouts. **`Seed-Coder`** (`8B`, ~`6T` tokens reported) uses a **model-centric data curation pipeline** where LLMs themselves filter code, minimizing per-language regex/heuristic rules.

## Operational Reliability & Cluster Lessons

- **Exact MegaScale Fault Recovery Timings (NSDI '24):** Collective PG init takes **`<5s`** on 2,048 GPUs and **`<30s`** on `>10,000` GPUs via Redis (eliminating global `TCPStore` barriers). **Failure detection + diagnostic tests take `<10 minutes`**, and **catch-up to pre-crash progress takes `<15 minutes`**, sustaining **`>90%` effective training time rate** over long 12K-GPU runs.
- **Microsecond Straggler Hunting:** MegaScale's **CUDA Event Monitor** records low-overhead CUDA event timers feeding heat-maps and 3D-parallel timeline traces alongside daemon heartbeats to isolate silent stragglers before they stall all 12,288 GPUs.
- **Resharding Without Offline Conversion:** `ByteCheckpoint`'s load-time resharding removes fragile offline conversion bottlenecks when elasticity or failure forces a job to restart on a different GPU count or TP/PP layout.

## Disclosure Boundaries

- **Primary verified (`T1`–`T3`):** `BytePS` (OSDI '20), `MegaScale` (`12,288` GPUs, `175B` dense, `55.2%` MFU, `1.34x` vs. Megatron-LM, `<5s`/`<30s` Redis init, `<10 min` diag, `<15 min` catch-up, `>90%` ETR), `ByteCheckpoint` (`54.20x` avg stall reduction, `9.96x` save / `8.80x` load), `COMET` (`1.96x` layer / `1.71x` e2e on 10K-scale clusters), `MegaScale-MoE` (`1,440` H800/Hopper GPUs, `352B` MoE, `1.41M tok/s`, FP8 E4M3 comm), `veScale` (`2.2x` vs. TorchTitan, `-78.4%` LOC), `veScale-FSDP` (`RaggedShard`, `+5%–66%` throughput, `-16%–30%` memory), `Doubao-1.5-Pro` (`~7x` leverage, 4-quadrant serving, `~60%` Chunk-PP TC util), `UltraMemV2` (`120B/2.5B`, `+1.6/+6.2/+7.9`), `HC`/`Frac-Connections` (`7B` MoE / `3T`), `Seed1.5-Thinking` (`200B/20B`), and `Seed-Coder` (`8B`).
- **Explicitly undisclosed:** Exact GPU counts, switch/NIC models, total pre-training token counts, and raw hardware fault rates for `Doubao-1.5-Pro` and `Seed1.5-Thinking`. Note also that ByteDance's models are mostly closed-weights API products alongside selective open-source systems/models (`Seed-Coder`, `ByteCheckpoint`, `flux`, `veScale`).
