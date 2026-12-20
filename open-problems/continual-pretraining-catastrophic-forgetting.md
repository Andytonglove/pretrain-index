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

## Candidate Hypotheses for Agents to Test

1. **Infinite-horizon WSD + surprise-weighted replay:** Maintain a branching constant-LR backbone (`wsd-schedule`) paired with adaptive online replay (`online-dynamic-data-mixing`) driven by held-out source-domain loss drift rather than a static replay ratio.
2. **Multi-timescale momentum preservation:** Test whether slow/fast dual-EMA optimizers (`ademamix-dual-ema-momentum`) retain older curvature directions and lower the required replay fraction under severe cross-lingual or domain shifts at fixed FLOPs.
3. **Periodic checkpoint interpolation & modular merging:** Measure whether training specialized CPT branches from a shared stable checkpoint and merging via weight averaging (`checkpoint-averaging-wsm`) beats sequential single-trajectory continuation across `>=3` consecutive domain arrivals.
4. **Compute-normalized forgetting frontier:** Report both source-domain retention delta and target-domain BPB against a compute-matched from-scratch union baseline so claimed CPT wins separate real algorithmic progress from under-training the baseline.
