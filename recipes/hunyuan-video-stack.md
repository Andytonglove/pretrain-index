---
id: hunyuan-video-stack
name: "HunyuanVideo (2024-2025) Dual/Single-Stream DiT & SSTA Stack"
year: 2024
scale_regime: large
modalities:
  - video
  - vision
params_total: "13B (v1.0) / 8.3B (v1.5)"
params_active: "13B (v1.0) / 8.3B (v1.5)"
tokens: "Billions of filtered video-image clips (multi-stage curriculum)"
summary: "Open video DiT family contrasting Wan 2.1: v1.0 pairs a 13B dual-stream-to-single-stream Transformer with a pretrained MLLM text encoder and 3D causal VAE; v1.5 trims to 8.3B with Selective and Sliding Tile Attention (SSTA) and super-res."
techniques:
  - causal-3d-spatiotemporal-vae
  - rectified-flow-and-logit-normal-sampling
  - dit-and-mmdit-adaln-zero
  - 3d-full-attention-and-mrope-video
  - progressive-resolution-fps-video-curriculum
  - sparse-video-dit-attention-sta-svg-radial
  - classifier-free-guidance-and-conditioning-dropout
  - qk-norm
sources:
  - title: "HunyuanVideo: A Systematic Framework For Large Video Generative Models"
    url: "https://arxiv.org/abs/2412.03603"
    kind: report
  - title: "HunyuanVideo 1.5 Technical Report"
    url: "https://arxiv.org/abs/2511.18870"
    kind: report
---

## Stack Overview

HunyuanVideo provides a systematic open video foundation model blueprint that contrasts directly with `wan-2-1-video-stack` in multimodal fusion topology, text conditioning, and (in v1.5) sparse video attention.

- **Backbone (v1.0 — 13B):** **Dual-stream to single-stream DiT** (`dit-and-mmdit-adaln-zero` lineage inspired by Flux/SD3): early blocks process video and text tokens in separate modality-specific streams before concatenating them into unified single-stream Transformer blocks for deep cross-modal interaction, using `3d-full-attention-and-mrope-video` and `qk-norm`.
- **Text Conditioning:** Replaces standalone CLIP/T5 encoders with a **pretrained Multimodal LLM (MLLM)** text encoder using decoder-only causal features (plus bidirectional token refinement inside the DiT), paired with a secondary pooled text embedding for modulation — improving complex prompt adherence and compositional reasoning.
- **Causal 3D VAE:** `causal-3d-spatiotemporal-vae` with `4x` temporal, `8x` spatial, and `16`-channel latent compression trained with reconstruction + perceptual/adversarial losses.
- **Generative Objective & Curriculum:** `rectified-flow-and-logit-normal-sampling` with `classifier-free-guidance-and-conditioning-dropout` (plus guidance distillation for faster inference) trained through `progressive-resolution-fps-video-curriculum` stages from images/short clips up to 720p/128-frame videos.
- **v1.5 Delta (8.3B, Nov 2025):** Compresses the flagship backbone down to 8.3B params while introducing **Selective and Sliding Tile Attention (`sparse-video-dit-attention-sta-svg-radial`, `era: 2025`)**, bilingual glyph-aware text encoding, and a cascaded video super-resolution pipeline reaching 1080p efficiently. (Note: `year: 2024` marks the v1.0 launch; v1.0 used dense `3d-full-attention-and-mrope-video`, whereas `sparse-video-dit-attention-sta-svg-radial` applies strictly to v1.5, `arxiv:2511.18870`.)

## Key Differentiators vs Prior Era

- Demonstrated that swapping standard T5/CLIP text conditioning for a **pretrained MLLM encoder** yields substantially stronger instruction following, physics/attribute binding, and semantic coherence in open video DiTs.
- Combined Flux-style **dual-to-single-stream fusion** with full 3D causal latents at 13B scale, proving image-MMDiT architecture lessons transfer to spatiotemporal video synthesis.
- In v1.5, proved that sparse tile attention (SSTA) + cascaded super-resolution lets an 8.3B model outperform larger dense-attention video generators at dramatically lower inference latency.

## Known Unablated / Confounded Choices

- v1.0 bundled MLLM conditioning, dual-to-single-stream blocks, guidance distillation, and hierarchical data filtering simultaneously without reporting full-scale isolated ablations against a T5 cross-attention DiT baseline (such as `wan-2-1-video-stack`).
- Exact dataset composition, human preference alignment filtering thresholds, and Muon/AdamW step-level schedules vary between v1.0 and v1.5.
