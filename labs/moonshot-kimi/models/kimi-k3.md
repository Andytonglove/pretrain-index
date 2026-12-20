---
id: kimi-k3
lab: moonshot-kimi
kind: model
title: Kimi K3 — 2.8T Hybrid KDA/MLA, Stable LatentMoE, SiTU-GLU & Per-Head Muon
year: 2026
summary: Moonshot AI's 2.8T-total / 104B-active frontier model combining 69 Kimi Delta Attention + 24 Gated MLA layers, Block AttnRes, half-dim Stable LatentMoE with Quantile Balancing, bounded SiTU-GLU, and Per-Head Muon orthogonalization.
techniques:
  - kimi-delta-attention-kda
  - multi-head-latent-attention
  - attention-residuals-attnres
  - latent-moe-projected-experts
  - situ-glu-bounded-activation
  - per-head-muon-orthogonalization
  - qk-clip-muonclip
sources:
  - title: "Kimi K3: Open Frontier Intelligence"
    url: https://arxiv.org/abs/2607.24653
    kind: paper
---

## Architecture & Optimization Deltas vs. Kimi K2
- **Scale & Hybrid Backbone (`arXiv:2607.24653`):** **`2.78T` total / `104.2B` active parameters** (Table 1; abstract rounds to `2.8T / 104B`) across **93 layers** arranged in a **~3:1 hybrid** (**69 Kimi Delta Attention (KDA)** linear layers + **24 Gated MLA** full-attention layers) supporting **1M context**, achieving roughly **~2.5× scaling efficiency** vs. Kimi K2.
- **Stable LatentMoE + Quantile Balancing:** Routes **16 of 896 routed experts + 2 shared experts** inside a **half-dimension latent subspace** (cutting expert communication & weight bandwidth), paired with **Quantile Balancing** to stabilize router load without distorting gradients.
- **Bounded Activation (`SiTU-GLU`):** Replaces unbounded SwiGLU with bounded `SiTU-GLU` (`beta1=4.0`, `beta2=25.0`, max magnitude cap `100`) to prevent late-training activation spikes at 2.8T scale.
- **Per-Head Muon:** Extends Kimi K2's ZeRO-1 distributed Muon/MuonClip by partitioning the momentum matrices of the **full `Q`, `K`, and `V` projection matrices** along the head dimension and applying Newton-Schulz orthogonalization **separately per attention head block** (§2.5).
- **Depth Mixing:** Integrates **Block Attention Residuals (`AttnRes`)** across the 93-layer depth.

## Disclosure Boundaries
- **Verified (`T2`/`T3`):** Total/active params (`2.78T / 104.2B` Table 1), 69 KDA + 24 Gated MLA layout, 16/896+2 Stable LatentMoE, SiTU-GLU, Quantile Balancing, Per-Head Muon, and ~2.5× scaling efficiency (`arXiv:2607.24653`).
- **Undisclosed:** Exact training GPU SKU (`H800` is not disclosed in `arXiv:2607.24653`; `H20`/`H100` appear only for eval calibration), training GPU count, exact cluster interconnect topology, and total wall-clock GPU-hours.
