---
id: nemotron-3-5
lab: nvidia
kind: model
title: Nemotron 3.5 — Super VL, Lightning, Bolt, Star Elastic & Diffusion-Base Decision
year: 2026
summary: NVIDIA's late-2026 OpenMDW-1.1 family adding multimodal Super VL (120B-A12B, 4,856 tok/s/GPU GB200, 99.62% NVFP4 recovery), Lightning (30B-A3B), Star Elastic + 2-bit QAD Bolt models, diffusion-base Decision-8B, Embed/Rerank, and a 4B reasoning safety moderator.
techniques:
  - nvfp4-fp4-pretraining
  - latent-moe-projected-experts
  - hybrid-ssm-transformer-interleaving
  - mamba-2-structured-state-space
  - multi-token-prediction
  - nested-elastic-supernet-pretraining
  - late-stage-qat-paretoq-cooldown
sources:
  - title: "Star Elastic: Many-in-One Reasoning LLMs with Efficient Budget Control"
    url: https://arxiv.org/abs/2605.07182
    kind: paper
  - title: "Nemotron 3.5 Content Safety Moderator: A Compact Multimodal, Multilingual, and Reasoning Enabled Content Safety Moderator"
    url: https://arxiv.org/abs/2608.27548
    kind: paper
  - title: "Nemotron 3.5 Bolt 74B-A9B 24GB: A Hybrid Vision-Language Model for Local AI"
    url: https://arxiv.org/abs/2610.33039
    kind: paper
  - title: "Nemotron 3.5 Super and Lightning: Open, Efficient Mixture-of-Experts Hybrid Mamba-Transformer Models for Agentic AI"
    url: https://arxiv.org/abs/2610.38095
    kind: paper
  - title: "Nemotron 3.5 Bolt E4B 4GB: An Open and Efficient Small Language Model for Fast Conversational Agents"
    url: https://arxiv.org/abs/2611.20771
    kind: paper
  - title: "Nemotron 3.5 Embed and Rerank: Open State-of-the-Art Models for Multimodal and Multilingual Retrieval"
    url: https://arxiv.org/abs/2612.02850
    kind: paper
  - title: nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16
    url: https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16
    kind: repository
  - title: nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16
    url: https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16
    kind: repository
  - title: nvidia/Nemotron-Labs-Diffusion-8B
    url: https://huggingface.co/nvidia/Nemotron-Labs-Diffusion-8B
    kind: repository
---

## Architecture / Hardware Details

The **Nemotron 3.5** generation (Aug–Dec 2026) expands NVIDIA's hybrid Mamba-Transformer + LatentMoE stack across multimodal agentic models, elastic edge compression, retrieval, safety moderation, and diffusion-base decision routing.

| Model | Backbone / Architecture (`config.json` / Paper) | Key Verified Metrics & Recipe |
| :--- | :--- | :--- |
| **Nemotron 3.5 Super VL** (`arXiv:2610.38095`) | `120B` total / `12B` active (`NemotronH_Omni_Reasoning_V3`, OpenMDW-1.1); `h=4096`, `32Q/2KV`, `512` routed experts (`22` active), `moe_latent_size=1024`, `1M` ctx, `vocab=131,072` | Indic CPT (`+9.82 pp`), agentic SWE mid-training (`51.78%` SWE-bench Pro), MOPD + RLVR + RLHF, **NVFP4 `99.62%` median recovery** vs BF16, **`4,856` output tok/s/GPU on GB200** (≥50 tok/s/user) |
| **Nemotron 3.5 Lightning** (`arXiv:2610.38095`) | `30B` total / `3B` active text hybrid MoE | Companion fast text model; HF ships `-SoloSpec` checkpoint (Dec 2026) |
| **Nemotron 3.5 Bolt 74B-A9B 24GB** (`arXiv:2610.33039`) | Compressed from Super VL via **Star Elastic** + **2-bit QAD** | Adds **LiLiCorr** speculative drafter; **`84 TPS` on RTX Spark** |
| **Nemotron 3.5 Bolt E4B 4GB** (`arXiv:2611.20771`) | Post-trained from **`Gemma-4-E4B-it`** + **DFlash** drafter | **`2.74×` per-user decode speed** at `c=1`; `1.21×` throughput vs `Gemma-4-E4B-it` with MTP at `bs=1` |
| **Nemotron 3.5 Decision 8B** (OpenMDW-1.1) | Fine-tuned **from `Nemotron-Labs-Diffusion-8B`** (`34L`, `h=4096`, `32Q/8KV`, `262K` ctx, `vocab=131,072`, `NemotronForDecision`) | Single-pass bounded routing, classification, and tool selection (BF16 + NVFP4) |
| **Nemotron 3.5 Embed & Rerank** (`arXiv:2612.02850`) | `8B` and `1B` open-weight multilingual text + visual doc retrieval | SOTA on RTEB, ViDoRe v3 single-vector, ViDoRe v3.1 (as of Nov 30, 2026) |
| **Nemotron 3.5 Content Safety Moderator** (`arXiv:2608.27548`) | Compact `4B` VLM safety guard (`12` languages) | Optional concise custom-policy reasoning traces + open multimodal safety dataset |

## Key Pre-Training Differences vs. Prior Generation

- **Multimodal Agentic Mid-Training Over Scale Alone:** `Super VL 120B-A12B` achieves **`51.78%` SWE-bench Pro**, outperforming `Nemotron 3 Ultra 550B-A55B` using **`~4.6×` fewer active parameters** via targeted Indic CPT, agentic SWE mid-training, and MOPD + RLVR + RLHF.
- **MTP Boosting & Verified NVFP4 Recovery:** Introduces **MTP boosting** (`+21.8%` speculative-decoding acceptance length) while holding **`99.62%` median recovery** under NVFP4 vs BF16.
- **Star Elastic (`arXiv:2605.07182`) → Single-Run Nested Compression:** Trains **N nested submodels** inside a single parent reasoning run (N-fold savings), powering `Bolt 74B-A9B 24GB` together with 2-bit Quantization-Aware Distillation (QAD).
- **Diffusion Pre-Training for Fast Classification:** Rather than adapting an autoregressive LLM, `Nemotron-3.5-Decision-8B` starts from NVIDIA's **`Nemotron-Labs-Diffusion-8B`** base to perform single-pass structured routing/decision tasks.

## Disclosure Boundaries

- **Verified (`T2`–`T3`):** Five arXiv technical reports (`2608.27548`, `2610.33039`, `2610.38095`, `2611.20771`, `2612.02850`), `Star Elastic` (`2605.07182`), and live Hugging Face `config.json` specs for `Super VL`, `Decision-8B`, and `Nemotron-Labs-Diffusion-8B`.
- **Undisclosed:** Exact training cluster node counts, total pre-training token budgets for every individual 3.5 checkpoint, and failure/MTBF logs. **Nemotron 4** is announced as a 2027 successor (no paper/weights yet).
