---
id: muse-glimmer
lab: meta-fair
kind: model
title: Muse-Glimmer-30B & 1.5-30B — Open-Weight Dense Multimodal iRoPE Family
year: 2026
summary: Meta Superintelligence Labs' Apache 2.0 30B dense multimodal models distilled from Muse Spark, featuring 52-layer strict 3:1 RoPE:NoPE iRoPE, 16:1 GQA, 20.0 final logit soft-capping, a 50-layer 3:1 window:full vision encoder, and 128K-to-1M context expansion in v1.5.
techniques:
  - nope-and-hybrid-irope
  - grouped-query-attention
  - logit-softcapping
  - sliding-window-and-hybrid-local-global-attention
  - rope-and-context-extension
  - pretraining-logit-distillation
sources:
  - title: meta-models/Muse-Glimmer-30B (Hugging Face, Apache 2.0)
    url: https://huggingface.co/meta-models/Muse-Glimmer-30B
    kind: repository
  - title: meta-models/Muse-Glimmer-1.5-30B (Hugging Face, Apache 2.0)
    url: https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B
    kind: repository
  - title: Muse-Glimmer-1.5-30B config.json
    url: https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/raw/main/config.json
    kind: repository
  - title: Introducing Muse Spark from Meta Superintelligence Labs
    url: https://about.fb.com/news/2026/04/introducing-muse-spark-meta-superintelligence-labs/
    kind: blog
---

## Architecture / Hardware Details

`Muse-Glimmer-30B` (Aug 2026) and `Muse-Glimmer-1.5-30B` (Dec 2026) are Apache 2.0 dense multimodal checkpoints (`MuseGlimmerForConditionalGeneration`) distilled from Meta Superintelligence Labs' closed **Muse Spark** frontier model for local agentic workflows, shipped alongside official `NVFP4`, `INT4`, `GGUF`, and `ExecuTorch` exports.

| Parameter (`config.json`) | `Muse-Glimmer-30B` (Aug 2026) | `Muse-Glimmer-1.5-30B` (Dec 2026) |
| :--- | :--- | :--- |
| **Text layers (`num_hidden_layers`)** | `52` | `52` |
| **Hidden / FFN (`h` / `intermediate_size`)** | `6656` / `19968` | `6656` / `19968` |
| **Attention heads (`Q` / `KV`, `head_dim`)** | `32` / `2` (16:1 GQA), `head_dim = 128` | `32` / `2` (16:1 GQA), `head_dim = 128` |
| **Max context (`max_position_embeddings`)** | `131,072` (128K) | `1,048,576` (1M) |
| **Vocabulary (`vocab_size`)** | `202,048` (`tie_word_embeddings = False`) | `202,048` (`tie_word_embeddings = False`) |
| **Final logit soft-cap (`final_logit_softcapping`)** | `20.0` | `20.0` |
| **Norm epsilon (`rms_norm_eps`)** | `1e-5` | `1e-5` |
| **`iRoPE` (`layer_rope_theta`)** | 39 RoPE (`500000.0`) + 13 NoPE (`0`), strict 3:1 | 39 RoPE (`500000.0`) + 13 NoPE (`0`), strict 3:1 |
| **Vision encoder (`vision_config`)** | `50` layers, `h=1536`, `ffn=8960`, `16` heads, `gelu` | `50` layers, `h=1536`, `ffn=8960`, `16` heads, `gelu` |
| **Vision attention pattern (`layer_types`)** | 37 `window_attention` : 13 `full_attention` (strict 3:1) | 37 `window_attention` : 13 `full_attention` (strict 3:1) |
| **Projector (`projector_hidden_size`)** | `6144` (vision merged: `1536×4`) → `4096` → `6656` (text `h`) | `6144` (vision merged: `1536×4`) → `4096` → `6656` (text `h`) |

## Key Pre-Training Differences vs. Prior Generation

- **Strict 3:1 iRoPE Interleaving + Aggressive 16:1 GQA:** Every fourth decoder layer drops rotary embeddings entirely (`[500000.0, 500000.0, 500000.0, 0, ...]`), carrying forward Llama 4's iRoPE pattern into a compact 30B dense student with only **2 KV heads** for 32 query heads to fit long-context KV caches on local memory budgets.
- **Final Logit Soft-Capping (`20.0`):** Bounds output logits via soft-capping at `20.0`, paired with untied `202,048`-token embeddings.
- **128K → 1M Context & Video Support in v1.5:** `Muse-Glimmer-1.5-30B` expands `max_position_embeddings` by `8×` (from `131,072` to `1,048,576`) while keeping the 52-layer text backbone unchanged, and adds `use_ij_pos_encoding` and `video_compression_ratio` flags inside `vision_config`.
- **Perception-Heavy 50-Layer Vision Tower:** Nearly matches the text tower in depth (`50` vs `52` layers), using strict 3:1 `window_attention` (37 layers) to `full_attention` (13 layers) interleaving for high-resolution perception without quadratic blowup.

## Disclosure Boundaries

- **Verified (`T3`):** Exact architectural hyperparameters above come directly from public Apache 2.0 Hugging Face `config.json` files and model cards for `meta-models/Muse-Glimmer-30B` and `meta-models/Muse-Glimmer-1.5-30B` (HTTP 200 verified). Distillation lineage from **Muse Spark** is disclosed on the model card.
- **Undisclosed / gated:** Teacher architecture, token budgets, distillation loss weights, training cluster size, and exact optimizer recipes for `Muse Spark` and `Muse-Glimmer` are undisclosed. The larger `meta-models/Muse-Spark-Open-816B-A42B` repository is gated (HTTP 401 without HF token) and is intentionally excluded from raw `config.json` citations here.
