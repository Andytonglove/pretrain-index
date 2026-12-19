---
id: proxy-to-scale-hp-transfer
name: Proxy-to-Scale Hyperparameter & Architecture Transfer
target_scale_regimes:
  - tiny-speedrun
  - small-mid
  - large
  - frontier
symptoms:
  - hp-transfer-failure
  - loss-spike
  - val-downstream-mismatch
summary: "Step-by-step protocol for validating whether a technique discovered at <500M speedrun scale will hold, invert, or destabilize at 7B-100B+ production scale."
techniques:
  - mup-and-completep
  - qk-norm
  - qk-clip-muonclip
  - adam-beta2-095-eps-tuning
  - wsd-schedule
  - multi-token-prediction
---

## Why Small-Scale Proxies Lie (Known Scale Inversions)

Never promote a `<500M` speedrun win straight to a `10B+` run without checking these four known inversion traps:
1. **Stability illusions:** `adamw-decoupled` with default `beta2=0.999`, un-decayed `muon-optimizer`, and un-normalized attention look stable at `124M / 10B`, then diverge catastrophically past `7B / 1T`. Always verify `qk-norm` (or `qk-clip-muonclip`), `z-loss`, and `adam-beta2-095-eps-tuning`.
2. **False negatives on capacity-gated objectives:** `multi-token-prediction` (MTP) often scores neutral or slightly negative at `300M–1B` yet yields major coding/reasoning gains at `>=7B`.
3. **Systems/parallelism breakage:** Cross-layer shortcuts like `value-residual-learning` (`V_1 -> V_L`) are free on 1 node (`PP=1`) but introduce cross-stage communication stalls when Pipeline Parallelism (`PP > 1`) is enabled.
4. **Weight decay / μP scaling bugs:** Under PyTorch's `AdamW`, dividing LR by `width_mult` without multiplying `weight_decay` by `width_mult` silently weakens regularization at scale (`mup-and-completep`).

## 4-Step Verification Protocol for Agents

1. **Coordinate Check (`10 steps`):** Run `mup-and-completep` activation/update-norm overlap across 3 widths (`256`, `512`, `1024`). Abort and fix scaling if any layer drifts with width.
2. **IsoFLOP 3-Point Ladder (`150M -> 500M -> 1.5B`):** Match `tokens / params >= 20x` (Chinchilla or target overtraining ratio) using `wsd-schedule` so you evaluate **post-cooldown** checkpoints rather than noisy mid-plateau loss.
3. **Logit & Outlier Telemetry Gate:** Log `max(|Q K^T|/sqrt(d))`, `logsumexp(out_logits)^2`, global grad norm, and per-layer `||ΔW|| / ||W||`. Any monotonic upward drift across the 3 ladder sizes predicts failure at `10B+`.
4. **Lite-Graph Check:** Run `npm run cli -- check-stack <your-stack>` before launching the target run to catch hidden `requires` and `conflicts_with` edges.
