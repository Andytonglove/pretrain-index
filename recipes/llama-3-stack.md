---
id: llama-3-stack
name: Llama 3 Dense Frontier Stack (8B / 70B / 405B)
year: 2024
scale_regime: frontier
modalities:
  - text
params_total: "405B"
params_active: "405B"
tokens: "15.6T"
summary: "Conservative, heavily overtrained dense Transformer backbone (GQA-8, RoPE theta=500K, Pre-LN RMSNorm, AdamW beta2=0.95, staged 8K->128K context extension + annealing) demonstrating how far clean data + standard architecture scale."
techniques:
  - pre-ln-rmsnorm
  - grouped-query-attention
  - rope-and-context-extension
  - adamw-decoupled
  - adam-beta2-095-eps-tuning
  - cosine-lr-schedule
  - mid-training-annealing-cooldown
sources:
  - title: "The Llama 3 Herd of Models"
    url: "https://arxiv.org/abs/2407.21783"
    kind: report
---

## Stack Overview

Llama 3 intentionally avoided complex architectural bets (keeping standard dense SwiGLU + `grouped-query-attention` + `pre-ln-rmsnorm` + 128K BPE vocabulary + `rope-and-context-extension` with base `theta = 500,000`) to maximize cluster stability and MFU across 16K H100 GPUs over 15.6T tokens. It used a `cosine-lr-schedule` across the main pre-training run followed by a short linear `mid-training-annealing-cooldown` to `0` over the final `40M` tokens (~0.26% of `15.6T`), rather than a WSD plateau schedule.

## Key Differentiators vs Prior Era

- Scaled overtraining dramatically (15.6T tokens even for 8B) paired with model-based data quality filtering and staged annealing over high-quality math/code mixes.
- Raised RoPE base to `500,000` and staged context extension (`8K -> 128K` over ~800B tokens) with cross-document attention masking.
- Used `grouped-query-attention` with 8 KV heads across all sizes so `TP=8` sharding keeps 1 clean KV head per GPU.

## Known Unablated / Confounded Choices

- Data quality filtering, tokenizer expansion (32K → 128K), and annealing mixture ratios drove a larger share of Llama 3's gain over Llama 2 than architectural novelty.
