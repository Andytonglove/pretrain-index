---
id: olmo-3
lab: allenai-olmo
kind: model
title: OLMo 3 — 3:1 Sliding-Window/YaRN Hybrid & 5.9T Dolma 3 Open Pipeline on Augusta
year: 2025
summary: AllenAI's fully open 7B and 32B pre-training pipeline on 1,024 dedicated H100s (AI2's Google Cloud Augusta totals 1,280 H100s, GPUDirect-TCPXO) combining 3/4 Sliding Window Attention + 1/4 YaRN full attention, Dolma 3 (5.9T) + Dolmino (100B) + Longmino (50B for 7B / 100B for 32B) to 65,536 context.
techniques:
  - sliding-window-and-hybrid-local-global-attention
  - rope-and-context-extension
  - qk-norm
  - z-loss
  - mid-training-annealing-cooldown
  - checkpoint-averaging-wsm
sources:
  - title: "OLMo 3"
    url: https://arxiv.org/abs/2512.13961
    kind: paper
---

## Hardware & Throughput Telemetry (Augusta Cluster)
- **Cluster:** Trained on **1,024 dedicated NVIDIA H100 80GB GPUs** (initial `5T` tokens on `512` H100s; `arXiv:2512.13961` does not name Augusta directly, though AI2's Google Cloud **Augusta** cluster totals **160 × 8 = 1,280 H100s** with **GPUDirect-TCPXO** Ethernet networking) using open-source `OLMo-core` (`FSDP2 + torch.compile`).
- **Verified MFU:** Achieved **~7,700 tok/s/GPU (~43% MFU)** for OLMo 3 7B and **~1,960 tok/s/GPU (~41% MFU)** for OLMo 3 32B (`arXiv:2512.13961`).

## Architecture & 3-Stage Open Data Curriculum
- **Hybrid 3:1 Attention:** Uses **Sliding Window Attention (`w = 4096`)** in **3 of every 4 layers** and full global attention with **YaRN** (`θ = 5e5`) in every 4th layer, bounding KV-cache growth while preserving 65K retrieval.
- **Stability Defaults Inherited from OLMo 2:** Retains OLMo-2-style post-sublayer RMSNorm placement, QK-Norm, `z_loss`, zero weight decay on embeddings, and AdamW `eps = 1e-8`.
- **Open 3-Stage Corpus:**
  1. **Stage 1 (`Dolma 3`):** `5.9T` tokens general pre-training.
  2. **Stage 2 (`Dolmino`):** `100B` tokens high-quality math/code/reasoning mid-training annealing + checkpoint souping.
  3. **Stage 3 (`Longmino`):** `50B` tokens for OLMo 3 `7B` and `100B` tokens for OLMo 3 `32B`, extending native context to **`65,536` tokens**.

## Disclosure Boundaries
- **Verified (`T1`/`T3`):** Full open-weights, open-data, open-code release (`arXiv:2512.13961`) — architecture, cluster hardware, MFU, data stages, and training scripts are completely public.
