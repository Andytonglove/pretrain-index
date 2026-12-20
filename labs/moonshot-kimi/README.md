---
id: moonshot-kimi
name: Moonshot AI (Kimi)
region: China
openness: open-weights
primary_accelerators:
  - NVIDIA H800 80GB SXM5
interconnects:
  - High-speed RDMA / InfiniBand (exact topology undisclosed)
  - NVLink intra-node
  - Mooncake P2P/RDMA transfer engine
flagship_models:
  - Kimi k1.5 (2025)
  - Moonlight-16B-A3B (2025)
  - Kimi-VL (2025)
  - Kimi K2 (2025)
  - Kimi Linear (2025)
  - Kimi K2.5 (2026)
  - Kimi K3 (2026)
summary: Optimizer- and hybrid-architecture frontier lab known for Mooncake disaggregated serving, Checkpoint Engine live 1T P2P sync, ZeRO-1 Distributed Muon with RMS matching and QK-Clip (0 spikes over 15.5T), MoBA, Kimi Delta Attention (KDA), Block AttnRes, and Kimi K3 (2.78T/104.2B Table 1 LatentMoE; abstract 2.8T/104B).
hardware_fleet:
  - cluster_or_fleet: Moonshot H800 Pre-Training & RL Clusters
    accelerators: NVIDIA H800 80GB SXM5
    scale: Undisclosed
    interconnect: RDMA / InfiniBand (exact topology undisclosed); Mooncake transfer engine for serving/RL
    frameworks:
      - Custom distributed trainer with ZeRO-1 Distributed Muon
      - Mooncake (disaggregated serving & transfer engine)
      - Checkpoint Engine (live P2P/broadcast weight sync)
      - FlashKDA (CUTLASS/CUDA)
      - vLLM / SGLang integration
    models:
      - Moonlight-16B-A3B (5.7T tokens)
      - Kimi K2 (1T/32B, 15.5T tokens)
      - Kimi Linear (48B/3B)
      - Kimi K2.5 (+~15T mixed text-vision tokens)
      - Kimi K3 (2.78T/104.2B Table 1, 1M native ctx; training GPU SKU undisclosed in arXiv:2607.24653)
    evidence_tier: T3_production_adopted
signature_techniques:
  - muon-optimizer
  - muon-rms-matching-and-split-qkv
  - qk-clip-muonclip
  - per-head-muon-orthogonalization
  - mixture-of-block-attention-moba
  - kimi-delta-attention-kda
  - attention-residuals-attnres
  - latent-moe-projected-experts
  - situ-glu-bounded-activation
  - synthetic-textbook-rephrasing
  - gated-attention
recipes:
  - kimi-k2-stack
sources:
  - title: "Mooncake: A KVCache-centric Disaggregated Architecture for LLM Serving"
    url: https://arxiv.org/abs/2407.00079
    kind: paper
  - title: "Kimi k1.5: Scaling Reinforcement Learning with LLMs"
    url: https://arxiv.org/abs/2501.12599
    kind: paper
  - title: "MoBA: Mixture of Block Attention for Long-Context LLMs"
    url: https://arxiv.org/abs/2502.13189
    kind: paper
  - title: Muon is Scalable for LLM Training
    url: https://arxiv.org/abs/2502.16982
    kind: paper
  - title: Kimi-VL Technical Report
    url: https://arxiv.org/abs/2504.07491
    kind: paper
  - title: "Kimi K2: Open Agentic Intelligence"
    url: https://arxiv.org/abs/2507.20534
    kind: paper
  - title: "Kimi Linear: An Expressive, Efficient Attention Architecture"
    url: https://arxiv.org/abs/2510.26692
    kind: paper
  - title: "Kimi K2.5: Visual Agentic Intelligence"
    url: https://arxiv.org/abs/2602.02276
    kind: paper
  - title: Attention Residuals
    url: https://arxiv.org/abs/2603.15031
    kind: paper
  - title: "Kimi K3: Open Frontier Intelligence"
    url: https://arxiv.org/abs/2607.24653
    kind: paper
  - title: MoonshotAI MoBA Repository
    url: https://github.com/MoonshotAI/MoBA
    kind: repository
  - title: MoonshotAI Moonlight Repository
    url: https://github.com/MoonshotAI/Moonlight
    kind: repository
  - title: MoonshotAI Checkpoint Engine Repository
    url: https://github.com/MoonshotAI/checkpoint-engine
    kind: repository
  - title: MoonshotAI Kimi-K2 Repository
    url: https://github.com/MoonshotAI/Kimi-K2
    kind: repository
  - title: MoonshotAI Kimi-K2.5 Repository
    url: https://github.com/MoonshotAI/Kimi-K2.5
    kind: repository
  - title: MoonshotAI Kimi-K3 Repository
    url: https://github.com/MoonshotAI/Kimi-K3
    kind: repository
  - title: MoonshotAI Kimi-Linear Repository
    url: https://github.com/MoonshotAI/Kimi-Linear
    kind: repository
  - title: MoonshotAI FlashKDA Repository
    url: https://github.com/MoonshotAI/FlashKDA
    kind: repository
  - title: MoonshotAI Attention-Residuals Repository
    url: https://github.com/MoonshotAI/Attention-Residuals
    kind: repository
  - title: Kimi K3 Model Weights (Hugging Face)
    url: https://huggingface.co/moonshotai/Kimi-K3
    kind: docs
