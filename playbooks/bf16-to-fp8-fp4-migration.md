---
id: bf16-to-fp8-fp4-migration
name: "Safe Migration Playbook: BF16 → FP8 → Native NVFP4 Pre-training"
target_scale_regimes:
  - small-mid
  - large
  - frontier
symptoms:
  - fp8-fp4-underflow-nan
  - loss-spike
  - low-mfu
  - oom-activation-memory
summary: "Step-by-step numerical verification protocol for migrating a working BF16 pre-training run to Hopper blockwise FP8 or Blackwell NVFP4 without silent precision drift or NaN divergence."
techniques:
  - bf16-master-weights-stochastic-rounding
  - fp32-precision-islands-and-wd-masks
  - fp8-blockwise-training
  - nvfp4-fp4-pretraining
  - ufp4-uniform-fp4-shrinkage-bias
  - full-stack-fp4-lora-svd
  - format-aware-fusion-fp4
  - qk-norm
  - gated-attention
  - relu-squared-activation
  - training-telemetry-rank-entropy-update-norm
---

## Pre-Migration Checklist (Verify in BF16 First!)

1. **Lock a deterministic BF16 reference curve:** Save 1,000-step loss, per-layer grad norms, and activation `max(|x|)` (especially post-SwiGLU before `W_down`) on a fixed seed.
2. **Pin FP32/BF16 precision islands (`fp32-precision-islands-and-wd-masks`):** Never quantize embeddings, `lm_head`, RMSNorm/LayerNorm, RoPE frequencies, MoE routers, attention SDPA, or DP gradient reductions!
3. **Suppress extreme outliers upfront:** Ensure `qk-norm` (and optionally `gated-attention` or `relu-squared-activation`) is active so massive activation channels don't crush low-bit block scales.

## Stage 1 — BF16 → Blockwise FP8 (`fp8-blockwise-training`, Hopper `sm_90`+)

1. Prefer **online fine-grained blockwise scaling** (`1×128` activation tiles, `128×128` weight blocks in E4M3) over coarse per-tensor delayed scaling.
2. **Hopper WGMMA trap check:** Confirm your FP8 GEMM kernel promotes Tensor Core accumulators to CUDA-core FP32 every `N_C = 128` K-elements (DeepSeek-V3 / DeepGEMM), otherwise long-K matmuls silently drift by `1–2%`.
3. **500-step parity gate:** Relative loss error vs BF16 reference MUST stay **`< 0.3%`** with matched grad norms before scaling up.

## Stage 2 — FP8 → Native NVFP4 (`nvfp4-fp4-pretraining`, Blackwell `sm_100`+)

1. Enable **symmetric `16×16` 2D weight block scaling** (mandatory so forward and dgrad dequantize identical weights!).
2. Enable **`16×16` Random Hadamard Transform (RHT)** on `Wgrad` inner dimensions to disperse outliers.
3. Enable **unbiased stochastic rounding** on backward gradients (verify zero freeze/bias on tiny gradients).
4. Keep ~15% of the most sensitive linear layers (primarily the final ~15% / deepest blocks, with optional early layers, per NVIDIA NVFP4 `arxiv:2509.25149`) in BF16/FP8 and switch to BF16/FP8 during the final `5%–10%` `mid-training-annealing-cooldown` to close any residual quantization floor!
5. **2026 Practical FP4 Checks (Shrinkage Bias, Full-Stack & Kernel Fusion):**
   - **Audit `E2M1` Shrinkage Bias (`ufp4-uniform-fp4-shrinkage-bias`, [arXiv:2606.20381](https://arxiv.org/abs/2606.20381)):** Non-uniform `E2M1` bin asymmetry introduces systematic negative rounding bias that compounds across layers and is *amplified* by RHT. If you see slow persistent upward loss drift vs. BF16/FP8 even with RHT + SR enabled, test **uniform `E1M2`/`INT4` grids** with RHT on all three GEMMs and stochastic rounding on `dY` only (proven across Dense `1.5B`, MoE `7.9B`, and MoE `124B`).
   - **Quantizing optimizer states / attention / Muon NS (`full-stack-fp4-lora-svd`, [arXiv:2607.04422](https://arxiv.org/abs/2607.04422)):** When extending NVFP4 beyond linear projections into AdamW states, attention, and Root/Muon Newton-Schulz iterations, protect a compact BF16 subspace via **`LoRA-SVD`** (cuts linear-only loss gap from `1.40%` to `0.61%`; `0.838%` full-stack gap at `3B / 64B` tokens with `37.9–42.5%` lower AdamW memory and `2.50–2.83×` Root speedup on RTX 5090).
   - **Co-design scale domains & fused layouts (`format-aware-fusion-fp4`, [arXiv:2610.00053](https://arxiv.org/abs/2610.00053)):** Measure throughput separately for native `MXFP4`, global `NVFP4`, and CTA-local `NVFP4`—unfused quantization producers erase FP4's speedup. On Llama-3 `8B / 160B` tokens, fused `MXFP4` + row-grad SR + fixed-sign 32-value Hadamard `Wgrad` reaches `37.2K tok/s/GPU` (`86.3%` BF16 MFU vs. `18.8K` BF16 / `27.6K` TE `NVFP4`), trading `+2.11%` raw loss gap (vs. `+0.87%` for TE + 4 final BF16 blocks at `27.1K`).
