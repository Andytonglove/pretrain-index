---
id: minimax-m2-stack
name: "MiniMax-M2 (2026) Ultra-Sparse 230B/9.8B Full-GQA MoE Stack"
year: 2026
scale_regime: frontier
modalities:
  - text
params_total: "229.9B"
params_active: "9.8B"
tokens: "Undisclosed (192K context / 196,608 max_position_embeddings)"
summary: "Ultra-sparse MoE (~4.3% active ratio: 229.9B total / 9.8B active, 62 layers, 256 top-8 experts) reversing MiniMax-01's 7:1 Lightning Attention back to full softmax GQA (48Q/8KV) with full-dimension pre-split QK-Norm and blockwise FP8, later succeeded by MiniMax Sparse Attention (MSA) in arXiv:2606.13392."
techniques:
  - grouped-query-attention
  - qk-norm
  - partial-rope-fractional-rotation
  - lightning-attention-linear
  - aux-loss-free-moe-balancing
  - fine-grained-and-shared-experts-moe
  - fp8-blockwise-training
  - multi-token-prediction
sources:
  - title: "The MiniMax-M2 Series: Mini Activations Unleashing Max Real-World Intelligence"
    url: "https://arxiv.org/abs/2605.26494"
    kind: report
  - title: "MiniMax-M2 Model Weights & Config (Hugging Face)"
    url: "https://huggingface.co/MiniMaxAI/MiniMax-M2"
    kind: docs
  - title: "MiniMax Sparse Attention"
    url: "https://arxiv.org/abs/2606.13392"
    kind: paper
---

## Stack Overview

MiniMax-M2 departs sharply from `minimax-01-stack` (`456B` 7:1 Lightning Attention hybrid) by pairing an **ultra-sparse MoE (`~4.3%` active parameters)** with **full softmax Grouped Query Attention** across all 62 layers — optimizing jointly for >32K multi-hop agentic reliability, prefix caching, speculative decoding, and serving portability.

- **Verified Sparse MoE Specs (`arXiv:2605.26494` & `MiniMaxAI/MiniMax-M2` `config.json`):**
  - **`229.9B` total / `9.8B` active parameters** across **62 layers**.
  - **`256` routed experts (`top-8`)** with `sigmoid` routing, `use_routing_bias: true`, and a small residual load-balance safeguard (`router_aux_loss_coef: 0.001`).
  - **Context & Positional Encoding:** **`192K` context** (`max_position_embeddings: 196608`) with partial RoPE (`rotary_dim: 64`).
- **Full Softmax GQA Reversal (§2.2.2):** Uses `48Q / 8KV` (`head_dim = 128`) full attention in every layer instead of Lightning Attention. MiniMax explicitly cites degraded multi-hop reasoning and retrieval beyond `32K` context alongside linear-attention ecosystem friction (sensitivity to low-precision storage, lack of native prefix caching, and unclear integration with speculative decoding).
- **Full-Dimension Pre-Split QK-Norm (`modeling_minimax_m2.py`):** Applies `MiniMaxM2RMSNorm` across the **full concatenated `num_heads * head_dim` projection** (`q_norm` and `k_norm` *before* head splitting) rather than independent per-head norms, coupling norm scales across heads during ultra-sparse MoE optimization.
- **Precision & MTP:** Block-scaled **FP8 (`float8_e4m3fn`, `weight_block_size: [128, 128]`)** keeping `gate`, `e_score_correction_bias`, and `lm_head` unquantized, paired with **`multi-token-prediction` (MTP)**.

### MiniMax-M3 / MSA Evolution (`arXiv:2606.13392`, June 2026)

A month after M2's technical report, MiniMax introduced **MiniMax Sparse Attention (MSA)** — a blockwise sparse attention layer built *on top of* GQA rather than replacing softmax with linear recurrence:

- **Mechanism:** A lightweight **Index Branch** uses exp-free Top-k scoring to select KV blocks independently per GQA group; the **Main Branch** runs exact KV-outer block-sparse attention only over selected blocks.
- **Verified Gains (109B native multimodal model):** Matches full GQA quality while slashing per-token attention compute by **`28.4x` at 1M context**, delivering **`14.2x` prefill** and **`7.6x` decode** wall-clock speedups on H800 with co-designed kernels.

## Key Differentiators vs Prior Era

- Served as the industry's clearest **production reversal counter-signal** against pure linear-attention hype: dropping 7:1 Lightning Attention in favor of full softmax GQA to restore >32K agentic retrieval, prefix caching, and quantization resilience.
- Pushed sparsity down to **`9.8B` active out of `229.9B` total (~4.3%)** for low-latency coding and agent loops.
- Pioneered **full-dimension (pre-split) `QK-Norm`** in an open frontier MoE checkpoint, and subsequently generalized GQA to million-token scale via **MSA** (`28.4x` compute cut at 1M).

## Known Unablated / Confounded Choices

- Exact pre-training token volume, stage-wise token breakdown (pre-training vs mid-training), training GPU SKU, and cluster size are undisclosed in `arXiv:2605.26494`.
- Full-dimension pre-split `QK-Norm` is verified directly from `modeling_minimax_m2.py` on Hugging Face, without a published controlled ablation against per-head `QK-Norm` in the technical report.
