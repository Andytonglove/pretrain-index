---
id: gemma-4
lab: google-deepmind
kind: model
title: Gemma 4 — Encoder-Free 12B, p-RoPE, Global KV Reuse, and Cross-Attending MTP Drafters
year: 2026
summary: Open-weight (Apache 2.0) natively multimodal family (E2B, E4B, 12B encoder-free, 26B-A4B MoE, 31B dense) trained on 4k–12k TPU v4/v6e chips, introducing p-RoPE (p=0.25, -37.5% global KV cache), global values=keys reuse, KV sharing (20/35, 18/42), cross-attending MTP drafters with d×4096 clustered heads, and mobile/W8A8 QAT.
techniques:
  - qk-norm
  - sandwich-ln-and-peri-ln
  - sliding-window-and-hybrid-local-global-attention
  - partial-rope-fractional-rotation
  - cross-layer-kv-sharing-yoco-cla
  - per-layer-embeddings-ple
  - multi-token-prediction
  - late-stage-qat-paretoq-cooldown
  - slice-granularity-elastic-training
sources:
  - title: Gemma 4 Technical Report
    url: https://arxiv.org/abs/2607.02770
    kind: paper
  - title: Gemma 4 Launch Announcement (Apr 2026)
    url: https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/
    kind: blog
  - title: Introducing Gemma 4 12B (Unified Encoder-Free, Jun 2026)
    url: https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemma-4-12b/
    kind: blog
---

## Model Family & Parameter Breakdown (Table 1)

All Gemma 4 variants share a **262k SentencePiece vocabulary** (same as Gemini 2.5, with split digits, preserved whitespace, and byte-level encodings), a **January 2025** pre-training data cutoff, pre-norm + post-norm **RMSNorm**, and **QK-Norm**. `E2B` and `E4B` use **Per-Layer Embeddings (PLE)** so effective compute parameters are `2.3B` / `4.5B` inside `5B` / `8B` total parameter budgets.

| Model | Type | Audio Encoder | Vision Encoder | Embedder (+ PLE) | Einsums (Total / Active) | MTP Drafter |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **E2B** | Dense + PLE | 305M | 150M | 400M + 2,340M | 1,870M (`2.3B` eff. / `5B` total) | 76M |
| **E4B** | Dense + PLE | 305M | 150M | 670M + 2,820M | 3,940M (`4.5B` eff. / `8B` total) | 77M |
| **12B** | Dense (encoder-free) | None | None | 1,000M | 10,890M | 400M |
| **26B-A4B** | MoE | None | 550M | 740M | 24,500M / 2,800M active (`~26B` / `3.8B` active) | 430M |
| **31B** | Dense | None | 550M | 1,410M | 29,290M | 500M |

## Pre-Training Hardware & Logical Sharding (Table 2)

Training used **JAX + Pathways + GSPMD + MegaScale XLA** with **ZeRO-3** optimizer-state sharding, multi-pod data-replica reduction over DCN via Pathways, and **Slice-Granularity Elasticity** on larger models (reducing localized fault interruptions from many minutes to a few seconds).

| Model | TPU Gen | Chips | Data Shards | Seq Shards | Replica Shards |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **E2B** | TPU v6e | 4,096 | 16 | 8 | 32 |
| **E4B** | TPU v6e | 6,144 | 16 | 16 | 24 |
| **12B** | TPU v4 | 12,288 | 16 | 16 | 48 |
| **26B-A4B** | TPU v6e | 6,144 | 16 | 16 | 24 |
| **31B** | TPU v6e | 10,240 | 16 | 16 | 40 |

## Key Pre-Training & Architectural Differences vs. Gemma 3 / 3n

- **Partial RoPE (`p`-RoPE, `p=0.25`) on Global Layers:** Keeps local:global interleaving at **4:1** (E2B) and **5:1** (all others) with RoPE bases `10k` (local) and `1M` (global), applying `p`-RoPE (`p=0.25`) on global layers and full RoPE on local layers — **reducing the global KV cache by 37.5%**.
- **Global-Layer KV Reuse (`values = keys`):** On **12B, 26B-A4B, and 31B** (all models except E2B/E4B), global attention layers reuse keys directly as values (`values = keys`) to cut KV memory bandwidth and footprint further.
- **Cross-Layer KV Cache Sharing (E2B/E4B):** Shares KV caches across layers at ratios of **`20/35`** (E2B) and **`18/42`** (E4B).
- **Encoder-Free Unified 12B Architecture:** Trained from scratch without dedicated vision or audio towers:
  - *Vision:* Takes `48×48×3` RGB patches through a single `35M`-parameter matrix multiplication plus 2D coordinate-based positional embeddings and LayerNorm (replacing the `550M` ViT).
  - *Audio:* Discards the `305M` Conformer encoder entirely; segments raw 16 kHz audio into `40 ms` chunks (`640`-dimensional vectors) and projects them directly into the LLM embedding space (no extra positional encoding).
