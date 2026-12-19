---
id: schedule-free-optimization
name: Schedule-Free AdamW / SGD (Primal-Dual Iterate Averaging)
category: optimizers
modalities:
  - modality-agnostic
era: 2024
summary: "Eliminates explicit LR decay schedules by interpolating between a fast primal iterate z and a Polyak-Ruppert averaged iterate x (evaluating gradients at y = (1-beta)*z + beta*x), allowing stopping at any step—while requiring careful comparison against WSD cooldowns at multi-trillion LLM scale."
optimizes:
  - sample-efficiency
  - compute-efficiency
evidence_tier: T1_replicated_ablation
aliases:
  - Schedule-Free AdamW
  - SF-AdamW
scale_regimes:
  - tiny-speedrun
  - small-mid
  - large
scaling_verdict: regime-dependent
trades_off: []
blast_radius: optimizer-loop
symptoms_addressed:
  - hp-transfer-failure
  - late-stage-plateau
edges:
  requires: []
  synergizes_with:
    - adamw-decoupled
  conflicts_with:
    - cosine-lr-schedule
  evolved_from:
    - adamw-decoupled
observations:
  - source_label: "The Road Less Scheduled (Defazio et al., Meta FAIR, NeurIPS 2024)"
    date: "2024-05"
    scale:
      params_total: "GPT-2 / Vision / AlgoPerf MLCommons winning benchmark"
      precision: "bf16"
    outcome: positive
    metric: "val_loss_without_decay_schedule"
    delta: "Matched or outperformed tuned cosine decay across 28 vision/LM/MLCommons workloads with zero stopping-horizon T required, winning the AlgoPerf external tuning track"
    notes: "Must call optimizer.eval() before validation/checkpointing to swap weights from y to the averaged iterate x!"
    source_url: "https://doi.org/10.52202/079017-0320"
    locator: "Section 2-4, Table 1-2"
sources:
  - title: "The Road Less Scheduled"
    url: "https://doi.org/10.52202/079017-0320"
    kind: paper
---

## Mechanism

Classic momentum tracks a moving average of *gradients*; **Schedule-Free Optimization** replaces momentum with an online **interpolation between two weight iterates** (`z` updated by base optimizer steps, and `x` the running average of `z`):
1. Evaluate forward/backward gradients at the interpolated point `y_t = (1 - beta) * z_t + beta * x_t`.
2. Update `z_{t+1}` via standard AdamW (without `beta1` momentum!) using `grad(y_t)` at constant LR (after linear warmup).
3. Update the averaged iterate `x_{t+1} = (1 - c_{t+1}) * x_t + c_{t+1} * z_{t+1}` with `c_{t+1} = lr_t^2 / sum_{i<=t} lr_i^2`.
4. At evaluation or checkpoint export, switch model parameters from `y` to **`x`**!

## Minimal Clean-Room Pseudocode

```python
# Key usage rule for Schedule-Free AdamW (missing .eval()/.train() silently evaluates the WRONG weights!)
# optimizer.train()  # sets model params -> y_t before training loop
# ... training steps ...
# optimizer.eval()   # sets model params -> averaged x_t before validation & final checkpoint save!
```

## Hyperparameter Knobs & Safe Defaults

- **Higher peak LR (`1.5×–3×` AdamW cosine peak):** Schedule-Free uses a slightly higher constant peak LR (with linear warmup) because iterate averaging inherently damps high-frequency step noise.
- **`beta` (interpolation factor):** `0.9` to `0.95` (replaces Adam's `beta1`).
- **Critical mode-switch bug:** Forgetting to call `optimizer.eval()` before validation evaluates `y_t` instead of `x_t`—making validation loss look artificially bad!

## 100-Step Smoke Test

- Verify `val_loss(optimizer.eval())` is strictly lower than `val_loss(optimizer.train())` after step 500; if they are identical, the parameter swap hook is broken!

## Tradeoffs, Failure Modes & Scale Behavior

- **Memory footprint:** Identical to AdamW (replaces `m` buffer with `z` buffer).
- **Schedule-Free vs `wsd-schedule` / `checkpoint-averaging-wsm` at `10B+` scale:** At very long LLM horizons (`>1T` tokens) where data distribution shifts mid-run (`mid-training-annealing-cooldown`), unweighted averaging over the entire past history `1..t` lags behind the new annealing distribution! In those runs, `wsd-schedule` or windowed `checkpoint-averaging-wsm` outperforms unbounded Schedule-Free unless polynomial/windowed `c_t` weighting is used.
