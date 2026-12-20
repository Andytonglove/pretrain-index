---
id: glm-4-5-stack
name: "GLM-4.5 (2025) Agentic MoE + Muon Stack"
year: 2025
scale_regime: frontier
modalities:
  - text
params_total: "355B (Air: 106B)"
params_active: "32B (Air: 12B)"
tokens: "23T"
summary: "355B total / 32B active sparse MoE pre-trained on 23T tokens for unified Agentic, Reasoning, and Coding (ARC) tasks using Muon on hidden matrices, partial RoPE, QK-Norm, GQA, shared experts, and MTP."
techniques:
  - muon-optimizer
  - muon-rms-matching-and-split-qkv
  - adamw-decoupled
  - grouped-query-attention
  - partial-rope-fractional-rotation
  - qk-norm
  - fine-grained-and-shared-experts-moe
  - aux-loss-free-moe-balancing
  - multi-token-prediction
  - reasoning-cot-midtraining-corpora
  - cosine-lr-schedule
sources:
  - title: "GLM-4.5: Agentic, Reasoning, and Coding (ARC) Foundation Models"
    url: "https://arxiv.org/abs/2508.06471"
    kind: report
---

## Stack Overview

GLM-4.5 unifies agentic tool use, extended reasoning, and coding inside a single deeper-and-narrower MoE foundation model suite (`GLM-4.5` at 355B/32B active and `GLM-4.5-Air` at 106B/12B active) trained over 23T tokens.

- **Architecture:** Deeper, narrower hidden dimension than wide MoEs (scaling depth to sharpen reasoning capacity), `grouped-query-attention` with `qk-norm`, `partial-rope-fractional-rotation`, `fine-grained-and-shared-experts-moe` with `aux-loss-free-moe-balancing` bias updates (plus lightweight sequence-wise balance term), SwiGLU experts, and `multi-token-prediction` (MTP) heads.
- **Data & Curriculum:** Multi-stage **23T-token** pre-training — 15T general multilingual/web tokens, followed by 7T code/math/reasoning-heavy mid-training, then ~1T Stage 3 allocation covering staged synthetic reasoning/agentic trajectories (`reasoning-cot-midtraining-corpora`) and long-context extension to 128K.
- **Optimization:** `muon-optimizer` applied to 2D hidden-layer matrix weights (excluding embeddings, biases, and RMSNorm parameters) paired with `adamw-decoupled` on non-matrix params and a cosine LR schedule; hybrid thinking/non-thinking post-training with unified RL across coding, reasoning, and agentic environments.

## Key Differentiators vs Prior Era

- Demonstrated one of the largest early frontier deployments of `muon-optimizer` on a 355B/23T MoE pre-training run, validating matrix-orthogonalized updates outside small speedrun settings (`modded-nanogpt-speedrun`).
- Deliberately traded model width for **depth** at fixed active parameter budget (32B) after internal scaling ablations showed deeper MoE backbones generalized better on multi-step reasoning benchmarks.
- Integrated MTP, partial RoPE, and QK-Norm together to preserve training stability under Muon's aggressive step geometry and support speculative decoding at serve time.

## Known Unablated / Confounded Choices

- Muon vs AdamW was ablated at proxy scale rather than across the full 23T-token 355B run; interactions between Muon step scaling, MoE router dynamics, and 23T overtraining remain partially confounded with data curriculum changes.
- DeepSeek-V3.2's sparse attention (`deepseek-sparse-attention-dsa`) was not yet in GLM-4.5 and was later adopted in GLM-5 (`arxiv:2602.15763`).
