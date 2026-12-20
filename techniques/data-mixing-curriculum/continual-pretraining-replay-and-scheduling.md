---
id: continual-pretraining-replay-and-scheduling
name: "Continual Pre-Training Replay Buffers & LR Re-Warm / Re-Decay"
category: data-mixing-curriculum
modalities:
  - text
  - modality-agnostic
era: 2024
summary: "Adapts a pre-trained model to a new domain, language, or time slice without catastrophic forgetting by mixing a small replay fraction of original pre-training data alongside explicit learning-rate re-warming and re-decaying—matching full from-scratch retraining across 405M-10B scale at a fraction of the compute."
optimizes:
  - compute-efficiency
  - sample-efficiency
  - stability
evidence_tier: T1_replicated_ablation
aliases:
  - CPT Replay
  - LR Re-Warm and Re-Decay
  - Continual Pre-Training
  - Replay Buffers
scale_regimes:
  - tiny-speedrun
  - small-mid
  - large
  - frontier
scaling_verdict: scales-up
trades_off:
  - compute-efficiency
blast_radius: optimizer-loop
symptoms_addressed:
  - val-downstream-mismatch
  - loss-spike
  - late-stage-plateau
edges:
  requires: []
  synergizes_with:
    - cosine-lr-schedule
    - wsd-schedule
    - cross-tokenizer-embedding-transfer
    - plasticity-loss-in-extended-pretraining
    - data-constrained-epoch-scaling
  conflicts_with: []
  evolved_from: []
observations:
  - source_label: "Simple and Scalable Strategies to Continually Pre-train LLMs (Ibrahim et al., 2024)"
    date: "2024-03"
    scale:
      params_total: "405M - 10B"
      tokens: "hundreds of billions (CPT budgets)"
    outcome: positive
    metric: "domain_adaptation_vs_full_retraining"
    delta: "Combining a small replay buffer (typically ~5% of original pre-training data) with explicit LR re-warming and re-decaying matched full from-scratch retraining across 405M-10B scale at far lower compute cost"
    notes: "Showed that skipping re-warmup causes severe forgetting or under-adaptation depending on whether LR is left too high or too low."
    source_url: "https://arxiv.org/abs/2403.08763"
    locator: "Section 3-5"
  - source_label: "Revisiting Replay and Gradient Alignment for CPT (2025)"
    date: "2025-08"
    scale:
      params_total: "Llama-scale CPT ablations"
    outcome: positive
    metric: "forgetting_vs_plasticity_tradeoff"
    delta: "Revisited replay ratios and gradient alignment at Llama scale, confirming replay buffers remain the most reliable defense against severe distribution shift while optimal replay ratios depend on shift severity"
    notes: "Reinforces that pure LR tuning cannot fully substitute for replay when domain gap is large."
    source_url: "https://arxiv.org/abs/2508.01908"
    locator: "Section 3-5"
assumptions:
  relies_on:
    - "Saved access to a clean representative shard/sample of the original pre-training corpus (or a close surrogate distribution when original data is unavailable)"
    - "Fresh LR warmup schedule (re-warm -> decay) calibrated to the shift severity and CPT token budget"
  why_it_stalled: "Practitioners often launch CPT straight from a final cooled-down checkpoint using either a tiny constant LR (under-adapting to the new domain) or an un-warmed jump to peak LR (shocking optimizer states and wiping out general capabilities)."
sources:
  - title: "Simple and Scalable Strategies to Continually Pre-train Large Language Models"
    url: "https://arxiv.org/abs/2403.08763"
    kind: paper
  - title: "Revisiting Replay and Gradient Alignment for Continual Pre-Training of Large Language Models"
    url: "https://arxiv.org/abs/2508.01908"
    kind: paper
---

## Problem & Motivation

Training a foundation model from scratch every time a new domain (biomedical, legal, finance, code), new language, or fresh temporal slice arrives is financially wasteful. Yet naively resuming training on 100% new-domain tokens from a cooled-down checkpoint triggers two classic failure modes:

1. **Catastrophic forgetting:** General language fluency, reasoning, and factual recall collapse rapidly under severe distribution shift.
2. **Cold optimizer / schedule mismatch:** Resuming at the final decayed LR (`~0.1 * peak` or `0`) starves plasticity so the model fails to absorb the new domain, while jumping abruptly to full peak LR without warmup destabilizes weights and wipes out delicate late-stage representations.

## Mechanism & Clean-Room Architecture

Ibrahim et al. (2024) distilled continual pre-training into a remarkably simple, scalable recipe:

