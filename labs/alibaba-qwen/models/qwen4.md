---
id: qwen4
lab: alibaba-qwen
kind: model
title: Qwen4 — GDN + QSA Hybrid, Gated Residual, N-gram Embedding & Muon+AdamW
year: 2026
summary: Alibaba Qwen's late-2026 architectural leap from Qwen3.8-Flash-Next (qwen4_exp preview) to Apache 2.0 Qwen4-35B-A3B (qwen4_moe, native 1M context) and API-only Qwen4-Max, combining 3:1 GDN + Qwen Sparse Attention (QSA), 4-stream Gated Residual, offloadable N-gram Embeddings, and Muon+AdamW without batch-size warmup.
techniques:
  - gated-deltanet-linear-attention
  - gated-attention
  - muon-optimizer
  - critical-batch-size-and-batch-warmup
  - engram-and-hashed-ngram-memory
  - multimodal-rope-mrope
  - zero-centered-rmsnorm
  - multi-token-prediction
  - fine-grained-and-shared-experts-moe
sources:
  - title: QwenLM Qwen4 Repository
    url: https://github.com/QwenLM/Qwen4
    kind: repository
  - title: Qwen4-Max Official Blog
    url: https://qwen.ai/blog?id=qwen4-max
    kind: blog
  - title: Qwen3.8-Flash-Next Official Blog
    url: https://qwen.ai/blog?id=qwen3.8-flash-next
    kind: blog
  - title: Qwen4-35B-A3B Weights & Config (Hugging Face)
    url: https://huggingface.co/Qwen/Qwen4-35B-A3B
    kind: docs
  - title: Qwen3.8-Flash-Next Weights & Config (Hugging Face)
    url: https://huggingface.co/Qwen/Qwen3.8-Flash-Next
    kind: docs
---

## Architecture Details
- **Lineage (`Qwen3.8-Flash-Next` → `Qwen4-35B-A3B` & `Qwen4-Max`):**
  - **`Qwen/Qwen3.8-Flash-Next`** (Aug 24, 2026, `qwen-community-1.0`, `model_type: "qwen4_exp"`): Explicit open architectural preview for Qwen4. `48` layers = **`36` Gated DeltaNet (`linear_attention`) + `12` Qwen Sparse Attention (`QSA`, `full_attention`)** (`indexer_budget: 2048`, `indexer_compress_ratio: 4`, `indexer_n_heads: 4`, `indexer_kv_heads: 1`, `indexer_head_dim: 128`). Features **`Gated Residual`** (`hc_count: 4`, `hc_lowrank: 320`), offloadable **`N-gram Embedding`** (`ngram_size: 3`, `ngram_vocab_size_base: 20000000`, `heads_per_ngram: 8`, `split_ngram_parts: 128`), `512` routed experts (`top-10`, `moe_intermediate_size: 640`) + `1` shared, `hidden_size: 2560`, `262K` ctx, interleaved M-RoPE (`[11, 11, 10]`), `partial_rotary_factor: 0.25`, and `mtp_num_hidden_layers: 1`.
  - **`Qwen/Qwen4-35B-A3B` & `-FP8`** (Dec 3, 2026, `apache-2.0`, `model_type: "qwen4_moe"`, MTP updated Dec 7): First Apache 2.0 open Qwen4 checkpoint. `40` layers = **`30 GDN + 10 QSA`** (`indexer_budget: 2048`, `indexer_compress_ratio: 4`), **`Gated Residual`** (`hc_count: 4`, `hc_lowrank: 256`), **`N-gram Embedding`** (`ngram_size: 3`, `ngram_vocab_size_base: 10000000`, `heads_per_ngram: 8`, `split_ngram_parts: 128`), `256` routed experts (`top-8`, `moe_intermediate_size: 512`) + `1` shared (`512`), `hidden_size: 2048`, **native `1M` context (`max_position_embeddings: 1048576`)**, `vocab_size: 248320`, and `mtp_num_hidden_layers: 1`.
  - **`Qwen4-Max`:** Flagship ultra-sparse proprietary/API Qwen4 model (`qwen.ai/blog?id=qwen4-max`); open weights are **not** hosted on Hugging Face as of Dec 20, 2026.

## Key Pre-Training Differences vs. Prior Generation (`Qwen3.5` / `Qwen3.8`)
- **Full-Attention → Micro-Block Sparse Attention (`QSA`):** Replaces `Qwen3.5`/`Qwen3.8`'s dense `Gated Attention` anchor layers (1 of every 4 layers) with **Qwen Sparse Attention (`QSA`)** using a lightweight compressed indexer (`indexer_compress_ratio: 4`, `indexer_budget: 2048`) to scale cleanly to **native `1M` context**.
- **Widened Residual Stream (`Gated Residual`, `hc_count: 4`):** Expands the residual stream to 4 lanes with an element-wise data-dependent read gate and per-branch scalar write gate, joining the 2026 frontier convergence alongside DeepSeek's `mHC` and Moonshot's `Block AttnRes`.
- **Conditional Lookup Memory (`N-gram Embedding`):** Adds split, accelerator-offloadable 3-gram embedding tables (`ngram_size: 3`, `split_ngram_parts: 128`, `10M`–`20M` base vocab), analogous in role to DeepSeek's `Engram`.
- **`Muon + AdamW` Without Batch-Size Warmup:** Per the `Qwen3.8-Flash-Next` HF README, training adopts a **`Muon + AdamW` hybrid optimizer** and **drops batch-size warmup**, starting directly at target batch size per refitted scaling laws.

## Disclosure Boundaries
- **Verified (`T2`/`T3`):** Exact `qwen4_exp` (`Qwen3.8-Flash-Next`) and `qwen4_moe` (`Qwen4-35B-A3B`) HF `config.json` layouts, Apache 2.0 release date (Dec 3, 2026), native `1M` context, `Muon + AdamW` hybrid without batch-size warmup, and `QwenLM/Qwen4` repository (`tech_report.pdf` hosted on GitHub).
- **Undisclosed / unverified:** Exact parameter counts for **`Qwen4-Max`** are **not** disclosed on Hugging Face or arXiv (secondary press claims must not be cited as `T1`–`T3` unless verified inside `QwenLM/Qwen4/tech_report.pdf`; do not confuse `Qwen4-Max` with the earlier Aug 2026 open-weight `Qwen3.8-2.4T-A95B`). Training GPU SKU, cluster size, token counts, and MFU are undisclosed.
