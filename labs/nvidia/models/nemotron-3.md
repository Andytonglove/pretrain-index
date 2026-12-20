---
id: nemotron-3
lab: nvidia
kind: model
title: Nemotron 3 Super & Ultra — Native NVFP4 Pre-Training & LatentMoE
year: 2026
summary: NVIDIA's 2026 hybrid Mamba-Transformer MoE family (Super 120B-A12B over 25T tokens; Ultra 550B-A55B over 20T tokens) pre-trained natively in NVFP4 with LatentMoE hidden-dimension compression and Multi-Token Prediction.
techniques:
  - nvfp4-fp4-pretraining
  - latent-moe-projected-experts
  - mamba-2-structured-state-space
  - hybrid-ssm-transformer-interleaving
  - multi-token-prediction
sources:
  - title: "NVIDIA Nemotron 3: Efficient and Open Intelligence"
    url: https://arxiv.org/abs/2512.20856
    kind: paper
  - title: "Nemotron 3 Super Technical Report"
    url: https://arxiv.org/abs/2604.12374
    kind: paper
  - title: "Nemotron 3 Ultra Technical Report"
    url: https://arxiv.org/abs/2606.15007
    kind: paper
  - title: "Nemotron 3 Nano Omni: Efficient and Open Multimodal Intelligence"
    url: https://arxiv.org/abs/2604.24954
    kind: paper
---

## Key Architectural & Precision Innovations
- **Native NVFP4 Frontier Pre-Training:** Moves beyond Nemotron-H's per-tensor FP8 recipe to native **NVFP4** (`E2M1` 4-bit weights/activations with 16-element `E4M3` micro-blocks, 2D weight block scaling, stochastic rounding, and Random Hadamard Transforms) on Blackwell hardware (**Super** `120B` total / `12B` active over **25T tokens**; **Ultra** `550B` total / `55B` active over **20T tokens**).
- **LatentMoE (`α = 4` Compression):** Projects token hidden states from dimension $d$ into a compressed latent subspace $\ell = d / \alpha$ *before* expert All-to-All dispatch and expert FFN computation, cutting cross-GPU MoE communication volume and expert parameter bandwidth while allowing more active/total experts per FLOP budget.
- **Hybrid Mamba-2 + Attention + MTP:** Retains NVIDIA's low-attention-ratio Mamba-2 hybrid backbone for low KV-cache inference and adds **Multi-Token Prediction (MTP)** heads for pre-training density and native speculative decoding.
- **Nemotron 3 Nano Omni (`arXiv:2604.24954`, Apr 2026):** Extends the `30B-A3B` backbone into the first Nemotron multimodal model with **native audio** alongside text, images, and video, introducing multimodal token-reduction techniques and releasing BF16, FP8, and FP4 checkpoints.

## Disclosure Boundaries
- **Verified (`T2`/`T3`):** Super `120B-A12B` / 25T tokens, Ultra `550B-A55B` / 20T tokens, Nano Omni `30B-A3B` native audio multimodal extension, NVFP4 training recipe, LatentMoE compression, and MTP (`arXiv:2512.20856`, `2604.12374`, `2604.24954`, `2606.15007`).
- **Undisclosed:** Exact cluster node counts and failure telemetry for the Super/Ultra production runs.
