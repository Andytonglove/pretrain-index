---
id: minimax-01-stack
name: "MiniMax-01 (2025) Hybrid Lightning Attention + MoE Stack"
year: 2025
scale_regime: frontier
modalities:
  - text
  - vision
params_total: "456B"
params_active: "45.9B"
tokens: "11.4T text (+512B VL tokens for VL-01)"
summary: "First frontier-scale proof of hybrid linear attention + sparse MoE: 456B/45.9B active across 32 experts and 80 layers interleaving 7 Lightning Attention layers per 1 Softmax GQA layer (1M train / 4M inference ctx)."
techniques:
  - lightning-attention-linear
  - grouped-query-attention
  - fine-grained-and-shared-experts-moe
  - moe-aux-load-balance-loss
  - pre-ln-rmsnorm
  - swiglu-and-gated-ffns
  - rope-and-context-extension
  - sequence-length-curriculum
  - adamw-decoupled
  - expert-parallelism-deepep
sources:
  - title: "MiniMax-01: Scaling Foundation Models with Lightning Attention"
    url: "https://arxiv.org/abs/2501.08313"
    kind: report
---

## Stack Overview

MiniMax-01 demonstrated that replacing the majority of quadratic softmax attention layers with hardware-aware linear attention unlocks native million-token context training and serving at frontier MoE scale without forfeiting general reasoning benchmarks.

- **Architecture:** 80 Transformer layers, `d_model=6144`, **7:1 hybrid interleaving** (70 `lightning-attention-linear` layers + 10 standard softmax `grouped-query-attention` layers with RoPE, 1 softmax layer every 8th block). MoE FFN with **32 experts (top-2 routing)** totaling 456B params / 45.9B active per token.
- **Data & Training Stages:** MiniMax-Text-01 pre-trained on **11.4T tokens** across three LR stages (`7.2T` constant, `3.2T` reduced, `1.0T` fast decay), followed by multi-stage `sequence-length-curriculum` extending context from 8K up to **1M tokens** (extrapolating to **4M tokens** at inference). MiniMax-VL-01 adds **512B vision-language tokens** via dynamic-resolution visual encoding.
- **Optimization & Systems:** `adamw-decoupled` with specialized LR/decay staging; custom Triton/CUDA Lightning Attention kernels combined with **Lightning Attention-specific Tensor/Sequence Parallelism (LASP+)**, Expert Parallelism (EP), and Expert Tensor Parallelism (ETP) across thousands of GPUs to keep linear-state communication constant in sequence length. (Note: `arxiv:2501.08313` shipped January 14, 2025, predating DeepSeek's late-February 2025 **DeepEP** release; `expert-parallelism-deepep` is used as the repo's closest Expert Parallelism taxonomy tag—MiniMax-01 used EP + ETP + LASP+, not DeepEP kernels.)

## Key Differentiators vs Prior Era

- First open-weight >400B foundation model proving that linear attention hybrids (`7:1` ratio) can match dense-softmax frontier models on short-context benchmarks while processing 1M–4M tokens with dramatic KV-cache and prefill FLOP savings.
- Showed that retaining periodic softmax GQA layers (~12.5% of depth) suffices to preserve precise in-context retrieval/copying ("needle") behavior that pure linear attention historically loses.
- Co-designed distributed sequence parallelism (LASP+) around linear attention's fixed-size recurrent state, eliminating the ring-attention KV transfer bottleneck at ultra-long sequences.

## Known Unablated / Confounded Choices

- The 7:1 linear-to-softmax ratio and 32-expert top-2 configuration were validated on smaller ablations; whether even sparser softmax ratios (or gated delta-rule variants like `kimi-delta-attention-kda` and `gated-deltanet-linear-attention`) strictly dominate at 456B remains open.
- Post-training/RL interactions with Lightning Attention state numerical stability at 1M+ generation length required follow-up work in MiniMax-M1 (`arxiv:2506.13585`).
