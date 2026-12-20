---
id: deepseek
name: DeepSeek-AI
region: China
openness: open-weights
primary_accelerators:
  - NVIDIA A100 (PCIe)
  - NVIDIA H800 80GB SXM5
  - Next-gen domestic Chinese accelerators (UE8M0 alignment)
interconnects:
  - 8-plane 400G InfiniBand Multi-Plane Fat-Tree (CX7)
  - NVLink 400 GB/s (export-restricted H800)
  - 400 Gbps RoCEv2 Ethernet (dedicated 3FS storage plane)
  - PCIe + CPU HFReduce (Fire-Flyer 2 A100)
flagship_models:
  - DeepSeek-LLM (2024)
  - DeepSeek-V2 (2024)
  - DeepSeek-V3 (2024)
  - DeepSeek-R1 (2025)
  - DeepSeek-V3.1 / V3.2 (2025)
  - DeepSeek-V4 / V4-Pro-0813 / V4-Flash-0731 / V4-Flash-Vision-Exp (2026)
  - DeepSeek-V4.1-Flash / -1017 / -1214 (2026)
  - DeepSeek-V4 DSpark / DFlash / EAGLE-3 Draft Models (2026)
  - Janus-Pro / DeepSeek-OCR 2 (2025–2026)
summary: Extreme hardware-software co-design frontier lab turning export-restricted H800 and PCIe A100 fleets into record-efficiency MoE systems via 8-plane fat-trees, 3FS, DeepEP V2.6 + NCCL GIN, DeepGEMM (4-WGMMA FP32 promotion, mega_mhc), DualPipe, FlashMLA (SM100 & Ascend), MLA/DSA/CSA+HCA/CSA2, mHC, Engram, DSpark, and DSec.
hardware_fleet:
  - cluster_or_fleet: Fire-Flyer 2 (AI-HPC Co-Design)
    accelerators: NVIDIA A100 PCIe
    scale: 10,000 GPUs
    interconnect: Congestion-free compute/storage fabric + CPU-based HFReduce allreduce (no NVLink)
    frameworks:
      - HaiScale
      - HAI-Platform
      - 3FS
    models:
      - Early internal research & DeepSeek-LLM era workloads
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: DeepSeek-V3 / R1 H800 Cluster
    accelerators: NVIDIA H800 80GB SXM5
    scale: 2,048 GPUs (256 x 8-GPU nodes)
    interconnect: 8 x 400G IB CX7 NICs/node in 8-plane two-layer Multi-Plane Fat-Tree (MPFT) + 400 GB/s NVLink + dedicated 400G RoCE NIC for 3FS
    frameworks:
      - HAI-LLM / custom PyTorch
      - DeepEP
      - DeepGEMM
      - DualPipe
      - FlashMLA
      - 3FS
      - Smallpond
    models:
      - DeepSeek-V3 (671B/37B)
      - DeepSeek-R1 / R1-Zero
      - DeepSeek-V3.1 / V3.2 (671B/37B)
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: DeepSeek-V4 / V4.1-Flash Fleet
    accelerators: Undisclosed (V3.1+ UE8M0 aligned for next-gen domestic Chinese chips & DeepGEMM)
    scale: Undisclosed (32T V4-Flash, 33T V4-Pro, 45T multimodal V4.1-Flash tokens)
    interconnect: Undisclosed
    frameworks:
      - DeepGEMM (UE8M0 microscaling)
      - Custom sparse attention kernels (CSA / HCA / CSA2)
    models:
      - DeepSeek-V4-Pro (1.6T/49B) & V4-Pro-0813 (DSpark)
      - DeepSeek-V4-Flash (284B/13B) & V4-Flash-0731 / V4-Flash-Vision-Exp
      - DeepSeek-V4.1-Flash (552B / 8B prefill, 16B decode) & -1017 / -1214
    evidence_tier: T3_production_adopted
