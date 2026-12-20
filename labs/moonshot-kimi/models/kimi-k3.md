---
id: kimi-k3
lab: moonshot-kimi
kind: model
title: Kimi K3 & K3.1 Pro — 2.8T Hybrid KDA/MLA → Gated DSA, LatentMoE & Per-Head Muon
year: 2026
summary: Moonshot AI's 2.8T-total / 104B-active frontier model combining 69 Kimi Delta Attention + 24 Gated MLA layers (upgraded to Gated DSA in K3.1 Pro), Block AttnRes, half-dim Stable LatentMoE with Quantile Balancing, bounded SiTU-GLU, Per-Head Muon, and mxfp4-pack-quantized checkpoints.
techniques:
  - kimi-delta-attention-kda
  - multi-head-latent-attention
  - deepseek-sparse-attention-dsa
  - attention-residuals-attnres
  - latent-moe-projected-experts
  - situ-glu-bounded-activation
  - per-head-muon-orthogonalization
  - qk-clip-muonclip
sources:
  - title: "Kimi K3: Open Frontier Intelligence"
    url: https://arxiv.org/abs/2607.24653
    kind: paper
  - title: Kimi K3 Model Weights & Config (Hugging Face)
    url: https://huggingface.co/moonshotai/Kimi-K3
    kind: docs
  - title: Kimi K3.1 Pro Model Weights & Config (Hugging Face)
    url: https://huggingface.co/moonshotai/Kimi-K3.1-Pro
    kind: docs
---

## Architecture & Optimization Deltas vs. Kimi K2
- **Scale & Hybrid Backbone (`arXiv:2607.24653`):** **`2.78T` total / `104.2B` active parameters** (Table 1; abstract rounds to `2.8T / 104B`) across **93 layers** arranged in a **~3:1 hybrid** (**69 Kimi Delta Attention (KDA)** linear layers + **24 Gated MLA** full-attention layers) supporting **1M context**, achieving roughly **~2.5× scaling efficiency** vs. Kimi K2.
- **Stable LatentMoE + Quantile Balancing:** Routes **16 of 896 routed experts + 2 shared experts** inside a **half-dimension latent subspace** (cutting expert communication & weight bandwidth), paired with **Quantile Balancing** to stabilize router load without distorting gradients.
- **Bounded Activation (`SiTU-GLU`):** Replaces unbounded SwiGLU with bounded `SiTU-GLU` (`beta1=4.0`, `beta2=25.0`, max magnitude cap `100`) to prevent late-training activation spikes at 2.8T scale.
- **Per-Head Muon:** Extends Kimi K2's ZeRO-1 distributed Muon/MuonClip by partitioning the momentum matrices of the **full `Q`, `K`, and `V` projection matrices** along the head dimension and applying Newton-Schulz orthogonalization **separately per attention head block** (§2.5).
- **Depth Mixing:** Integrates **Block Attention Residuals (`AttnRes`)** across the 93-layer depth (`attn_res_block_size` in HF `config.json`).
- **HF Checkpoint Quantization (`moonshotai/Kimi-K3`):** Released weights use **`mxfp4-pack-quantized`** (`group_size: 32`, `scale_dtype: torch.uint8`), explicitly leaving `self_attn` and `shared_experts` unquantized.

## Kimi K3.1 Pro Delta (`moonshotai/Kimi-K3.1-Pro`, Nov 2, 2026)
- **Verified `config.json` Diff vs. Kimi K3:** The **sole** architectural key added in `text_config` is **`dsa_config`**, upgrading K3's **24 full-attention Gated MLA layers** (`[4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 68, 72, 76, 80, 84, 88, 92, 93]`) to **Gated DeepSeek Sparse Attention (`Gated DSA`)**:
  - `index_topk: 2048`
  - `index_head_dim: 128`, `index_num_heads: 32`
  - `index_rope_dim: 0`, `index_k_norm_type: "layernorm"`
  - `index_topk_freq: 1`, `index_skip_topk_offset: 1`
- **Shared Backbone & Post-Training:** Retains K3's exact `93` layers (`69 KDA + 24 full/DSA`), `hidden_size: 7168`, `96` heads, `896` routed experts (`top-16`) + `2` shared, `1M` context, `SiTU-GLU` (`beta=4.0, linear_beta=25.0`), `latent_moe_use_norm: true`, `mla_use_nope: true`, `mla_use_output_gate: true`, and `mxfp4-pack-quantized` (`group_size: 32`). Released under the custom `kimi-k3.1-pro` license after large-scale joint RL across coding, 3D creation, financial research, and factual accuracy.

## Disclosure Boundaries
- **Verified (`T2`/`T3`) — `arXiv:2607.24653` & HF configs:** Total/active params (`2.78T / 104.2B` Table 1), 69 KDA + 24 Gated MLA layout (upgraded to **Gated DSA** in `Kimi-K3.1-Pro`), 16/896+2 Stable LatentMoE, `SiTU-GLU`, Quantile Balancing, Per-Head Muon, `mxfp4-pack-quantized` (`group_size: 32`), and ~2.5× scaling efficiency.
- **Undisclosed / absent:** Exact training GPU SKU (`H800` is not disclosed in `arXiv:2607.24653`; `H20`/`H100` appear only for eval calibration), training GPU count, exact cluster interconnect topology, and total wall-clock GPU-hours. No separate arXiv technical report exists yet for `Kimi K3.1 Pro`, and no verified `Kimi K3.5` release exists as of Dec 20, 2026.
