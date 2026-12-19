---
id: world-model-long-horizon-rollout-drift
name: "Long-Horizon Spatial Memory & Rollout Drift in Causal World Models"
status: active-frontier
modalities:
  - video
  - world-models
  - robotics-action
scale_regimes:
  - small-mid
  - large
  - frontier
related_techniques:
  - diffusion-forcing-and-causal-world-rollout
  - action-conditioned-world-models-genie
  - causal-3d-spatiotemporal-vae
  - 3d-full-attention-and-mrope-video
  - sliding-window-and-hybrid-local-global-attention
  - native-sparse-attention-nsa
summary: "Causal video world models still suffer compounding exposure-bias drift and catastrophic forgetting of 3D scene geometry once the camera turns away and revisits a location past the KV cache window."
---

## Problem Statement

Modern causal video world models (Oasis, Genie 2, Cosmos, Diffusion Forcing variants) can generate physically plausible interactive rollouts for 5–30 seconds. Beyond that horizon, two coupled failures reliably appear:
1. **Autoregressive exposure-bias drift:** Even with Diffusion Forcing (independent per-frame noise levels during training) and history noise augmentation, tiny high-frequency VAE quantization and denoising residuals compound across hundreds of generated frames, progressively washing out textures, lighting, and object boundaries.
2. **Loss of 3D spatial object permanence:** Once a sliding attention window (`W = 32–64` latent frames) evicts the frames showing a room or tabletop object, turning the camera 180° back hallucinates a completely different room layout—breaking planning, robotics simulation, and persistent interactive worlds.

## Why Prior Attempts Stalled

- **Naive full-history KV attention hits a compute wall:** A 60-second 720p video at 24 fps produces hundreds of thousands of 3D VAE tokens; full attention over minutes of interactive play cannot run at real-time 16–24 fps.
- **Pure sliding-window / frame-sink eviction forgets geometry:** Keeping initial sink frames + a local sliding window stabilizes texture statistics but discards intermediate spatial landmarks visited 20 seconds ago.
- **Explicit 3D Gaussian Splatting / NeRF memory hybrids are brittle:** Coupling neural video diffusion to classical SLAM / 3DGS reconstruction breaks on deformable objects, fluids, non-rigid human/robot interactions, and dynamic lighting.

## Candidate Hypotheses for Agents to Test

1. **Pose-indexed sparse spatial KV retrieval:** Store historical frame KV blocks tagged with estimated camera frustum poses (or learned 3D spatial hash keys) and retrieve only the top-$k$ geometrically overlapping past frames into sparse attention (`native-sparse-attention-nsa` generalized to 3D frustum overlap) so revisiting a room restores exact prior KV states in $O(1)$ per step.
2. **Closed-loop self-forcing / rollout-consistency post-pretraining:** Following Self-Forcing / student-forcing trajectories, roll out 16–64 autoregressive chunks during late pre-training and distill or distribution-match the rolled-out distribution against real video trajectories using DMD / score distillation rather than teacher-forced next-frame MSE alone.
3. **JEPA-regularized latent anchor tokens:** Pair pixel-space causal video diffusion with a persistent low-rate JEPA world-state stream (`jepa-latent-predictive-pretraining`) whose slow-changing entity slots summarize object states across minutes without carrying raw pixel-level noise drift.
4. **Test-time fast-weight / linear-attention spatial memory:** Interleave Gated DeltaNet / Titan-style associative memory layers (`gated-deltanet-linear-attention`) specifically along the temporal axis so the world model writes key-value spatial updates into fixed-size recurrent state rather than evicting them from a sliding window.
