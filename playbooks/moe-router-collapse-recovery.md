---
id: moe-router-collapse-recovery
name: MoE Router Collapse, Load Skew & Expert Parallelism Triage
target_scale_regimes:
  - small-mid
  - large
  - frontier
symptoms:
  - moe-router-collapse
  - low-mfu
  - oom-activation-memory
  - loss-spike
summary: "Diagnostic and fix sequence when a sparse Mixture-of-Experts run exhibits dead experts, exploding EP rank memory skew, or router-induced loss spikes."
techniques:
  - aux-loss-free-moe-balancing
  - moe-aux-load-balance-loss
  - z-loss
  - expert-parallelism-deepep
  - moe-granularity-scaling-laws
  - fp32-precision-islands-and-wd-masks
  - training-telemetry-rank-entropy-update-norm
---

## Telemetry to Inspect Immediately

1. **Per-layer `max_expert_load / mean_expert_load`:** Healthy balanced runs sit at `1.05–1.20`. Ratios `> 2.0` signal active routing collapse and severe `expert-parallelism-deepep` All-to-All stragglers or OOMs!
2. **Fraction of dead experts (`load < 0.05 * mean`):** Especially check layers `0–2` (early token-frequency layers skew far worse than deep layers!).
3. **Router logit max-abs & entropy:** Exploding router logits in BF16 saturate softmax/sigmoid into one-hot dead routing.

## Ordered Fix Ladder

1. **Force Router & Bias Math to FP32 (`fp32-precision-islands-and-wd-masks`):** Router linear projection, softmax/sigmoid, and dynamic bias updates MUST run in FP32 with `wd = 0` on biases.
2. **Switch to `aux-loss-free-moe-balancing` (and REMOVE conflicting `moe-aux-load-balance-loss`!):** Add non-differentiable per-expert bias nudges (`gamma = 1e-3`, frozen to `0.0` during final 5% cooldown) applied *only* during `topk` selection (never to the expert output weights!), plus a tiny `1e-4` sequence-level balance guard.
3. **Add Router `z-loss` (`1e-3`):** If router logits themselves are drifting upward past `±20`, add a lightweight router z-loss penalty.
4. **Make Layers `0–2` Dense (`moe-granularity-scaling-laws`):** If collapse occurs exclusively in the very first layers, convert layers `0–2` to dense FFNs (standard in DeepSeek-V3!).
5. **Switch to Dropless Grouped GEMM (`expert-parallelism-deepep`):** Eliminate fixed `capacity_factor` token dropping so transient load fluctuations never corrupt gradients.
