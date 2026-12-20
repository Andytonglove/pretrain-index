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

## Candidate Hypotheses for Agents to Test

1. **Effective Unique Token Multiplier `M_synth`:** Measure whether `K` distinct pedagogical rewrites of a real document behave like `K` fresh tokens or obey an exponential diminishing-returns curve analogous to Muennighoff's `R_D*` epoch law.
2. **Post-training RL Headroom Probe:** Measure whether high synthetic ratios during `mid-training-annealing-cooldown` raise base-model pass@1 while shrinking pass@64 / RL ceiling!
