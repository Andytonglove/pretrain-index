---
id: speedrun-hill-climbing-loop
name: Autonomous Speedrun Hill-Climbing Loop (<500M–3B)
target_scale_regimes:
  - tiny-speedrun
  - small-mid
symptoms:
  - slow-convergence
  - late-stage-plateau
  - low-mfu
summary: "Ordered, high-ROI experiment loop for autonomous research agents hill-climbing a fixed-wallclock or fixed-FLOP pre-training target (e.g. modded-nanogpt / nanochat / autoresearch) while avoiding silent bugs and false positives."
techniques:
  - pre-ln-rmsnorm
  - rope-and-context-extension
  - qk-norm
  - relu-squared-activation
  - muon-optimizer
  - polar-express-and-normuon
  - cautious-weight-decay
  - wsd-schedule
  - checkpoint-averaging-wsm
  - value-residual-learning
  - gated-attention
  - fused-chunked-cross-entropy
  - bpb-and-scaling-ladder-evals
  - training-telemetry-rank-entropy-update-norm
---

## Ordered Hill-Climbing Stack (Highest ROI First)

1. **Baseline Hygiene (Zero-Bug Foundation):**
   - Lock tokenizer-invariant `bpb-and-scaling-ladder-evals` AND record baseline 3-seed standard deviation `σ` before mutating anything (never claim a win `< 2σ`!).
   - Verify `flash-attention-training-backward` is active (not silently falling back to math SDPA), `fused-chunked-cross-entropy` is enabled for large vocab, and `fp32-precision-islands-and-wd-masks` keeps RMSNorm/RoPE/CE in FP32 with `wd=0` on 1D params.
2. **High-ROI Optimizer & Schedule Leaps (`~2×` speedup):**
   - Swap 2D hidden matrices from `adamw-decoupled` → `muon-optimizer` + `polar-express-and-normuon` + `cautious-weight-decay` (keeping AdamW for embeddings, `lm_head`, and 1D params!).
   - Switch `cosine-lr-schedule` → `wsd-schedule` with `1 - sqrt(t)` or linear cooldown + `checkpoint-averaging-wsm` (tail EMA).
   - Enable `critical-batch-size-and-batch-warmup` (smaller batch early, larger late).
3. **Architecture & Micro-Kernel Wins:**
   - Enable parameter-free `qk-norm` + `relu-squared-activation` (or `swiglu-and-gated-ffns`) + `xavier-kaiming-gpt2-residual-init` (zero-init untied `lm_head`, `W_O`, `W_down`).
   - Test `gated-attention` (post-SDPA sigmoid gate) and `value-residual-learning` (value embeddings mixed into `V_l`).
   - Enable `document-packing-intra-doc-masking` + `sliding-window-and-hybrid-local-global-attention` window warmup.
4. **Before Promoting Any Win to `10B+`:**
   - Run `playbooks/proxy-to-scale-hp-transfer` and `npm run cli -- check-stack <ids>` to verify no speedrun trick relies on `PP=1` or zero weight decay!