signature_techniques:
  - multi-head-latent-attention
  - deepseek-sparse-attention-dsa
  - indexcache-cross-layer-sparse-index-reuse
  - native-sparse-attention-nsa
  - compressed-hybrid-attention-csa-hca
  - aux-loss-free-moe-balancing
  - fine-grained-and-shared-experts-moe
  - fp8-blockwise-training
  - expert-parallelism-deepep
  - pipeline-parallelism-zero-bubble-dualpipe
  - multi-token-prediction
  - hyper-connections-mhc
  - engram-and-hashed-ngram-memory
  - janus-decoupled-visual-encoding
  - rdma-congestion-control-rail-fabrics
recipes:
  - deepseek-v3-stack
  - deepseek-v3-2-stack
  - deepseek-v4-stack
sources:
  - title: "Fire-Flyer AI-HPC: A Cost-Effective Software-Hardware Co-Design for Deep Learning"
    url: https://arxiv.org/abs/2408.14158
    kind: paper
  - title: "DeepSeek LLM: Scaling Open-Source Language Models with Longtermism"
    url: https://arxiv.org/abs/2401.02954
    kind: paper
  - title: "DeepSeek-V2: A Strong, Economical, and Efficient Mixture-of-Experts Language Model"
    url: https://arxiv.org/abs/2405.04434
    kind: paper
  - title: DeepSeek-V3 Technical Report
    url: https://arxiv.org/abs/2412.19437
    kind: paper
  - title: "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning"
    url: https://arxiv.org/abs/2501.12948
    kind: paper
  - title: "Insights into DeepSeek-V3: Scaling Challenges and Reflections on Hardware for AI Architectures"
    url: https://arxiv.org/abs/2505.09343
    kind: paper
  - title: "Native Sparse Attention: Hardware-Aligned and Natively Trainable Sparse Attention"
    url: https://arxiv.org/abs/2502.11089
    kind: paper
  - title: "DeepSeek-V3.2: Pushing the Frontier of Open Large Language Models"
    url: https://arxiv.org/abs/2512.02556
    kind: paper
  - title: "mHC: Manifold-Constrained Hyper-Connections"
    url: https://arxiv.org/abs/2512.24880
    kind: paper
  - title: "Conditional Memory via Scalable Lookup: A New Axis of Sparsity for Large Language Models"
    url: https://arxiv.org/abs/2601.07372
    kind: paper
  - title: "DeepSeek-V4: Towards Highly Efficient Million-Token Context Intelligence"
    url: https://arxiv.org/abs/2606.19348
    kind: paper
  - title: "DeepSeek-V4.1-Flash: Pushing the Limits of KV Cache Compression"
    url: https://arxiv.org/abs/2609.19969
    kind: paper
  - title: "DeepSeek Elastic Compute (DSec): A Sandbox Infrastructure for Effective Agentic Training at Scale"
    url: https://arxiv.org/abs/2609.22978
    kind: paper
  - title: "Tokenizer-Agnostic Engram Module"
    url: https://arxiv.org/abs/2607.29065
    kind: paper
  - title: "Let the Gate Decide: Per-Lookup Precision for Quantized Conditional Memory in LLMs"
    url: https://arxiv.org/abs/2610.35985
    kind: paper
  - title: "FlashMemory-DeepSeek-V4: Lightning Index Ultra-Long Context via Lookahead Sparse Attention"
    url: https://arxiv.org/abs/2606.09079
    kind: paper
  - title: "Janus: Decoupling Visual Encoding for Unified Multimodal Understanding and Generation"
    url: https://arxiv.org/abs/2410.13848
    kind: paper
  - title: "Janus-Pro: Unified Multimodal Understanding and Generation with Data and Model Scaling"
    url: https://arxiv.org/abs/2501.17811
    kind: paper
  - title: "DeepSeek-OCR: Contexts Optical Compression"
    url: https://arxiv.org/abs/2510.18234
    kind: paper
  - title: "DeepSeek-OCR 2: Visual Causal Flow"
    url: https://arxiv.org/abs/2601.20552
    kind: paper
  - title: DeepSeek DeepEP Repository
    url: https://github.com/deepseek-ai/DeepEP
    kind: repository
  - title: DeepSeek DeepGEMM Repository
    url: https://github.com/deepseek-ai/DeepGEMM
    kind: repository
  - title: DeepSeek DualPipe Repository
    url: https://github.com/deepseek-ai/DualPipe
    kind: repository
  - title: DeepSeek FlashMLA Repository
    url: https://github.com/deepseek-ai/FlashMLA
    kind: repository
  - title: DeepSeek 3FS Repository
    url: https://github.com/deepseek-ai/3FS
    kind: repository
  - title: DeepSeek Smallpond Repository
    url: https://github.com/deepseek-ai/smallpond
    kind: repository
  - title: DeepSeek Open Infra Index
    url: https://github.com/deepseek-ai/open-infra-index
    kind: repository
  - title: DeepSeek Profile Data (Chrome Traces)
    url: https://github.com/deepseek-ai/profile-data
    kind: repository
  - title: DeepSeek-V3.2-Exp Repository
    url: https://github.com/deepseek-ai/DeepSeek-V3.2-Exp
    kind: repository
  - title: DeepSeek Engram Repository
    url: https://github.com/deepseek-ai/Engram
    kind: repository
  - title: DeepSeek-OCR-2 Repository
    url: https://github.com/deepseek-ai/DeepSeek-OCR-2
    kind: repository
  - title: DeepSeek-V4 Hugging Face Collection
    url: https://huggingface.co/collections/deepseek-ai/deepseek-v4
    kind: docs
  - title: DeepSeek-V4.1-Flash-1214 Weights & Config (Hugging Face)
    url: https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214
    kind: docs
  - title: DeepSeek-V4.1-Flash-1017 Weights & Config (Hugging Face)
    url: https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017
    kind: docs
  - title: DeepSeek-V4.1-Flash Weights & Config (Hugging Face)
    url: https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash
    kind: docs
  - title: DeepSeek-V4-Pro-0813 Weights & Config (Hugging Face)
    url: https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813
    kind: docs
  - title: DeepSeek-V4-Flash-0731 Weights & Config (Hugging Face)
    url: https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-0731
    kind: docs
  - title: DeepSeek-V4-Flash-Vision-Exp Weights & Config (Hugging Face)
    url: https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-Vision-Exp
    kind: docs
  - title: DeepSeek-V4-Pro-DSpark Draft Model (Hugging Face)
    url: https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-DSpark
    kind: docs
  - title: DeepSeek-V4-Flash-DSpark Draft Model (Hugging Face)
    url: https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-DSpark
    kind: docs
  - title: DeepSeek Recipe Repository (Rust + Python Prompt Encoding/Parsing)
    url: https://github.com/deepseek-ai/deepseek-recipe
    kind: repository
  - title: TileLang Repository (companion kernel replication)
    url: https://github.com/tile-ai/tilelang
    kind: repository