1. **Replay Buffer Mixing:** Mix a fraction `r` (typically `5–20%`, scaled up for larger distribution shifts) of representative *original* pre-training tokens into every batch alongside `(1 - r)` new-domain tokens.
2. **LR Re-Warm & Re-Decay:** Linearly warm the learning rate from `0` back up to a calibrated `lr_cpt_max` (often `0.3×` to `1.0×` of original peak LR, depending on CPT budget and shift severity) over `~1–5%` of CPT steps, then decay cleanly (cosine or linear/WSD cooldown) to a low floor across the new CPT budget.
3. **Checkpoint Starting Point (WSD Advantage):** Whenever possible, branch CPT from a **pre-cooldown** constant-LR WSD checkpoint (`wsd-schedule`) rather than a heavily cooled-down final checkpoint—giving cleaner plasticity and matching optimizer moment scales without needing as aggressive a re-warmup!

```python
import math

def cpt_rewarm_redecay_lr(
    step: int,
    total_steps: int,
    warmup_steps: int,
    lr_max: float,
    lr_min: float,
) -> float:
    if step < warmup_steps:
        return lr_max * ((step + 1) / max(1, warmup_steps))
    progress = (step - warmup_steps) / max(1, total_steps - warmup_steps)
    progress = min(1.0, max(0.0, progress))
    # Cosine re-decay to lr_min
    return lr_min + 0.5 * (lr_max - lr_min) * (1.0 + math.cos(math.pi * progress))

def sample_cpt_batch_indices(n_total: int, replay_frac: float, rng) -> tuple[int, int]:
    # Mix exact replay fraction per global batch so every gradient update balances stability & plasticity
    n_replay = max(0, min(n_total, round(n_total * replay_frac)))
    return n_total - n_replay, n_replay
```

## Practitioner Gotchas & Code-vs-Paper Divergences

- **No original data? Use a strong surrogate replay:** Open-weight model adapters rarely have access to the exact original pre-training corpus (e.g., proprietary web mixes). Substitute a broad, clean, diverse public corpus (e.g., FineWeb-Edu + StarCoder + multilingual mix), though expect slightly higher replay ratios (`10–30%`) to fully suppress forgetting.
- **Hidden optimizer-state reset:** Resuming from a model-only checkpoint (weights without Adam `m, v` buffers) forces fresh moment estimation; **always** use linear LR warmup (`warmup_steps >= 1–2%` of CPT, or `~500–2000` steps) even if `lr_cpt_max` is modest—otherwise early noisy gradients violently rotate pretrained directions!
- **Shift-severity governs replay ratio:** A light temporal refresh (same distribution, 6 months newer) may work cleanly with `~5%` replay, whereas specializing an English model to a distant language/script or dense clinical text often demands `15–30%+` replay (and potentially `cross-tokenizer-embedding-transfer`).
- **Plasticity ceiling under repeated CPT:** Repeatedly chaining many sequential CPT stages risks progressive loss of plasticity (`plasticity-loss-in-extended-pretraining`). Track gradient norms and effective feature rank across stages.
- **Evaluation blindness:** Measuring validation loss only on the *new* domain always favors `0%` replay and high LR—guaranteeing catastrophic forgetting goes unnoticed until production! Always log dual validation curves (**old/general BPB** + **new-domain BPB**).

## Knobs & Hyperparameters

| Knob | Typical / Recommended Value | Sensitivity | Notes |
| --- | --- | --- | --- |
| `replay_frac` (`r`) | `0.05` (mild shift) to `0.20 - 0.30` (severe shift) | High | Single biggest lever against catastrophic forgetting |
| `lr_cpt_max` | `0.3× - 1.0×` original peak LR (lower if weights-only or mild shift) | High | Tune against dual old+new validation curves |
| `warmup_steps` | `1 - 5%` of CPT steps (longer if Adam states are reset) | High | Absorbs initial distribution-shift gradient spike |
| Starting checkpoint | Pre-cooldown WSD checkpoint if available | Medium | Preserves plasticity better than final decayed weights |
| Annealing end | Decay smoothly to `0` or `0.1 × lr_cpt_max` | Medium | Clean final convergence without late shock |

## 100-Step Smoke Test

- Track **two** separate validation losses from step 0: `val_loss_general` (original/surrogate distribution) and `val_loss_target` (new domain).
- Confirm at steps `10, 50, 100` (during re-warmup) that `val_loss_general` only nudges up mildly and recovers while `val_loss_target` drops monotonically; a massive spike in `val_loss_general` signals `lr_cpt_max` is too high, `warmup_steps` is too short, or `replay_frac` is too low.
- Verify exact per-batch replay ratio (`n_replay / n_total`) inside the actual collated dataloader output.

## When NOT to Use

- Tiny adaptation budgets (`< 100M` tokens) of purely instruction/chat formatting—use standard SFT/LoRA rather than full continual pre-training re-warm/re-decay.
- Brand-new architectures or completely incompatible tokenizers without first performing embedding transfer (`cross-tokenizer-embedding-transfer`) or evaluating full from-scratch training cost.
