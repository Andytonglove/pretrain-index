---
id: chinchilla-stack
name: Chinchilla Compute-Optimal Dense Stack (70B)
year: 2022
scale_regime: large
modalities:
  - text
params_total: "70B"
params_active: "70B"
tokens: "1.4T"
summary: "Compute-optimal 70B dense Transformer trained on 1.4T tokens (20 tokens/param) with matched-horizon cosine LR decay, AdamW (beta2=0.95), and BF16 compute with FP32 master weights, proving prior frontier models were massively under-trained."
techniques:
  - chinchilla-isoflop-scaling
  - pre-ln-rmsnorm
  - adamw-decoupled
  - adam-beta2-095-eps-tuning
  - cosine-lr-schedule
  - bf16-master-weights-stochastic-rounding
sources:
  - title: "Training Compute-Optimal Large Language Models"
    url: "https://doi.org/10.52202/068431-2176"
    kind: paper
---

## Stack Overview

Chinchilla reshaped pre-training compute allocation by demonstrating that a `70B` model trained on `1.4T` tokens (`D ≈ 20 N`) strictly outperformed `4×` larger `Gopher 280B` (`300B` tokens) at equal training FLOPs—requiring matched-horizon `cosine-lr-schedule` and BF16 compute with **FP32 master weights** (`bf16-master-weights-stochastic-rounding`; Chinchilla's key negative result showed that pure round-to-nearest BF16 without FP32 master weights or stochastic rounding degraded validation loss!).

## Key Differentiators vs 2024–2026 Stacks

- Replaced in production by `overtraining-inference-optimal-scaling` (`100N–2000N` tokens), `wsd-schedule` + `mid-training-annealing-cooldown`, `grouped-query-attention`/`multi-head-latent-attention`, and `moe-granularity-scaling-laws`.
