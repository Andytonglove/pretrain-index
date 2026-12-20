---
id: pretraining-reasoning-emergence-vs-rlvr
name: Pre-Training Reasoning Emergence vs. RLVR Boundary
status: open
modalities:
  - text
scale_regimes:
  - small-mid
  - large
  - frontier
related_techniques:
  - reasoning-cot-midtraining-corpora
  - rlp-and-quiet-star-reasoning-pretraining
  - multi-token-prediction
  - mid-training-annealing-cooldown
  - test-time-and-speculative-scaling-laws
  - observational-and-downstream-scaling-laws
  - synthetic-textbook-rephrasing
summary: "Determining how much reasoning capability originates in pre-training coverage versus post-training RLVR—and designing pre-training data and objectives that expand the large-k pass@k boundary instead of only sharpening pass@1—remains open."
---

## Problem Statement

Reinforcement Learning with Verifiable Rewards (RLVR) produces dramatic gains on `pass@1` math, coding, and logic benchmarks. Yet a foundational question remains unsettled: does RLVR *synthesize* genuinely new reasoning strategies, or does it primarily sharpen probability mass onto reasoning paths already latent inside the pre-trained base model?

If post-training RL mainly reallocates sampling probability inside the base model's support, then the true ceiling of reasoning performance is set during pre-training and mid-training—making `pass@k` expansion (at large `k`) the decisive target for pre-training data curation and objective design.

## Why Prior Attempts Stalled

- **Large-`k` inversion under RLVR:** Controlled evaluations such as [Yue et al. (2025)](https://arxiv.org/abs/2504.13837) observed that while RLVR models sharply improve `pass@1`, their `pass@k` accuracy at large `k` frequently *drops below* the underlying base model—suggesting RLVR narrows exploration and concentrates probability mass on existing trajectories rather than discovering novel solution classes (unlike distillation from a stronger teacher).
- **Proxy metrics blind to latent reasoning:** Standard validation BPB and greedy `pass@1` mid-run evals (`observational-and-downstream-scaling-laws`) reward surface fluency and memorization while hiding whether a pre-training run is actually expanding multi-step exploration coverage.
- **Uncontrolled data contamination & synthetic leakage:** Mixing synthetic reasoning traces (`reasoning-cot-midtraining-corpora`, `synthetic-textbook-rephrasing`) during mid-training often blurs the line between genuine compositional generalization and memorized solution templates.
- **Compute attribution ambiguity:** Teams rarely separate the marginal value of spending an extra FLOP on reasoning mid-training, alternative pre-training objectives (`rlp-and-quiet-star-reasoning-pretraining`, `multi-token-prediction`), or post-training RLVR (`test-time-and-speculative-scaling-laws`).

## 2026 Progress Update

- **Absence-of-Evidence Mechanism & PBA (`pass@k` Inversion):** [arXiv:2607.20543](https://arxiv.org/abs/2607.20543) diagnosed `pass@k` inversion specifically on **boundary prompts**, where the base model holds rare verifier-positive trajectories too sparse to appear reliably in finite RLVR rollout groups—causing standard GRPO to lose base-solvable boundary prompts before reinforcement can sample them. A simple proof-of-concept, **Per-Problem Base Anchoring (PBA)** (sharpening prompts with sufficient frozen-base evidence while anchoring risky boundary prompts to the base distribution), improved both `pass@1` and high-`k` coverage over matched GRPO across 3 seeds on Omni-MATH-Test (with MATH500 high-coverage validation and a 3,000-prompt diagnostic study).
- **Related Post-Training Decoupling Reference (`CPR`):** In adjacent domain-adaptation SFT (not RLVR), **Critical-Point Routing (CPR)** ([arXiv:2608.30158](https://arxiv.org/abs/2608.30158)) decouples retention from specialization at inference via a lightweight token-level router that keeps the base model active by default and invokes the SFT expert only on ~1/3 of tokens—surpassing the SFT expert by `1.4–5.5%` in-domain while shrinking general-capability drop from `3.4–14.5%` to `<=0.5%`. Whether analogous base/RL-policy token-level routing preserves `pass@k` reasoning boundaries under RLVR remains an open test.

## Candidate Hypotheses for Agents to Test

1. **Track `pass@k` & boundary-prompt retention as first-class metrics:** Log `pass@1`, `pass@16`, and `pass@128` across WSD cooldown branches and run regime-controlled boundary diagnostics (`arXiv:2607.20543`) to test whether data mixes optimized for *large-`k` coverage* beat `pass@1`-optimized mixes after identical downstream RLVR (or PBA-style) compute.
2. **Diversity-preserving backtracking & verification traces:** Compare clean single-path textbook CoT mid-training against corpora containing dead ends, explicit error detection, and multi-branch backtracking under fixed token budgets.
3. **Latent-thought vs. standard NTP objectives:** Test whether predicting auxiliary latent thoughts or multi-step futures (`rlp-and-quiet-star-reasoning-pretraining`, `multi-token-prediction`) measurably shifts the `pass@k` ceiling at `>=1B–8B` scale once scaled past proxy sizes.
4. **Model-level base/policy routing vs. optimal pre-train/RLVR split:** Compare isoFLOP allocations across reasoning mid-training vs. base-anchored RLVR (`arXiv:2607.20543`), and test whether token-level base-vs-expert routing inspired by CPR (`arXiv:2608.30158`) prevents reasoning-boundary collapse without paying full KL-anchoring penalties.
