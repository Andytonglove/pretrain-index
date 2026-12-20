---
id: nemotron-3-stack
name: "Nemotron 3 (2025–2026) Native NVFP4 Hybrid Mamba-2 + LatentMoE Stack"
year: 2026
scale_regime: frontier
modalities:
  - text
params_total: "550B (Ultra) / 120B (Super) / 30B (Nano)"
params_active: "55B (Ultra) / 12B (Super) / 3B (Nano)"
tokens: "20T (Ultra) / 25T (Super) / 25T (Nano)"
summary: "NVIDIA's flagship open 1M-context hybrid Mamba-2 + Attention MoE family spanning Nano (30B-A3B), Super (120B-A12B, 25T tokens), and Ultra (550B-A55B, 20T tokens), pioneering production-scale native NVFP4 pre-training paired with LatentMoE hidden-dimension compression and Multi-Token Prediction (MTP)."
techniques:
  - nvfp4-fp4-pretraining
  - latent-moe-projected-experts
  - mamba-2-structured-state-space
  - hybrid-ssm-transformer-interleaving
  - multi-token-prediction
  - relu-squared-activation
  - nope-and-hybrid-irope
  - minhash-and-exact-deduplication
  - model-based-quality-filtering
  - synthetic-textbook-rephrasing
  - wsd-schedule
  - mid-training-annealing-cooldown
sources:
  - title: "NVIDIA Nemotron 3: Efficient and Open Intelligence"
    url: "https://arxiv.org/abs/2512.20856"
    kind: report
  - title: "Nemotron 3 Nano: Open, Efficient Mixture-of-Experts Hybrid Mamba-Transformer Model for Agentic Reasoning"
    url: "https://arxiv.org/abs/2512.20848"
    kind: report
  - title: "Nemotron 3 Super: Open, Efficient Mixture-of-Experts Hybrid Mamba-Transformer Model for Agentic Reasoning"
    url: "https://arxiv.org/abs/2604.12374"
    kind: report
  - title: "Nemotron 3 Ultra: Open, Efficient Mixture-of-Experts Hybrid Mamba-Transformer Model for Agentic Reasoning"
    url: "https://arxiv.org/abs/2606.15007"
    kind: report
---

## Stack Overview

Nemotron 3 extends `nemotron-h-stack`'s Mamba-2/Attention hybrid blueprint into sparse Mixture-of-Experts across three open-weight tiers targeting high-throughput, 1M-token autonomous agentic workloads:

| Tier | Total / Active Params | Pre-Training Tokens | Notable Delta | Source |
| --- | --- | --- | --- | --- |
| **Nano** | `30B / 3B` | `25T` (>3T new unique vs Nemotron 2) | Up to `3.3x` higher inference throughput vs `Qwen3-30B-A3B-Thinking-2507` and `2.2x` vs `GPT-OSS-20B` (8K in / 16K out on H200). | `arXiv:2512.20848` |
| **Super** | `120B / 12B` | `25T` | First model in family pre-trained natively in **NVFP4**, plus **LatentMoE** and **MTP**; up to `2.2x` / `7.5x` throughput vs `GPT-OSS-120B` / `Qwen3.5-122B` (8K in / 64K out). | `arXiv:2604.12374` |
| **Ultra** | `550B / 55B` | `20T` | Frontier **NVFP4** + **LatentMoE** + **MTP** + **MOPD** (Multi-teacher On-Policy Distillation); up to `~6x` (`~5.9x`) higher throughput vs comparable open frontier LLMs (`GLM-5.1-754B`, `Kimi-K2.6-1T`, 8K in / 64K out). | `arXiv:2606.15007` |

### Core Architectural & Precision Components

- **Native NVFP4 Pre-Training (`nvfp4-fp4-pretraining`):** Super and Ultra move beyond Nemotron-H's per-tensor FP8 recipe to native **NVFP4** (`E2M1` 4-bit weights and activations with 16-element `E4M3` micro-blocks, 2D weight block scaling, stochastic rounding, and Random Hadamard Transforms) on Blackwell GPUs.
- **LatentMoE (`latent-moe-projected-experts`):** Projects token hidden states into a compressed latent dimension before expert All-to-All dispatch and expert FFN compute, reducing cross-GPU communication volume and weight bandwidth to improve both accuracy-per-FLOP and accuracy-per-parameter.
- **Hybrid Mamba-2 + Attention + MTP:** Retains the low-attention-ratio `mamba-2-structured-state-space` hybrid backbone (minimizing KV cache at **1M context**) paired with **`multi-token-prediction` (MTP)** heads on Super and Ultra for native speculative decoding acceleration.
- **Post-Training:** Combines SFT, multi-environment verifiable RL (RLVR) with granular reasoning-budget control, and (on Ultra) **Multi-teacher On-Policy Distillation (MOPD)**. Base, post-trained, quantized checkpoints, recipes, and redistributable datasets are open-sourced on Hugging Face.

## Key Differentiators vs Prior Era

- First open frontier family (**Super `120B/25T` and Ultra `550B/20T`**) proving native **NVFP4** pre-training end-to-end without retreating to BF16/FP8 main bodies.
- Co-designed **`LatentMoE`** with hybrid Mamba-2 layers and **MTP**, delivering `2.2x–7.5x` inference throughput speedups over peer dense/MoE attention-only baselines while preserving 1M-token context.
- Standardized **MOPD + multi-environment RLVR + reasoning budget control** across an open-weight suite sharing one unified white paper and dataset stack.

## Known Unablated / Confounded Choices

- Super (`25T`) and Ultra (`20T`) simultaneously introduce **NVFP4**, **LatentMoE**, **MTP**, updated data corpora, and (on Ultra) **MOPD**; full `20T+` BF16-vs-NVFP4 or standard-MoE-vs-LatentMoE production controls are not publicly released.
- Exact cluster node counts, interconnect telemetry, and training failure/rollback logs for the Super and Ultra runs are undisclosed.