---

## Hardware Fleet & Interconnect Topology

Moonshot AI trains on **large-scale NVIDIA H800 GPU clusters**, but deliberately withholds exact cluster GPU counts, pod dimensions, and switch vendors. What it *does* disclose thoroughly is its **data-movement, optimizer-distribution, and kernel stack**:

- **H800 Distributed Training + ZeRO-1 Distributed Muon:** For **Kimi K2** (`1T` total / `32B` active MoE, 384 routed + 1 shared expert, 8 active, **64 MLA heads** vs. 128 in DeepSeek-V3), Moonshot implemented a memory- and communication-optimal **ZeRO-1 distributed Muon** that shards optimizer states across DP ranks and `all-gather`s each full 2D matrix for Newton-Schulz orthogonalization.
- **Mooncake (`arXiv:2407.00079`, USENIX FAST):** KV-cache-centric **disaggregated serving architecture** separating prefill and decode pools while pooling idle CPU, DRAM, SSD, and NIC bandwidth across the cluster. Its underlying **`mooncake-transfer-engine`** also powers Moonshot's large-scale RL weight movement.
- **Checkpoint Engine (`MoonshotAI/checkpoint-engine`):** Open-source lightweight middleware that hot-swaps LLM weights into live inference engines (e.g., vLLM) with **zero downtime** during RL training. Supports two transfer modes: **broadcast** (co-located CPU/GPU memory) and **P2P/RDMA** via `mooncake-transfer-engine`, synchronizing **1T-parameter model weights in seconds**.
- **`FlashKDA` (`MoonshotAI/FlashKDA`):** Custom high-performance **CUTLASS/CUDA kernels** for **Kimi Delta Attention (`KDA`)**, extending `flash-linear-attention` (`FLA`) chunkwise training and decode paths. Drives **Kimi Linear** (`48B/3B`) up to **6.3x faster decoding TPOT** and **75% KV-cache reduction** at `1M` context.

## Niche & Signature Pre-Training Techniques

1. **`Moonlight` Distributed Muon — RMS Matching (`0.2 * sqrt(max(A, B))`) & Decoupled WD:** Standard Muon's Newton-Schulz orthogonalized update has Frobenius norm scaling inversely with matrix shape (`~1/sqrt(max(A, B))`), breaking AdamW LR/WD transfer on rectangular matrices. Moonlight scales each 2D Muon update by **`0.2 * sqrt(max(A, B))`** to pin RMS update magnitude to **~0.2** (matching AdamW's `0.2–0.4`), paired with decoupled **`weight_decay = 0.1`**. Validated on **Moonlight-16B-A3B** (`5.7T` tokens) at **~2x training efficiency (~52% FLOPs)** vs. AdamW.
2. **`MuonClip` & Per-Head Split `QK-Clip` (`tau = 100`):** Scaling Muon to 1T parameters triggers severe **MaxLogit explosions**. Because QK-Norm is awkward/costly on compressed MLA latents (`kv_a`/`kv_b`, `q_nope`/`q_pe`) at decode time, **QK-Clip** monitors per-head maximum attention logits `S_max^h`. Whenever `S_max^h > tau` (**`tau = 100`** in Kimi K2), it post-update rescales **only that head's** query/key weights by `gamma_h = min(1, tau / S_max^h)` (`W_q^h <- W_q^h * gamma_h^alpha`, `W_k^h <- W_k^h * gamma_h^(1-alpha)`, typically `alpha = 0.5`), leaving inference architecture untouched. Delivered **zero loss spikes across 15.5T tokens** on 1T Kimi K2.
3. **Synthetic Rephrasing for Token Efficiency (Kimi K2):** Treats *learning signal per token* as a primary scaling axis to avoid multi-epoch overfitting on scarce high-quality corpora via (a) style/perspective-diverse prompting, (b) chunk-wise autoregressive rewriting for long-doc coherence, and (c) math/domain reframing into step-by-step learning notes.
4. **`MoBA` (Mixture of Block Attention, Feb 2025):** Applies MoE-style dynamic routing over KV blocks, allowing queries to attend only to top-`k` relevant blocks without rigid sliding-window priors; deployed in Kimi long-context production serving.
5. **`Kimi Linear` & `KDA` (Oct 2025 → Kimi K3):** Extends Gated DeltaNet with **fine-grained channel-wise gating** (specialized Diagonal-Plus-Low-Rank transition matrix) interleaved **3:1 with global MLA** (`48B/3B` Kimi Linear; **`69 KDA + 24 Gated MLA = 93 layers`** in Kimi K3), delivering **75% KV-cache reduction** and **up to 6.3x faster TPOT** at `1M` context.
6. **Attention Residuals (`AttnRes` & `Block AttnRes`, Mar 2026 → Kimi K3):** Replaces uniform PreNorm residual addition with **softmax attention across depth** using a learned pseudo-query vector per layer. **`Block AttnRes`** groups layers into `N` blocks, cutting memory/communication from `O(Ld)` to `O(Nd)` with cache-based P2P pipeline communication (**`<4%` training overhead**, **`<2%` inference latency overhead**), matching a baseline trained with **~1.25x more compute**.
7. **Kimi K3 Full Stack (`2.78T` total / `104.2B` active in Table 1; abstract rounds to `2.8T/104B`, July 2026, ~2.5x scaling efficiency vs. K2):**
   - **Stable LatentMoE:** Routes tokens through a **compact latent space (half the hidden dimension)** across **896 routed experts (`16` active) + `2` shared experts**, slashing inter-GPU All-to-All traffic at `2.78T` scale.
   - **`RMSNorm` before up-projections + `SiTU-GLU`:** Uses **Sigmoid Tanh Unit GLU** bounded activations to soft-cap internal activations against low-precision and extreme-sparsity overflow.
   - **`Quantile Balancing`:** Replaces heuristic aux losses and fixed-step bias nudges with **dynamic expert routing biases computed from router-score quantiles over the global batch**.
   - **Per-Head Muon:** Partitions the full `Q`, `K`, and `V` projection momentum matrices **along the head dimension** and runs Newton-Schulz orthogonalization **separately per head block** rather than on the full matrices.
