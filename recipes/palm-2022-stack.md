---
id: palm-2022-stack
name: "PaLM (2022) 540B Pathways Dense Stack"
year: 2022
scale_regime: frontier
modalities:
  - text
params_total: "540B"
params_active: "540B"
tokens: "780B"
summary: "540B dense decoder-only Transformer trained on 6,144 TPU v4 chips via Pathways: introduced parallel Transformer blocks, SwiGLU, RoPE, MQA, Adafactor, and logit z-loss for stable frontier throughput."
techniques:
  - parallel-transformer-blocks
  - swiglu-and-gated-ffns
  - rope-and-context-extension
  - adafactor-factored-moments
  - z-loss
  - bpe-and-vocab-scaling
  - batch-skipping-and-checkpoint-rollback
  - critical-batch-size-and-batch-warmup
sources:
  - title: "PaLM: Scaling Language Modeling with Pathways"
    url: "https://arxiv.org/abs/2204.02311"
    kind: paper
---

## Stack Overview

PaLM served as the canonical 2022 Google/TPU architectural and systems milestone, proving that a single 540B dense model could reach 46.2% MFU across 6,144 TPU v4 chips spanning two pods while introducing several components that became industry defaults.

- **Architecture:** 118 layers, `d_model=18432`, 48 query heads (`d_head=256`) with **multi-query attention (MQA)** (1 shared K/V head for fast autoregressive decode), `parallel-transformer-blocks` computing attention and MLP simultaneously (`y = x + MLP(LN(x)) + Attn(LN(x))`), standard **bias-free Pre-LN LayerNorm** (not RMSNorm, which was adopted later in PaLM 2 / LLaMA; omitted from `techniques:` because the repo has no dedicated Pre-LN LayerNorm node), `swiglu-and-gated-ffns`, `rope-and-context-extension`, no bias vectors, and tied 256K SentencePiece vocabulary embeddings.
- **Data:** 780B tokens (mostly single-epoch) mixing multilingual social conversations (50%), filtered multilingual web pages (27%), books (13%), GitHub code (5%), Wikipedia (4%), and news (1%).
- **Optimization & Stability:** `adafactor-factored-moments` without factorization (saving memory while keeping full second-moment precision) with ramped `beta2 = 1 - k^-0.8`, `lr` following inverse-square-root decay after warmup, `z-loss` (`1e-4 * log^2(Z)`) to stabilize softmax logits, dynamic batch ramp (`1M -> 2M -> 4M` tokens), and manual `batch-skipping-and-checkpoint-rollback` (~20 loss spikes mitigated by rewinding ~100 steps and skipping ~200–500 batches).
- **Systems:** Pathways orchestration across two 3,072-chip TPU v4 pods in `bfloat16` with 12-way tensor parallelism and data parallelism inside each pod plus host-side data-parallel sync across pods.

## Key Differentiators vs Prior Era

- Synthesized the modern Transformer block toolkit — **SwiGLU + RoPE + bias-free Pre-LN LayerNorm + MQA** — moving past GPT-3's GELU + learned absolute PE + MHA design. (RMSNorm arrived later in PaLM 2 / LLaMA.)
- Demonstrated `parallel-transformer-blocks` yielding ~15% faster training step time at 540B scale via fused QKV+FFN input projections with minimal quality loss.
- Popularized auxiliary `z-loss` to prevent softmax log-normalizer drift at frontier scale and documented the first transparent post-mortem of frontier loss-spike rollback workflows.

## Known Unablated / Confounded Choices

- `z-loss`, Adafactor's ramped `beta2`, and dynamic weight decay (`wd = lr^2`) were coupled together; even with `z-loss`, PaLM 540B still experienced ~20 loss spikes requiring manual rollbacks (later diagnosed to specific data batches combined with optimization state).
- Still undertrained relative to `chinchilla-stack` (published concurrently) at ~1.44 tokens/parameter; PaLM 2 later shifted heavily toward overtraining on larger multilingual/reasoning corpora.
- `parallel-transformer-blocks` traded slight quality at small/mid scale for TPU XLA fusion speed and was not universally adopted on GPU clusters (e.g., Llama and DeepSeek retained sequential Attention -> FFN blocks).
