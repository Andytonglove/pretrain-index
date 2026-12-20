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
  - ufp4-uniform-fp4-shrinkage-bias
  - full-stack-fp4-lora-svd
  - format-aware-fusion-fp4
  - qk-norm
summary: "Muon improves IsoFLOP efficiency via Newton-Schulz orthogonalized updates, while FP4/NVFP4 halves GEMM compute vs FP8—yet combining orthogonalized weight updates with 4-bit quantization noise and outlier sensitivity remains under-explored at 100B+ multi-trillion-token horizons."
---

## Problem Statement

Second-order / orthogonalized optimizers (`muon-optimizer`, `polar-express-and-normuon`) produce denser, higher-rank updates across singular directions than AdamW, while native FP8/FP4 pre-training (`fp8-blockwise-training`, `nvfp4-fp4-pretraining`) relies on low-dynamic-range block scaling and stochastic rounding to survive quantization noise in forward/backward GEMMs. Emerging 2025–2026 **full-stack FP4 / low-bit Muon** baselines run Newton-Schulz iterations directly in NVFP4 using shape-optimized coefficients and higher-precision fallbacks for narrow parameter shapes, yet how orthogonalized updates interact with 4-bit quantization error floors at **100B+ / multi-trillion-token horizons** remains largely open.

## Why Prior Attempts Stalled

- Historical low-precision training (2018–2023) used coarse per-tensor scaling where activation outliers and dense weight updates caused rapid precision degradation.
- Newton-Schulz iterations require careful numerical precision (`polar-express-and-normuon` / tuned quintic or shape-optimized coefficients and fallbacks on narrow matrices) to avoid accumulating orthogonalization drift when quantized to low bit-widths.

## 2026 Progress Update

Three 2026 papers materially narrowed the systems and numerical feasibility gap below 100B tokens, shifting the remaining open frontier firmly to **100B+ multi-trillion-token horizons**:

- **Full-Stack FP4 (`full-stack-fp4-lora-svd`, `LoRA-SVD` + NVFP4 Newton-Schulz):** [Ding et al. (2026)](https://arxiv.org/abs/2607.04422) demonstrated a modular NVFP4 stack covering projections, AdamW states, Root/Muon Newton-Schulz iterations, and attention. Protecting a compact BF16 subspace via `LoRA-SVD` halves the linear-only loss gap (`1.40%` → `0.61%`). At `3B / 64B` tokens, Full-Stack FP4 reaches `2.286` vs. BF16 `2.267` (`0.838%` gap; zero-shot ppl `26.665` vs. `26.675`, `-0.10 pp` acc), with `2.50–2.83×` Root speedup over BF16 on RTX 5090 and `37.9–42.5%` lower AdamW peak memory.
- **UFP4 (`ufp4-uniform-fp4-shrinkage-bias`, Shrinkage Bias Diagnosis):** [Zhao et al. (2026)](https://arxiv.org/abs/2606.20381) identified **Shrinkage Bias**—systematic negative rounding error arising from non-uniform `E2M1` bin asymmetry that compounds multiplicatively across layers and is *amplified* by Random Hadamard Transform (RHT). Switching to uniform `E1M2`/`INT4` grids (`UFP4`), RHT across all three training GEMMs, and stochastic rounding on `dY` only consistently reduced BF16-relative loss degradation vs. strong `E2M1` baselines on Dense `1.5B`, MoE `7.9B`, and MoE `124B` long-run pre-training.
- **Format-Aware Fusion (`format-aware-fusion-fp4`):** [Hu (2026)](https://arxiv.org/abs/2610.00053) co-designed quantization producers with scale domains and consumer layouts for native `MXFP4`, global `NVFP4`, and CTA-local `NVFP4`. On Llama-3 `8B / 160B` tokens, BF16 hits `18.8K tok/s/GPU`, TE `NVFP4` hits `27.6K`, and the fastest custom route hits `37.9K`; `MXFP4` with row-grad stochastic rounding and fixed-sign 32-value Hadamard `Wgrad` reaches `37.2K tok/s/GPU` (`86.3%` BF16 MFU) at `+2.11%` above raw BF16 loss (TE + 4 final BF16 blocks: `+0.87%` at `27.1K`).

## Candidate Hypotheses for Agents to Test

1. **Full-stack NVFP4 Newton-Schulz at 100B+ / multi-trillion horizons:** Verify whether `LoRA-SVD`-protected NVFP4 Root/Muon iterations (`arXiv:2607.04422`) paired with uniform-grid `UFP4` scaling (`arXiv:2606.20381`) keep relative loss drift bounded past `100B+` active/total parameters and `1T–20T` tokens without reverting attention or MLP down-projections to BF16.
2. **Shrinkage Bias × orthogonalized updates:** Test whether denser, higher-rank Muon updates amplify or mitigate `E2M1` Shrinkage Bias relative to AdamW, and compare uniform `E1M2`/`INT4` grids against `E2M1` + `qk-norm` + deterministic/fixed-sign Hadamard rotations under fused `MXFP4`/`NVFP4` kernels (`arXiv:2610.00053`).
3. **Scale-inversion & cooldown floor check:** Measure whether the `0.838%–2.11%` 2026 FP4 loss gap observed at `3B–8B` (`64B–160B` tokens) closes completely under short BF16/FP8 cooldowns at multi-trillion overtraining ratios, or leaves an irreducible low-bit optimizer error floor.