- **Slimmed Frozen Encoders (E2B, E4B, 26B-A4B, 31B):**
  - *Vision ViT:* `150M` (E2B/E4B) or `550M` (26B-A4B/31B), patch size 16, axial 2D-RoPE (non-causal) + 2D absolute PE, variable aspect ratios, capped at `N_max ∈ {70, 140, 280, 560, 1120}` tokens (replacing Gemma 3's Pan & Scan fixed cropping).
  - *Audio Conformer (E2B/E4B only):* USM-based (2 downsampling convs + 12 Conformer layers), no vector quantization, continuous representations fed to LLM; slimmed **55%** from Gemma 3n (`680M → 305M`). Frozen during pre-training.
- **Autoregressive MTP Drafter with KV Cross-Attention & Clustered Head:** Each model trains a 4-layer Transformer drafter (`3` local + `1` global attention layers; `d=256` for E2B/E4B, `d=1024` for 26B-A4B/31B) that **cross-attends to the main model's KVs**, eliminating MTP prefill and supporting arbitrary draft lengths. For E2B/E4B, the final vocab projection is replaced by a top-k operation over token clusters (`d × 262,000 → d × 4,096`) while preserving acceptance rate.
- **Quantization-Aware Training (QAT) & Memory Footprint (Table 3):**
  - *Mobile quantization (E2B/E4B):* Per-channel mixed `int2/int4` weights + `int8` activations (`E2B`: `4.6 → 0.8 GB` + `0.05 GB` KV; `E4B`: `9.0 → 2.3 GB` + `0.14 GB` KV at 32k context).
  - *`Q4_0` blockwise (12B / 26B-A4B / 31B):* `12B`: `24.0 → 7.65 GB` (+`0.28 GB` KV); `26B-A4B`: `52.0/7.6 → 16.2/2.8 GB` (+`0.28 GB` KV); `31B`: `64.0 → 19.2 GB` (+`1.10 GB` KV). Introduces a per-block fp16 scalar scale to bound activation ranges inside fp16.
  - *Encoder QAT (E2B/E4B):* **W8A8** QAT on the `150M` vision encoder cuts forward-pass memory `2×` (`400 → 200 MB`) and on-device latency **44%** vs. Gemma 3n. Audio encoder uses 8-bit activations + `{2, 4, 8}`-bit layer-cluster weights, cutting on-disk size **78%** vs. Gemma 3n (`390 MB → 87 MB`).

## Key Verified Evaluation Highlights (Tables 4–6)

- **Arena Text (Jun 19, 2026 snapshot, Table 4):** `Gemma 4 31B` dense reached **1451 Elo** (vs. `Gemma 3 27B` **1366 Elo**); `Gemma 4 26B-A4B` MoE reached **1438 Elo**.
- **Text / Reasoning / Code (thinking mode, Table 5 vs. Gemma 3 27B non-thinking):**
  - `MMLU Pro`: `85.2` (31B), `82.6` (26B-A4B), `77.2` (12B) vs. `67.6` (Gemma 3 27B).
  - `AIME 2026` (no tools): `89.2` (31B), `88.3` (26B-A4B), `77.5` (12B) vs. `20.8`.
  - `LiveCodeBench v6`: `80.0` (31B), `77.1` (26B-A4B), `72.0` (12B) vs. `29.1`.
  - `MRCR v2` (8-needle, 128k): `66.4` (31B), `44.1` (26B-A4B), `43.4` (12B) vs. `13.5`.

## Disclosure Boundaries

- **Primary verified (`T1`/`T3`, `arXiv:2607.02770v2`):** Exact parameter counts (Table 1), TPU generation/chip counts and logical `(Data, Seq, Replica)` sharding (Table 2), weight/KV memory table (Table 3), `p`-RoPE (`p=0.25`), global `values = keys` reuse, KV sharing (`20/35`, `18/42`), encoder-free 12B projection specs, slimmed Conformer/ViT specs, QAT schemes & encoder memory cuts, cross-attending MTP drafter + `d×4096` clustered head, ZeRO-3 + Slice-Granularity Elasticity, and Arena/benchmark scores (Tables 4–6).
- **Genuinely undisclosed:** Total pre-training token counts per model, exact data-mixture ratios and filtering pipeline, MoE router/expert count details beyond total/active einsums, learning rate/batch schedules, MFU/goodput percentages, exact hardware fault counts, and TPU v6e/v4 pod-boundary topology for multi-pod jobs.
