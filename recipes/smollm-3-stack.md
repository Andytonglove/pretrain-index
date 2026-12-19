---
id: smollm-3-stack
name: SmolLM3 3B Fully-Open Overtrained iRoPE Stack
year: 2025
scale_regime: small-mid
modalities:
  - text
params_total: "3B"
params_active: "3B"
tokens: "11.2T"
summary: "Fully open 3B blueprint overtrained on 11.2T tokens (~3,700 tokens/param) combining GQA, 3:1 hybrid RoPE/NoPE (iRoPE), intra-document masking, 3-stage FineWeb/DCLM/math/code curriculum, WSD cooldown, and 64K->128K YaRN context extension."
techniques:
  - bpe-and-vocab-scaling
  - minhash-and-exact-deduplication
  - model-based-quality-filtering
  - synthetic-textbook-rephrasing
  - document-packing-intra-doc-masking
  - pre-ln-rmsnorm
  - grouped-query-attention
  - rope-and-context-extension
  - nope-and-hybrid-irope
  - swiglu-and-gated-ffns
  - adamw-decoupled
  - adam-beta2-095-eps-tuning
  - wsd-schedule
  - mid-training-annealing-cooldown
  - sequence-length-curriculum
  - overtraining-inference-optimal-scaling
  - bpb-and-scaling-ladder-evals
sources:
  - title: "SmolLM3 HuggingFace Release & Training Blueprint"
    url: "https://huggingface.co/blog/smollm3"
    kind: blog
---

## Stack Overview

SmolLM3 (HuggingFaceTB) is a landmark transparent small-model pre-training recipe (`3B` dense, `11.2T` tokens—extreme `overtraining-inference-optimal-scaling` at `~3,700` tokens/parameter) documenting every architecture and data ablation publicly.

## Key Differentiators vs Prior Era

- Adopted **3:1 hybrid `nope-and-hybrid-irope`** (dropping RoPE on every 4th layer) + `document-packing-intra-doc-masking` to scale seamlessly from `4K` → `64K` → `128K` via YaRN.
- Paired `wsd-schedule` with a multi-stage data curriculum ramping heavily into FineMath, Stack-Edu code, and synthetic reasoning during Stage 2–3 mid-training (`mid-training-annealing-cooldown`).
