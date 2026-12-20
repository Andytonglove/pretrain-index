---
id: from-scratch-1b-to-70b-scaling-ladder
name: From-Scratch 1B to 70B Scaling Ladder & Launch Gate
target_scale_regimes:
  - small-mid
  - large
  - frontier
symptoms:
  - hp-transfer-failure
  - slow-convergence
  - val-downstream-mismatch
  - late-stage-plateau
summary: "End-to-end ladder protocol for scaling a from-scratch pre-training recipe from proxy sweeps to a 70B-class run using fixed eval harnesses, IsoFLOP fits, WSD branching, and strict go/no-go validation gates."
techniques:
  - chinchilla-isoflop-scaling
  - overtraining-inference-optimal-scaling
  - hyperparameter-scaling-laws-step-law
  - mup-and-completep
  - u-mup-unit-scaled-parametrization
  - wsd-schedule
  - midrun-branching-annealing-ab-eval
  - bpb-and-scaling-ladder-evals
  - domain-stratified-perplexity-paloma
  - data-mixing-scaling-laws
  - observational-and-downstream-scaling-laws
  - small-scale-instability-proxies-and-spike-forensics
---

## Triage Checklist (Cheapest to Most Invasive)

Treat the 70B-class run as the *confirmation* of a quantitative prediction—never as an exploratory experiment. Freeze tooling first, then climb rungs in strict sequence.

1. **`data-pipeline` — Freeze Tokenizer, Corpus Format & Clean Eval Harness First:** Lock the tokenizer, decontamination manifest, and tokenizer-invariant evaluation suite (`bpb-and-scaling-ladder-evals`, `domain-stratified-perplexity-paloma`) before rung 1. Any late change to eval prompts, BPB normalization, or tokenizer invalidates the fitted power law and forces costly reruns.
2. **`config-only` — Verify Parametrization & HP Scaling Rules at Tiny Widths:** Run width/depth coordinate checks using `mup-and-completep` (or `u-mup-unit-scaled-parametrization`) and check LR/batch scaling laws (`hyperparameter-scaling-laws-step-law`). Do **not** blindly promote `<500M` speedrun hyper-tuned tricks (e.g., aggressive schedules, un-normalized attention, extreme LR) into the main ladder without verifying stability proxies (`small-scale-instability-proxies-and-spike-forensics`).
3. **`config-only` — Build a Compute-Matched IsoFLOP Ladder (`small-mid` Rungs):** Run a grid of IsoFLOP budgets spanning multiple orders of magnitude (e.g., spanning sub-1B to multi-B models across varied `N` and `D` ratios, following the methodology of [DeepSeek LLM](https://arxiv.org/abs/2401.02954) and [Llama 3](https://arxiv.org/abs/2407.21783)). Include both compute-optimal points (`chinchilla-isoflop-scaling`) and target overtraining ratios (`overtraining-inference-optimal-scaling`) so inference-cost constraints are priced in accurately.
4. **`optimizer-loop` — Prefer WSD Branching Over Repeated Cosine Sweeps:** Train ladder backbones with `wsd-schedule` so you can branch cheap cooldown curves (`midrun-branching-annealing-ab-eval`) to compare data mixes (`data-mixing-scaling-laws`), architectural swaps, and annealing durations without paying repeated warmup/stable FLOPs, following [MiniCPM](https://arxiv.org/abs/2404.06395).
5. **`config-only` — Fit Power Laws & Link Loss to Downstream Tasks:** Fit `L(N, D)`, optimal `N_opt(C)`, `D_opt(C)`, and optimal LR/batch trajectories on **post-cooldown** checkpoints. Map domain-stratified BPB to downstream benchmark accuracies (`observational-and-downstream-scaling-laws`) and check residual scatter—not just `R^2`—across your largest fitted rungs.
6. **`config-only` — Gate the 70B Launch on a Mid-Scale Dry-Run Prediction:** Before approving the full target compute budget, run an intermediate dry-run rung (e.g., `7B–14B`) using the **exact** target parallelism, precision, data loader, and predicted hyperparameters. Require its actual loss curve and stability telemetry to track the ladder extrapolation within pre-agreed tolerance before authorizing the 70B launch.

## Diagnostic Signals to Log

Maintain a single structured ladder table across every rung:

- **Exact IsoFLOP metadata:** Non-embedding parameter count `N`, total params, tokens `D`, FLOPs `C`, `D/N` ratio, global batch tokens, sequence length, precision, and hardware topology.
- **Post-cooldown validation loss & residuals:** Domain-stratified BPB (`domain-stratified-perplexity-paloma`) after decay alongside `actual_loss - predicted_loss` residual at each rung.
- **Optimal HP fit curves:** Measured best LR, weight decay, and critical batch size vs. `(N, D)` alongside width-invariance norms (`||ΔW|| / ||W||` per layer and activation RMS).
- **Loss-to-downstream curve:** Smoothness and rank correlation between held-out BPB and target capability benchmarks (coding, math, QA, multilingual) across rungs.
- **Early instability proxies:** Max attention logit magnitude, output `logsumexp` drift, gradient norm spikes per 1,000 steps, and outlier kurtosis trends as `N` grows.

## Failure Traps & Rollback Criteria

- **Extrapolating From Mid-Plateau or Unmatched-Compute Checkpoints:** Fitting scaling laws on cosine runs with mismatched decay positions—or on raw un-cooled WSD checkpoints—systematically biases `N_opt(C)` and misleads data-mix rankings.
- **Rank Inversion From Proxy Scale (`<500M`):** Capacity-gated features (e.g., multi-token prediction, long-context mechanisms, sparse MoE granularity) and brittle low-precision tricks frequently flip ranking between `300M` and `10B+`. Never drop or promote a major architectural delta solely from a single `<500M` run.
- **Misaligned Batch Size or Overtraining Ratio:** Scaling `D/N` from Chinchilla (`~20x`) to frontier overtraining (`100x–1000x+`) shifts optimal LR, weight decay, and precision sensitivity. Hold target `D/N` trends explicit in your ladder rather than extrapolating strictly along `20x`.
- **Dry-Run Launch Gate Failure:** If the intermediate validation rung misses the extrapolated loss curve materially (persistent positive residual across domains), exhibits rising attention-logit/grad-norm drift, or fails checkpoint/resume determinism, **hold the 70B launch** and diagnose the rung mismatch before committing cluster capacity.
