---
id: deepseek-v4
lab: deepseek
kind: model
title: DeepSeek-V4 & V4.1-Flash — Million-Token CSA/HCA Hybrid & FP4 KV Compression
year: 2026
summary: DeepSeek's 2026 frontier MoE family scaling to 1.6T/49B (Pro) and 284B/13B (Flash) over >32T tokens with native 1M context via Compressed/Heavily-Compressed Hybrid Attention (CSA+HCA) and V4.1-Flash's 890 B/token FP4 KV cache.
techniques:
  - compressed-hybrid-attention-csa-hca
  - multi-head-latent-attention
  - aux-loss-free-moe-balancing
  - fp8-blockwise-training
  - multi-token-prediction
  - pipeline-parallelism-zero-bubble-dualpipe
sources:
  - title: "DeepSeek-V4: Towards Highly Efficient Million-Token Context Intelligence"
    url: https://arxiv.org/abs/2606.19348
    kind: paper
---

## Architecture & Pre-Training Scaling
- **Model Variants (`arXiv:2606.19348`):**
  - **DeepSeek-V4-Pro:** `1.6T` total / `49B` active parameters.
  - **DeepSeek-V4-Flash:** `284B` total / `13B` active parameters.
- **Training Horizon & Context:** Pre-trained over **`>32T` tokens** with native **1M-token context** support.
- **Attention Evolution (`CSA + HCA` → `CSA2`):** Replaces uniform dense/MLA layers with a hybrid of **Compressed Sparse Attention (CSA)** and **Heavily-Compressed Attention (HCA)** to slash million-token prefill/decode cost without surrendering long-range recall.
- **DeepSeek-V4.1-Flash KV Breakthrough:** Introduces `CSA2` paired with **FP4 (`E2M1`) KV cache** and **SWA Bounded Replay**, compressing total HBM KV-cache footprint down to **`890` bytes/token** (~1/4 of V4-Flash).

## Disclosure Boundaries
- **Verified (`T2`/`T3`):** Parameter counts, >32T token horizon, 1M native context, CSA/HCA/CSA2 architecture, and V4.1-Flash `890 B/token` KV footprint (`arXiv:2606.19348`).
- **Undisclosed:** Exact training cluster SKU count, total GPU-hours, and dollar cost breakdown (unlike DeepSeek-V3's `2.788M` H800 GPU-hour disclosure).
