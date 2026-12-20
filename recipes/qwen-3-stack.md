---
id: qwen-3-stack
name: Qwen3 Dense & Fine-Grained MoE Stack (0.6B–235B-A22B)
year: 2025
scale_regime: frontier
modalities:
  - text
params_total: "235B"
params_active: "22B"
tokens: "36T"
summary: "Heavily overtrained 36T-token multilingual dense & sparse MoE family combining GQA, QK-Norm, SwiGLU, 151K BPE vocab, fine-grained 128-expert top-8 routing (global-batch load balance), 3-stage STEM/reasoning/long-context curriculum, and pre-training distillation for small sizes."
techniques:
  - bpe-and-vocab-scaling
  - minhash-and-exact-deduplication
  - model-based-quality-filtering
  - synthetic-textbook-rephrasing
  - pre-ln-rmsnorm
  - grouped-query-attention
  - qk-norm
  - rope-and-context-extension
  - swiglu-and-gated-ffns
  - moe-granularity-scaling-laws
  - adamw-decoupled
  - wsd-schedule
  - mid-training-annealing-cooldown
  - sequence-length-curriculum
  - overtraining-inference-optimal-scaling
  - pretraining-logit-distillation
sources:
  - title: "Qwen3 Technical Report"
    url: "https://arxiv.org/abs/2505.09388"
    kind: report
---

## Stack Overview

Qwen3 scaled pre-training data to **36 trillion tokens** across 119 languages in three explicit stages:
1. **Stage 1 (30T @ 4K):** Broad multilingual web + code + curated knowledge.
2. **Stage 2 (5T @ 4K):** Sharp upsampling of STEM, coding, reasoning, and synthetic textbooks (`synthetic-textbook-rephrasing`).
3. **Stage 3 (hundreds of billions @ 32K+):** Long-context extension (`sequence-length-curriculum`) with ABF RoPE base `1,000,000` and YaRN.

## Key Differentiators vs Prior Era

- Added `qk-norm` (and dropped QKV biases from Qwen2.5) across the entire family for clean high-LR stability.
- MoE variants (`30B-A3B`, `235B-A22B`) use **128 fine-grained experts (8 active)** without shared experts, pairing global-batch load balancing with massive 36T overtraining.
- Smaller dense models (`0.6B–14B`) leverage strong-to-weak distillation (`pretraining-logit-distillation`) from flagship models.

## Known Unablated / Disclosure Boundaries

- **Scope (`text`-only report):** The cited Qwen3 Technical Report (`arxiv:2505.09388`) covers strictly **text-only** models (`0.6B–235B-A22B`); Qwen3-VL is a separate release and report.
- **LR schedule disclosure:** The report describes a 3-stage pipeline (30T general @ 4K, 5T reasoning/STEM @ 4K with accelerated LR decay, and hundreds of billions @ 32K) without explicitly confirming a canonical constant-plateau WSD schedule across the entire model family, so treat `wsd-schedule` as an approximate taxonomy tag.
