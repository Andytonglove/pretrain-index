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
  - polar-express-and-normuon
  - cautious-weight-decay
  - fp8-blockwise-training
  - nvfp4-fp4-pretraining
  - qk-norm
summary: "Muon improves IsoFLOP efficiency via Newton-Schulz orthogonalized updates, while FP4/NVFP4 halves GEMM compute vs FP8—yet combining orthogonalized weight updates with 4-bit quantization noise and outlier sensitivity remains under-explored at 100B+ multi-trillion-token horizons."
---

## Problem Statement

Second-order / orthogonalized optimizers (`muon-optimizer`, `polar-express-and-normuon`) produce denser, higher-rank updates across singular directions than AdamW, while native FP8/FP4 pre-training (`fp8-blockwise-training`, `nvfp4-fp4-pretraining`) relies on low-dynamic-range block scaling and stochastic rounding to survive quantization noise in forward/backward GEMMs. Emerging 2025–2026 **full-stack FP4 / low-bit Muon** baselines run Newton-Schulz iterations directly in NVFP4 using shape-optimized coefficients and higher-precision fallbacks for narrow parameter shapes, yet how orthogonalized updates interact with 4-bit quantization error floors at **100B+ / multi-trillion-token horizons** remains largely open.

## Why Prior Attempts Stalled

- Historical low-precision training (2018–2023) used coarse per-tensor scaling where activation outliers and dense weight updates caused rapid precision degradation.
- Newton-Schulz iterations require careful numerical precision (`polar-express-and-normuon` / tuned quintic or shape-optimized coefficients and fallbacks on narrow matrices) to avoid accumulating orthogonalization drift when quantized to low bit-widths.

## Candidate Hypotheses for Agents to Test

1. **Precision-split vs full-stack NVFP4 Newton-Schulz at scale:** Compare running GEMMs in `nvfp4-fp4-pretraining` with BF16/FP32 Newton-Schulz + decoupled RMS-matched / `cautious-weight-decay` against full-stack NVFP4 Newton-Schulz (with narrow-shape fallbacks) across long horizons.
2. **Activation outlier co-control**: Test whether `qk-norm` + Hadamard rotation is sufficient to stabilize Muon under FP4 backward passes without reverting attention or MLP down-projections to BF16.
3. **Scale-inversion check**: Measure whether any FP4+Muon gap observed at `124M–1B` widens or narrows past `10B` tokens (critical overtraining regime check).
