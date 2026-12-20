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
---

## Why This Architectural Reversal Matters
- **Scale & Sparse MoE (`arXiv:2605.26494`):** **229.9B total / 9.8B active parameters** across **62 layers**, **256 routed experts** (`top-8` sigmoid routing with dynamic bias load balancing), block-scaled FP8, and MTP.
- **Reverting from Linear Hybrid to Full GQA:** After pioneering the `456B` **7:1 Lightning Attention / Softmax** hybrid in MiniMax-01 (`arXiv:2501.08313`), MiniMax deliberately **reverted to full softmax GQA (`48Q / 8KV`, `head_dim=128`)** in MiniMax-M2. Key drivers documented in the report: stronger long-horizon **agentic/tool-use retrieval reliability** and seamless compatibility with standard KV-cache serving ecosystems (`vLLM`, `SGLang`, FlashAttention/FlashInfer) without custom linear-recurrence kernels.
- **Full-Dimension QK-Norm:** Applies RMSNorm across the **full concatenated `num_heads * head_dim` projection** *before* splitting into individual attention heads, rather than per-head QK-Norm — providing tighter cross-head norm coupling during sparse MoE training.

## Disclosure Boundaries
- **Verified (`T2`/`T3`):** Exact parameter/layer/expert counts, full GQA reversal rationale, full-dimension QK-Norm placement, and sigmoid+bias routing (`arXiv:2605.26494`).
- **Undisclosed:** Exact training GPU cluster size and token breakdown across pre-training vs mid-training stages.
