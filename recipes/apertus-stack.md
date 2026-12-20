---
id: apertus-stack
name: "Apertus (2025) Open & Compliant Multilingual Stack (8B / 70B)"
year: 2025
scale_regime: large
modalities:
  - text
params_total: "8B / 70B"
params_active: "8B / 70B"
tokens: "15T"
summary: "Swiss AI's fully open, legally compliant dense LLM suite (1,800+ languages, ~40% non-English, 65K ctx) pairing three non-default pre-training choices: xIELU activation, AdEMAMix optimizer, and Goldfish memorization-suppression loss, plus QK-Norm."
techniques:
  - xielu-trainable-activation
  - ademamix-dual-ema-momentum
  - goldfish-loss-memorization-mitigation
  - qk-norm
  - pre-ln-rmsnorm
  - grouped-query-attention
  - rope-and-context-extension
  - pii-toxicity-and-opt-out-filtering
  - multilingual-temperature-sampling-unimax
  - wsd-schedule
sources:
  - title: "Apertus: Democratizing Open and Compliant LLMs for Global Language Environments"
    url: "https://arxiv.org/abs/2509.14233"
    kind: report
---

## Stack Overview

Apertus (Swiss AI Initiative: ETH Zurich, EPFL, CSCS) is a fully reproducible, legally compliant open-weight LLM suite trained on the Alps supercomputer that deliberately replaces several textbook dense-LLM defaults while documenting full data provenance, weights, checkpoints, and training recipes.

- **Architecture:** Dense Llama-style decoder at 8B and 70B parameters (65,536-token context), using `grouped-query-attention`, `pre-ln-rmsnorm`, `qk-norm` (eliminating unmitigated attention logit growth without logit soft-capping), `rope-and-context-extension`, and **xIELU** (`xielu-trainable-activation`) replacing SwiGLU inside FFN blocks.
- **Data & Compliance Pipeline:** **15T tokens** across **1,800+ languages** (~40% non-English, balanced via `multilingual-temperature-sampling-unimax`-style sampling), constructed exclusively from compliant, opt-out-respecting sources with rigorous `pii-toxicity-and-opt-out-filtering`.
- **Objective & Privacy:** Integrates **`goldfish-loss-memorization-mitigation`**, which stochastically drops a subset of tokens from the cross-entropy loss target to suppress verbatim training-data memorization and mitigate copyright/privacy leakage.
- **Optimization:** Replaces standard AdamW with **`ademamix-dual-ema-momentum`** (mixing a fast and a slow gradient EMA for better long-horizon gradient retention and sample efficiency) combined with a `wsd-schedule` (warmup-stable-decay) and staged mid-training/context extension to 65K.

## Key Differentiators vs Prior Era

- First major 70B-scale open run combining **xIELU + AdEMAMix + Goldfish loss + QK-Norm** in one reproducible public recipe.
- Elevated legal compliance (retroactive robots/opt-out honoring, PII scrubbing, verbatim memorization suppression) from an afterthought to a hard pre-training objective constraint.
- Achieved dramatically broader low-resource multilingual representation (1,800+ languages, ~40% non-English) than English-centric 8B/70B open peers at comparable 15T-token scale.

## Known Unablated / Confounded Choices

- While xIELU, AdEMAMix, and Goldfish loss were individually motivated by prior controlled papers, the full 70B/15T run couples all three with a strictly filtered compliant corpus (which alters unique token diversity relative to `llama-3-stack`).
- Goldfish loss introduces an unresolved Pareto trade-off between suppressing verbatim regurgitation and preserving exact factual recall, rare identifier copying, and coding accuracy (tracked in open problem `compliant-data-memorization-suppression-tradeoff`).
