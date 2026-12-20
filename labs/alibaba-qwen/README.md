---
id: alibaba-qwen
name: Alibaba Qwen (Tongyi Qianwen & Wan)
region: China
openness: open-weights
primary_accelerators:
  - Alibaba Cloud PAI Lingjun GPU fleet (exact SKUs vary; H20 referenced for video ecosystem)
interconnects:
  - HPN 7.0 2-tier dual-plane RoCEv2 Ethernet (51.2 Tbps switches, 400G NICs, 15,000 GPUs/pod)
  - Dual-ToR non-stacked edge switches
  - CPFS parallel storage fabric
flagship_models:
  - Qwen2 / Qwen2.5 (2024)
  - Qwen2.5-VL / Qwen2.5-Omni (2025)
  - Qwen3 (2025)
  - Qwen3-Next (2025)
  - Qwen3-VL (2025)
  - Qwen3.5 / Qwen3.5-Omni (2026)
  - Wan 2.1 / Wan 2.2 (2025)
summary: Full-spectrum open-weights powerhouse running on Alibaba PAI Lingjun and HPN 7.0 (15K-GPU dual-plane 400G RoCEv2 pods), shipping Qwen3 (36T, Global-Batch LBL, QK-Norm, Strong-to-Weak Distillation), Qwen3-Next/3.5 (3:1 GDN+Gated Attn, 512e, Zero-Centered RMSNorm), Qwen3-VL DeepStack, and Wan 2.2 Timestep-MoE.
hardware_fleet:
  - cluster_or_fleet: Alibaba Cloud PAI Lingjun (HPN 7.0)
    accelerators: High-scale training GPU pods (exact LLM SKU counts undisclosed; H20 nodes cited in Wan docs)
    scale: 15,000 GPUs per HPN 7.0 pod (scaling toward 100,000 GPUs across tiers)
    interconnect: 2-tier dual-plane RoCEv2 Ethernet with 51.2 Tbps single-chip switches, 400 Gbps NICs, non-stacked Dual-ToR + CPFS
    frameworks:
      - alibaba/Pai-Megatron-Patch (Megatron-Core)
      - verl / ChatLearn (GRPO RL integration)
    models:
      - Qwen2 / Qwen2.5 (up to 18T tokens)
      - Qwen3 (36T tokens; up to 235B-A22B)
      - Qwen3-Next (80B-A3B, 15T tokens)
      - Qwen3.5 (397B-A17B)
      - Qwen3-VL / Qwen3.5-Omni
      - Wan 2.1 (1.3B/14B) & Wan 2.2 (27B/14B MoE)
    evidence_tier: T3_production_adopted
signature_techniques:
  - rdma-congestion-control-rail-fabrics
  - global-batch-moe-load-balancing
  - qk-norm
  - pretraining-logit-distillation
  - gated-deltanet-linear-attention
  - gated-attention
  - zero-centered-rmsnorm
  - multimodal-rope-mrope
  - vit-and-navit-native-resolution
  - deepstack-multilevel-vit-fusion
  - causal-3d-spatiotemporal-vae
  - timestep-moe-video-diffusion
  - multi-token-prediction
recipes:
  - qwen-3-stack
  - wan-2-1-video-stack
