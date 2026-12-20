---
id: video-and-world-model-pretraining-checklist
name: Video Generation & World-Model Pre-Training Checklist
target_scale_regimes:
  - small-mid
  - large
  - frontier
symptoms:
  - loss-spike
  - oom-activation-memory
  - low-mfu
  - late-stage-plateau
summary: "Pre-flight and diagnostic checklist for video DiTs and action-conditioned world models: verifying 3D VAE temporal causality, choosing generative vs. JEPA objectives, staging resolution/FPS curricula, and guarding rollout stability."
techniques:
  - causal-3d-spatiotemporal-vae
  - progressive-resolution-fps-video-curriculum
  - 3d-full-attention-and-mrope-video
  - sparse-video-dit-attention-sta-svg-radial
  - rectified-flow-and-logit-normal-sampling
  - dit-and-mmdit-adaln-zero
  - diffusion-forcing-and-causal-world-rollout
  - self-forcing-and-causvid-rollout-distillation
  - framepack-context-packing-long-video
  - v-jepa-2-latent-video-world-models
  - action-conditioned-world-models-genie
  - camera-pose-and-spatial-memory-world-models
  - long-horizon-memory-world-models
  - joint-audiovisual-dual-stream-pretraining
---

## Triage Checklist (Cheapest to Most Invasive)

Video and world-model runs amplify every bug across time: a tiny VAE leak, static-clip bias, or attention-mask error wastes orders of magnitude more FLOPs than in image or text pre-training.

