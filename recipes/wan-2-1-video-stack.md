---
id: wan-2-1-video-stack
name: "Wan 2.1 (2025) Open Video DiT + Causal 3D VAE Stack"
year: 2025
scale_regime: large
modalities:
  - video
  - vision
params_total: "1.3B / 14B"
params_active: "1.3B / 14B"
tokens: "Billions of video-image pairs (multi-stage 480p->720p/1080p)"
summary: "Canonical open-source video Diffusion Transformer suite (1.3B consumer & 14B flagship) combining rectified flow matching, a custom causal 3D VAE (Wan-VAE with RMSNorm) for unlimited-length 1080p encoding, T5 cross-attention, and bilingual text rendering."
techniques:
  - causal-3d-spatiotemporal-vae
  - rectified-flow-and-logit-normal-sampling
  - dit-and-mmdit-adaln-zero
  - progressive-resolution-fps-video-curriculum
  - 3d-full-attention-and-mrope-video
  - classifier-free-guidance-and-conditioning-dropout
  - qk-norm
  - adamw-decoupled
sources:
  - title: "Wan: Open and Advanced Large-Scale Video Generative Models"
    url: "https://arxiv.org/abs/2503.20314"
    kind: report
---

## Stack Overview

Wan 2.1 established the flagship open-weight blueprint for high-fidelity text-to-video (T2V) and image-to-video (I2V) generation across both consumer (1.3B, ~8.2 GB VRAM at 480p) and production (14B, 720p) scales.

- **Spatiotemporal Autoencoder (Wan-VAE):** Custom `causal-3d-spatiotemporal-vae` using strictly causal 3D convolutions (zero future-frame leakage) and **RMSNorm** (replacing GroupNorm to avoid breaking temporal causality and memory scaling), enabling chunked encoding/decoding of arbitrarily long 1080p videos while preserving high PSNR/reconstruction fidelity.
- **Diffusion Transformer Backbone:** `dit-and-mmdit-adaln-zero`-style DiT using `3d-full-attention-and-mrope-video` (3D RoPE over `t, h, w`), `qk-norm` for large-scale attention stability, shared AdaLN modulation parameters across layers (with per-layer learnable offsets to cut parameter bloat), and T5 multilingual text encoder embeddings injected via cross-attention.
- **Generative Objective:** `rectified-flow-and-logit-normal-sampling` predicting the continuous velocity field along straight noise-to-latent trajectories with `classifier-free-guidance-and-conditioning-dropout`.
- **Data & Curriculum:** Massive multi-stage filtered image+video corpus (aesthetic, motion-score, OCR/bilingual visual text, and dense recaptioning) trained via `progressive-resolution-fps-video-curriculum` (scaling from joint low-res images/videos up to 480p and 720p long-clip video fine-tuning) with `adamw-decoupled`.

## Key Differentiators vs Prior Era

- Demonstrated that a custom memory-safe **causal 3D VAE** with RMSNorm eliminates the temporal chunking seam artifacts and OOM failures common in earlier inflated-2D VAEs.
- Achieved native **bilingual (English + Chinese) on-video text rendering** and strong multi-object motion fidelity inside an open-weight DiT scaled to 14B parameters.
- Validated clean cross-scale transfer of the same architecture/flow-matching recipe from a single-GPU-friendly 1.3B model to a competitive 14B frontier model.

## Known Unablated / Confounded Choices

- Public technical report does not isolate the marginal contribution of dataset filtering/dense captioning vs exact DiT modulation sharing, T5 vs MLLM conditioning (compare `hunyuan-video-stack`), or exact flow-timestep shift schedules at 14B scale.
- Quadratic `3d-full-attention-and-mrope-video` over long high-res clips creates severe compute costs at inference/training, motivating subsequent tile-sparse video attention designs (`sparse-video-dit-attention-sta-svg-radial`).