---

## Hardware Fleet & Interconnect Topology

DeepSeek's defining engineering trait is squeezing frontier throughput out of cost-constrained or export-restricted silicon rather than scaling raw NVLink-rich DGX pods.

- **Fire-Flyer 2 (PCIe A100 Co-Design, `arXiv:2408.14158`):** Built with **10,000 PCIe NVIDIA A100 GPUs** rather than DGX SXM servers. Because PCIe cards lack NVLink, DeepSeek engineered a **CPU-based `HFReduce`** library to accelerate `allreduce` across PCIe and host memory, paired with **HaiScale**, **HAI-Platform**, and **3FS**. The cluster achieved performance close to a DGX-A100 cluster at **50% lower construction cost** and **40% lower energy consumption**.
- **DeepSeek-V3 / R1 Cluster (ISCA '25, `arXiv:2505.09343` & `arXiv:2412.19437`):** Trained on **2,048 NVIDIA H800 GPUs** (256 x 8-GPU nodes), where export limits cap intra-node NVLink at **400 GB/s** (vs. 900 GB/s on H100). Each node carries **8 x 400 Gbps InfiniBand ConnectX-7 (CX7) NICs** wired into an **8-plane two-layer Multi-Plane Fat-Tree (MPFT)** with strict 1:1 GPU-to-NIC-to-plane mapping, plus a **dedicated 400 Gbps Ethernet RoCE NIC per node** on an isolated storage plane for **3FS**. DeepSeek-V3 (`671B` total / `37B` active) trained on **14.8T tokens** in **2.788M H800 GPU hours** (~`$5.576M` nominal compute; roughly **3.7 days per 1T tokens** on 2,048 H800s).
- **Storage & Data Plane (`3FS` & `Smallpond`):** **3FS** (Fire-Flyer File System) aggregates hundreds of storage nodes and thousands of NVMe SSDs over RDMA using **CRAQ** (Chain Replication with Apportioned Queries) for strong consistency across training reads, parallel checkpoints, and KV-cache offloading. **Smallpond** layers lightweight PB-scale ETL directly on **DuckDB + 3FS + Ray Core**, avoiding heavy long-running Spark-like cluster daemons.
- **V3.1 → V4 / V4.1-Flash & Agentic Infrastructure Evolution:** **DeepSeek-V3.1** adopted power-of-two **`UE8M0` FP8 scale factors** explicitly aligned to microscaling support in **next-generation domestic Chinese chips** as well as `DeepGEMM`. **DeepSeek-V3.2** continued pre-training from V3.1-Terminus (`2.1B` dense warmup + `943.7B` sparse CPT = **`945.8B`** tokens, `arXiv:2512.02556`) while scaling RL compute to **>10% of pre-training compute**. **DeepSeek-V4** (`arXiv:2606.19348`, Apr 2026) trained **`1.6T/49B` Pro on `33T` tokens** and **`284B/13B` Flash on `32T` tokens** with native `1M` context; §3.1 explicitly validates its fine-grained EP mega-kernel on **both NVIDIA GPUs and Huawei Ascend NPUs**, and §5.2.1 applies **FP4 (`E2M1`, `1x32` sub-blocks) QAT** for post-training MoE weights and the indexer QK path (with lossless FP4-to-FP8 dequantization). Official post-preview releases include **`DeepSeek-V4-Flash-0731`** (Jul 2026), **`DeepSeek-V4-Pro-0813`** (Aug 2026, attaching a `DSpark` speculative decoding module with `low`/`high`/`max` `reasoning_effort`), and **`DeepSeek-V4-Flash-Vision-Exp`** (Aug 2026, `43` layers, `256` routed `top-6` + `1` shared, `num_nextn_predict_layers: 3`, `1M` ctx). **DeepSeek-V4.1-Flash** (`arXiv:2609.19969`, Sep 2026) is a **`552B`-parameter multimodal MoE** with a Causal Encoder-Decoder (CED) architecture (**`8B` active prefill / `16B` active decode**) pre-trained on **`45T` multimodal tokens** (1M context), followed by MIT checkpoints **`DeepSeek-V4.1-Flash-1017`** (Oct 2026, launching **`deepseek-recipe`**, a Rust library with Python bindings for protocol-aware prompt encoding/parsing) and **`DeepSeek-V4.1-Flash-1214`** (Dec 2026, adding **parallel tool calling** to cut round-trips/wall-clock time on `DeepSWE v1.1` and `Terminal-Bench 4.1`). For large-scale agentic RL, **`DeepSeek Elastic Compute (DSec)`** (`arXiv:2609.22978`, Sep 2026) provides production sandbox orchestration with a unified SDK across FnCall, containers, microVMs, and full VMs integrated with **3FS**. Exact training accelerator fleets and GPU counts for V4 / V4.1-Flash are not publicly disclosed.
- **H2 2026 Open Kernel Stack Updates (Oct–Dec 2026):**
  - **`DeepEP V2.6` (Nov–Dec 2026):** Adds **`NCCL GIN` backend auto-selection for JIT specialization** (`#862`, Dec 14, 2026) and split signal/data NCCL windows (`#863`).
  - **`DeepGEMM` (Nov 2026):** Ships `Public release 26/11/26` (`#525`), **`mega_mhc` split barriers under CUDA graph replay** (`#478`, Oct 20, 2026), FP8 epilogues with paged sparse MQA alignment (`#471`), and `Mega MoE` fixes (`#441`).
  - **`FlashMLA` (Oct–Dec 2026):** Adds **SM100 (Blackwell) sparse decode `head64`** (`#241`, Oct 27, 2026) alongside **Huawei Ascend sparse prefill & fused `head128` kernels** (`#255` Nov 26, `#258` Dec 2, 2026). *(Note: `Engram` and `DualPipe` repositories have had no new commits since Jan 14, 2026.)*

## Niche & Signature Pre-Training Techniques

1. **Warp-Specialized PTX All-to-All (`DeepEP` — 20 of 132 H800 SMs):** Dedicates **20 SMs** strictly to MoE dispatch/combine communication across **10 communication channels**, leaving **112 SMs** for tensor-core math. Warps are split across three pipelined stages (IB send, IB-to-NVLink forwarding, NVLink receive, reversed on combine) using low-level **PTX** instructions and NVSHMEM to saturate IB and NVLink concurrently with compute.
2. **All-`E4M3` Fine-Grained FP8 + Two-Level Accumulation Every 4 `WGMMA`s (`DeepGEMM`):** Unlike standard `E4M3` forward / `E5M2` backward recipes, V3 uses **`E4M3` for activations, weights, and gradients**, stabilized by online **`1x128` activation tiles** and **`128x128` weight blocks**. Because Hopper FP8 `WGMMA` accumulates internally with only ~14 mantissa bits after exponent alignment (effective ~22-bit window), long inner dimensions (`K=4096`) accumulate truncation error. Each `WGMMA` spans `K=32`, so DeepSeek interrupts accumulation **every 4 `WGMMA`s (`K=128`)**, promoting partial sums out to **CUDA cores in true FP32 registers** to apply scaling factors. `DeepGEMM` (~300 lines of core `DeepJIT` code, bypassing heavy CUTLASS/CuTe templates) uses Hopper TMA, `stmatrix` PTX, and persistent thread blocks, reporting **`1,358 TFLOPS`** at initial Feb 2025 Open Source Week launch and **up to `1,550 TFLOPS` on H800** in the current `DeepGEMM` main README (updated Apr 2025, PRs #74/#78).
3. **`DualPipe` Bidirectional Pipeline Parallelism:** Feeds micro-batches from both ends of the pipeline to overlap forward/backward math with cross-node MoE All-to-All. Bubble shrinks to `(PP/2 - 1)(F&B + B - 3W)` (vs. `(PP - 1)(F + B)` for `1F1B` and `(PP - 1)(F + B - 2W)` for `ZB1P`), at the cost of **`2x` parameter copies** (cheap relative to EP-dominated MoE state) and `PP + 1` activations.
4. **Node-Limited Routing (`M=4`) + Aux-Loss-Free Balancing:** Caps each token to experts on at most **`M = 4` nodes** (ranked by summed top expert affinity per node), bounding cross-node IB traffic on 400 GB/s H800 nodes so `DualPipe` can hide it completely. For V3's **256 routed + 1 shared expert** (`8` active), dynamic per-expert **routing bias nudges** (`gamma = 0.001` during main training, frozen to `0.0` at the end) replace heavy Switch-style aux losses, complemented by a small sequence-wise balance loss.
5. **MTP, `DSpark` / `DFlash` / `EAGLE-3` & `MLA` / `FlashMLA`:** Sequential **Multi-Token Prediction (`MTP`)** heads (`lambda = 0.3 -> 0.1`) densify supervision and double as speculative drafters. In Jun 2026, DeepSeek also released standalone speculative draft families (`DSpark`, `DFlash`, `EAGLE-3`), including `DeepSeek-V4-Pro-DSpark`, `DeepSeek-V4-Flash-DSpark`, and cross-model drafts for Qwen3 (`4B`/`8B`/`14B`) and Gemma4 (`12B`), integrating **`DSpark`** directly into `V4-Pro-0813`, `V4-Flash-Vision-Exp`, and `V4.1-Flash`. **MLA** low-rank KV compression paired with `FlashMLA` hits **3,000 GB/s** memory-bound and **580–660 TFLOPS** compute-bound on Hopper with paged variable-length KV caches (replicated concisely in `TileLang`), with Oct–Dec 2026 additions covering **SM100 sparse decode `head64`** and **Huawei Ascend sparse prefill / fused `head128`**.
6. **Sparse Attention Progression (`NSA` → `DSA` → `CSA/HCA` → `CSA2`):**
   - **`NSA` (Feb 2025):** Natively trainable hierarchical sparse attention (coarse compression + fine-grained selection + sliding window).
   - **`DSA` (V3.2, Dec 2025):** Retrofitted onto the 671B dense-MLA model via `2.1B` dense warmup KL-alignment + `943.7B` sparse CPT using a **ReLU-based FP8 lightning indexer** selecting top-`k=2048` KV entries.
   - **`CSA` + `HCA` (V4, April 2026, `arXiv:2606.19348`):** Mixes **Compressed Sparse Attention (`CSA`)** with **Heavily Compressed Attention (`HCA`, ~128x token grouping, dense over global cache)** alongside **`mHC`** and **`Muon`**. Distinct from V4.1-Flash's FP4 KV cache, V4 §5.2.1 uses **FP4 (`E2M1`, `1x32` sub-blocks) QAT** for post-training MoE weights and the indexer QK path.
   - **`CSA2` + `FP4 KV Cache` + `SWA Bounded Replay` (V4.1-Flash, September 2026, `arXiv:2609.19969`):** Adds static cross-layer KV/Top-K reuse (*Full*, *Reindex*, *Reuse*), **FP4 `E2M1` main KV cache** with one `E4M3` scale per 16 channels (NVFP4-like, omitting second-level global scale), and **SWA Bounded Replay** (replaying only the latest `n_win` tokens), slashing global HBM KV cache to **`890 bytes/token`** (~1/4 of V4-Flash) and persistent SSD/host KV footprint to ~1/8 of V4-Flash.
7. **`mHC` & `Engram`:** **`mHC`** (`arXiv:2512.24880`, shipped in V4 and V4.1-Flash with `hc_mult=4, hc_sinkhorn_iters=20`) projects `n=4` multi-stream residual mixing matrices onto the **Birkhoff polytope** via ~20 **Sinkhorn-Knopp** iterations (~6.7% fused kernel overhead), restoring identity-mapping conservation lost in unconstrained Hyper-Connections. **`Engram`** (`arXiv:2601.07372`) adds hashed static N-gram `O(1)` lookup memory alongside MoE conditional compute, revealing a U-shaped sparsity allocation law (`MQ-NIAH 84.2 -> 97.0` at 27B iso-FLOP/iso-param) with deterministic addressing enabling **host/CPU offloading and prefetching**; `V4.1-Flash` embeds two Engram tables at `engram_layer_ids=[1, 14]` (~`384M` rows each). External third-party follow-ups include *Tokenizer-Agnostic Engram Module* (`arXiv:2607.29065`) and *Let the Gate Decide* (`arXiv:2610.35985`, reporting removing Engram from `DeepSeek-V4.1-Flash` drops PopQA by **36.8 points**).
8. **Multimodal & Optical Compression (`Janus-Pro`, `DeepSeek-OCR 2`):** **Janus / Janus-Pro** decouples understanding vs. generation visual encoders over one AR Transformer. **DeepSeek-OCR** compresses document pages ~`<10x` in visual tokens at ~97% decoding accuracy; **OCR 2** (`DeepEncoder V2`) replaces raster-scan CLIP patches with learnable **Visual Causal Flow** queries that reorder 2D tokens by reading semantics.

## Operational Reliability & Cluster Lessons

- **Traffic Plane Isolation:** Placing **3FS** checkpoint/data I/O on a dedicated 400G RoCE NIC plane separate from the 8-plane CX7 MPFT compute fabric prevents checkpoint bursts from colliding with latency-sensitive MoE All-to-All collectives.
- **Deterministic Bandwidth Budgets Over Raw Peak Specs:** On export-restricted H800s, predictable latency via `M=4` node-limited routing and strict 1:1 GPU-NIC-plane mapping proved more decisive than chasing raw aggregate link speed.
- **Silicon-Bug-Driven Kernel Design:** Hopper `WGMMA` internal FP8 truncation (~14-bit mantissa) is a prime example of a silent numerical defect that only surfaces at large inner dimensions (`K=4096`); periodic FP32 promotion every 4 `WGMMA`s resolved it without reverting to BF16.
- **Online Serving Load Balancing & Economics:** Disaggregated serving with **EPLB** (dynamic duplication of hot experts), `DualPipe`, and open Chrome traces (`profile-data`) yields a theoretical **545% cost-profit margin** if all daily tokens were billed at DeepSeek-R1 rates (actual blended margin is lower due to cheaper V3 pricing, free app usage, and off-peak discounts).

## Disclosure Boundaries

- **Primary verified (`T1`–`T3`):** Fire-Flyer 2 (`10,000` PCIe A100s, cost/energy savings), V3/R1 cluster (`2,048` H800s, 8-plane MPFT, `2.788M` GPU hours, `14.8T` tokens), `DeepEP` 20-SM PTX design & `DeepEP V2.6` / `NCCL GIN` updates, `DeepGEMM` 4-WGMMA FP32 promotion (`1,358 TFLOPS` at launch; up to `1,550 TFLOPS` on H800 in current README) & `mega_mhc` split barriers, `DualPipe` bubble formulas, `M=4` routing, `FlashMLA` bandwidth/TFLOPS + SM100/Ascend sparse kernels, `V3.1` `UE8M0` alignment, `V3.2` `DSA` (`2.1B` dense warmup + `943.7B` sparse CPT = `945.8B`), `mHC` (~6.7% overhead), `Engram` 27B iso-FLOP gains, `V4` (`arXiv:2606.19348`, Apr 2026: `1.6T/49B` Pro on `33T` tokens, `284B/13B` Flash on `32T` tokens, `CSA`/`HCA`, NVIDIA+Ascend EP validation, post-training FP4 `1x32` QAT), `V4-Flash-0731`, `V4-Pro-0813` (`DSpark`), `V4-Flash-Vision-Exp`, `DSpark`/`DFlash`/`EAGLE-3` draft releases, `V4.1-Flash` (`arXiv:2609.19969`, Sep 2026) + `-1017` (`deepseek-recipe`) + `-1214` (parallel tool calling), and `DSec` (`arXiv:2609.22978`, Sep 2026).
- **Explicitly undisclosed / absent:** Exact GPU counts, accelerator vendor/models, MFU, hardware fault rates, checkpointing cadence, and cluster-level SDC statistics for **DeepSeek-V4 / V4.1-Flash**, as well as exact nominal production profit margins after discounts/free traffic. Note also that `$5.576M` for V3 reflects nominal H800 rental math for the final pre-training run only, excluding prior research runs, ablations, and hardware capex. As of Dec 20, 2026, **no verified releases or arXiv papers** exist for `DeepSeek-V4.2`, `DeepSeek-V5`, `DeepSeek-R2`, or new 2026 `DeepSeek-Prover` versions.
