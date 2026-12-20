---
id: continual-pretraining-and-annealing-handoff
name: Continual Pre-Training & Annealing Handoff
target_scale_regimes:
  - small-mid
  - large
  - frontier
symptoms:
  - loss-spike
  - late-stage-plateau
  - val-downstream-mismatch
  - slow-convergence
summary: "Decision checklist for continuing pre-training on a new domain, language, or reasoning mix—handling LR re-warming, WSD handoff vs. cosine restart, replay mixing, and forgetting-vs-adaptation monitoring."
techniques:
  - continual-pretraining-replay-and-scheduling
  - mid-training-annealing-cooldown
  - wsd-schedule
  - checkpoint-averaging-wsm
  - cosine-lr-schedule
  - ademamix-dual-ema-momentum
  - plasticity-loss-in-extended-pretraining
  - online-dynamic-data-mixing
  - domain-stratified-perplexity-paloma
  - midrun-branching-annealing-ab-eval
  - reasoning-cot-midtraining-corpora
---

## Triage Checklist (Cheapest to Most Invasive)

Continual pre-training (CPT) fails most often either by **overwriting old priors** (high LR, zero replay) or **under-adapting** (resuming in a dead cosine LR basin). Execute this handoff sequence cleanly.

1. **`config-only` — Classify Distribution Shift, Crawl Overlap & Starting Checkpoint State:** Distinguish **disjoint domain shifts** (new language, scientific notation, heavy synthetic CoT traces like `reasoning-cot-midtraining-corpora`, or adding image/audio modalities) from **time-incremental web-snapshot updates** where URLs overlap by design—[arXiv:2609.23916](https://arxiv.org/abs/2609.23916) shows time-incremental CPT keeps 13-task macro-averages within `0.01` of base and often *improves* pre-cutoff recall without massive replay. For open multimodal expansion via tokenizer-only injection (keeping the text LM head and backbone unchanged), budget multi-trillion CPT tokens and context extension jointly (cf. [Apertus 1.5](https://arxiv.org/abs/2610.15542): `4T` tokens at `8B`, `2T` at `70B`, `4×` context to `262,144`). Confirm whether you are resuming from a **WSD stable-phase checkpoint** (`wsd-schedule`—ideal, zero re-warm disruption) or a **fully decayed cosine endpoint** (`cosine-lr-schedule`—requires careful re-warming), following the protocol of [Ibrahim et al. (2024)](https://arxiv.org/abs/2403.08763).
2. **`data-pipeline` — Prioritize Curated Quality & Construct Replay-Balanced Mixture (`continual-pretraining-replay-and-scheduling`):** For time-incremental updates, **quality dominates raw volume**—a curated `6B`-token slice matched a broader `40B` slice across `1B–8B` models ([arXiv:2609.23916](https://arxiv.org/abs/2609.23916)). Never feed 100% noisy target-domain tokens: retain a deliberate replay slice from the original pre-training distribution (scaled upward for disjoint/strong shifts and longer token budgets) to anchor general language, factual recall, and formatting skills. Exclude noisy low-quality tail data; reserve the highest-quality subset for the final cooldown (`mid-training-annealing-cooldown`).
3. **`config-only` — Schedule LR Re-Warming, Peak Cap, LoRA Option & 10× LR Separation Rule:** When branching from a decayed checkpoint, apply a short linear re-warmup (`~1–5%` of CPT steps, tuned on a small branch) to a capped peak LR followed by smooth decay to zero/min-LR. Crucially, apply the **~10× LR separation rule** from [arXiv:2609.23916](https://arxiv.org/abs/2609.23916): the optimal LR for **new factual knowledge acquisition** is roughly an order of magnitude distinct from the optimum for **broad general capability retention**—explicitly decide which objective your peak LR targets (and verify whether high-rank **LoRA** matches full CPT under your budget, which held across `1B–8B` time-incremental runs). If you control the base run, always archive pre-decay WSD checkpoints specifically to make downstream CPT handoffs clean.
4. **`optimizer-loop` — Manage Optimizer State & Plasticity:** Decide explicitly whether to restore original AdamW moments (smoother transition for weak shifts and WSD branches) or reset/adapt momentum carefully (large distribution shifts or altered tokenizers). Monitor for reduced late-stage malleability (`plasticity-loss-in-extended-pretraining`); if old-curvature preservation vs. new-domain learning fights hard, evaluate dual-EMA momentum (`ademamix-dual-ema-momentum`) or dynamic mixture reweighting (`online-dynamic-data-mixing`) on branched ablations (`midrun-branching-annealing-ab-eval`).
5. **`config-only` — Final Annealing & Checkpoint Merging:** Close the CPT run with a curated high-quality cooldown stage (`mid-training-annealing-cooldown`) blending target expertise with broad general quality, and test late-trajectory checkpoint averaging (`checkpoint-averaging-wsm`) against the final step to smooth forgetting/adaptation trade-offs.

## Diagnostic Signals to Log

Monitor **source and target** jointly from step 0—tracking only target loss guarantees blind forgetting:

- **Source-domain vs. target-domain BPB curves:** Stratified perplexity on frozen held-out buckets covering both original domains (general web, code, math, multilingual) and the new target corpus (`domain-stratified-perplexity-paloma`).
- **Re-warmup gradient norm & loss spike:** Peak gradient L2 norm, max attention logit magnitude, and transient loss jump during the LR re-warm window (steps `0–500`).
- **Replay-fraction Pareto sweep:** Target-domain final loss plotted against source-domain forgetting delta across at least 2–3 replay fractions on short branched ablations before launching the full CPT run.
- **Weight displacement ratio:** Layer-wise `||W_t - W_0|| / ||W_0||` and update-norm ratios; disproportionate movement in embeddings or early layers flags aggressive distribution shock.
- **Post-CPT SFT/DPO survival check:** Verify factual/knowledge CPT gains survive downstream SFT (expected) and explicitly test preference alignment—[arXiv:2609.23916](https://arxiv.org/abs/2609.23916) found DPO transfer of CPT gains is family-dependent, while [Apertus 1.5](https://arxiv.org/abs/2610.15542) layered SFT → long-context FT → RLVR → preference alignment after CPT with a chat-template thinking flag (`+20 pts` math on `8B`).
- **Forgetting gap vs. from-scratch reference (when available):** Compare CPT downstream benchmarks against both the pre-CPT base model (source retention) and any compute-matched reference trained on the combined mix.

## Failure Traps & Rollback Criteria

- **Resuming From a Zero-LR Cosine Endpoint Without Re-Warming:** Continuing at tiny final LR stalls adaptation (`under-adaptation`), wasting tokens for negligible target gain; conversely, jumping instantaneously to peak scratch LR causes a violent spike that wipes early-layer representations. Always run a controlled re-warm curve.
- **Zero-Replay Target-Only Continuation:** Even mild domain shifts erode unrelated benchmarks (coding, instruction format readiness, multilingual trivia) once trained past a few billion pure-domain tokens. **Stop and roll back** if held-out source BPB degrades steeply across consecutive evals without compensating target gains, and raise replay share or halve peak re-warm LR.
- **Optimizer State Mismatch on Branch Resume:** Loading a WSD checkpoint with mismatched schedule step counters, silently zeroed weight decay, or stale FP32 master-weight buffers produces sudden early divergence. Verify step-0 loss matches the pre-handoff evaluation checkpoint before running past step 10.
- **Mistaking Post-CPT Volatility for Capacity Limits:** Late CPT checkpoints often look noisy on downstream tasks compared to the base model's smoothed cooldown; run the final cooldown/WSM average *before* declaring a data mix inferior.
