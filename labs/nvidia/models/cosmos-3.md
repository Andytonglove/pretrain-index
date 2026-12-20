---
id: cosmos-3
lab: nvidia
kind: model
title: Cosmos 3 — Omnimodal Mixture-of-Transformers World Models for Physical AI
year: 2026
summary: NVIDIA's OpenMDW-1.1 Cosmos 3 family unifies language, image, video, audio, and action sequences inside a Mixture-of-Transformers (MoT) world model, accompanied by Cosmos Policy latent-frame control and Interactive World Simulation.
techniques:
  - causal-3d-spatiotemporal-vae
  - discrete-visual-tokenizers-vqgan-lfq-fsq
  - world-action-models-joint-video-action
  - action-conditioned-world-models-genie
  - diffusion-forcing-and-causal-world-rollout
sources:
  - title: "Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning"
    url: https://arxiv.org/abs/2601.16163
    kind: paper
  - title: "Cosmos 3: Omnimodal World Models for Physical AI"
    url: https://arxiv.org/abs/2606.02800
    kind: paper
  - title: "Interactive World Simulation with Cosmos for Physical AI"
    url: https://arxiv.org/abs/2611.06627
    kind: paper
  - title: NVIDIA Launches Cosmos 3 (GTC Taipei May 2026)
    url: https://nvidianews.nvidia.com/news/nvidia-launches-cosmos-3-the-open-frontier-foundation-model-for-physical-ai
    kind: blog
  - title: nvidia/cosmos Repository
    url: https://github.com/nvidia/cosmos
    kind: repository
  - title: NVlabs/cosmos-policy Repository
    url: https://github.com/NVlabs/cosmos-policy
    kind: repository
  - title: Cosmos 3 Research Page
    url: https://research.nvidia.com/labs/cosmos-lab/cosmos3/
    kind: docs
  - title: Interactive World Simulation with Cosmos
    url: https://research.nvidia.com/labs/cosmos-lab/cosmos-simulation/
    kind: docs
---

## Architecture / Hardware Details

Launched at GTC Taipei (May 31, 2026; technical report `arXiv:2606.02800`, Jun 1, 2026), **Cosmos 3** is NVIDIA's open-weight (**OpenMDW-1.1**) frontier omnimodal world foundation model family for physical AI and robotics.

- **Unified Mixture-of-Transformers (MoT):** Jointly models **language, image, video, audio, and action sequences** inside a single MoT architecture rather than separate single-modality predictors.
- **Released Checkpoints (Dec 2026 updates):** Ships tier-specific checkpoints including `Cosmos3-Super`, `Cosmos3-Edge`, and `Cosmos3-H-Dreams` alongside open code at `github.com/nvidia/cosmos`.
- **Cosmos Policy (`arXiv:2601.16163`, Jan 2026):** Demonstrates single-stage post-training of `Cosmos-Predict2` into a visuomotor control and planning policy via **latent frame injection** with zero architectural modifications (`github.com/NVlabs/cosmos-policy`).
- **Interactive World Simulation (`arXiv:2611.06627`, Nov 2026):** Extends Cosmos world modeling toward closed-loop interactive simulation for physical AI environments.

## Key Pre-Training Differences vs. Prior Generation

- **Single-Modality Tokenizers/Predictors → Unified Omnimodal MoT:** Cosmos 1 (`arXiv:2501.03575`) focused on Haar-wavelet/FSQ visual tokenization plus separate Predict/Transfer/Reason models. Cosmos 3 unifies perception, audio, language, video generation, and robot actions under a single Mixture-of-Transformers backbone.
- **Embodied Action Integration:** `Cosmos Policy` and `Cosmos 3` directly treat action sequences as first-class modeling targets alongside visual dynamics, lowering the gap between video world modeling and robotic execution.

## Disclosure Boundaries

- **Verified (`T2`–`T3`):** Official GTC Taipei press release, three arXiv papers (`2601.16163`, `2606.02800`, `2611.06627`), open repositories (`nvidia/cosmos`, `NVlabs/cosmos-policy`), research sites, and OpenMDW-1.1 licensing.
- **Undisclosed:** Internal cluster GPU counts, total training FLOPs/hours, and exact proprietary robotics/simulation mixture proportions for `Cosmos3-Super`, `Cosmos3-Edge`, and `Cosmos3-H-Dreams`.
