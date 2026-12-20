---
id: sd3-flux-mmdit-stack
name: "SD3 / Flux-Class MMDiT Rectified Flow Image Stack"
year: 2024
scale_regime: small-mid
modalities:
  - vision
  - multimodal
params_total: "8B (SD3) / 12B (FLUX.1)"
params_active: "8B / 12B"
tokens: "~1B+ image-text pairs across progressive resolutions (256px → 1024px+)"
summary: "Canonical modern latent flow-matching text-to-image stack pairing a 16-channel KL-VAE with a dual-stream MMDiT backbone, QK-Norm, logit-normal Rectified Flow velocity matching, resolution-dependent timestep shifting, and EMA weights."
techniques:
  - latent-diffusion-and-vae-kl-bottleneck
  - dit-and-mmdit-adaln-zero
  - rectified-flow-and-logit-normal-sampling
  - classifier-free-guidance-and-conditioning-dropout
  - qk-norm
  - vit-and-navit-native-resolution
  - adamw-decoupled
  - checkpoint-averaging-wsm
sources:
  - title: "Scaling Rectified Flow Transformers for High-Resolution Image Synthesis (Stable Diffusion 3)"
    url: "https://arxiv.org/abs/2403.03206"
    kind: paper
  - title: "Announcing Black Forest Labs (FLUX.1)"
    url: "https://blackforestlabs.ai/announcing-black-forest-labs/"
    kind: blog
  - title: "black-forest-labs/flux Reference Repository"
    url: "https://github.com/black-forest-labs/flux"
    kind: repository
---

## Stack Overview

The SD3 / FLUX.1 architecture superseded U-Net epsilon-prediction DDPMs (SD 1.5 / SDXL) as the standard blueprint for high-resolution image and video flow models:

- **Autoencoder:** High-channel (16-channel, 8× spatial downsample) KL-regularized VAE with explicit shift and scale normalization so latent tensors have zero mean and unit variance before entering the denoiser.
- **Backbone:** Multimodal Diffusion Transformer (**MMDiT**) with separate projection weights (`W_q, W_k, W_v, W_o`, FFN, `adaLN-Zero`) for image patch tokens and text tokens, fused inside joint full self-attention (later blocks in FLUX.1 transition to shared single-stream parallel DiT blocks for parameter efficiency).
- **Stability & Geometry:** Per-head **QK-Norm** (RMSNorm on Q and K) to prevent BF16 attention entropy collapse at ≥512px/1024px; 2D RoPE or interpolated 2D sinusoidal positional embeddings over arbitrary aspect-ratio buckets (`vit-and-navit-native-resolution` used as a taxonomy proxy for bucketed aspect-ratio patching rather than full NaViT sequence packing).
- **Objective & Noise Schedule:** Straight-line **Rectified Flow** velocity prediction $v_\theta(x_t, t) \approx \epsilon - x_0$ with **logit-normal timestep sampling** (concentrating compute on mid-range SNR rather than trivial noise endpoints) plus **resolution-dependent timestep shifting** when ramping from 256px to 1024px+.
- **Conditioning & Inference Weights:** 10–15% independent text-encoder conditioning dropout for Classifier-Free Guidance (CFG) plus continuous exponential moving average (**EMA**, decay `0.999–0.9999`; `checkpoint-averaging-wsm` used as a taxonomy proxy tag for online EMA weight averaging) for sample quality.

## Key Differentiators vs Prior Era (SDXL / U-Net DDPM)

1. **16-channel VAE vs. 4-channel VAE:** Dramatically improves small text rendering, human faces, and fine textures before the diffusion backbone even begins.
2. **Bidirectional MMDiT attention vs. unidirectional cross-attention:** Allowing text tokens to attend back to visual tokens across every block substantially improves compositional prompt adherence and typography.
3. **Rectified Flow + Logit-Normal + Resolution Shift vs. VP-SDE epsilon-prediction:** Eliminates high-noise SNR leakage, straightens sampling trajectories (20–30 steps vs. 50+), and keeps 1024px training stable without retuning noise beta schedules.
4. **QK-Norm everywhere:** Unlocks pure BF16 multi-billion parameter scaling across mixed aspect ratios where unnormalized DiT attention diverges at high resolution.

## Known Unablated / Confounded Choices

- **Multiple frozen text encoders (CLIP-L + OpenCLIP-G + T5-XXL):** SD3 shipped with three frozen text encoders, making it difficult to disentangle how much compositional gain came from T5-XXL semantics vs. MMDiT dual-stream fusion; subsequent 2025 stacks increasingly replace multi-encoder ensembles with a single frozen/co-trained VLM encoder (e.g., Qwen/Gemma).
- **Synthetic recaptioning ratio:** SD3 used a 50/50 mix of original alt-text and VLM-generated dense synthetic captions; the optimal recaption ratio vs. style diversity remains largely proprietary and dataset-dependent.
- **EMA decay schedules:** Most production runs maintain multiple parallel EMA trackers (`0.999`, `0.9995`, `0.9999`) or post-hoc Power-EMA (Karras EDM2) rather than relying on a single fixed decay constant.
