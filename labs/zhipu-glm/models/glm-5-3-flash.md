---
id: glm-5-3-flash
lab: zhipu-glm
kind: model
title: GLM-5.3-Flash (glm5_next) & GLM-5.1–5.3 Evolution — 34 KDA + 11 DSA + mHC
year: 2026
summary: Zhipu AI / Z.ai's 2026 GLM-5 progression culminating in GLM-5.3-Flash (320B/18B natively multimodal MoE, 30T tokens, MIT) adopting 34 KDA + 11 pooled DSA layers, mHC (hc_mult=4, Sinkhorn=20), 288+1 experts, native 1M context, and FP8.
techniques:
  - kimi-delta-attention-kda
  - deepseek-sparse-attention-dsa
  - indexcache-cross-layer-sparse-index-reuse
  - hyper-connections-mhc
  - multi-token-prediction
  - fp8-blockwise-training
  - fine-grained-and-shared-experts-moe
sources:
  - title: GLM-5.3-Flash Model Weights & Config (Hugging Face)
    url: https://huggingface.co/zai-org/GLM-5.3-Flash
    kind: docs
  - title: GLM-5.3-Flash Official Blog
    url: https://z.ai/blog/glm-5.3-flash
    kind: blog
  - title: "IndexCache: Accelerating Sparse Attention via Cross-Layer Index Reuse"
    url: https://arxiv.org/abs/2603.12201
    kind: paper
  - title: GLM-5.2 Official Blog
    url: https://z.ai/blog/glm-5.2
    kind: blog
  - title: GLM-5.3 Official Blog
    url: https://z.ai/blog/glm-5.3
    kind: blog
---

## Architecture Details (`GLM-5.3-Flash`, `zai-org/GLM-5.3-Flash`, Aug 25, 2026, MIT)
- **Scale & Pre-Training:** First **natively multimodal** GLM-5 model (`model_type: "glm5_next"`, `Glm5NextForConditionalGeneration`): **`320B` total / `18B` active parameters**, pre-trained on **`30T` multimodal tokens** with native **`1M` context (`1,048,576`)**.
- **Verified `config.json` Hybrid Layout (`34 KDA + 11 DSA` = `45` layers):**
  - **Linear Attention (`KDA`):** `34` layers using Kimi Delta Attention (`linear_attn_config.num_heads=64`, `head_dim=128`, `gate_lower_bound=-5.0`, `short_conv_kernel_size=4`).
  - **Pooled Sparse Full Attention (`DSA`):** `11` layers at `full_attn_layers: [3, 7, 11, 15, 19, 23, 27, 31, 35, 39, 43]` with `index_kpool: 4`, `index_kpool_always_select_tail: true`, `index_kpool_compress: true`, `index_topk: 2048`, `index_n_heads: 32`, `index_share_for_mtp_iteration: true`, and `mla_use_nope: true`.
- **Manifold-Constrained Hyper-Connections (`mHC`):** `mhc: true`, `hc_mult: 4`, `hc_sinkhorn_iters: 20`, `hc_eps: 1e-6`.
- **MoE, MTP & Precision:** `288` routed experts (`top-8`, `moe_intermediate_size: 2048`) + `1` shared expert, `hidden_size: 4096`, `num_nextn_predict_layers: 1`, native **`FP8` `e4m3` `[128, 128]`** weights.

## Key Pre-Training Differences vs. Prior Generation (`GLM-5` → `5.1` → `5.2` → `5.3`)
- **`GLM-5` (`744B/~40B`, `glm_moe_dsa`) → `GLM-5.1` (Apr 3, 2026, MIT):** Kept the `78+1`-layer / `256`-expert / `202,752`-ctx backbone (`head_dim: 64`), scaling sustained multi-hundred-round agentic optimization (`SWE-bench Pro 58.4`, `NL2Repo 42.7`).
- **`GLM-5.2` (Jun 16, 2026, MIT):** Expanded native context from `202,752` to **`1M` (`1,048,576`)** (`head_dim: 192`) and added cross-layer indexer reuse (**`2.9×`** fewer per-token FLOPs at `1M` ctx, **+20%** MTP acceptance length). *Citation note:* the HF README labels the link `IndexShare`, while the verified arXiv title of **`arXiv:2603.12201`** is **"IndexCache: Accelerating Sparse Attention via Cross-Layer Index Reuse"**.
- **`GLM-5.3` (Aug 25, 2026, custom `glm-5.3` license):** Same base model as `GLM-5.2` with scaled post-training (`FP8` `e4m3` `[128, 128]`; `Terminal Bench 3.0: 28.3` vs. `4.6`, `DeepSWE v1.1: 66.9` vs. `46.2`, emergent `CyberGym` capability).
- **`GLM-5.3-Flash` (`glm5_next`):** Replaces pure `DSA` full-attention stacks with a **~3:1 `KDA` + pooled `DSA` hybrid**, adds **`mHC`** residual mixing, shifts to `288+1` experts at `320B/18B`, and trains natively multimodal from `30T` tokens — directly converging on the shared H2 2026 China frontier primitive stack.

## Disclosure Boundaries
- **Verified (`T2`/`T3`):** Exact `zai-org/GLM-5.3-Flash` `config.json` (`glm5_next`, `34 KDA + 11 DSA`, `mHC hc_mult=4`, pooled DSA, `288+1` experts, `1M` ctx, `FP8`), `320B/18B` & `30T` multimodal token disclosures, `GLM-5.1`/`5.2`/`5.3` release lineage, and **`IndexCache`** (`arXiv:2603.12201`) exact title.
- **Undisclosed:** Training accelerator fleet/SKU counts, total GPU-hours, MFU, and hardware fault rates for `GLM-5.1`–`GLM-5.3-Flash`.
