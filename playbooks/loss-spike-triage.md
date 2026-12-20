---
id: loss-spike-triage
name: Live Loss Spike & Divergence Triage
target_scale_regimes:
  - small-mid
  - large
  - frontier
symptoms:
  - loss-spike
  - logit-explosion
  - grad-norm-explosion
summary: "Ordered escalation ladder from zero-cost config changes to module swaps when a pre-training run exhibits recurring loss spikes or NaN divergence."
techniques:
  - adam-beta2-095-eps-tuning
  - z-loss
  - qk-norm
  - pre-ln-rmsnorm
  - fp8-delayed-vs-current-scaling-recipes
  - fp8-blockwise-training
---

## Diagnostic Signals to Log First

Before mutating the stack, inspect the 50 steps preceding the spike:
1. **Max attention logit magnitude** (`max(|Q K^T| / sqrt(d))`): monotonic drift above ~30–50 predicts attention entropy collapse.
2. **Global and per-layer gradient L2 norm**: isolated spikes in the embedding or final projection indicate output-logit or data-batch issues; spikes inside middle attention blocks point to QK growth.
3. **Output softmax log-Z drift** (`logsumexp(logits)`): steady upward drift in BF16 indicates precision loss in the final cross-entropy.
4. **Data batch checksum / token length**: verify whether spikes repeat on the exact same micro-batch (corrupted/repetitive document or extreme padding).

## Escalation Ladder (Cheapest to Most Invasive)

1. **`config-only` — Adam β2 & clipping hygiene (`adam-beta2-095-eps-tuning`)**: Lower Adam `beta2` from `0.999` to `0.95`, verify global gradient norm clipping (`1.0`), and test lowering peak LR by 20–30%.
2. **`local-module` — Output `z-loss`**: Add `1e-4 * log(Z)^2` to cross-entropy loss to prevent final logit drift without altering model weights.
3. **`local-module` — Add `qk-norm`**: Normalize Q and K per head before attention dot products; eliminates unbounded attention logit growth at large scale and high LR.
4. **`optimizer-loop` — Precision & rollback**: Keep RMSNorm/LayerNorm, router, and cross-entropy reductions in FP32; if running FP8, check scaling granularity (`fp8-blockwise-training` or live per-tensor current scaling via `fp8-delayed-vs-current-scaling-recipes`, which also trained stably at 56B / 20T in `nemotron-h-stack` with first/last 4 layers in BF16)—specifically avoid coarse **delayed** per-tensor scaling whose stale `amax_history` clips sudden spikes.
