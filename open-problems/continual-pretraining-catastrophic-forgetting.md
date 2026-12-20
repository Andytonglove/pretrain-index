---
id: continual-pretraining-catastrophic-forgetting
name: Continual Pre-Training Without Catastrophic Forgetting or Full Re-Training
status: active-frontier
modalities:
  - text
  - multimodal
scale_regimes:
  - small-mid
  - large
  - frontier
related_techniques:
  - continual-pretraining-replay-and-scheduling
  - wsd-schedule
  - mid-training-annealing-cooldown
  - ademamix-dual-ema-momentum
  - plasticity-loss-in-extended-pretraining
  - online-dynamic-data-mixing
  - checkpoint-averaging-wsm
summary: "Updating a frontier base model continuously with new knowledge, languages, or agentic domains without erasing prior capabilities or paying full from-scratch re-training FLOPs remains unsolved."
---

## Problem Statement

Foundation models depreciate quickly as new knowledge, programming ecosystems, languages, and tool-use distributions emerge. Continual pre-training (CPT) aims to absorb a stream of new domain tokens at a small fraction of full re-training compute while matching the final quality of a joint from-scratch model trained on the union of old and new data—without sacrificing prior skills (catastrophic forgetting).

While practical recipes such as LR re-warming, re-decaying, and fixed replay (`continual-pretraining-replay-and-scheduling`, documented in [Ibrahim et al. 2024](https://arxiv.org/abs/2403.08763)) narrow the gap under controlled single-shift settings, multi-stage sequential updates across heterogeneous domains still degrade either broad generalization (forgetting) or new-domain plasticity.

## Why Prior Attempts Stalled

- **Cosine decay basins vs. shock spikes:** Standard cosine-decayed checkpoints end in low-LR basins that resist adaptation; re-warming LR to regain plasticity injects transient gradient spikes that displace representations supporting broad general knowledge.
- **Brittle fixed replay ratios:** Too little replay erases rare factual and multilingual tails; too much replay crowds out compute for the new distribution. Optimal replay shifts sharply with distribution distance, model size, and token budget, with no predictive closed-form rule across multi-hop updates.
- **Loss of long-horizon plasticity:** Overtrained models exhibit reduced adaptability during late-stage continuation (`plasticity-loss-in-extended-pretraining`), forcing a stark choice between high weight-drift forgetting and sluggish under-adaptation.
- **Lost pre-training history:** External teams frequently lack access to pre-decay checkpoints or original training mixtures required for clean WSD branching (`wsd-schedule`) and representative replay.

## 2026 Progress Update

Two 2026 studies challenged the pessimistic "disjoint-stream" framing of catastrophic forgetting in practical web-scale and open-frontier CPT:

- **Time-Incremental CPT (Realistic Web-Snapshot Overlap):** [arXiv:2609.23916](https://arxiv.org/abs/2609.23916) evaluated post-cutoff FineWeb-Edu updates across six open models (`OLMo2`, `Llama-3.1/3.2`, `Gemma-3-1B`; `1B–8B`). Unlike artificial disjoint streams, realistic overlapping crawls caused virtually zero forgetting: macro-average across a `13`-task suite stayed within `0.01` of base for every model, and **5 of 6 models improved pre-cutoff factual recall**. Key recipe findings: a curated `6B`-token slice matched a broader `40B` slice; knowledge-acquisition and general-capability **LR optima differed by ~10×**; LoRA at sufficient rank matched full CPT; and gains survived SFT (while DPO transfer was family-dependent).
- **Apertus 1.5 (Open Multimodal + Long-Context CPT):** [arXiv:2610.15542](https://arxiv.org/abs/2610.15542) continued pre-training fully open Apertus 1.0 text checkpoints on **`4T` additional tokens (`8B`)** and **`2T` (`70B`)**, adding image and audio understanding via the tokenizer (text-only LM head, unchanged backbone architecture) and extending context `4×` to `262,144` tokens while improving over predecessors on nearly every benchmark.

*Remaining frontier gap:* While single-shift time-incremental updates (`1B–8B`) and one-shot open multimodal expansions (`8B/70B`) now look far more tractable, **multi-year sequential updates at `>100B` scale** and severe non-overlapping domain shifts without massive replay or model-level decoupling remain open.

## Candidate Hypotheses for Agents to Test

1. **Multi-hop time-incremental streams at `>10B` scale:** Test whether the near-zero forgetting (`<=0.01` macro-avg delta) and `10×` knowledge-vs-capability LR separation from [arXiv:2609.23916](https://arxiv.org/abs/2609.23916) persist across `>=4` sequential annual web snapshots at `10B–100B+` scale, or eventually trigger plasticity loss (`plasticity-loss-in-extended-pretraining`).
2. **Infinite-horizon WSD + surprise-weighted replay:** Maintain a branching constant-LR backbone (`wsd-schedule`) paired with adaptive online replay (`online-dynamic-data-mixing`) driven by held-out source-domain loss drift rather than a static replay ratio.
3. **Multi-timescale momentum preservation:** Test whether slow/fast dual-EMA optimizers (`ademamix-dual-ema-momentum`) retain older curvature directions and lower the required replay fraction under severe cross-lingual or multimodal shifts (cf. [Apertus 1.5](https://arxiv.org/abs/2610.15542)) at fixed FLOPs.
4. **Periodic checkpoint interpolation & modular merging:** Measure whether training specialized CPT branches from a shared stable checkpoint and merging via weight averaging (`checkpoint-averaging-wsm`) beats sequential single-trajectory continuation across `>=3` consecutive domain arrivals.
5. **Compute-normalized forgetting frontier:** Report both source-domain retention delta and target-domain BPB against a compute-matched from-scratch union baseline so claimed CPT wins separate real algorithmic progress from under-training the baseline.
