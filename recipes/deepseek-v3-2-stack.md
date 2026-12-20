---
id: deepseek-v3-2-stack
name: "DeepSeek-V3.2 (2025) Sparse Attention (DSA) Continued Pre-Training Stack"
year: 2025
scale_regime: frontier
modalities:
  - text
params_total: "671B"
params_active: "37B"
tokens: "14.8T base + ~946B DSA continued pre-training (2.1B warmup + 943.7B sparse)"
summary: "Evolves DeepSeek-V3 via two-stage continued pre-training to retrofit DeepSeek Sparse Attention (DSA) onto MLA: a lightweight ReLU FP8 lightning indexer selects top-k=2048 KV entries, paired with scalable RL (>10% pretrain compute)."
techniques:
  - deepseek-sparse-attention-dsa
  - multi-head-latent-attention
  - aux-loss-free-moe-balancing
  - fp8-blockwise-training
  - multi-token-prediction
  - pre-ln-rmsnorm
  - rope-and-context-extension
  - continual-pretraining-replay-and-scheduling
  - adamw-decoupled
  - adam-beta2-095-eps-tuning
sources:
  - title: "DeepSeek-V3.2: Pushing the Frontier of Open Large Language Models"
    url: "https://arxiv.org/abs/2512.02556"
    kind: report
---

## Stack Overview

DeepSeek-V3.2 bridges dense-KV `deepseek-v3-stack` (MLA) to learned, fine-grained sparse attention (`deepseek-sparse-attention-dsa`) at 671B scale through continued pre-training starting from DeepSeek-V3.1-Terminus (128K context), paired with expanded post-training RL compute and agentic task synthesis.

- **Backbone:** Retains DeepSeek-V3's 671B total / 37B active MoE (`256` routed + `1` shared expert, `aux-loss-free-moe-balancing`), `multi-head-latent-attention` (instantiated in MQA mode for the sparse indexer/KV layout), `multi-token-prediction`, and `fp8-blockwise-training`.
- **DeepSeek Sparse Attention (DSA):** Adds a lightweight **lightning indexer** using ReLU-activated scoring heads (run efficiently in FP8) to compute per-query relevance scores over historical compressed KV entries, restricting full MLA attention computation to the top-`k=2048` selected tokens (reducing core long-context complexity from `O(L^2)` to `O(Lk)`).
- **Two-Stage Continued Pre-Training:**
  1. **Dense Warm-up (~2.1B tokens):** Backbone weights stay frozen; only the lightning indexer trains via KL-divergence alignment against the dense teacher attention distribution.
  2. **Sparse Training (~943.7B tokens):** Jointly unfreezes backbone and indexer under sparse top-`k` masking across the 128K long-context distribution so model representations adapt smoothly from dense to sparse retrieval.
- **Post-Training Compute Shift:** Scales verifiable/agentic RL budgets to **>10% of pre-training compute** alongside large-scale synthetic agentic environment/task generation.

## Key Differentiators vs Prior Era

- Proved that learned dynamic sparse attention can be **retrofitted** onto an existing 671B dense-MLA checkpoint via <1T tokens of continued pre-training instead of restarting from scratch.
- Chose a ReLU-based FP8 lightning indexer for hardware throughput over softmax scoring, delivering substantial long-context training and serving speedups at 128K tokens while matching dense V3.1-Terminus quality.
- Established DSA as a direct industry blueprint rapidly adopted by subsequent 2026 frontier MoEs (e.g., GLM-5).

## Known Unablated / Confounded Choices

- Because DeepSeek-V3.2's headline gains combine DSA continued pre-training, upgraded data curation, and >10%-compute RL + synthetic agentic tasks, downstream benchmark deltas vs V3/V3.1 are confounded across pre-training and post-training budgets.
- The two-stage retrofit did not run a full 14.8T-token from-scratch control comparing DSA-from-step-0 versus DSA-via-CPT.
