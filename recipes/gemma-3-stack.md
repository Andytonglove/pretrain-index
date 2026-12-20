---
id: gemma-3-stack
name: "Gemma 3 (2025) Local/Global Multimodal + QAT Stack"
year: 2025
scale_regime: small-mid
modalities:
  - text
  - vision
params_total: "27B (family: 1B / 4B / 12B / 27B)"
params_active: "27B"
tokens: "14T (27B); 12T (12B); 4T (4B); 2T (1B)"
summary: "Lightweight open multimodal family (1B-27B, >=128K ctx for 4B+) combining 5:1 local-to-global interleaved attention, QK-Norm, frozen SigLIP vision encoder (Pan & Scan), logit distillation, and 5K-step QAT."
techniques:
  - sliding-window-and-hybrid-local-global-attention
  - qk-norm
  - zero-centered-rmsnorm
  - rope-and-context-extension
  - clip-and-siglip-contrastive-pretraining
  - pretraining-logit-distillation
  - grouped-query-attention
  - late-stage-qat-paretoq-cooldown
  - logit-softcapping
sources:
  - title: "Gemma 3 Technical Report"
    url: "https://arxiv.org/abs/2503.19786"
    kind: report
---

## Stack Overview

Gemma 3 prioritizes single-GPU/consumer deployment at 128K context with native image understanding across four sizes (1B text-only, plus 4B, 12B, and 27B multimodal).

- **Architecture:** Dense Transformer with `grouped-query-attention`, **5:1 interleaved local-to-global attention** (`sliding-window-and-hybrid-local-global-attention` with 1,024-token sliding window on 5 layers for every 1 global layer), `qk-norm` replacing attention logit soft-capping, `zero-centered-rmsnorm` (sandwich norm placement around attention/FFN as in Gemma 2), and decoupled RoPE base frequencies (`10K` on local layers, `1M` on global layers).
- **Multimodal Vision Frontend:** Tailored **SigLIP** vision encoder (`clip-and-siglip-contrastive-pretraining`, ~400M params, frozen during LM training) paired with a *Pan & Scan* dynamic cropping algorithm that compresses high-resolution/non-square images into fixed 256-vector soft tokens per crop.
- **Data & Training Objective:** 262K SentencePiece vocabulary supporting 140+ languages; pre-trained on 2T (1B), 4T (4B), 12T (12B), and 14T (27B) multimodal/multilingual tokens using `pretraining-logit-distillation` from a larger teacher model (256 sampled logits per token weighted by teacher probability), with 32K pre-training followed by 128K RoPE extension for 4B/12B/27B.
- **Quantization-Aware Training (QAT):** Official ~5,000-step post-pretrain `late-stage-qat-paretoq-cooldown` matching non-quantized model probabilities to ship competitive per-channel `int4`, per-block `int4`, and switched `FP8` checkpoints.

## Key Differentiators vs Prior Era

- Slashed long-context KV-cache memory overhead dramatically relative to all-global dense models (`llama-3-stack`) via 5:1 local(1024)/global interleaving with dual RoPE bases — keeping long-context VRAM bounded for edge/workstation serving.
- Swapped Gemma 2's attention `logit-softcapping` for `qk-norm` to unlock full FlashAttention kernel compatibility without sacrificing stability.
- Shipped official teacher-distilled QAT checkpoints (`int4`/`FP8`) as a first-class release deliverable, narrowing the quality gap between quantized edge serving and BF16 reference weights.

## Known Unablated / Confounded Choices

- Gemma 3 jointly changed local/global ratio (1:1 in Gemma 2 -> 5:1 in Gemma 3), sliding-window span (4096 -> 1024), attention stabilization (soft-cap -> QK-Norm), multimodal data mix, and token budgets; isolated large-scale ablations across every pair are not reported.
- The exact teacher architecture and training budget used for `pretraining-logit-distillation` remain proprietary, complicating clean external reproduction from scratch.
