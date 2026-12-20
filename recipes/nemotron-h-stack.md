---
id: nemotron-h-stack
name: Nemotron-H Hybrid Mamba-2 Transformer FP8 Stack (8B / 56B)
year: 2025
scale_regime: large
modalities:
  - text
params_total: "56B"
params_active: "56B"
tokens: "20T"
summary: "Production-scale hybrid architecture replacing ~92% of self-attention layers with Mamba-2 SSM layers (retaining only ~8% evenly spaced NoPE full-attention layers), paired with 2-matrix ReLU^2 FFNs, FP8 training, and 20T-token Nemotron-CC data."
techniques:
  - minhash-and-exact-deduplication
  - model-based-quality-filtering
  - synthetic-textbook-rephrasing
  - pre-ln-rmsnorm
  - mamba-2-structured-state-space
  - hybrid-ssm-transformer-interleaving
  - nope-and-hybrid-irope
  - relu-squared-activation
  - fp8-delayed-vs-current-scaling-recipes
  - adamw-decoupled
  - wsd-schedule
  - mid-training-annealing-cooldown
  - overtraining-inference-optimal-scaling
sources:
  - title: "Nemotron-H: A Family of Accurate and Efficient Hybrid Mamba-Transformer Models"
    url: "https://arxiv.org/abs/2504.03624"
    kind: report
  - title: "Nemotron-CC: Transforming Common Crawl into a Refined Long-Horizon Pretraining Dataset"
    url: "https://doi.org/10.18653/v1/2025.acl-long.123"
    kind: paper
---

## Stack Overview

Nemotron-H proved that non-Transformer hybrids can match or exceed dense Transformers at `56B / 20T` frontier scale while slashing long-context inference KV caches by `>10×`:
- **~8% Attention:** Only 4 of 52 layers (8B) and 10 of 118 layers (56B) are full self-attention; the rest are `mamba-2-structured-state-space` and standalone `relu-squared-activation` FFN layers.
- **Zero Positional Embeddings (`nope-and-hybrid-irope`):** Drops RoPE completely, relying on Mamba-2's recurrence for position.
- **FP8 Recipe (`fp8-delayed-vs-current-scaling-recipes`):** Uses per-tensor dynamic current scaling (`E4M3` forward, `E5M2` backward, round-towards-zero) with the first 4 and last 4 layers kept in BF16.
- **Data Engine:** Trained on `20T` tokens powered by `Nemotron-CC` ensemble quality bucketing + grounded synthetic rephrasing (`synthetic-textbook-rephrasing`).
