---
id: deepseek-v4-stack
name: "DeepSeek-V4 & V4.1-Flash (2026) CSA/HCA, mHC, CED & FP4 KV Stack"
year: 2026
scale_regime: frontier
modalities:
  - text
  - multimodal
params_total: "1.6T (Pro) / 284B (V4-Flash) / 552B (V4.1-Flash CED)"
params_active: "49B (Pro) / 13B (V4-Flash) / 8B prefill & 16B decode (V4.1-Flash)"
tokens: "33T (Pro) / 32T (V4-Flash) / 45T multimodal (V4.1-Flash)"
summary: "2026 frontier MoE family scaling native 1M-token context via Compressed Sparse Attention (CSA) + Heavily Compressed Attention (HCA), Manifold-Constrained Hyper-Connections (mHC), and Muon, evolving in V4.1-Flash to a 552B Causal Encoder-Decoder (CED) with CSA2 cross-layer KV reuse, FP4 E2M1 KV cache (890 B/tok), and SWA Bounded Replay."
techniques:
  - compressed-hybrid-attention-csa-hca
  - indexcache-cross-layer-sparse-index-reuse
  - multi-head-latent-attention
  - hyper-connections-mhc
  - muon-optimizer
  - aux-loss-free-moe-balancing
  - fine-grained-and-shared-experts-moe
  - fp8-blockwise-training
  - multi-token-prediction
  - pipeline-parallelism-zero-bubble-dualpipe
  - expert-parallelism-deepep
  - sliding-window-and-hybrid-local-global-attention
sources:
  - title: "DeepSeek-V4: Towards Highly Efficient Million-Token Context Intelligence"
    url: "https://arxiv.org/abs/2606.19348"
    kind: report
  - title: "DeepSeek-V4.1-Flash: Pushing the Limits of KV Cache Compression"
    url: "https://arxiv.org/abs/2609.19969"
    kind: report
---

## Stack Overview

The DeepSeek-V4 series succeeds `deepseek-v3-2-stack` as DeepSeek's 2026 million-token-context MoE architecture across two major releases:

### DeepSeek-V4 (Preview, `arXiv:2606.19348`, submitted April 26, 2026)

- **Model Family & Data Budget:** **DeepSeek-V4-Pro** (`1.6T` total / `49B` active, **`33T` tokens**) and **DeepSeek-V4-Flash** (`284B` total / `13B` active, **`32T` tokens**), both natively supporting **1M-token context**.
- **Hybrid Sparse/Compressed Attention:** Replaces V3.2's uniform DSA-over-MLA retrofit with a native hybrid of **Compressed Sparse Attention (CSA)** and **Heavily Compressed Attention (HCA)** (`compressed-hybrid-attention-csa-hca`). At 1M context, V4-Pro cuts single-token inference FLOPs to **27%** and KV cache to **10%** of DeepSeek-V3.2.
- **Residual Topology & Optimizer:** Introduces **Manifold-Constrained Hyper-Connections (`hyper-connections-mhc`)** over standard residual streams alongside **`muon-optimizer`** for faster convergence and improved stability across >32T tokens.
- **Multi-Hardware EP & Post-Training FP4:** Fine-grained expert-parallel mega-kernels are validated on both **NVIDIA GPUs and Huawei Ascend NPUs** (`expert-parallelism-deepep`), and post-training applies **FP4 (`E2M1`, `1x32` sub-blocks) QAT** to MoE weights and the indexer QK path (with lossless FP4-to-FP8 dequantization).

### DeepSeek-V4.1-Flash (`arXiv:2609.19969`, submitted September 17, 2026)

- **Asymmetric Causal Encoder-Decoder (CED) MoE:** **`552B` backbone multimodal MoE** pre-trained on **`45T` multimodal tokens** (up to 1M context) that activates **`8B` parameters per token during prefill** and **`16B` during decode**, targeting input-heavy long-horizon agentic workloads.
- **CSA2 + FP4 KV Cache + SWA Bounded Replay:** Introduces **CSA2** with static cross-layer KV/Top-K modes (*Full*, *Reindex*, *Reuse* — `indexcache-cross-layer-sparse-index-reuse`; `index_source_layer_ids: [2, 8, 14, 20, 24, 28, 32, 36]`, `index_topk: 512`, `sliding_window: 128`) combined with an **FP4 (`E2M1`) main KV cache** using one `E4M3` scale per 16 channels (distinct from V4's `1x32` weight/indexer QAT). Global always-in-HBM KV cache shrinks to **`890 bytes/token`** (~1/4 of V4-Flash), while **SWA Bounded Replay** (replaying only the latest window tokens) cuts persistent SSD/host KV cache to **~1/8 of V4-Flash**.
- **Additional Verified HF `config.json` Details (`V4.1-Flash`):** `40` layers (`hidden_size: 5120`, `384` routed `top-6` + `1` shared), `mHC` (`hc_mult: 4`, `hc_sinkhorn_iters: 20`, `hc_eps: 1e-6`), embedded **Engram** conditional memory at `engram_layer_ids: [1, 14]`, `DSpark` speculative decoding (`128` experts `top-3`), and `fp4` experts with `ue8m0` `[32, 32]` quantization. Subsequent MIT releases added `deepseek-recipe` (`1017`) and parallel tool calling (`1214`).

## Key Differentiators vs Prior Era

- Slashed 1M-token inference cost an order of magnitude below `deepseek-v3-2-stack` (27% FLOPs / 10% KV for V4-Pro; `890 B/tok` HBM KV for V4.1-Flash).
- Marked DeepSeek's production transition to **mHC** residual mixing and **Muon** optimization at `1.6T / 33T` scale.
- Demonstrated **Causal Encoder-Decoder (CED)** asymmetry in V4.1-Flash as a direct architectural answer to prefill-dominated agentic traffic (activating half as many parameters during prefill as decode).
- Extended EP mega-kernel portability beyond CUDA to Huawei Ascend NPUs alongside FP4 (`E2M1`) KV-cache compression.

## Known Unablated / Confounded Choices

- Headline gains versus DeepSeek-V3.2 bundle architecture upgrades (`CSA`/`HCA` → `CSA2`, `mHC`, `CED`), optimizer changes (`Muon`), multimodal expansion, and a jump from `14.8T` to `32T–45T` training tokens; isolated `1T+` ablations across each axis are not publicly separated.
- Unlike DeepSeek-V3's `2.788M` H800 GPU-hour disclosure, exact training cluster GPU counts, SKU breakdowns, and wall-clock cost are not disclosed in `arXiv:2606.19348` or `arXiv:2609.19969`.
