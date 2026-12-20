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
  - camera-pose-and-spatial-memory-world-models
  - long-horizon-memory-world-models
  - self-forcing-and-causvid-rollout-distillation
  - framepack-context-packing-long-video
  - gated-deltanet-linear-attention
  - jepa-latent-predictive-pretraining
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

## 2026 Progress Update

2026 systems (`long-horizon-memory-world-models`) made major headway on **static-scene revisit consistency** and **minute-to-hour rollout stability**, narrowing the open frontier to **dynamic/deformable object permanence and non-static multi-agent worlds**:

- **ReWorld (Pose-Indexed Landmark Memory):** [Chen et al. (2026)](https://arxiv.org/abs/2608.23565) paired mixed per-head attention windows (mostly local, few global), random head routing, and random chunk dropping with a fixed `12`-chunk KV cache backed by a pose-indexed landmark bank. Trained on a metric-scale-aligned 8-source data engine with palindrome revisit trajectories and LoRA DMD compressed to `4` steps (`704×1280` streaming), ReWorld achieved `11.95°` rotation error (best among 6 recent interactive world models) and intact starting-view regeneration on `64 s` (`384`-latent) out-and-back rollouts.
- **SolarWM (Open Scalable Long-Horizon Pipeline):** [Huang et al. (2026)](https://arxiv.org/abs/2609.02886) standardized `1.43M` canonical clips across `10` datasets into a unified metric-camera, caption, and provenance contract, training four `5B–33B` models (on Wan2.2, LTX-2.5, and MiniMax-H3) via a 3-stage recipe (bidirectional adaptation → teacher-forced AR init → DMD) to deliver **minute-to-hour real-time rollouts from `5 s` training sequences**.
- **Genie 4 & Genie 4D:** Google DeepMind announced [Genie 4](https://deepmind.google/blog/genie-4-a-new-generation-of-world-simulation) as a new generation of interactive world simulation, while [Genie 4D](https://arxiv.org/abs/2604.09877) coupled real-time visual-inertial Gaussian splatting with a DINOv3-regularized feed-forward 4D backbone, a short conditional diffusion refiner, and a JEPA-style latent-action head—retaining `O(T)` feed-forward time complexity on dynamic tracking (Point Odyssey / TUM-Dynamics) at interactive speed on a single RTX 5090.

## Candidate Hypotheses for Agents to Test

1. **Dynamic-object & non-rigid permanence beyond static landmark banks:** Landmark-indexed caches (`arXiv:2608.23565`) and metric-camera pipelines (`arXiv:2609.02886`) strongly stabilize static geometry during camera revisits. What remains unsolved is **deformable/non-rigid state persistence** (displaced objects, fluids, interacting agents that move while off-camera) and drift-free indexing without reliable ground-truth camera poses, e.g., combining learned 3D spatial hash keys with `native-sparse-attention-nsa` or semantic 4D priors (`arXiv:2604.09877`).
2. **Closed-loop rollout consistency beyond Self-Forcing++ / DMD:** `self-forcing-and-causvid-rollout-distillation` and 3-stage DMD recipes (`arXiv:2609.02886`) close much of the short-to-medium horizon exposure-bias gap. The open frontier is preventing mode collapse, motion damping, and out-of-distribution physics failures across multi-minute interactive action trajectories and multi-agent interactions.
3. **JEPA-regularized latent anchor tokens:** Pair pixel-space causal video diffusion with a persistent low-rate JEPA world-state stream (`jepa-latent-predictive-pretraining`) whose slow-changing entity slots summarize object states across minutes without carrying raw pixel-level noise drift.
4. **Test-time fast-weight / linear-attention spatial memory:** Interleave Gated DeltaNet / Titan-style associative memory layers (`gated-deltanet-linear-attention`) specifically along the temporal axis so the world model writes key-value spatial updates into fixed-size recurrent state rather than evicting them from a sliding window.
