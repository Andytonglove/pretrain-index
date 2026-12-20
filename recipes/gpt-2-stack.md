---
id: gpt-2-stack
name: GPT-2 Historical Baseline Stack (124M–1.5B)
year: 2019
scale_regime: tiny-speedrun
modalities:
  - text
params_total: "1.5B"
params_active: "1.5B"
tokens: "~10B (WebText, 40 GB raw text; exact step-token budget undisclosed)"
summary: "Classic 2019 Pre-LN decoder-only Transformer baseline (50K byte-level BPE, learned positional embeddings, GELU FFN, GPT-2 1/sqrt(2L) residual projection scaling, FP32 training, AdamW, cosine LR)—anchor reference for measuring 7 years of pre-training progress."
techniques:
  - bpe-and-vocab-scaling
  - absolute-sinusoidal-and-learned-pe
  - gelu-and-silu-smooth-activations
  - xavier-kaiming-gpt2-residual-init
  - adamw-decoupled
  - cosine-lr-schedule
sources:
  - title: "Language Models are Unsupervised Multitask Learners (OpenAI)"
    url: "https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf"
    kind: report
---

## Stack Overview

GPT-2 established the canonical Pre-LN decoder-only Transformer skeleton: byte-level BPE (`50,257` vocab) over WebText (40 GB of raw text, roughly ~8B–10B tokens at ~4 bytes/token; exact step-token budget undisclosed), learned `absolute-sinusoidal-and-learned-pe`, `1/sqrt(2*L)` residual output projection scaling (`xavier-kaiming-gpt2-residual-init`), dense MHA, `gelu-and-silu-smooth-activations` (GELU) MLPs, and FP32 training on V100-era hardware (predating mainstream BF16/stochastic-rounding stacks) with `adamw-decoupled` + `cosine-lr-schedule`.

## Key Differentiators vs Modern Era

- Compare `diff-recipes gpt-2-stack modded-nanogpt-speedrun` or `diff-recipes gpt-2-stack deepseek-v3-stack` to see how **50×–70× wall-clock/compute speedups** emerged from stacking `pre-ln-rmsnorm`, `rope-and-context-extension`, `qk-norm`, `swiglu-and-gated-ffns`/`relu-squared-activation`, `muon-optimizer`, `wsd-schedule`, `flash-attention-training-backward`, and `fp8-blockwise-training`.
