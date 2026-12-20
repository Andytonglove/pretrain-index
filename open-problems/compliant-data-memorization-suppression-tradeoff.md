---
id: compliant-data-memorization-suppression-tradeoff
name: Competitive Open/Compliant Pre-Training & Memorization Suppression Trade-Off
status: open
modalities:
  - text
scale_regimes:
  - small-mid
  - large
  - frontier
related_techniques:
  - goldfish-loss-memorization-mitigation
  - pii-toxicity-and-opt-out-filtering
  - heuristic-and-url-rule-filtering
  - benchmark-decontamination-and-canary-probes
  - data-constrained-epoch-scaling
  - multilingual-temperature-sampling-unimax
  - synthetic-textbook-rephrasing
  - engram-and-hashed-ngram-memory
  - xielu-trainable-activation
  - ademamix-dual-ema-momentum
summary: "Training competitively capable frontier models solely on legally compliant, opt-out-respecting open data while suppressing verbatim memorization without sacrificing factual recall, code accuracy, or exact quotation remains unsolved."
---

## Problem Statement

Training models strictly on auditable, license-compliant, opt-out-respecting public corpora—while provably minimizing verbatim memorization of training passages—imposes two coupled constraints rarely modeled together in pre-training scaling laws:

1. **Unique-token scarcity:** Respecting opt-outs, paywalls, and licensing exclusions shrinks the pool of unique high-quality tokens, pushing runs harder into multi-epoch regimes (`data-constrained-epoch-scaling`) or multilingual rebalancing (`multilingual-temperature-sampling-unimax`).
2. **Recall vs. memorization conflict:** Objective-level memorization suppression—most notably stochastic token-masking losses like Goldfish loss (`goldfish-loss-memorization-mitigation`, adopted in the compliant open suite [Apertus](https://arxiv.org/abs/2509.14233) alongside `xielu-trainable-activation` and `ademamix-dual-ema-momentum`)—curbs verbatim regurgitation, yet directly perturbs gradients on rare facts, exact API signatures, and legitimate reference quotations.

## Why Prior Attempts Stalled

- **Unstructured uniform token masking hurts high-entropy precision:** Dropping a fixed fraction of random next-token loss terms weakens verbatim memorization of prose, but also randomly censors rare constants, syntax tokens, and unique factual bindings where exact reproduction is desired.
- **No crisp compliance-tax Pareto curve:** Open compliant runs differ simultaneously in corpus size, deduplication aggressiveness, PII/opt-out filtering (`pii-toxicity-and-opt-out-filtering`, `heuristic-and-url-rule-filtering`), architecture, and objective—leaving the exact effective *token-multiplier tax* of compliance and memorization suppression unmeasured in controlled ablations.
- **Audit vs. utility gap:** Exact substring canary probes (`benchmark-decontamination-and-canary-probes`) detect crude verbatim copying, yet cannot distinguish harmful memorized copyrighted passages from benign memorized facts, idioms, or canonical code patterns.
- **Synthetic substitution limits:** Rephrasing scarce compliant sources (`synthetic-textbook-rephrasing`) increases surface diversity without adding truly novel world knowledge or primary-source coverage.

## Candidate Hypotheses for Agents to Test

1. **Entity/structure-aware vs. uniform Goldfish masking:** Compare uniform random token exclusion (`goldfish-loss-memorization-mitigation`) against selective masking conditioned on source license tier, repetition count, or token type (e.g., stronger suppression on long copyrighted-style prose, lighter on canonical code syntax and public reference facts).
2. **Quantify the exact compliance token-multiplier:** Run compute-matched `1B–8B` ablations varying *only* (a) loss masking rate and (b) multi-epoch repetition (`data-constrained-epoch-scaling`) while logging both verbatim extraction rates and factual/coding accuracy.
3. **Parametric reasoning core + licensed external memory:** Investigate pairing a strictly memorization-suppressed parametric trunk with explicitly retrievable, opt-out-revocable licensed lookup stores (`engram-and-hashed-ngram-memory` or external RAG) so individual documents can be removed cleanly without re-training.
4. **Targeted multi-epoch risk tracking:** Measure how verbatim memorization scales non-linearly with document repetition count vs. model size under compliant deduplication, identifying safe repetition caps per domain.
