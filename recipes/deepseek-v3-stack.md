---
id: deepseek-v3-stack
name: DeepSeek-V3 Frontier MoE Stack
year: 2024
scale_regime: frontier
modalities:
  - text
params_total: "671B"
params_active: "37B"
tokens: "14.8T"
summary: "671B total / 37B active sparse MoE pre-trained over 14.8T tokens using native fine-grained blockwise FP8, auxiliary-loss-free MoE balancing, AdamW (beta2=0.95), and Pre-LN RMSNorm."
techniques:
  - pre-ln-rmsnorm
  - rope-and-context-extension
  - multi-head-latent-attention
  - multi-token-prediction
  - adamw-decoupled
  - adam-beta2-095-eps-tuning
  - aux-loss-free-moe-balancing
  - fp8-blockwise-training
sources:
  - title: "DeepSeek-V3 Technical Report"
    url: "https://arxiv.org/abs/2412.19437"
    kind: report
---

## Stack Overview

DeepSeek-V3 pairs fine-grained MoE sparsity (256 routed + 1 shared expert, 8 active) and Multi-Head Latent Attention (MLA) with a custom native FP8 training pipeline (`1x128` activation tiles, `128x128` weight blocks, periodic FP32 MMA accumulation) and DualPipe overlap on H800 GPUs.

## Key Differentiators vs Prior Era

- Replaced classic Switch auxiliary load-balancing loss with `aux-loss-free-moe-balancing` (non-differentiable per-expert bias nudges) to eliminate gradient interference against LM loss.
- Proved end-to-end native `fp8-blockwise-training` at 671B / 14.8T scale within `<0.25%` relative loss of BF16.
- Combined Multi-Token Prediction (MTP) objectives with a long-horizon cosine/constant schedule and two-stage context extension (4K → 32K → 128K).

## Known Unablated / Confounded Choices

- Several architecture and system choices (MLA, MTP, FP8, DualPipe) were validated via 16B/230B proxies and composed jointly for the 671B run; isolated 671B ablations are understandably not run.
