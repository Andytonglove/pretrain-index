---
id: fp4-orthogonal-optimizer-co-design
name: Co-Designing Orthogonalized Optimizers (Muon) with Native FP4 Pre-training
status: active-frontier
modalities:
  - text
  - multimodal
scale_regimes:
  - large
  - frontier
related_techniques:
  - muon-optimizer
  - fp8-blockwise-training
  - qk-norm
summary: "Muon improves IsoFLOP efficiency via Newton-Schulz orthogonalized updates, while FP4/NVFP4 halves GEMM compute vs FP8—yet combining orthogonalized weight updates with 4-bit quantization noise and outlier sensitivity remains under-explored at 100B+ scale."
---

## Problem Statement

Second-order / orthogonalized optimizers (`muon-optimizer`) produce denser, higher-rank updates across singular directions than AdamW, while native FP8/FP4 pre-training (`fp8-blockwise-training`) relies on low-dynamic-range block scaling and stochastic rounding to survive quantization noise in forward/backward GEMMs. How orthogonalized updates interact with 4-bit quantization error floors over multi-trillion-token horizons is still largely open.

## Why Prior Attempts Stalled

- Historical low-precision training (2018–2023) used coarse per-tensor scaling where activation outliers and dense weight updates caused rapid precision degradation.
- Newton-Schulz iterations themselves require careful BF16/FP32 numerical precision (`Polar Express` / tuned quintic coefficients) to avoid accumulating orthogonalization drift.

## Candidate Hypotheses for Agents to Test

1. **Precision-split update**: Run GEMMs in NVFP4/FP8 while keeping Newton-Schulz orthogonalization in BF16/FP32 with decoupled RMS-matched weight decay.
2. **Activation outlier co-control**: Test whether `qk-norm` + Hadamard rotation is sufficient to stabilize Muon under FP4 backward passes without reverting attention or MLP down-projections to BF16.
3. **Scale-inversion check**: Measure whether any FP4+Muon gap observed at `124M–1B` widens or narrows past `10B` tokens (critical overtraining regime check).