sources:
  - title: Alibaba HPN — A Data Center Network for Large Language Model Training (SIGCOMM '24)
    url: https://doi.org/10.1145/3651890.3672265
    kind: paper
  - title: Alibaba PAI-Megatron-Patch Repository
    url: https://github.com/alibaba/Pai-Megatron-Patch
    kind: repository
  - title: Qwen2 Technical Report
    url: https://arxiv.org/abs/2407.10671
    kind: paper
  - title: Qwen2.5 Technical Report
    url: https://arxiv.org/abs/2412.15115
    kind: paper
  - title: Demons in the Detail — On Implementing Load Balancing Loss for Training Specialized MoEs
    url: https://arxiv.org/abs/2501.11873
    kind: paper
  - title: Qwen3 Technical Report
    url: https://arxiv.org/abs/2505.09388
    kind: paper
  - title: Qwen2.5-VL Technical Report
    url: https://arxiv.org/abs/2502.13923
    kind: paper
  - title: Qwen3-VL Technical Report
    url: https://arxiv.org/abs/2511.21631
    kind: paper
  - title: Qwen2.5-Omni Technical Report
    url: https://arxiv.org/abs/2503.20215
    kind: paper
  - title: Qwen3.5-Omni Technical Report
    url: https://arxiv.org/abs/2604.15804
    kind: paper
  - title: Wan — Open and Advanced Large-Scale Video Generative Models (Wan 2.1)
    url: https://arxiv.org/abs/2503.20314
    kind: paper
  - title: Wan 2.2 Repository
    url: https://github.com/Wan-Video/Wan2.2
    kind: repository
  - title: Wan-S2V — Audio-Driven Cinematic Video Generation
    url: https://arxiv.org/abs/2508.18621
    kind: paper
  - title: Qwen Official Site
    url: https://qwen.ai
    kind: docs
  - title: Qwen Hugging Face Organization
    url: https://huggingface.co/Qwen
    kind: docs
---

## Hardware Fleet & Interconnect Topology

Alibaba's Qwen and Wan teams train on **Alibaba Cloud PAI Lingjun**, anchored by one of the most influential public Ethernet fabric papers of the LLM era:

- **HPN 7.0 Dual-Plane RoCEv2 Fabric (SIGCOMM '24, `DOI:10.1145/3651890.3672265`):** Traditional 3-tier Clos ECMP routing suffers severe **hash polarization** under synchronized 400 Gbps LLM collective "elephant flows" (`All-Reduce` / `All-to-All`). **HPN 7.0** replaces 3-tier Clos with a **2-tier, dual-plane RoCEv2 Ethernet** fabric built on **51.2 Tbps single-chip switches** and **400 Gbps NICs**, connecting **15,000 GPUs in a single pod** (scaling across tiers toward **100,000 GPUs**).
- **Non-Stacked Dual-ToR Edge:** Eliminates single-ToR switch points of failure while avoiding Priority Flow Control (PFC) storms across MLAG/stacked links.
- **Storage & Software Stack:** Pairs **CPFS** parallel storage with >90% reported cluster utilization. Training runs through **`alibaba/Pai-Megatron-Patch`** (Megatron-LM / Megatron-Core extension supporting `Qwen2`, `Qwen2.5`, `Qwen2.5-VL`, `Qwen3`, `Qwen3-Next`, `Qwen3-VL`, and `Qwen3-Omni-thinker`), complete with `torch_dist <-> HF` converters and GRPO pipelines (`verl` / `ChatLearn`).
- **Video Compute Context:** **Wan 2.1/2.2** trains on Lingjun clusters (ecosystem docs reference high-memory H20 nodes, though exact GPU counts are not disclosed in `arXiv:2503.20314`).

## Niche & Signature Pre-Training Techniques

1. **Dual Chunk Attention (`DCA`) + YaRN (Qwen2 / Qwen2.5):** Segments long sequences into chunks separating intra-chunk and inter-chunk relative position encodings, pairing with YaRN to stretch `Qwen2.5` (`18T` tokens) from standard context up to `128K–1M` without full-length training from scratch.
2. **Qwen3 Core Recipe (`36T` tokens, 119 languages, `0.6B–32B` dense, `30B-A3B` & `235B-A22B` MoE):**
   - **Dropped QKV-bias → Added `QK-Norm`:** Clean transition away from Qwen2's QKV-bias.
   - **3-Stage `36T` Curriculum:** `30T` @ `4K` -> `5T` STEM/code/reasoning -> `~1T` @ `32K` including Qwen2.5-VL PDF mining.
   - **Global-Batch MoE Load Balancing Loss (`arXiv:2501.11873`):** Micro-batch LBL degenerates into a *sequence-level* uniformity penalty as sequence length grows, forcing domain-specific sequences to hit every expert. Synchronizing expert frequencies `f_i` over the **global batch** restores corpus balance while letting math/code experts specialize cleanly (`128` experts, `top-8`, **no shared experts** in Qwen3).
   - **Strong-to-Weak Distillation:** Transfers `/think` + `/no_think` reasoning from `235B/32B` teachers into `0.6B–14B` dense and `30B` MoE students via (1) **Off-Policy Distillation** on teacher traces followed by (2) **On-Policy KL-Divergence Logit Alignment** — slashing GPU hours vs. independent RL.
3. **Qwen3-Next (`80B-A3B`, `15T` tok, `256K` ctx) & Qwen3.5 (`397B-A17B`, early-fusion multimodal, 201 langs):**
   - **3:1 Hybrid (`Gated DeltaNet` + `Gated Attention`):** `head_dim=256`, partial RoPE (`15 x [3 GDN + 1 GA] = 60` layers in `Qwen3.5-397B-A17B`), **`512` experts (`10` routed + `1` shared)**, **`MTP`**, reportedly `<10%` training cost vs. Qwen3-32B for `Qwen3-Next`.
   - **Under-Discussed Stability Trio:** **Zero-Centered RMSNorm** (`1 + w`, `w_init = 0`) explicitly paired with **weight decay on norm weights** to prevent unbounded norm growth/massive activations, plus **normalized MoE router initialization** to eliminate step-0 spikes in 512-expert routing.
4. **Qwen2.5-VL → Qwen3-VL & Omni:**
   - **Qwen2.5-VL:** Native dynamic resolution, **ViT trained from scratch with window attention**, M-RoPE.
   - **Qwen3-VL (`arXiv:2511.21631`, `256K` ctx):** **Interleaved-MRoPE** (interleaving `T, H, W` across *both* low- and high-frequency bands instead of block-contiguous slicing), **`DeepStack`** (injecting multi-level ViT features via lightweight residuals into multiple LLM layers without lengthening context), **Text-Based Timestamp Alignment**, and **square-root text-multimodal loss reweighting**.
   - **Qwen2.5-Omni / 3.5-Omni:** Evolved from **Thinker-Talker + TMRoPE** to **ARIA (Adaptive Rate Interleave Alignment)**.
5. **Wan 2.1 → Wan 2.2 Video Diffusion:** **Wan 2.1** (`1.3B/14B`) paired **Wan-VAE** (3D causal + RMSNorm) with UMT5 and Flow Matching DiT. **Wan 2.2** (`A14B`: **`27B` total / `14B` active**, plus `TI2V-5B`) introduced **Timestep-Routed MoE Flow Matching**, splitting the denoising trajectory between a **high-noise structural expert** and a **low-noise detail expert** (constant per-step compute, `2x` capacity), alongside a **`16x16x4` 3D VAE** in the 5B hybrid and `Wan2.2-S2V-14B`.

## Operational Reliability & Cluster Lessons

- **Solving ECMP Hash Polarization in Ethernet AI Fabrics:** HPN 7.0 proved that a 2-tier dual-plane 400G RoCEv2 topology with 51.2 Tbps switches and non-stacked Dual-ToR edge switches eliminates both ECMP hash collisions and ToR single points of failure at 15,000-GPU pod scale.
- **Norm Weight Decay Against Hybrid Massive Activations:** On 48–60 layer `Gated DeltaNet + Gated Attention` hybrids, standard un-decayed RMSNorm weights can drift upward and amplify activation outliers; **Zero-Centered RMSNorm + explicit weight decay on norm gains** keeps activations bounded.
- **Micro-Batch MoE Balance Is a Silent Spec Trap:** Dropping sequences-per-microbatch at long context breaks naive per-microbatch load balancing losses (`arXiv:2501.11873`), silently suppressing expert specialization unless synchronized across the global batch.

## Disclosure Boundaries

- **Primary verified (`T1`–`T3`):** HPN 7.0 (`DOI:10.1145/3651890.3672265`, 51.2T switches, 400G NICs, 15K GPUs/pod, dual-plane RoCEv2, >90% utilization), Qwen2/2.5 (`DCA` + YaRN, `18T` tokens), Qwen3 (`36T`, 119 langs, `QK-Norm`, `128e top-8`, Global-Batch LBL, Strong-to-Weak Distillation), Qwen3-Next (`80B-A3B`, `15T`, 3:1 GDN+GA, `512e 10+1`, Zero-Centered RMSNorm + norm WD, `MTP`), Qwen3.5 (`397B-A17B`, 201 langs, `262K` native ctx, Apache 2.0), Qwen3-VL (`Interleaved-MRoPE`, `DeepStack`, sqrt loss reweighting), Qwen3.5-Omni (`ARIA`), and Wan 2.1/2.2 (`27B/14B` timestep-MoE, `16x16x4` 5B VAE).
- **Explicitly undisclosed:** Exact GPU counts, specific GPU SKUs per LLM generation (beyond ecosystem H20 notes for Wan), hardware fault rates, MFU per Qwen run, and checkpointing cadence.
