---
id: moshi-duplex-speech-stack
name: "Moshi Full-Duplex Speech-Text Foundation Stack"
year: 2024
scale_regime: small-mid
modalities:
  - audio
  - text
  - multimodal
params_total: "7B (Helium Temporal Transformer + Depth Transformer + Mimi Codec)"
params_active: "7B"
tokens: "2.1T text tokens + ~7M hours audio pre-training + ~2,000h multi-stream dialogue fine-tuning"
summary: "End-to-end streaming full-duplex spoken dialogue stack combining a 12.5 Hz causal semantic-acoustic RVQ codec (Mimi), a 7B temporal Transformer with an Inner Monologue text stream, and a small Depth Transformer resolving 8 acoustic codebooks per frame at 160–200 ms latency."
techniques:
  - neural-audio-codecs-rvq-mimi
  - delay-pattern-and-hierarchical-audio-lm
  - full-duplex-streaming-speech-moshi
  - interleaved-text-speech-pretraining
  - pre-ln-rmsnorm
  - rope-and-context-extension
  - adamw-decoupled
sources:
  - title: "Moshi: a speech-text foundation model for real-time dialogue"
    url: "https://arxiv.org/abs/2410.00037"
    kind: paper
---

## Stack Overview

Moshi eliminated the traditional cascaded ASR → Text LLM → TTS pipeline in favor of a single streaming neural speech-text model capable of simultaneous listening, speaking, backchanneling, and handling barge-ins:

- **Audio Tokenizer (Mimi):** 12.5 Hz frame rate (80 ms per frame) causal SeaNet + Transformer RVQ codec with **8 codebooks** (`2048` vocab each, `1.1 kbps`). Crucially uses a **split-RVQ** where codebook 1 is distilled from WavLM semantic features and codebooks 2–8 model acoustic detail via adversarial GAN + multi-scale STFT reconstruction losses.
- **Temporal Backbone (Helium 7B):** Pre-trained first on 2.1T text tokens (Pre-LN RMSNorm, RoPE, SwiGLU), then adapted to ingest **parallel streams per 80 ms frame**: Moshi's Inner Monologue text tokens + Moshi's 8 audio tokens + the User's 8 audio tokens summed at each temporal step.
- **Hierarchical Acoustic Decoder (Depth Transformer):** A lightweight (~6-layer) per-frame autoregressive Transformer conditioned on the 7B backbone's hidden state predicts the 1 text token + 8 RVQ audio codebooks sequentially within a single 80 ms frame, paired with an explicit **acoustic delay** (`1–2` frames between semantic codebook 0 and acoustic codebooks 1–7).
- **Inner Monologue Conditioning:** Predicting aligned text tokens slightly *ahead* of acoustic audio tokens dramatically lifts factual coherence and reasoning quality over pure audio-only language modeling while preserving sub-200 ms streaming latency.

## Key Differentiators vs Prior Era (Cascaded ASR+LLM+TTS & AudioLM)

1. **12.5 Hz semantic-acoustic single-stage codec (Mimi):** Cuts audio sequence length by 4–6× compared to 50–75 Hz EnCodec while removing the need for separate semantic and acoustic tokenizers.
2. **True full-duplex multi-stream modeling:** Models both speakers' audio frames simultaneously on every step, naturally supporting overlapping speech, interruptions, and natural turn-taking without a hand-tuned Voice Activity Detector (VAD).
3. **Inner Monologue alignment:** Bridges the intelligence gap between text LLMs and audio LMs by letting the model "think in aligned text tokens" 1–2 frames before vocalizing acoustic tokens.
4. **Depth Transformer + acoustic delay:** Avoids flattening 8 RVQ levels into an 8× longer 100 Hz sequence while accurately capturing intra-frame codebook dependencies.

## Known Unablated / Confounded Choices

- **Text-to-speech pre-training balance:** Moshi initialized its temporal backbone from a 2.1T-token text LM (Helium) before massive audio pre-training, then annealed on synthetic TTS dialogue + real multi-speaker Fisher phone conversations; the exact minimum text-retention ratio required to prevent reasoning forgetting across longer audio runs remains under-ablated publicly.
- **Synthetic multi-stream dialogue fidelity:** Scaling multi-stream conversational data relies heavily on synthetic dialogue generation with simulated overlaps and barge-ins; generalization to noisy far-field room acoustics depends heavily on data augmentation details outside the core architecture.
