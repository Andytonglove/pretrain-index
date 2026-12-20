---
id: minimax-m2
lab: minimax
kind: model
title: MiniMax-M2 — Reversal from Lightning Attention Back to Full GQA & Full-Dim QK-Norm
year: 2026
summary: High-signal architectural pivot where MiniMax stepped back from MiniMax-01's 7:1 Lightning Attention linear hybrid to pure full-softmax GQA (229.9B/9.8B MoE) with full-dimension pre-split QK-Norm for agentic reliability and serving portability.
techniques:
  - grouped-query-attention
  - qk-norm
  - lightning-attention-linear
  - aux-loss-free-moe-balancing
  - fp8-blockwise-training
  - multi-token-prediction
sources:
  - title: "The MiniMax-M2 Series: Mini Activations Unleashing Max Real-World Intelligence"
    url: https://arxiv.org/abs/2605.26494
    kind: paper
  - title: MiniMax-M2 Model Weights & Config (Hugging Face)
    url: https://huggingface.co/MiniMaxAI/MiniMax-M2
    kind: docs
---

## Why This Architectural Reversal Matters
- **Scale & Sparse MoE (`arXiv:2605.26494` & `MiniMaxAI/MiniMax-M2`):** **229.9B total / 9.8B active parameters** across **62 layers**, **256 routed experts** (`top-8` `sigmoid` routing with `use_routing_bias: true` and a small residual `router_aux_loss_coef: 0.001` safeguard — `arXiv:2605.26494` notes *"greatly reducing reliance on auxiliary losses"*), partial RoPE (`rotary_dim: 64`), `192K` context (`max_position_embeddings: 196608`), block-scaled FP8 (`float8_e4m3fn`, `weight_block_size: [128, 128]`, keeping `gate`, `e_score_correction_bias`, and `lm_head` unquantized per HF `config.json`), and MTP.
- **Reverting from Linear Hybrid to Full GQA:** After pioneering the `456B` **7:1 Lightning Attention / Softmax** hybrid in MiniMax-01 (`arXiv:2501.08313`), MiniMax deliberately **reverted to full softmax GQA (`48Q / 8KV`, `head_dim=128`)** in MiniMax-M2. Section §2.2.2 of `arXiv:2605.26494` cites degraded multi-hop reasoning and retrieval at >32K context plus **sensitivity to low-precision storage, lack of native prefix caching support, and unclear integration with speculative decoding** (without naming specific serving engines such as `vLLM`/`SGLang`/`FlashAttention` in the paper text).
- **Full-Dimension QK-Norm (`MiniMaxAI/MiniMax-M2`, `modeling_minimax_m2.py`):** Applies `MiniMaxM2RMSNorm` across the **full concatenated `num_heads * head_dim` projection** (`q_norm` and `k_norm` applied *before* `.view(hidden_shape)` head splitting), rather than per-head QK-Norm — providing tighter cross-head norm coupling during sparse MoE training. (Verified directly in the Hugging Face checkpoint; not discussed in `arXiv:2605.26494`.)

## Disclosure Boundaries
- **Verified (`T2`/`T3`) — `arXiv:2605.26494`:** Exact parameter/layer/expert counts, full GQA reversal rationale (§2.2.2: >32K retrieval, low-precision storage sensitivity, prefix caching, speculative decoding), and reduced-aux-loss sigmoid+bias routing.
- **Verified (`T2`/`T3`) — `huggingface.co/MiniMaxAI/MiniMax-M2`:** Full-dimension pre-split `QK-Norm` placement (`modeling_minimax_m2.py`), block-scaled `float8_e4m3fn` (`[128, 128]` with unquantized `gate`/`e_score_correction_bias`/`lm_head`), `rotary_dim: 64`, `max_position_embeddings: 196608` (`192K`), and `router_aux_loss_coef: 0.001` (`config.json`).
- **Undisclosed:** Exact training GPU SKU and cluster size, and token breakdown across pre-training vs mid-training stages.
