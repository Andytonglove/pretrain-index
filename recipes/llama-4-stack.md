---
id: llama-4-stack
name: "Llama 4 (2025) Native Multimodal MoE + iRoPE Stack"
year: 2025
scale_regime: frontier
modalities:
  - text
  - vision
  - video
params_total: "109B (Scout) / 400B (Maverick) / ~2T (Behemoth)"
params_active: "17B (Scout/Maverick) / 288B (Behemoth)"
tokens: "40T (Scout) / 22T (Maverick) / 30T+ (Behemoth)"
summary: "Meta's pivot from dense Llama 3 to early-fusion native multimodal MoE: interleaves RoPE and NoPE layers (iRoPE), uses FP8 training, and codistills Scout (16 experts, 10M ctx) and Maverick (128+1 experts) from Behemoth."
techniques:
  - early-fusion-native-multimodal-chameleon
  - nope-and-hybrid-irope
  - fine-grained-and-shared-experts-moe
  - pretraining-logit-distillation
  - qk-norm
  - grouped-query-attention
  - pre-ln-rmsnorm
  - swiglu-and-gated-ffns
  - adamw-decoupled
sources:
  - title: "The Llama 4 herd: The beginning of a new era of natively multimodal AI innovation"
    url: "https://ai.meta.com/blog/llama-4-multimodal-intelligence/"
    kind: blog
---

## Stack Overview

Llama 4 marks Meta's architectural shift from dense Llama 3 (`llama-3-stack`) to sparse, early-fusion natively multimodal Mixture-of-Experts models trained with FP8 precision and teacher codistillation.

- **Model Herd & Sparsity:**
  - **Scout:** 109B total / 17B active across **16 routed experts + 1 shared expert**, targeting 10M-token context and single-H100 quantized serving.
  - **Maverick:** ~400B total / 17B active across **128 routed experts + 1 shared expert** (alternating dense and MoE layers), targeting 1M context.
  - **Behemoth (teacher):** ~2T total / 288B active across 16 experts, used as a distillation teacher for Scout and Maverick.
- **Attention & Position:** `nope-and-hybrid-irope` (**iRoPE** — interleaved RoPE and NoPE layers without positional embeddings) combined with `grouped-query-attention`, inference-time temperature scaling on NoPE layers for extreme length generalization (up to 10M tokens on Scout), and `qk-norm`.
- **Native Multimodal Fusion:** `early-fusion-native-multimodal-chameleon` integrates text and visual tokens into a unified model backbone via an updated MetaCLIP-derived vision encoder processed jointly over large text, image, and video mixtures (~200 languages).
- **Training Recipe:** FP8 training for throughput (reported ~390 TFLOPs/GPU on Behemoth across 32K GPUs), massive token budgets (~40T Scout, ~22T Maverick), **MetaP** hyperparameter transfer across widths/depths/batch sizes, and online `pretraining-logit-distillation` from Behemoth using a weighted soft/hard target loss.

## Key Differentiators vs Prior Era

- Adopted sparse MoE (`fine-grained-and-shared-experts-moe`) with alternating dense/MoE layers and a shared expert, decoupling active FLOPs (17B) from total parameter capacity (109B–400B).
- Deployed `nope-and-hybrid-irope` at frontier scale to break the RoPE length-extrapolation bottleneck and claim 10M-token context handling in Scout.
- Integrated early-fusion native multimodality and continuous online codistillation from a 2T-parameter teacher directly inside pre-training rather than grafting vision adapters afterward.

## Known Unablated / Confounded Choices

- Published as a release blog rather than a full technical report: exact routing balancing rules, optimizer hyperparameters, FP8 scaling granularity (removed `fp8-blockwise-training` from `techniques:`; public FBGEMM evidence points toward rowwise/dynamic FP8 rather than confirmed DeepSeek-style `1×128`/`128×128` blockwise FP8), and exact MetaP equations are not fully disclosed.
- Scout vs Maverick differ simultaneously in expert count (16 vs 128), total parameters (109B vs 400B), token budget (40T vs 22T), and layer interleaving, making it difficult to isolate MoE granularity effects from data-budget differences.
