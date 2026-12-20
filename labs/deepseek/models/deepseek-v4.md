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
  - nvfp4-fp4-pretraining
  - hyper-connections-mhc
  - engram-and-hashed-ngram-memory
  - multi-token-prediction
  - pipeline-parallelism-zero-bubble-dualpipe
sources:
  - title: "DeepSeek-V4: Towards Highly Efficient Million-Token Context Intelligence"
    url: https://arxiv.org/abs/2606.19348
    kind: paper
  - title: "DeepSeek-V4.1-Flash: Pushing the Limits of KV Cache Compression"
    url: https://arxiv.org/abs/2609.19969
    kind: paper
  - title: DeepSeek-V4.1-Flash-1214 Weights & Config (Hugging Face)
    url: https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214
    kind: docs
  - title: DeepSeek-V4.1-Flash-1017 Weights & Config (Hugging Face)
    url: https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017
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
  - title: DeepSeek Recipe Repository
    url: https://github.com/deepseek-ai/deepseek-recipe
    kind: repository
---

## Architecture & Pre-Training Scaling
- **DeepSeek-V4 Variants (`arXiv:2606.19348`, submitted April 26, 2026):**
  - **DeepSeek-V4-Pro:** `1.6T` total / `49B` active parameters, pre-trained on **`33T` tokens**.
  - **DeepSeek-V4-Flash:** `284B` total / `13B` active parameters, pre-trained on **`32T` tokens**.
  - **Context, Attention & Hardware:** Native **1M-token context** using a hybrid of **Compressed Sparse Attention (CSA)** and **Heavily-Compressed Attention (HCA)** to slash million-token prefill/decode cost without surrendering long-range recall. §3.1 validates the fine-grained EP mega-kernel on both **NVIDIA GPUs and Huawei Ascend NPUs**, and §5.2.1 applies **FP4 (`E2M1`, `1x32` sub-blocks) QAT** for post-training MoE weights and the indexer QK path (with lossless FP4-to-FP8 dequantization).
  - **Official Post-Preview Checkpoints (`0731` / `0813` / `Vision-Exp`):**
    - **`DeepSeek-V4-Flash-0731`** (Jul 31, 2026, MIT): Official post-preview V4-Flash checkpoint.
    - **`DeepSeek-V4-Pro-0813`** (Aug 13, 2026, MIT): Supersedes V4-Pro Preview (`61` layers, `384` routed `top-6` + `1` shared, `1M` ctx, `fp8` `e4m3` `[128, 128]` `ue8m0`) **with an attached `DSpark` speculative decoding module** and `reasoning_effort` levels (`low`/`high`/`max`).
    - **`DeepSeek-V4-Flash-Vision-Exp`** (Aug 31, 2026, MIT): First experimental multimodal V4 checkpoint (`43` layers, `256` routed `top-6` + `1` shared, `num_nextn_predict_layers: 3`, `1M` ctx); reference inference covers vision encoder/aligner, DFlash attention, MoE, Hyper-Connections, and DSpark.