1. **`local-module` — Unit-Test 3D VAE Temporal Causality & Norm Choice (`causal-3d-spatiotemporal-vae`):** Before launching any backbone compute, run an automated causality test: perturb pixel frame `t + k` (`k >= 1`) and verify latent outputs at indices `<= t` change by exact zero (within floating-point tolerance). Check whether temporal chunking introduces boundary seams and prefer memory-efficient RMSNorm over GroupNorm-style global stats for streaming/long-duration inference, following designs such as [Wan 2.1](https://arxiv.org/abs/2503.20314).
2. **`data-pipeline` — Audit Reconstruction Quality, Motion & Caption Alignment:** Measure latent reconstruction PSNR, LPIPS, and FVD across every target aspect ratio, resolution, and frame duration—not just short 480p clips. Filter frozen/static slideshows, watermarked overlays, abrupt scene cuts, and low-motion bloat using optical-flow or motion-score thresholds; ensure captions accurately describe *temporal dynamics* and camera movement rather than static first-frame objects.
3. **`config-only` — Pick the Objective Matched to Downstream Use:** Choose pixel/latent generative flow matching (`rectified-flow-and-logit-normal-sampling`, `dit-and-mmdit-adaln-zero`) when visual synthesis fidelity matters (e.g., [Wan 2.1](https://arxiv.org/abs/2503.20314), [HunyuanVideo](https://arxiv.org/abs/2412.03603)). Choose non-generative latent masked prediction (`v-jepa-2-latent-video-world-models`) when downstream planning, representation quality, or robotic control matters more than pixel photorealism, as demonstrated in [V-JEPA 2](https://arxiv.org/abs/2506.09985). For interactive rollouts, design causal conditioning early (`diffusion-forcing-and-causal-world-rollout`, `action-conditioned-world-models-genie`).
4. **`data-pipeline` — Stage Progressive Resolution, Aspect & FPS Curricula (`progressive-resolution-fps-video-curriculum`):** Start pre-training with image/short low-resolution clips to learn object priors and text-video grounding cheaply, then progressively scale to higher resolutions, longer durations, and native FPS buckets. Pack variable aspect ratios and durations carefully while adjusting noise-schedule shift factors proportionally to latent token count.
5. **`distributed-kernel` — Scale Spatiotemporal Attention, Landmark Memory & Joint AV Streams:** Full 3D spatiotemporal attention (`3d-full-attention-and-mrope-video`) becomes memory- and compute-bound rapidly past tens of thousands of tokens. Enable tile/sliding/radial sparse attention (`sparse-video-dit-attention-sta-svg-radial`) or context packing for long videos (`framepack-context-packing-long-video`), and add camera/spatial conditioning (`camera-pose-and-spatial-memory-world-models`) when long-horizon 3D consistency is required. For multi-minute interactive worlds (`long-horizon-memory-world-models`), standardize camera extrinsics to **metric scale across heterogeneous sources** (e.g., [SolarWM](https://arxiv.org/abs/2609.02886)'s `1.43M`-clip contract across `10` datasets) and include **palindrome revisit trajectories** backed by a fixed-budget pose-indexed landmark bank (e.g., [ReWorld](https://arxiv.org/abs/2608.23565)'s `12`-chunk KV cache + mixed local/global per-head windows). For **native joint audio-visual models** (`joint-audiovisual-dual-stream-pretraining`) following [LTX-2](https://arxiv.org/abs/2601.03233) (asymmetric `14B` video + `5B` audio dual-stream transformer), verify bidirectional audio-video cross-attention temporal positional embeddings, cross-modality AdaLN shared timestep conditioning, and **modality-aware CFG (`modality-CFG`)** null-dropout independence per stream.
6. **`local-module` — Validate Action-Conditioned / Rollout Post-Training Early:** For world models, test trajectory controllability on a small curated robot/control dataset (e.g., dozens of hours of paired action trajectories) and verify autoregressive drift mitigation (`self-forcing-and-causvid-rollout-distillation` or 3-stage bidirectional → teacher-forced AR → DMD curricula per [SolarWM](https://arxiv.org/abs/2609.02886)) before committing to full-scale video backbone expansion.

## Diagnostic Signals to Log

Track these quantities at fixed validation checkpoints across both short and extended horizons:

- **VAE temporal causality diff:** `max(|enc(x)[..., :t] - enc(perturb(x, >t))[..., :t]|)` (must be `0` or within `1e-5` BF16 tolerance) plus frame-boundary PSNR drop across streaming decode chunks.
- **Reconstruction & motion histograms:** Per-resolution/FPS PSNR, LPIPS, and FVD for the frozen VAE alongside batch-level optical-flow motion score distributions and shot-cut rates.
- **Latent distribution health:** Channel-wise mean, variance, and max kurtosis of VAE latents (drift away from unit scale destabilizes rectified-flow noise schedules).
- **Per-timestep / per-frame loss breakdown:** Stratified diffusion/JEPA loss across noise levels `t` and temporal frame offsets (early vs. late frames in a clip) to spot future-conditioning shortcuts or static-copy collapse.
- **Multi-step rollout drift & revisit consistency:** Latent cosine similarity, visual sharpness/flicker metric, and action-prediction/planning error plotted against rollout step `k` (`k = 1, 5, 16, 64+`). For interactive 3D world models, add an **out-and-back palindrome revisit test** (rotation error + starting-view regeneration fidelity past the sliding window, e.g., `64 s / 384` latents per [ReWorld](https://arxiv.org/abs/2608.23565)).
- **Audio-visual sync & `modality-CFG` balance (dual-stream AV models):** Per-stream timestep/gradient norm ratio (video vs. audio streams), AV lip/foley offset drift, and separate sweeps over video-guidance vs. audio-guidance scales to catch modality dominance (`LTX-2`, [arXiv:2601.03233](https://arxiv.org/abs/2601.03233)).

## Failure Traps & Rollback Criteria

- **Temporal Leakage Disguised as Fast Convergence:** Non-causal padding or normalization in a 3D VAE lets future frames bleed into earlier latents, artificially suppressing causal rollout loss and destroying interactive/streaming generation at inference. Abort immediately and fix padding/norm causality if the perturbation test fails.
- **Static-Video Copy Collapse:** If a dataset contains too many static backgrounds, talking heads, or slow pans, autoregressive and JEPA models minimize loss by learning the identity map across frames. Roll back mixture weights if late-frame loss drops far faster than high-motion subset loss.
- **Unscaled Noise Schedule Across Resolution Jumps:** Stepping from 256p to 720p/1080p increases token redundancy; reusing the low-resolution noise schedule makes high-resolution denoising trivially easy at high noise levels and slows global structure learning.
- **Evaluating Only Single-Clip Teacher-Forced Loss:** Low teacher-forced next-frame or short-clip loss does not predict coherent multi-second rollouts. Gate scaling decisions on closed-loop autoregressive rollout samples and action-following evals, not training loss alone.
