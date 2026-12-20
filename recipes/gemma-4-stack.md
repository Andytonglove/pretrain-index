---
id: gemma-4-stack
name: "Gemma 4 (2026) Multimodal p-RoPE, V=K, PLE, QAT & TPU Stack"
year: 2026
scale_regime: large
modalities:
  - text
  - vision
  - audio
  - multimodal
params_total: "2.3B/5B (E2B) | 4.5B/8B (E4B) | 12B | 26B-A4B MoE | 31B Dense"
params_active: "2.3B (E2B) | 4.5B (E4B) | 12B | ~3.8B (26B-A4B) | 31B"
tokens: "Undisclosed (Jan 2025 data cutoff; 262K vocab)"
summary: "Apache 2.0 natively multimodal family (text+vision+audio, built-in thinking mode) trained on 4,096–12,288 TPU v4/v6e chips combining p-RoPE (p=0.25, -37.5% global KV), global V=K reuse, cross-layer KV sharing, PLE, encoder-free 12B, mobile/vision QAT, and a cross-attending MTP drafter."
techniques:
  - sliding-window-and-hybrid-local-global-attention
  - partial-rope-fractional-rotation
  - cross-layer-kv-sharing-yoco-cla
  - per-layer-embeddings-ple
  - qk-norm
  - pre-ln-rmsnorm
  - grouped-query-attention
  - multi-token-prediction
  - late-stage-qat-paretoq-cooldown
  - slice-granularity-elastic-training
  - zero-fsdp-sharding
  - vit-and-navit-native-resolution
sources:
  - title: "Gemma 4 Technical Report"
    url: "https://arxiv.org/abs/2607.02770"
    kind: report
---

## Stack Overview

Gemma 4 succeeds `gemma-3-stack` as Google DeepMind's Apache 2.0 natively multimodal suite (text, vision, audio, plus built-in thinking mode), spanning edge-first Per-Layer Embedding (PLE) models, an experimental **unified encoder-free `12B`**, a sparse **`26B-A4B` MoE**, and a **`31B` Dense** model.

### Model Suite & TPU Cluster Sharding (`arXiv:2607.02770`, Tables 1–2)

| Variant | Architecture & Key Counts | MTP Drafter | TPU Fleet & `(D, S, R)` Sharding |
| --- | --- | --- | --- |
| **E2B** | `2.3B` eff. / `5B` total (PLE), `305M` audio + `150M` ViT, `400M+2,340M` embed, `1,870M` einsums | `76M` (`d=256`) | `4,096` **TPU v6e** `(16, 8, 32)` |
| **E4B** | `4.5B` eff. / `8B` total (PLE), `305M` audio + `150M` ViT, `670M+2,820M` embed, `3,940M` einsums | `77M` (`d=256`) | `6,144` **TPU v6e** `(16, 16, 24)` |
| **12B** | Unified **encoder-free** dense, `1,000M` embed, `10,890M` einsums (`35M` RGB patch matmul; raw 40 ms/16 kHz `640-d` audio) | `400M` | `12,288` **TPU v4** `(16, 16, 48)` |
| **26B-A4B** | MoE: `24,500M` total / `2,800M` active einsums (`~26B / 3.8B`), `550M` ViT, `740M` embed | `430M` (`d=1024`) | `6,144` **TPU v6e** `(16, 16, 24)` |
| **31B** | Dense: `29,290M` einsums, `550M` ViT, `1,410M` embed | `500M` (`d=1024`) | `10,240` **TPU v6e** `(16, 16, 40)` |

### Core Architectural, Quantization & Systems Choices

- **Attention & KV Compression:** Local:global ratio of **`4:1` (E2B)** and **`5:1` (others)** using full RoPE on local layers (`10K` base) and **`p`-RoPE (`p = 0.25`, `1M` base)** on global layers (**`-37.5%` global KV cache**). Larger models (`12B`, `26B-A4B`, `31B`) enable **global-layer `V = K` reuse**, while edge models use **cross-layer KV cache sharing (`cross-layer-kv-sharing-yoco-cla`)** at ratios **`20/35` (E2B)** and **`18/42` (E4B)**.
- **Norms, Vocab & Modalities:** Pre-norm + post-norm `RMSNorm` + `qk-norm`; `262K` SentencePiece vocab (shared with Gemini 2.5). Audio encoder slimmed **55%** (`680M` → `305M`, 12 Conformer layers, no VQ, frozen). Vision encoders (`150M` / `550M` ViT, patch 16, axial 2D-RoPE + 2D abs PE) handle variable aspect ratios (`N_max` in `{70, 140, 280, 560, 1120}`). **12B** removes both dedicated encoders entirely.
- **Cross-Attending MTP Drafter (`multi-token-prediction`):** 4-layer autoregressive drafter (3 local + 1 global) **cross-attends directly to main-model KV caches** (zero MTP prefill overhead, arbitrary draft length), paired with a **clustered top-k vocab head (`d x 262,000` → `d x 4096`)** on E2B/E4B.
- **Multi-Modal QAT (`late-stage-qat-paretoq-cooldown`):** Mobile (`int2`/`int4` per-channel weights + `int8` activations) and `Q4_0` blockwise with fp16 scalar block scales; **W8A8 QAT** on the `150M` vision encoder (`400 → 200 MB`, **`44%` lower on-device latency** vs Gemma 3n); `{2,4,8}`-bit weight / `8`-bit activation QAT on audio.
- **Infrastructure:** JAX + Pathways + GSPMD + MegaScale XLA, ZeRO-3 optimizer sharding (`zero-fsdp-sharding`), and **Slice-Granularity Elasticity (`slice-granularity-elastic-training`)** on larger models.

## Key Differentiators vs Prior Era

- Stacked four orthogonal KV-memory levers simultaneously — `4:1/5:1` local/global, **`p`-RoPE (`p=0.25`)**, **global `V=K` reuse**, and **cross-layer KV sharing** — far beyond `gemma-3-stack`'s 5:1 interleaving alone.
- Shipped the first major open **encoder-free unified multimodal `12B`** model alongside encoder-backed variants inside the same technical report.
- Introduced a **KV-cross-attending MTP drafter** with clustered `4096`-dim vocab projection for edge speculative decoding at zero prefill cost.

## Known Unablated / Confounded Choices

- Exact pre-training token counts per variant and internal teacher distillation budgets remain undisclosed in `arXiv:2607.02770`.
- Because `p`-RoPE, global `V=K` reuse, cross-layer KV sharing, encoder-free `12B`, and updated multimodal mixtures vary across model sizes, direct iso-FLOP cross-variant attribution should be interpreted cautiously.