- **DeepSeek-V4.1-Flash (`arXiv:2609.19969`, submitted September 17, 2026):**
  - **Scale & CED Architecture:** **`552B`-parameter multimodal MoE** with a Causal Encoder-Decoder (CED) design activating **`8B` parameters during prefill** and **`16B` during decode**, pre-trained on **`45T` multimodal tokens** (up to **1M context**).
  - **KV Cache Breakthrough (`CSA2` + FP4 KV + SWA Bounded Replay):** Introduces **CSA2** with static cross-layer modes (*Full*, *Reindex*, *Reuse*), paired with an **FP4 (`E2M1`) main KV cache** using one `E4M3` scale per 16 channels (distinct from V4's `1x32` weight/indexer QAT). This cuts global HBM KV cache to **`890` bytes/token** (~1/4 of V4-Flash), while **SWA Bounded Replay** (replaying only the latest `n_win` tokens) cuts persistent SSD/host KV footprint to ~1/8 of V4-Flash.
  - **Verified HF `config.json` Details (identical across base, `1017`, and `1214`):**
    - **Backbone:** `model_type: "deepseek_v41"`, `40` layers, `hidden_size: 5120`, `64` Q heads / `1` KV head, `head_dim: 512`, `384` routed experts (`top-6`, `moe_intermediate_size: 2304`) + `1` shared, `max_position_embeddings: 1048576`, `num_nextn_predict_layers: 3`.
    - **Embedded `Engram` Conditional Memory:** `engram_layer_ids: [1, 14]`, `engram_num_embeddings: [384006168, 384016682]` (~`384M` rows each), `engram_max_ngram_size: 4`, `engram_vocab_size: 16000000`, `engram_n_heads: 8`, `engram_head_dim: 256`, `engram_compressed_vocab_size: 99092`.
    - **`mHC`:** `hc_mult: 4`, `hc_sinkhorn_iters: 20`, `hc_eps: 1e-6`.
    - **`CSA2`:** `compress_ratios: [0,0, 2×18, 1×20, 0,0,0]` (`43` entries = `40` backbone layers `[0,0, 2×18, 1×20]` + `3` trailing `0`s for the `3` MTP layers), `index_source_layer_ids: [2, 8, 14, 20, 24, 28, 32, 36]`, `index_topk: 512`, `sliding_window: 128`.
    - **`DSpark` & Quantization:** `dspark_n_routed_experts: 128`, `dspark_num_experts_per_tok: 3`; `quantization_config`: `fp8`, `weight_block_size: [32, 32]`, `scale_fmt: "ue8m0"`, **`expert_dtype: "fp4"`**.
  - **2026 Upgrade Timeline (`1017` → `1214`, all MIT):**
    - **`DeepSeek-V4.1-Flash-1017`** (Oct 17, 2026): Minor upgrade advancing the reasoning/coding/agentic/vision Pareto frontier; introduces **`deepseek-ai/deepseek-recipe`** (Rust + Python protocol-aware prompt encoding/parsing).
    - **`DeepSeek-V4.1-Flash-1214`** (Dec 12–14, 2026): Adds **parallel tool calling** to cut round-trips and wall-clock time on coding (`DeepSWE v1.1`) and long-horizon (`Terminal-Bench 4.1`) benchmarks while keeping output length comparable to `1017`.

## Disclosure Boundaries
- **Verified (`T2`/`T3`) — `arXiv:2606.19348` (V4):** `1.6T/49B` Pro (`33T` tokens), `284B/13B` Flash (`32T` tokens), `1M` native context, `CSA`/`HCA` hybrid attention, NVIDIA + Ascend EP mega-kernel validation, and post-training FP4 (`E2M1`, `1x32`) QAT for MoE weights and indexer QK path.
- **Verified (`T2`/`T3`) — `arXiv:2609.19969` & HF `config.json` (V4.1-Flash):** `552B` multimodal MoE CED (`8B` active prefill / `16B` active decode), `45T` multimodal tokens, `1M` context, `CSA2` (*Full*/*Reindex*/*Reuse*), FP4 (`E2M1`, `1x16` + `E4M3` scale) KV cache, `890 B/token` global HBM KV footprint, `SWA Bounded Replay`, embedded `Engram` (`[1, 14]`), `mHC` (`hc_mult=4`), `fp4` experts with `ue8m0` `[32, 32]` quantization, `DSpark` (`128` experts `top-3`), and the `1017` (`deepseek-recipe`) / `1214` (parallel tool calling) releases.
- **Undisclosed / absent:** Exact training cluster SKU count, total GPU-hours, and dollar cost breakdown (unlike DeepSeek-V3's `2.788M` H800 GPU-hour disclosure). No verified `DeepSeek-V4.2`, `DeepSeek-V5`, or `DeepSeek-R2` releases exist as of Dec 20, 2026.
