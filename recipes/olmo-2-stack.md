---
id: olmo-2-stack
name: OLMo 2 Open Stability & Souping Stack (7B / 13B / 32B)
year: 2025
scale_regime: large
modalities:
  - text
params_total: "32B"
params_active: "32B"
tokens: "6T"
summary: "Fully open-science dense recipe documenting controlled multi-trillion stability ablations: post-sublayer RMSNorm reordering, QK-Norm, output z-loss, AdamW (beta2=0.95), linear annealing, and multi-branch cooldown model souping."
techniques:
  - pre-ln-rmsnorm
  - qk-norm
  - z-loss
  - rope-and-context-extension
  - adamw-decoupled
  - adam-beta2-095-eps-tuning
  - wsd-schedule
  - checkpoint-averaging-wsm
sources:
  - title: "2 OLMo 2 Furious"
    url: "https://arxiv.org/abs/2501.00656"
    kind: report
---

## Stack Overview

OLMo 2 is one of the highest-signal public pre-training references because AllenAI published its failed runs and loss-spike investigations alongside its winning recipe: adding `qk-norm`, `z-loss`, reordered RMSNorm (applied after attention/MLP sublayers inside the residual branch), strict FP32 norm/loss hygiene, and `checkpoint-averaging-wsm` (uniformly souping 3 independent annealing branches).

## Key Differentiators vs Prior Era

- Eliminated recurring mid/late-run gradient spikes that plagued OLMo 1 by stacking `qk-norm` + `z-loss` + `adam-beta2-095-eps-tuning` + norm reordering.
- Popularized multi-branch mid-training annealing (`wsd-schedule` cooldown) followed by uniform FP32 model souping (`checkpoint-averaging-wsm`) for consistent zero-cost benchmark lifts.
