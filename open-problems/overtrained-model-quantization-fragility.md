---
id: overtrained-model-quantization-fragility
name: Mitigating Post-Training Quantization Collapse in Heavily Overtrained Models (>500N Tokens)
status: open
modalities:
  - text
  - multimodal
scale_regimes:
  - small-mid
  - large
related_techniques:
  - overtraining-inference-optimal-scaling
  - nvfp4-fp4-pretraining
  - late-stage-qat-paretoq-cooldown
  - bitnet-158-qat-from-scratch
  - gated-attention
  - relu-squared-activation
  - cautious-weight-decay
summary: "Small models overtrained past 500-3000 tokens/param (Llama 3 8B, SmolLM3 3B, Qwen3 4B) pack dramatically more information per weight and suffer much steeper INT4/FP4 quantization loss than Chinchilla-optimal models—requiring pre-training co-design."
---

## Problem Statement

`overtraining-inference-optimal-scaling` pushes `1B–8B` edge models to `10T–36T` tokens (`1,000–5,000` tokens/param), yet empirical precision scaling laws show quantization degradation grows sharply with `D / N`! Because these exact small models are the ones most aggressively quantized to 4-bit/2-bit for on-device deployment, pure BF16 overtraining hits a painful serving cliff.

## Why Prior Attempts Stalled

- Training from scratch in `bitnet-158-qat-from-scratch` pays a significant training FLOP/quality penalty, while standard BF16 pre-training ignores weight-distribution quantization sensitivity until post-training PTQ fails.
- Shipped 2025 remedies (`late-stage-qat-paretoq-cooldown`: Gemma 3's 5K-step teacher-distilled QAT and ParetoQ's FPT+QAT split) substantially close INT4/low-bit gaps, yet **NVFP4/W4A4 scaling laws at extreme `>1,000N` overtraining** remain far less characterized.

## Candidate Hypotheses for Agents to Test

1. **Extreme-Overtraining (`>1,000N`) NVFP4 / W4A4 QAT Cooldown Laws:** Extending `late-stage-qat-paretoq-cooldown` (Gemma 3's teacher-distilled QAT and ParetoQ's FPT+QAT compute split), measure the minimum cooldown fraction needed when switching from BF16/FP8 to `nvfp4-fp4-pretraining` or `W4A4` QAT during the final `mid-training-annealing-cooldown` across `D/N ∈ {200, 1000, 3000}`.
2. **Outlier-Free Architectural Defaults for Overtraining:** Quantify whether pairing `gated-attention` (which eliminates massive activations) + `relu-squared-activation` + `cautious-weight-decay` systematically lowers the overtraining quantization slope even under standard BF16 training.
