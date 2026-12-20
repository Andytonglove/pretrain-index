---
id: ltx-2-audiovisual-stack
name: "LTX-2 (2026) Open 14B Video + 5B Audio Dual-Stream DiT Stack"
year: 2026
scale_regime: large
modalities:
  - video
  - audio
  - multimodal
params_total: "19B (14B video stream + 5B audio stream)"
params_active: "19B"
tokens: "Undisclosed (unified audiovisual training corpus)"
summary: "Open-source (weights + code) unified text-to-audiovisual foundation model pairing an asymmetric dual-stream DiT (14B video + 5B audio) with bidirectional temporal audio-video cross-attention, cross-modality AdaLN timestep sharing, multilingual text conditioning, and modality-aware CFG (modality-CFG)."
techniques:
  - joint-audiovisual-dual-stream-pretraining
  - joint-audiovisual-and-music-diffusion-pretraining
  - dit-and-mmdit-adaln-zero
  - rectified-flow-and-logit-normal-sampling
  - causal-3d-spatiotemporal-vae
  - classifier-free-guidance-and-conditioning-dropout
  - 3d-full-attention-and-mrope-video
  - qk-norm
sources:
  - title: "LTX-2: Efficient Joint Audio-Visual Foundation Model"
    url: "https://arxiv.org/abs/2601.03233"
    kind: report
  - title: "LTX-2 Open Weights (Hugging Face)"
    url: "https://huggingface.co/Lightricks/LTX-2"
    kind: docs
---

## Stack Overview

LTX-2 fills the major 2026 open-source gap left by silent video DiTs such as `wan-2-1-video-stack` by generating **temporally synchronized video and full-band audio** (speech, foley, ambient sound, and emotional cues) inside a single open-weight, open-code foundation model.

- **Asymmetric Dual-Stream DiT (`14B + 5B`):** Rather than forcing symmetric parameter capacity across two modalities with vastly different entropy and bandwidth requirements, LTX-2 implements `joint-audiovisual-dual-stream-pretraining`, allocating **`14B` parameters to the video stream** and **`5B` parameters to the audio stream** to improve training and inference efficiency over symmetric MMDiT layouts.
- **Bidirectional Audio-Video Coupling:** Links the two streams through **bidirectional audio-video cross-attention layers** carrying **temporal positional embeddings** so lip sync, impacts, footsteps, and acoustic events lock tightly to video frames.
- **Cross-Modality AdaLN:** Uses **cross-modality AdaLN** (`dit-and-mmdit-adaln-zero`) for shared timestep conditioning across audio and video streams so both modalities denoise in coherent lockstep.
- **Multilingual Conditioning & `modality-CFG`:** Conditions on a **multilingual text encoder** for broader prompt coverage, and introduces **modality-aware classifier-free guidance (`modality-CFG`)** to independently control audiovisual alignment and per-modality prompt adherence without over-saturating audio or video.
- **Open Release:** All model weights and code are publicly released (`huggingface.co/Lightricks/LTX-2`).

## Key Differentiators vs Prior Era

- First major open-weights video-scale (`19B` total) foundation model delivering **native joint speech + foley + ambient audio + video generation** (versus silent `wan-2-1-video-stack` and `hunyuan-video-stack`).
- Explicitly validates **asymmetric capacity allocation (`14B` video / `5B` audio)** coupled via temporal cross-attention and cross-modality AdaLN rather than parameter-wasteful symmetric streams.
- Replaces single-scalar CFG with **`modality-CFG`**, preventing the common joint-diffusion failure mode where optimal video guidance strength degrades audio naturalness (or vice versa).

## Known Unablated / Confounded Choices

- Exact dataset scale (hours of video/audio), filtering ratios, training compute (GPU-hours/FLOPs), and noise-schedule hyperparameters are not included in the `arXiv:2601.03233` abstract/overview.
- Comparative benchmarks against closed proprietary audiovisual models (e.g., Seedance 2.0, Veo 3.1) lack matched training-compute controls.