8. **Reasoning & Multimodal Lineage:** **Kimi k1.5** scaled 128K-context RL without MCTS/PRMs plus `long2short` distillation; **Kimi-VL** paired a `16B/2.8B` MoE with the native-resolution **`MoonViT`** encoder; **Kimi K2.5** pre-trained on ~`15T` mixed text-vision tokens atop Kimi-K2-Base and introduced **Agent Swarm** parallel sub-agent decomposition.

## Operational Reliability & Cluster Lessons

- **Zero-Spike 1T Stability via Weight-Space Clipping:** Kimi K2's **0 loss spikes over 15.5T tokens** demonstrated that targeted post-step `QK-Clip` (`tau = 100`) resolves Muon-induced attention logit explosions without changing serving kernels or adding inference-time norm overhead.
- **Zero-Downtime Live Weight Sync at 1T Scale:** Coupling `mooncake-transfer-engine` with `checkpoint-engine` eliminates long save-to-disk/reload stalls during frontier RL loops by pushing `1T` weights directly over P2P/RDMA in **seconds**.
- **Latency-Aware Hybrid & Latent MoE Scaling:** Moving from K2 (`1T/32B`, full MLA) to K3 (`2.8T/104B`) required attacking *both* KV footprint (`KDA` 3:1 hybrid) and MoE dispatch bandwidth (`LatentMoE` half-dim routing) to keep extreme sparsity trainable and servable at native `1M` context.

## Disclosure Boundaries

- **Primary verified (`T1`–`T3`):** Moonlight (`~2x` FLOP efficiency on `16B-A3B` / `5.7T`), Kimi K2 (`1T/32B`, 384+1 experts, 64 MLA heads, `15.5T` tokens, `tau=100`, 0 spikes), `Checkpoint Engine` (`1T` sync in seconds), `Kimi Linear` (`48B/3B`, `6.3x` TPOT, `75%` KV reduction at `1M`), `Block AttnRes` (`<4%` train / `<2%` infer overhead, `~1.25x` compute equivalence), Kimi K2.5 (`~15T` mixed tokens), and Kimi K3 (`2.78T/104.2B` exact Table 1 / `2.8T/104B` abstract, `69 KDA + 24 Gated MLA`, `896+2` experts, `16` active, `SiTU-GLU`, `Quantile Balancing`, `Per-Head Muon`, open weights on HF under Kimi K3 License — license name verified on HF, not in arXiv text).
- **Explicitly undisclosed:** Exact H800 GPU counts, cluster/pod network topology, MFU, hardware failure rates, checkpoint-to-disk cadence, and Kimi K3's pre-training GPU SKU (not disclosed in `arXiv:2607.24653`, where `H20`/`H100` appear only for evaluation calibration), total pre-training token count, and GPU-hours.
