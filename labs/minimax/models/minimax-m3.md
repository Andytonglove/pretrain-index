---
id: minimax-m3
lab: minimax
kind: model
title: MiniMax-M3 & M3.1-Flash — MSA Block-Sparse Pivot, Per-Head QK-Norm, NVFP4 QAT & MSA2
year: 2026
summary: MiniMax's H2 2026 architectural reversal forward from M2's full GQA to full-stack MiniMax Sparse Attention (MSA, 9× prefill / 15× decode at 1M ctx) in MiniMax-M3 (428B/23B native MM) and M3.1-Flash (NVFP4 MoE + MXFP8 QAT + DSpark), previewing MSA2 for MiniMax-M4.
techniques:
  - grouped-query-attention
  - qk-norm
  - nvfp4-fp4-pretraining
  - mxfp8-microscaling-pretraining
  - early-fusion-native-multimodal-chameleon
  - swiglu-and-gated-ffns
  - fine-grained-and-shared-experts-moe
  - multi-token-prediction
sources:
  - title: "MiniMax Sparse Attention"
    url: https://arxiv.org/abs/2606.13392
    kind: paper
  - title: "MiniMax Sparse Attention 2: Hardware-Efficient Long-Context Modeling at Frontier Scale"
    url: https://arxiv.org/abs/2612.07395
    kind: paper
  - title: "MaxProof: Scaling Mathematical Proof with Generative-Verifier RL and Population-Level Test-Time Scaling"
    url: https://arxiv.org/abs/2606.13473
    kind: paper
  - title: MiniMax MSA Repository
    url: https://github.com/MiniMax-AI/MSA
    kind: repository
  - title: MiniMax-M3 Model Weights & Config (Hugging Face)
    url: https://huggingface.co/MiniMaxAI/MiniMax-M3
    kind: docs
  - title: MiniMax-M3.1-Flash Model Weights & Config (Hugging Face)
    url: https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash
    kind: docs
---

## Architecture Details (`MiniMax-M3` & `M3.1-Flash`)
- **`MiniMax-M3` (`MiniMaxAI/MiniMax-M3` & `-MXFP8`, Jun 2, 2026, `minimax-community` license):**
  - **Scale & Native Multimodality:** `~428B` total / `~23B` active native multimodal MoE (mixed-modality text, image, video from step 1) with **native `1M` context**.
  - **`MSA` on All 60 Layers (`arXiv:2606.13392`, Jun 11, 2026):** `sparse_block_size: 128`, `sparse_topk_blocks: 16`, `sparse_score_type: "max"`, `sparse_num_index_heads: 4`, `sparse_index_dim: 128`. In `arXiv:2606.13392` (evaluated on a `109B` native multimodal model), `MSA` cuts per-token attention compute by **`28.4×`** at `1M` context with **`14.2×` prefill & `7.6×` decoding** wall-clock speedups on H800; on the production `428B` `MiniMax-M3` model card (`MiniMaxAI/MiniMax-M3`), MiniMax reports **`9×` prefill & `15×` decode speedups** vs. M2 at `1M` context (`~1/20` per-token attention compute).
  - **Backbone Specs (HF `config.json`):** `60` layers, `hidden_size: 6144`, `64 Q / 4 KV` (`head_dim: 128`), `128` routed experts (`top-4`, `intermediate_size: 3072`) + **`1` shared expert** (`shared_intermediate_size: 3072`), `num_nextn_predict_layers: 1`.
  - **Companion Reasoning Paper:** **`MaxProof`** (`arXiv:2606.13473`, Jun 11, 2026) scales generative-verifier RL and population-level test-time scaling for mathematical proofs within the M3 series.
- **`MiniMax-M3.1-Flash` (`MiniMaxAI/MiniMax-M3.1-Flash`, Oct 17, 2026, `minimax-community` license):**
  - Same `428B/23B` `minimax_m3_vl` 60-layer `MSA` backbone, adding **QAT (`mxfp8` `[1, 32]` + `moe_quant_algo: "NVFP4"` `nvfp4-pack-quantized`, `group_size: 16`)** and a **`DSpark`** speculative decoding draft head.

## Key Pre-Training Differences vs. Prior Generation (`M2` → `M3` → `M3.1-Flash` → `MSA2 / M4`)
- **Full-Arc Attention Reversal (`Lightning 7:1` → `Full GQA` → `Full-Stack MSA`):** After pivoting back from M1's Lightning Attention to full GQA in M2 for retrieval and ecosystem portability, M3 introduces **block-sparse `MSA` across all 60 layers** to reclaim native `1M`-context efficiency without losing exact softmax attention inside selected blocks.
- **Per-Head `QK-Norm` Reversal:** Reverts from M2's concatenated full-dimension `QK-Norm` back to **`qk_norm_type: "per_head"`**.
- **Norm, Activation & Shared Expert Additions:** Adds **`use_gemma_norm: true`**, clamped SwiGLU (**`swiglu_alpha: 1.702, swiglu_limit: 7.0`**), and **`1` shared expert** (M2 had `0`).
- **Next Generation Preview — `MSA2` (`arXiv:2612.07395`, Dec 4, 2026):** Per `MiniMax-AI/MSA` (MIT), **`MSA2`** powers upcoming **`MiniMax-M4`**: shares a single KV vector per token across query heads (enabling **16-token blocks**), uses a learned softmax-pooled multi-head indexer with max-logit block scoring, and performs **two-layer lookahead** overlapping block scoring and KV prefetching.

## Disclosure Boundaries
- **Verified (`T2`/`T3`):** Exact `MiniMax-M3` and `M3.1-Flash` HF `config.json` specs (`428B/23B`, `60` layers, `MSA` params, `per_head` QK-Norm, `gemma_norm`, clamped SwiGLU `1.702/7.0`, `1` shared expert, `NVFP4` MoE + `mxfp8` `[1, 32]` QAT, `DSpark`), `MSA` (`arXiv:2606.13392`), `MaxProof` (`arXiv:2606.13473`), and `MSA2` (`arXiv:2612.07395`).
- **Undisclosed / absent:** Pre-training GPU SKU, cluster size, token counts, and MFU for `M3`/`M3.1-Flash`. **`MiniMax-M4`** has not been released on Hugging Face as of Dec 20, 2026.
