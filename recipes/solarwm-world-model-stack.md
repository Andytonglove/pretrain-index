---
id: solarwm-world-model-stack
name: "SolarWM (2026) Open 5B–33B Long-Horizon Video World Model Stack"
year: 2026
scale_regime: large
modalities:
  - video
  - world-models
params_total: "5B–33B (4 models across Wan2.2, LTX-2.5, MiniMax-H3)"
params_active: "5B–33B"
tokens: "1.43M canonical clips across 10 datasets (5s training sequences)"
summary: "Fully open data-to-rollout foundation for interactive video world models converting 1.43M clips from 10 datasets into a unified metric-camera/caption/provenance contract, adapting four 5B–33B backbones (Wan2.2, LTX-2.5, MiniMax-H3) via bidirectional adaptation → teacher-forced AR init → DMD for minute-to-hour real-time rollouts from 5s clips."
techniques:
  - long-horizon-memory-world-models
  - camera-pose-and-spatial-memory-world-models
  - action-conditioned-world-models-genie
  - diffusion-forcing-and-causal-world-rollout
  - self-forcing-and-causvid-rollout-distillation
  - rectified-flow-and-logit-normal-sampling
  - progressive-resolution-fps-video-curriculum
  - causal-3d-spatiotemporal-vae
  - dit-and-mmdit-adaln-zero
sources:
  - title: "SolarWM: Open Data and Scalable Training for Long-Horizon Video World Models"
    url: "https://arxiv.org/abs/2609.02886"
    kind: report
---

## Stack Overview

SolarWM provides a reproducible, fully open blueprint (`long-horizon-memory-world-models` — data, pipeline, recipes, weights, and code) bridging pretrained video generators (`wan-2-1-video-stack` descendants, LTX, MiniMax video) to **real-time, minute-to-hour interactive camera-conditioned video world models** trained exclusively on **5-second sequences**.

### 1. Reconfigurable Multi-Source Data Engine (`1.43M` Clips)

Normalizes heterogeneous video sources that ordinarily differ in temporal scale, camera geometry, motion quality, and captioning style into a **single frame-aligned contract**:

- **Scale & Breadth:** **`1.43 million` canonical clips** aggregated from **`10` datasets**.
- **Contract Fields:** Visual observations, **metric camera geometry**, captions, quality metadata, selection decisions, and provenance — cleanly decoupling per-source preprocessing from mixture construction so recipes can be re-mixed and reproduced cleanly.

### 2. Backbone-Native Adaptation (`5B–33B`)

Rather than flattening every generator into a single lowest-common-denominator architecture, SolarWM wraps shared camera-conditioning, training, and inference interfaces around **four `5B–33B` models** spanning three distinct backbones while keeping each backbone's native representations and objectives intact:

- **Wan2.2**
- **LTX-2.5**
- **MiniMax-H3**

### 3. Unified Three-Stage Training Recipe

1. **Bidirectional Adaptation:** Adapts the base bidirectional video generator to the unified metric-camera conditioning interface.
2. **Teacher-Forced Autoregressive Initialization:** Converts bidirectional denoising into causal chunkwise/AR generation (`diffusion-forcing-and-causal-world-rollout`).
3. **Distribution Matching Distillation (DMD):** Compresses multi-step causal sampling for real-time interactive rollout (`self-forcing-and-causvid-rollout-distillation`), generalizing from **5-second training clips** to **minute-to-hour real-time rollouts**.

## Key Differentiators vs Prior Era

- Replaces bespoke, irreproducible single-paper world-model datasets with an **open `1.43M`-clip metric-camera data contract** spanning 10 heterogeneous sources.
- Proves a **backbone-agnostic 3-stage adaptation recipe** works cleanly across **5B–33B** models (`Wan2.2`, `LTX-2.5`, `MiniMax-H3`) without discarding native latent/objective designs.
- Demonstrates **minute-to-hour interactive rollout horizons** extrapolated solely from **5-second training sequences**, directly narrowing the gap documented in `open-problems/world-model-long-horizon-rollout-drift.md`.

## Known Unablated / Confounded Choices

- Per-backbone breakdown of the exact 4 model sizes (`5B–33B`), training GPU-hours, and quantitative drift/revisit scores relative to landmark-memory systems (such as ReWorld, `arXiv:2608.23565`) are not summarized in the `arXiv:2609.02886` abstract.
- Long-horizon rollout coherence over minute-to-hour horizons primarily targets camera-navigated static/scene continuity; dynamic multi-agent object persistence remains an open frontier.
