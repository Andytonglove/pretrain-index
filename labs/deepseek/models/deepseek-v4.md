---
id: deepseek-v4
lab: deepseek
kind: model
title: DeepSeek-V4 & V4.1-Flash — Million-Token CSA/HCA Hybrid & FP4 KV Compression
year: 2026
summary: DeepSeek's 2026 frontier MoE family spanning V4-Pro (1.6T/49B, 33T tokens), V4-Flash (284B/13B, 32T tokens) with CSA+HCA (arXiv:2606.19348), and V4.1-Flash (552B CED, 8B prefill / 16B decode, 45T multimodal tokens) with CSA2 and 890 B/token FP4 KV cache (arXiv:2609.19969).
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
  - title: "DeepSeek-V4.1-Flash: Pushing the Limits of KV Cache Compression"
    url: https://arxiv.org/abs/2609.19969
    kind: paper
---

## Architecture & Pre-Training Scaling
- **DeepSeek-V4 Variants (`arXiv:2606.19348`, submitted April 26, 2026):**
  - **DeepSeek-V4-Pro:** `1.6T` total / `49B` active parameters, pre-trained on **`33T` tokens**.
  - **DeepSeek-V4-Flash:** `284B` total / `13B` active parameters, pre-trained on **`32T` tokens**.
  - **Context, Attention & Hardware:** Native **1M-token context** using a hybrid of **Compressed Sparse Attention (CSA)** and **Heavily-Compressed Attention (HCA)** to slash million-token prefill/decode cost without surrendering long-range recall. §3.1 validates the fine-grained EP mega-kernel on both **NVIDIA GPUs and Huawei Ascend NPUs**, and §5.2.1 applies **FP4 (`E2M1`, `1x32` sub-blocks) QAT** for post-training MoE weights and the indexer QK path (with lossless FP4-to-FP8 dequantization).
- **DeepSeek-V4.1-Flash (`arXiv:2609.19969`, submitted September 17, 2026):**
  - **Scale & CED Architecture:** **`552B`-parameter multimodal MoE** with a Causal Encoder-Decoder (CED) design activating **`8B` parameters during prefill** and **`16B` during decode**, pre-trained on **`45T` multimodal tokens** (up to **1M context**).
  - **KV Cache Breakthrough (`CSA2` + FP4 KV + SWA Bounded Replay):** Introduces **CSA2** with static cross-layer modes (*Full*, *Reindex*, *Reuse*), paired with an **FP4 (`E2M1`) main KV cache** using one `E4M3` scale per 16 channels (distinct from V4's `1x32` weight/indexer QAT). This cuts global HBM KV cache to **`890` bytes/token** (~1/4 of V4-Flash), while **SWA Bounded Replay** (replaying only the latest `n_win` tokens) cuts persistent SSD/host KV footprint to ~1/8 of V4-Flash.

## Disclosure Boundaries
- **Verified (`T2`/`T3`) — `arXiv:2606.19348` (V4):** `1.6T/49B` Pro (`33T` tokens), `284B/13B` Flash (`32T` tokens), `1M` native context, `CSA`/`HCA` hybrid attention, NVIDIA + Ascend EP mega-kernel validation, and post-training FP4 (`E2M1`, `1x32`) QAT for MoE weights and indexer QK path.
- **Verified (`T2`/`T3`) — `arXiv:2609.19969` (V4.1-Flash):** `552B` multimodal MoE CED (`8B` active prefill / `16B` active decode), `45T` multimodal tokens, `1M` context, `CSA2` (*Full*/*Reindex*/*Reuse*), FP4 (`E2M1`, `1x16` + `E4M3` scale) KV cache, `890 B/token` global HBM KV footprint, and `SWA Bounded Replay` (~1/8 persistent footprint vs. V4-Flash).
- **Undisclosed:** Exact training cluster SKU count, total GPU-hours, and dollar cost breakdown (unlike DeepSeek-V3's `2.788M` H800 GPU-hour disclosure).
