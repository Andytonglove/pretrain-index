---
id: kimi-k3-stack
name: "Kimi K3 (2026) 2.78T Hybrid KDA/MLA, Block AttnRes & LatentMoE Stack"
year: 2026
scale_regime: frontier
modalities:
  - text
  - vision
  - multimodal
params_total: "2.78T (abstract: 2.8T)"
params_active: "104.2B (abstract: 104B)"
tokens: "Undisclosed (1M context window)"
summary: "Moonshot AI's 2.78T total / 104.2B active natively multimodal MoE combining a 3:1 hybrid of 69 Kimi Delta Attention (KDA) + 24 Gated MLA layers, Block AttnRes across 93 layers, half-dim Stable LatentMoE (16/896+2) with Quantile Balancing, bounded SiTU-GLU, and Per-Head Muon (~2.5x scaling efficiency vs Kimi K2)."
techniques:
  - kimi-delta-attention-kda
  - multi-head-latent-attention
  - deepseek-sparse-attention-dsa
  - attention-residuals-attnres
  - latent-moe-projected-experts
  - situ-glu-bounded-activation
  - per-head-muon-orthogonalization
  - qk-clip-muonclip
  - muon-optimizer
  - aux-loss-free-moe-balancing
sources:
  - title: "Kimi K3: Open Frontier Intelligence"
    url: "https://arxiv.org/abs/2607.24653"
    kind: report
  - title: "Kimi K3.1 Pro Model Card (Hugging Face)"
    url: "https://huggingface.co/moonshotai/Kimi-K3.1-Pro"
    kind: docs
---

## Stack Overview

Kimi K3 succeeds `kimi-k2-stack` (`1T/32B`) as Moonshot AI's flagship `2.78T`-parameter open-weight multimodal MoE, combining linear-attention sequence mixing, learned depth residuals, latent-space expert routing, bounded activations, and head-wise orthogonalized optimization for an approximately **~2.5× scaling efficiency improvement** over Kimi K2.

- **Hybrid Sequence Backbone (93 Layers, 1M Context):** Arranges **69 Kimi Delta Attention (`kimi-delta-attention-kda`)** linear-attention layers and **24 Gated MLA (`multi-head-latent-attention`)** full-attention layers in a ~3:1 ratio (with `hidden_size = 7168`, 96 attention heads, 1 dense layer + 92 MoE layers).
- **Depth Information Flow:** Applies **Block Attention Residuals (`attention-residuals-attnres`)** across all 93 layers to replace fixed additive residual accumulation with learned softmax-weighted depth aggregation.
- **Stable LatentMoE + Quantile Balancing:** Projects tokens into a **half-dimension latent subspace (`3584`)** before routing **16 of 896 routed experts + 2 shared experts** (`moe_hidden_dim = 3072`), reducing expert communication volume and weight bandwidth while using **Quantile Balancing** to stabilize router load without distorting gradients.
- **Bounded Activation (`situ-glu-bounded-activation`):** Replaces unbounded SwiGLU with bounded `SiTU-GLU` (`beta1 = 4.0`, `beta2 = 25.0`, max magnitude cap `100`) to curb late-training activation spikes at `2.78T` scale.
- **Per-Head Muon Optimization:** Extends `kimi-k2-stack`'s ZeRO-1 MuonClip with **`per-head-muon-orthogonalization`**, partitioning the momentum buffers of full `Q`, `K`, and `V` matrices along the head dimension and running Newton-Schulz orthogonalization independently per head block.
- **Post-Training:** Large-scale RL across general, coding, and million-token agentic environments with persistent rollout/sandbox states and multiple reasoning-effort tiers.

### Kimi K3.1 Pro Evolution (`huggingface.co/moonshotai/Kimi-K3.1-Pro`)

Released as a post-trained/architecturally evolved successor in the same `2.8T / 104B`, 93-layer, 1M-context envelope:

- **Gated DSA Replaces Gated MLA:** Swaps the 24 full-attention Gated MLA layers for **24 Gated DeepSeek Sparse Attention (`deepseek-sparse-attention-dsa`)** layers (`index_head_dim = 128`, `index_n_heads = 32`, `index_topk = 2048`), keeping the 69 KDA layers, `SiTU-GLU`, and `16/896+2` LatentMoE intact.
- **Multimodal & Quantization:** Pairs the backbone with **MoonViT-V2 (`401M`)** and ships **MXFP4 weights / MXFP8 activations** via quantization-aware training (QAT) with a `160K` vocabulary.

## Key Differentiators vs Prior Era

- Scaled linear-attention hybrids (`KDA`) and learned depth residuals (`AttnRes`) to **`2.78T` total / `104.2B` active parameters**, demonstrating ~2.5× scaling efficiency versus `kimi-k2-stack`.
- Paired **half-dim LatentMoE** with ultra-fine-grained routing (`16/896 + 2` shared) to reduce expert-parallel all-to-all pressure without sacrificing specialization.
- Replaced full attention's global quadratic tail in K3.1 Pro with **Gated DSA** while preserving hybrid KDA layers, uniting subquadratic linear recurrence with sparse global retrieval.

## Known Unablated / Confounded Choices

- The headline **~2.5× scaling efficiency** versus Kimi K2 reflects the combined bundle of 3:1 `KDA`/Gated-MLA, Block `AttnRes`, Stable `LatentMoE` + Quantile Balancing, `SiTU-GLU`, `Per-Head Muon`, and updated data/curriculum recipes rather than a single isolated delta.
- Exact pre-training token count, GPU SKU, cluster size, interconnect topology, and total GPU-hours are not disclosed in `arXiv:2607.24653` (H20/H100 appear only for evaluation calibration).
