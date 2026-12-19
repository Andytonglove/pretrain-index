---
id: sim-to-real-cross-embodiment-vla-scaling-laws
name: "Missing Scaling Laws for Cross-Embodiment Robotics & Sim-to-Real Data Pyramids"
status: open
modalities:
  - robotics-action
  - multimodal
  - video
  - world-models
scale_regimes:
  - small-mid
  - large
  - frontier
related_techniques:
  - cross-embodiment-robotics-pretraining
  - vla-action-tokenization-and-chunking
  - chinchilla-isoflop-scaling
  - automated-domain-mixing-doremi-regmix
  - action-conditioned-world-models-genie
  - bpb-and-scaling-ladder-evals
summary: "Unlike text LLMs with Chinchilla IsoFLOP laws, robotics pre-training lacks quantitative scaling laws linking real teleoperation hours, human egocentric video, and physics simulation rollouts to physical manipulation generalization."
---

## Problem Statement

In text pre-training, teams can extrapolate compute-optimal parameter counts, token budgets, and domain mixtures across 3+ orders of magnitude using smooth loss scaling ladders (`chinchilla-isoflop-scaling`, `bpb-and-scaling-ladder-evals`). In robotics Vision-Language-Action (VLA) pre-training, **no analogous predictive scaling law exists**:
- **Offline validation loss poorly predicts closed-loop physical success:** Lower open-loop action MSE or lower FAST token cross-entropy frequently correlates weakly (or even negatively!) with real-world closed-loop rollout success due to covariate shift and contact-rich compounding errors.
- **Unknown exchange rates across the data pyramid:** How many hours of action-free human egocentric video (with VQ latent pseudo-actions) or GPU physics simulation (Isaac Lab / MuJoCo) equal 1 hour of real-world bimanual teleoperation? Current labs pick data pyramid ratios heuristically.
- **Unclear parameter vs. data bottleneck:** It remains unestablished whether scaling VLA backbones from 3B to 70B yields real physical dexterity gains once visual-language reasoning saturates, or whether gains come almost exclusively from action-head capacity and trajectory diversity.

## Why Prior Attempts Stalled

- **Real-world evaluation variance and cost:** Evaluating a single checkpoint rigorously across 20 physical manipulation tasks with randomized object poses requires hours of human robot-resetting, making 50-point IsoFLOP scaling sweeps physically infeasible on real hardware.
- **Unstandardized embodiment and sim benchmarks:** Simulated benchmarks (SIMPLER, LIBERO, ManiSkill) often exhibit large rank-order inversions relative to real-world compliant contact tasks (deformable cloth, cable routing, slippery grasps).
- **Confounded pre-training mixtures:** Published VLA papers simultaneously change the base VLM, action parameterization, proprietary teleoperation corpus, and post-training recipe, preventing clean marginal scaling fits.

## Candidate Hypotheses for Agents to Test

1. **World-model closed-loop evaluation proxies:** Evaluate whether scoring candidate VLA checkpoints inside a held-out action-conditioned neural video world model (`action-conditioned-world-models-genie`) + VLM binary success judge achieves high rank correlation (Spearman $\rho > 0.90$) with real-robot evaluations, unlocking automated IsoFLOP scaling ladders.
2. **Controlled data-pyramid exchange-rate sweeps:** Run a systematic grid over `(real_sim_ratio, human_video_ratio, VLM_VQA_ratio)` at matched FLOPs using an open standardized real-to-sim benchmark (e.g., SIMPLER + real Bridge/DROID evaluations) to fit explicit data-mixing power laws (`automated-domain-mixing-doremi-regmix`) for embodied data.
3. **Action-horizon & embodiment diversity scaling exponents:** Measure separately how test generalization scales with (a) number of distinct physical environments/scenes, (b) number of robot embodiments, and (c) demonstrations per task—testing the hypothesis that **scene & object diversity** has a far steeper scaling exponent than repeated demos in one lab.
4. **Separating System 2 (VLM) and System 1 (Action Expert) scaling laws:** Fit decoupled scaling curves for the VLM backbone size $N_{\text{VLM}}$ vs. the continuous flow Action Expert size $N_{\text{action}}$ under knowledge insulation to find the compute-optimal parameter split for real-time 50 Hz control.
