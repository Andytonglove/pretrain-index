---
id: interleaved-multimodal-scaling-laws
name: Predictive Scaling Laws for Interleaved Native Multimodal Pre-Training
status: active-frontier
modalities:
  - text
  - vision
  - audio
  - video
  - multimodal
scale_regimes:
  - small-mid
  - large
  - frontier
related_techniques:
  - early-fusion-native-multimodal-chameleon
  - transfusion-and-bagel-unified-ar-diffusion
  - vit-and-navit-native-resolution
  - interleaved-text-speech-pretraining
  - discrete-visual-tokenizers-vqgan-lfq-fsq
  - moe-granularity-scaling-laws
  - data-mixing-scaling-laws
  - chinchilla-isoflop-scaling
  - qk-norm
summary: "Unimodal Chinchilla laws fail to capture cross-modal synergy vs. competition, token ratios, and encoder-free vs. adapter trade-offs when pre-training interleaved text, image, audio, and video models jointly from scratch."
---

## Problem Statement

Frontier models increasingly ingest and generate interleaved text, images, audio, and video inside a single unified backbone (`early-fusion-native-multimodal-chameleon`, `transfusion-and-bagel-unified-ar-diffusion`, `interleaved-text-speech-pretraining`). Yet practitioners still lack predictive scaling laws answering basic allocation questions before committing frontier compute:

- Given fixed total FLOPs `C`, what fraction of tokens and parameters should be allocated to text vs. vision vs. audio vs. video?
- When do modalities *reinforce* each other (positive transfer) vs. *compete* for shared trunk capacity (interference/modality tax)?
- Under what conditions does sparse MoE routing or unified encoder-free patch ingestion outperform dense trunks with specialized pretrained encoders (`vit-and-navit-native-resolution`, `discrete-visual-tokenizers-vqgan-lfq-fsq`)?

## Why Prior Attempts Stalled

- **Unimodal laws assume homogeneous gradients:** Classic `chinchilla-isoflop-scaling` treats every token as identically informative and identically noisy; in reality, continuous/high-entropy visual and audio signals exhibit starkly different loss scales, redundancy, and convergence rates than discrete text tokens.
- **Early synergy/competition studies stayed narrow:** Foundational scaling work such as [Aghajanyan et al. (2023)](https://arxiv.org/abs/2301.03728) mapped two-modality competition and synergy terms, while [Chameleon](https://arxiv.org/abs/2405.09818) exposed severe early-fusion optimization instabilities (requiring `qk-norm` and norm hygiene) that confounded clean controlled ablations across scales.
- **Late-fusion shortcuts obscure true laws:** Bolting frozen encoders onto a completed LLM produces competitive benchmarks cheaply but hides how joint from-scratch gradients reshape shared representations. Larger empirical sweeps (e.g., [Shukor et al. 2025](https://arxiv.org/abs/2504.07951), scaling early-fusion dense vs. MoE across hundreds of runs) are only beginning to quantify native multimodal behavior at small/mid scale.
- **Incompatible objective losses:** Balancing autoregressive cross-entropy on text against discrete visual/audio codebook CE or continuous diffusion/flow velocity MSE (`transfusion-and-bagel-unified-ar-diffusion`) lacks a principled dimensionless normalization comparable to text BPB.

## Candidate Hypotheses for Agents to Test

1. **Multi-way synergy/competition matrix with MoE:** Fit additive interaction terms across 3+ interleaved modalities jointly across dense and fine-grained MoE backbones (`moe-granularity-scaling-laws`), testing whether sparse routing automatically decouples competing modality gradients without modality-specific hard routing.
2. **Encoder-free vs. frozen/joint encoder IsoFLOP curves:** Compare direct raw-patch/waveform ingestion against pretrained frozen encoders and discrete visual tokenizers (`discrete-visual-tokenizers-vqgan-lfq-fsq`) at **matched total end-to-end FLOPs** (including encoder pre-training cost and token count expansion).
3. **Gradient-norm-balanced multi-objective weighting:** Replace static scalar loss weights between text CE and visual/audio losses with dynamic gradient-norm or uncertainty-scaled weighting, measuring whether optimal data-mixing ratios (`data-mixing-scaling-laws`) stabilize across scales.
4. **Cross-modal transfer vs. catastrophic interference ladder:** Track unimodal text-only and vision-only reference curves alongside joint interleaved runs from `300M` to `10B+` to determine if the "modality tax" shrinks or reverses past a critical capacity threshold.
