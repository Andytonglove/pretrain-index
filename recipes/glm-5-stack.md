---
id: glm-5-stack
name: "GLM-5 (2026) 744B MoE + DSA + Async Agent RL Stack"
year: 2026
scale_regime: frontier
modalities:
  - text
params_total: "744B (GLM-5.3-Flash: 320B)"
params_active: "40B (GLM-5.3-Flash: 18B)"
tokens: "28.5T (GLM-5.3-Flash: 30T multimodal)"
summary: "744B total / 40B active open frontier MoE (28.5T tokens, 200K context) scaling GLM-4.5 by >2x and becoming the first major non-DeepSeek frontier model to adopt DeepSeek Sparse Attention (DSA) over MLA, paired with Muon Split, MTP, and asynchronous agent RL (slime), later evolving to multimodal hybrid-attention GLM-5.3-Flash with mHC."
techniques:
  - deepseek-sparse-attention-dsa
  - indexcache-cross-layer-sparse-index-reuse
  - multi-head-latent-attention
  - muon-optimizer
  - muon-rms-matching-and-split-qkv
  - adamw-decoupled
  - fine-grained-and-shared-experts-moe
  - aux-loss-free-moe-balancing
  - multi-token-prediction
  - hyper-connections-mhc
  - partial-rope-fractional-rotation
  - pre-ln-rmsnorm
sources:
  - title: "GLM-5: from Vibe Coding to Agentic Engineering"
    url: "https://arxiv.org/abs/2602.15763"
    kind: report
  - title: "IndexCache: Accelerating Sparse Attention via Cross-Layer Index Reuse"
    url: "https://arxiv.org/abs/2603.12201"
    kind: paper
  - title: "GLM-5 Model Weights & Config (Hugging Face)"
    url: "https://huggingface.co/zai-org/GLM-5"
    kind: docs
  - title: "GLM-5.3-Flash Model Card (Hugging Face)"
    url: "https://huggingface.co/zai-org/GLM-5.3-Flash"
    kind: docs
---

## Stack Overview

GLM-5 evolves `glm-4-5-stack` (`355B / 32B`, `23T` tokens) into a **`744B` total / `40B` active** frontier sparse MoE (`28.5T` tokens) designed for long-horizon agentic software engineering, becoming the first major non-DeepSeek model family to ship **DeepSeek Sparse Attention (`deepseek-sparse-attention-dsa`)** over **MLA**.

- **Verified Architecture (`zai-org/GLM-5` `config.json`, `GlmMoeDsaForCausalLM`):**
  - **Layers & Width:** `78` main Transformer layers + `1` MTP layer (`num_hidden_layers: 78`, `num_nextn_predict_layers: 1` = `79` total in `zai-org/GLM-5/config.json`; `arXiv:2602.15763` prose reports `80` layers), `first_k_dense_replace: 3` dense layers before MoE layers, `hidden_size = 6144`, dense `intermediate_size = 12288`, `vocab_size = 154880`, `max_position_embeddings = 202752` (~200K context).
  - **MLA + DSA Attention:** `64` attention heads (`q_lora_rank = 2048`, `kv_lora_rank = 512`, `qk_nope_head_dim = 192`, `qk_rope_head_dim = 64`, `v_head_dim = 256`) paired with a lightning indexer (`index_n_heads = 32`, `index_head_dim = 128`, `index_topk = 2048`).
  - **Sparse MoE & MTP:** `256` routed experts + `1` shared expert (`num_experts_per_tok = 8`, `moe_intermediate_size = 2048`, `scoring_func = sigmoid`, `routed_scaling_factor = 2.5`) plus `1` MTP layer (`num_nextn_predict_layers = 1`).
- **Optimization & Post-Training:** Extends `glm-4-5-stack`'s **`muon-optimizer` / `muon-rms-matching-and-split-qkv`** (`Muon Split`) setup alongside `adamw-decoupled`. Introduces **asynchronous RL infrastructure (`slime`)** decoupling rollout generation from training updates, paired with novel asynchronous agent RL algorithms for long-horizon software engineering tasks.

### GLM-5.2 (`IndexCache`, Jun 2026) & GLM-5.3-Flash (`glm5_next`, Aug 2026)

- **GLM-5.2 (`zai-org/GLM-5.2`, Jun 16, 2026, MIT):** Expands native context from `202,752` to **`1M` (`1,048,576`)** (`head_dim: 192`) and adopts cross-layer sparse index reuse (**`indexcache-cross-layer-sparse-index-reuse`**, `arXiv:2603.12201` — labeled `IndexShare` in the HF README link), achieving **`2.9×` fewer per-token FLOPs at `1M` context** and **`+20%` MTP acceptance length**. `GLM-5.3` (Aug 25, 2026) keeps the same `GLM-5.2` base with scaled post-training.
- **GLM-5.3-Flash (`huggingface.co/zai-org/GLM-5.3-Flash`, Aug 25, 2026, MIT):** Natively multimodal successor (`Glm5NextForConditionalGeneration`, `model_type: glm5_next`) built from a newly trained base model (**`320B` total / `18B` active**, **`30T`-token multimodal corpus**, native `1M` context, native `FP8` `e4m3` `[128, 128]`). Verified `config.json` uses **`45` layers in a ~3:1 hybrid (`34 KDA + 11` pooled `DSA`)**, **`288` routed (`top-8`) + `1` shared expert**, and **Manifold-Constrained Hyper-Connections (`hyper-connections-mhc`: `hc_mult = 4`, `hc_sinkhorn_iters = 20`)**.

## Key Differentiators vs Prior Era

- Proved **DSA (`deepseek-sparse-attention-dsa`)** generalizes cleanly outside DeepSeek's own codebase at `744B / 28.5T` scale with `200K` context (`index_topk = 2048`).
- More than doubled total MoE capacity (`355B` → `744B`) while increasing active parameters modestly (`32B` → `40B`) and extending pre-training tokens from `23T` → `28.5T`.
- Decoupled rollout engines from trainer updates via the asynchronous **`slime`** RL framework to sustain complex, long-horizon coding/agentic post-training.

## Known Unablated / Confounded Choices

- GLM-5 simultaneously doubled total parameter count (`355B` → `744B`), expanded pre-training (`23T` → `28.5T`), switched from GQA (`glm-4-5-stack`) to MLA+DSA, and redesigned asynchronous RL (`slime`); isolating the exact pre-training delta from DSA alone versus scale/data is not published.
- Exact cluster GPU fleet, parallelism configuration, and per-stage token mix breakdowns are not detailed in the `arXiv:2602.15763` abstract/summary.
