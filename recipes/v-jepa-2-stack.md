---
id: v-jepa-2-stack
name: "V-JEPA 2 (2025) Self-Supervised Latent Video World Model Stack"
year: 2025
scale_regime: small-mid
modalities:
  - video
  - world-models
  - robotics-action
params_total: "~1B+ (ViT-g encoder + latent predictor; AC post-train)"
params_active: "~1B+"
tokens: ">1M hours unlabeled internet video + images; <62 hrs DROID robot data (AC)"
summary: "Non-generative, latent-space Joint-Embedding Predictive Architecture (ViT-g) pre-trained purely by observation on >1M hrs internet video, then adapted into action-conditioned V-JEPA 2-AC for zero-shot robot planning using <62 hrs of unlabeled DROID trajectories."
techniques:
  - v-jepa-2-latent-video-world-models
  - jepa-latent-predictive-pretraining
  - progressive-resolution-fps-video-curriculum
  - rope-and-context-extension
  - adamw-decoupled
  - wsd-schedule
sources:
  - title: "V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning"
    url: "https://arxiv.org/abs/2506.09985"
    kind: report
---

## Stack Overview

V-JEPA 2 offers a sharply contrasting world-model paradigm relative to pixel-level video DiTs (`wan-2-1-video-stack`, `hunyuan-video-stack`) and supervised VLA policies (`pi0-vla-robotics-stack`): it learns physics and temporal dynamics entirely by predicting **masked representations in latent space**, avoiding pixel reconstruction FLOPs on unpredictable visual detail.

- **Backbone:** Scaled **ViT-g** spatiotemporal encoder (with 3D `rope-and-context-extension`) paired with a lightweight masked-latent **predictor** network and an exponential-moving-average (EMA) target encoder preventing representation collapse.
- **Stage 1 — Action-Free Pre-Training (V-JEPA 2):** `v-jepa-2-latent-video-world-models` and `jepa-latent-predictive-pretraining` trained on **>1 million hours of unlabeled internet video** plus images (curated VideoMix22M scale), predicting L1/latent distances of masked spatiotemporal tube regions under a `progressive-resolution-fps-video-curriculum` (scaling clip duration and spatial resolution during cooldown via `wsd-schedule`-style annealing).
- **Stage 2 — Action-Conditioned Post-Training (V-JEPA 2-AC):** Freezes the pre-trained ViT-g encoder and post-trains a causal latent predictor conditioned on raw robot end-effector actions/states using **<62 hours of unlabeled robot trajectories from DROID** — enabling zero-shot image-goal pick-and-place planning on Franka arms in new labs via Model Predictive Control (CEM) directly in latent space.
- **Optimization:** `adamw-decoupled` with cosine/warmup-cooldown LR and EMA momentum ramp on the target encoder.

## Key Differentiators vs Prior Era

- Proved that **action-free** observation at internet-video scale (>1M hrs) learns transferable physical priors that require only <62 hours of robot interaction data (no rewards, no language labels, no target-lab demos) to support zero-shot robotic manipulation planning.
- Completely bypassed pixel/VAE decoding during pre-training and planning, eliminating autoregressive pixel drift and drastically lowering planning rollout cost compared to generative video world models.
- Unified video understanding (action recognition, temporal QA, motion probes) and embodied prediction/planning inside a single frozen ViT-g representation backbone.

## Known Unablated / Confounded Choices

- Because latent predictive objectives lack a pixel decoder, rollout error accumulation in long-horizon multi-step imagination cannot be directly inspected in image space without separate probes or action benchmarks.
- Scaling behavior beyond ~1B ViT-g parameters (e.g., to 10B+ encoders), optimal masking geometries at multi-minute horizons, and end-to-end joint unfreezing during action-conditioned post-training remain open research questions.
