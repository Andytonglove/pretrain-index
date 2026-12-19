---
id: training-telemetry-rank-entropy-update-norm
name: Mechanistic Pre-training Telemetry (Update-to-Weight Ratio, Max Logits, Attention Entropy & Effective Rank)
category: eval-and-diagnostics
modalities:
  - modality-agnostic
era: 2023
summary: "Logs cheap internal training-dynamics scalars every 10-50 steps—update-to-weight ratio ||ΔW||/||W||, max attention logits, output log-Z, per-layer grad norms, and activation/router entropy—to detect silent instability, dead layers, or mis-scaled HPs thousands of steps before loss diverges."
optimizes:
  - stability
  - compute-efficiency
evidence_tier: T4_practitioner_lore
aliases:
  - Training Telemetry
  - Update-to-Weight Ratio
  - Attention Entropy Monitoring
  - Pre-training Health Dashboard
scale_regimes:
  - tiny-speedrun
  - small-mid
  - large
  - frontier
scaling_verdict: scales-up
trades_off: []
blast_radius: optimizer-loop
symptoms_addressed:
  - loss-spike
  - logit-explosion
  - grad-norm-explosion
  - moe-router-collapse
  - hp-transfer-failure
edges:
  requires: []
  synergizes_with:
    - qk-norm
    - z-loss
    - mup-and-completep
    - silent-data-corruption-and-straggler-mitigation
  conflicts_with: []
  evolved_from: []
observations:
  - source_label: "2 OLMo 2 Furious & Small-Scale Proxy Stability Studies (Wortsman et al. / AllenAI)"
    date: "2025-01"
    scale:
      params_total: "150M -> 32B"
      tokens: "4T-6T"
      precision: "bf16"
    outcome: positive
    metric: "early_failure_prediction"
    delta: "Tracking max attention logits, output log-Z, per-layer gradient norms, and weight norm trajectories reliably predicted upcoming loss spikes and diverged runs hundreds to thousands of steps before validation loss broke"
    notes: "Practitioner lore (T4) widely shared across frontier labs (OpenAI, DeepMind, AllenAI, Moonshot, Karpathy): raw train loss is the LAST metric to tell you something is broken!"
    source_url: "https://arxiv.org/abs/2501.00656"
    locator: "Section 3.1, Figure 4-5"
  - source_label: "Kimi K2 Technical Report (Per-Head Max Logit Telemetry)"
    date: "2025-07"
    scale:
      params_total: "1T MoE"
      tokens: "15.5T"
      precision: "bf16"
    outcome: positive
    metric: "logit_growth_visibility"
    delta: "Real-time per-head max attention logit tracking exposed Muon's trillion-scale instability early and directly drove the design of QK-Clip (tau=100)"
    notes: "Demonstrates how a single cheap scalar telemetry hook can unlock a frontier architectural/optimizer breakthrough."
    source_url: "https://arxiv.org/abs/2507.20534"
    locator: "Section 2.1, Figure 2"
sources:
  - title: "2 OLMo 2 Furious"
    url: "https://arxiv.org/abs/2501.00656"
    kind: report
  - title: "Kimi K2: Open Agentic Intelligence"
    url: "https://arxiv.org/abs/2507.20534"
    kind: report
---

## Mechanism

Training loss alone is a **lagging indicator**: by the time loss spikes from `2.1` to `8.5`, internal attention logits, output `log Z`, or layer gradient ratios have usually been drifting exponentially for thousands of steps!

Every serious pre-training harness (and autonomous agent loop) should log this **6-signal minimal telemetry cockpit** every `10–50` steps (at `<0.5%` overhead):
1. **Per-layer Update-to-Weight Ratio (`||ΔW_l||_2 / ||W_l||_2`):** Healthy runs sit near `~1e-4` to `3e-3` after warmup; `> 1e-2` means LR is dangerously high or init is too small; `< 1e-5` means that layer is frozen/lazy (classic `mup-and-completep` or BF16 rounding bug!).
2. **Pre-clip Global & Per-Layer Grad Norm (logged *before* DP All-Reduce too!):** Separates `silent-data-corruption-and-straggler-mitigation` (single-rank outlier) from global optimizer instability, and pinpoints *which* block (`embed`, `attn`, `mlp`, `router`, `lm_head`) exploded first.
3. **Max Attention Logit (`max(|Q K^T| / sqrt(d))`) & Attention Entropy:** Predicts `logit-explosion` thousands of steps in advance.
4. **Output Softmax `mean(logsumexp(logits)^2)`:** Detects BF16 final-logit drift (`z-loss`).
5. **Activation Max-Abs & Kurtosis (per block, especially post-SwiGLU before `W_down`):** Catches emerging FP8/FP4 outlier channels (`fp8-blockwise-training`, `nvfp4-fp4-pretraining`).
6. **MoE Router Load Skew (`max/mean`) & Router Entropy** (for sparse MoE): Detects `moe-router-collapse` immediately.

## Minimal Clean-Room Pseudocode

```python
import torch

@torch.no_grad()
def compute_update_to_weight_ratios(named_params, prev_weights: dict[str, torch.Tensor]) -> dict[str, float]:
    # Call periodically (e.g. every 100 steps) on a representative slice of layers
    ratios = {}
    for name, p in named_params:
        if name in prev_weights:
            dw = (p.detach().float() - prev_weights[name]).norm()
            w = prev_weights[name].norm().clamp(min=1e-12)
            ratios[name] = (dw / w).item()
    return ratios
```

## Hyperparameter Knobs & Safe Defaults

- **Log asynchronously / sparsely (`every 25–100 steps`):** Calling `.item()` on 200 tensors every single step forces CPU-GPU CUDA stream synchronizations and kills MFU! Accumulate scalars on GPU and pull one packed tensor to CPU every 50 steps.

## 100-Step Smoke Test

- Verify telemetry logging adds `< 1%` step-time overhead (compare `ms/step` with logging on vs off), and verify all 6 signal families emit finite numbers cleanly to your experiment log (WandB / JSONL) before launching any multi-hour run.

## Tradeoffs, Failure Modes & Scale Behavior

- Essential at **every** scale—and uniquely empowering for **autonomous research agents**, which can parse these 6 JSONL telemetry streams after 200 steps to abort doomed runs early and invoke `diagnose <symptom>` automatically!
