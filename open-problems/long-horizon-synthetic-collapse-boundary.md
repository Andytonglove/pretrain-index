---
id: long-horizon-synthetic-collapse-boundary
name: Exact Phase Boundary Between Grounded Synthetic Expansion & Recursive Model Collapse
status: active-frontier
modalities:
  - text
  - multimodal
scale_regimes:
  - large
  - frontier
related_techniques:
  - synthetic-textbook-rephrasing
  - synthetic-rewriting-and-token-effectiveness-scaling
  - model-based-quality-filtering
  - data-constrained-epoch-scaling
  - overtraining-inference-optimal-scaling
  - mid-training-annealing-cooldown
summary: "Grounded web rephrasing (WRAP, Nemotron-CC) scales cleanly to ~2T-5T synthetic tokens, yet the quantitative scaling law predicting when rising synthetic ratios trigger tail-knowledge/entropy collapse over 30T-100T horizons remains unsolved."
---

## Problem Statement

As frontier models move from `15T` to `50T–100T` tokens (`qwen-3-stack` already hit `36T`), unique high-quality human web text is exhausted (`data-constrained-epoch-scaling`). While `synthetic-textbook-rephrasing` grounded in real documents avoids immediate single-generation collapse, we still lack a predictive scaling law measuring how `synthetic_fraction`, `teacher_diversity`, and `multi-generation_depth` govern tail entropy and downstream RL exploration headroom.

## Why Prior Attempts Stalled

- Most academic "model collapse" papers test unrealistic 100%-ungrounded recursive loops at `<300M` scale, whereas frontier labs mix grounded multi-format rewrites with filtered real web crawls at `10T+` scale—leaving a huge empirical blind spot in the middle!

## 2026 Progress Update

Two 2026 scaling-law studies (`synthetic-rewriting-and-token-effectiveness-scaling`) moved the "effective unique token multiplier" from folklore into quantitative fits, narrowing the remaining open problem to **`>100T` multi-generation collapse and factual-tail erosion**:

- **Compute- & Data-Optimal Token Effectiveness (Dolma-3):** [Qin et al. (2026)](https://arxiv.org/abs/2607.25271) unified compute-optimal and data-optimal pre-training via a non-constant token-effectiveness function η fitted across `14M–600M` models on Dolma-3 for multi-epoch repetition and paraphrasing. η depends jointly on model size, tokens-per-parameter ratio, and derived-data volume—saturating as corpus size expands—and partitions runs into **compute-bound, data-bound, and model-bound** regimes.
- **Compute-Charged Synthetic Rewrite Scaling Laws:** [Roberts et al. (2026)](https://arxiv.org/abs/2610.31867) fit predictive loss curves over model size, training tokens, rewrite fraction, and natural-data epochs **while charging the compute spent generating rewrites**. In the compute-limited regime, the optimal rewrite fraction rises from `<10%` at 3×10¹⁸ FLOPs to `32%` at 10²² FLOPs. Extrapolating `33×` in FLOPs to a `22B` model predicts final loss within `1.1%` and beats its rewriter in BPB on several web domains at `1/10th` the rewriter's training compute; in data-limited runs up to `3B`, self-rewrites (same-size rewriter) still beat natural-data-only training.

## Candidate Hypotheses for Agents to Test

1. **Multi-generation & `>100T` extrapolation of η and rewrite laws:** Test whether the single-generation Dolma-3 effectiveness function (`arXiv:2607.25271`) and compute-charged rewrite law (`arXiv:2610.31867`) stay calibrated past `30T–100T` tokens and across `>=2` recursive rewrite generations where long-tail entities risk compounding drift.
2. **Factual tail & RL headroom probe:** Measure whether raising grounded rewrite fractions toward the `32%` compute-optimal point (or mixing rewrites during `mid-training-annealing-cooldown`) boosts average BPB and `pass@1` while silently eroding rare factual recall or `pass@64` / RL exploration ceiling.
