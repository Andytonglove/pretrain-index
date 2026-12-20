---
id: zhipu-glm
name: Zhipu AI / Z.ai (GLM)
region: China
openness: open-weights
primary_accelerators:
  - NVIDIA A100 40GB (DGX-A100, GLM-130B)
  - NVIDIA H100 / H800 (GLM-4.5 serving baseline)
  - Huawei Ascend (full-stack GLM-5 adaptation)
interconnects:
  - DGX-A100 cluster fabric (GLM-130B)
  - Huawei Ascend & domestic Chinese accelerator interconnects (GLM-5)
flagship_models:
  - GLM-130B (2022)
  - ChatGLM / GLM-4 (2024)
  - GLM-4.5 / GLM-4.5-Air (2025)
  - GLM-4.6 / GLM-4.7 (2025)
  - GLM-5 / GLM-5.1 / GLM-5.2 / GLM-5.3 / GLM-5.3-Flash (2026)
  - GLM-5V-Turbo / GLM-Image / GLM-OCR (2026)
  - CogView3 / CogView4 / CogVideoX (2024–2025)
summary: "Pioneers of DeepNorm + Embedding Gradient Shrinking (GLM-130B on 96x8 DGX-A100), deep-narrow MoE with Muon and MTP (GLM-4.5), async FP8-rollout RL (slime), domestic Ascend adaptation (GLM-5 with DSA), IndexCache 1M context (GLM-5.2), and natively multimodal GLM-5.3-Flash (glm5_next: 34 KDA + 11 DSA + mHC, 30T tokens)."
hardware_fleet:
  - cluster_or_fleet: GLM-130B DGX-A100 Cluster
    accelerators: NVIDIA A100 40GB (DGX-A100)
    scale: 96 x 8 = ~768 GPUs (~2 months run time)
    interconnect: Standard DGX-A100 cluster interconnect (exact switch topology undisclosed)
    frameworks:
      - SwissArmyTransformer (SAT)
      - Megatron-GLM
    models:
      - GLM-130B (400B EN+ZH tokens, FP16)
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: GLM-4.5 Training & Serving Baseline
    accelerators: Undisclosed for training; H100/H800 & day-0 Huawei Ascend A3/910 documented for serving
    scale: Undisclosed (23T pre-training tokens)
    interconnect: Undisclosed
    frameworks:
      - Megatron-LM
      - SGLang
      - THUDM/slime (BF16 train, online block-wise FP8 rollout)
      - vllm-ascend / xLLM (serving)
    models:
      - GLM-4.5 (355B/32B)
      - GLM-4.5-Air (106B/12B)
      - GLM-4.6 / GLM-4.7
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: GLM-5 Domestic Accelerator Fleet
    accelerators: Huawei Ascend (plus Moore Threads, Hygon, Cambricon, Kunlunxin, MetaX, Enflame ecosystem adaptation)
    scale: Undisclosed (secondary press claims ~100K Ascend 910B chips — unverified [T4])
    interconnect: Undisclosed
    frameworks:
      - THUDM/slime (async RL decoupling rollout and training)
      - Domestic Ascend kernels & serving stack
    models:
      - GLM-5 / GLM-5.1 (744B/~40B active, 28.5T tokens, 200K ctx)
      - GLM-5.2 / GLM-5.3 (native 1M ctx + IndexCache)
      - "GLM-5.3-Flash (320B/18B, 30T MM tokens, glm5_next: 34 KDA + 11 DSA + mHC)"
    evidence_tier: T3_production_adopted
signature_techniques:
  - post-ln-and-deepnorm
  - embedding-gradient-shrinking
  - qk-norm
  - muon-optimizer
  - muon-rms-matching-and-split-qkv
  - partial-rope-fractional-rotation
  - multi-token-prediction
  - deepseek-sparse-attention-dsa
  - indexcache-cross-layer-sparse-index-reuse
  - kimi-delta-attention-kda
  - hyper-connections-mhc
  - grouped-query-attention
  - causal-3d-spatiotemporal-vae
recipes:
  - glm-4-5-stack
  - glm-5-stack
sources:
  - title: "GLM-130B: An Open Bilingual Pre-trained Model"
    url: https://arxiv.org/abs/2210.02414
    kind: paper
  - title: "ChatGLM: A Family of Large Language Models from GLM-130B to GLM-4 All Tools"
    url: https://arxiv.org/abs/2406.12793
    kind: paper
  - title: "GLM-4.5: Agentic, Reasoning, and Coding (ARC) Foundation Models"
    url: https://arxiv.org/abs/2508.06471
    kind: paper
  - title: "GLM-5: from Vibe Coding to Agentic Engineering"
    url: https://arxiv.org/abs/2602.15763
    kind: paper
  - title: "IndexCache: Accelerating Sparse Attention via Cross-Layer Index Reuse"
    url: https://arxiv.org/abs/2603.12201
    kind: paper
  - title: "GLM-5V-Turbo: Toward a Native Foundation Model for Multimodal Agents"
    url: https://arxiv.org/abs/2604.26752
    kind: paper
  - title: "CogVideoX: Text-to-Video Diffusion Models with An Expert Transformer"
    url: https://arxiv.org/abs/2408.06072
    kind: paper
  - title: "CogView3: Finer and Faster Text-to-Image Generation via Relay Diffusion"
    url: https://arxiv.org/abs/2403.05121
    kind: paper
  - title: GLM-5 Model Weights (Hugging Face)
    url: https://huggingface.co/zai-org/GLM-5
    kind: docs
  - title: GLM-5.1 Model Weights (Hugging Face)
    url: https://huggingface.co/zai-org/GLM-5.1
    kind: docs
  - title: GLM-5.1 Official Blog
    url: https://z.ai/blog/glm-5.1
    kind: blog
  - title: GLM-5.2 Model Weights (Hugging Face)
    url: https://huggingface.co/zai-org/GLM-5.2
    kind: docs
  - title: GLM-5.2 Official Blog
    url: https://z.ai/blog/glm-5.2
    kind: blog
  - title: GLM-5.3 Model Weights (Hugging Face)
    url: https://huggingface.co/zai-org/GLM-5.3
    kind: docs
  - title: GLM-5.3 Official Blog
    url: https://z.ai/blog/glm-5.3
    kind: blog
  - title: GLM-5.3-Flash Model Weights & Config (Hugging Face)
    url: https://huggingface.co/zai-org/GLM-5.3-Flash
    kind: docs
  - title: GLM-5.3-Flash Official Blog
    url: https://z.ai/blog/glm-5.3-flash
    kind: blog
  - title: GLM-Image Weights (Hugging Face)
    url: https://huggingface.co/zai-org/GLM-Image
    kind: docs
  - title: GLM-Image Official Blog
    url: https://z.ai/blog/glm-image
    kind: blog
  - title: GLM-OCR Weights (Hugging Face)
    url: https://huggingface.co/zai-org/GLM-OCR
    kind: docs
  - title: GLM-5 GitHub Repository
    url: https://github.com/zai-org/GLM-5
    kind: repository
  - title: THUDM SwissArmyTransformer (SAT) Repository
    url: https://github.com/THUDM/SwissArmyTransformer
    kind: repository
  - title: THUDM slime RL/Post-Training Framework
    url: https://github.com/THUDM/slime
    kind: repository
  - title: THUDM CogView4 Repository
    url: https://github.com/THUDM/CogView4
    kind: repository
---

## Hardware Fleet & Interconnect Topology

Zhipu AI (now Z.ai) spans two distinct hardware eras — classic FP16 stability engineering on A100s and full-stack adaptation to domestic Chinese silicon at 744B MoE scale:

- **GLM-130B (`arXiv:2210.02414`, 2022):** Trained on **96 x NVIDIA DGX-A100 (40GB)** servers (~**768 GPUs**) for ~2 months over `400B` bilingual EN+ZH tokens in FP16 mixed precision using **SwissArmyTransformer (`SAT`)** / Megatron-GLM.
- **GLM-4 / GLM-4.5 / Air (`arXiv:2406.12793`, `arXiv:2508.06471`):** Pre-training cluster sizes are **not publicly disclosed**. GLM-4.5 (`355B` total / `32B` active; `Air`: `106B/12B`, `23T` tokens) trains core weights in **BF16** on **Megatron-LM**, streaming online block-wise **FP8** quantization into **SGLang** rollouts orchestrated by **`THUDM/slime`**. Serving baselines cite `16x H100/H800` (BF16) or `8x H100/H800` (FP8), alongside day-0 **Huawei Ascend** serving (`vllm-ascend`, `xLLM`, Ascend A3/910).
- **GLM-5 (`arXiv:2602.15763`, Feb 2026):** Scales to **`744B` total / `~40B` active** (256 experts, **`80` layers reported in paper prose; `78` main layers + `1` MTP layer in `zai-org/GLM-5/config.json`**, `28.5T` tokens) with **full-stack adaptation to domestic Chinese accelerators** — led by **Huawei Ascend** from low-level kernels through serving frameworks (alongside ecosystem support spanning Moore Threads, Hygon, Cambricon, Kunlunxin, MetaX, and Enflame). Post-training runs on asynchronous **`slime`** decoupling rollout generation from trainer updates. *(Secondary press claims of 100K-chip Ascend 910B clusters are treated strictly as unverified [`T4`].)*

## Niche & Signature Pre-Training Techniques

1. **Embedding Gradient Shrinking (`EGS`, `alpha = 0.1`) + DeepNorm (GLM-130B):** Observed input embedding gradient norms spiking orders of magnitude above Transformer layers immediately before FP16 loss spikes/collapses. Multiplying embedding gradients by **`0.1`** (adapted from CogView) eliminated nearly all collapse events without harming zero-shot accuracy (unlike BLOOM-176B's embedding LayerNorm). Paired with **DeepNorm** across **70 layers** to bound FP16 activation variance.
2. **Historical Note on 2D Positional Encoding:** Although the original GLM framework pioneered **autoregressive blank infilling with 2D Positional Encoding** (inter-span vs. intra-span positions), **GLM-130B itself switched to 1D RoPE** due to schedule constraints; 2D-extended RoPE returned later in ChatGLM derivatives.
3. **GLM-4 Unified 150K Multilingual Tokenizer:** Byte-level BPE trained for Chinese/multilingual text merged with `cl100k_base` (Tiktoken), trained across `10T` tokens with educational re-weighting and `128K/1M` long-context extension.
4. **GLM-4.5 Deliberately Deep-Narrow MoE Shape:** **92 layers** (`3` dense prefix + `89` sparse MoE layers), hidden dim `5120`, `96` attention heads, `160` routed experts + shared expert (`top-8`), trading width for depth at fixed `32B` active parameters to sharpen multi-step reasoning. Combined with **Muon** optimizer on 2D hidden matrices, **`QK-Norm`**, **partial RoPE**, **GQA**, and a dedicated **MoE `MTP` layer** across a 3-stage `23T` curriculum (`15T` general -> `7T` code/reasoning per Fig. 3 / Z.ai release blog -> agentic/long-context mid-training at `128K`, later expanded to `200K` in GLM-4.6).
5. **GLM-5 → GLM-5.3 & `GLM-5.3-Flash` (`glm5_next`) Evolution (see [glm-5-3-flash.md](models/glm-5-3-flash.md)):**
   - **GLM-5 (Feb 2026):** Scales to `744B / ~40B` active (`256` routed experts + `1` shared, `top-8`, `28.5T` tokens) across **`80` layers in `arXiv:2602.15763` prose** (**`num_hidden_layers: 78` + `num_nextn_predict_layers: 1` MTP = 79 total**, `first_k_dense_replace: 3`, `hidden_size: 6144`, `num_attention_heads: 64`, `max_position_embeddings: 202752` in `zai-org/GLM-5/config.json`) — *shallower* than GLM-4.5's 92 layers to trim EP communication overhead, adopting **DeepSeek Sparse Attention (`DSA`)** and async `slime` RL.
   - **`GLM-5.1` (Apr 3, 2026, MIT):** Same `glm_moe_dsa` `78+1`-layer / `256`-expert / `202,752`-ctx architecture (`head_dim: 64`), targeting sustained multi-hundred-round agentic optimization (`SWE-bench Pro 58.4`, `NL2Repo 42.7`).
   - **`GLM-5.2` (Jun 16, 2026, MIT):** Scales `max_position_embeddings` to **native `1M` (`1,048,576`)** (`head_dim: 192`) and introduces cross-layer indexer reuse (**`2.9×`** fewer per-token FLOPs at `1M` ctx, **+20%** MTP acceptance length). *(Note: the HF README labels the link `IndexShare`, but the verified arXiv title of **`arXiv:2603.12201`** is **"IndexCache: Accelerating Sparse Attention via Cross-Layer Index Reuse"**.)*
   - **`GLM-5.3` (Aug 25, 2026, custom `glm-5.3` license):** Same base model as `GLM-5.2` with scaled post-training (native `FP8` `e4m3` `[128, 128]`; `Terminal Bench 3.0: 28.3` vs. `4.6`, `DeepSWE v1.1: 66.9` vs. `46.2`, emergent `CyberGym` capability).
   - **`GLM-5.3-Flash` (Aug 25, 2026, MIT):** Brand-new **natively multimodal** `320B / 18B` backbone (`model_type: "glm5_next"`, **`30T` multimodal tokens**, `1M` ctx, `FP8` `[128, 128]`), converging directly on **Moonshot's `KDA` (`34` layers) + DeepSeek's pooled `DSA` (`11` layers) + DeepSeek's `mHC` (`hc_mult: 4, Sinkhorn=20`)** with `288+1` experts.
6. **Multimodal, Image, OCR & Video Line:**
   - **`GLM-5V-Turbo` (`arXiv:2604.26752`, Apr 29, 2026):** Native foundation model for multimodal agents.
   - **`GLM-Image` (Jan 8, 2026, MIT):** Hybrid **`9B` AR generator** (init from `GLM-4-9B-0414`) + **`7B` single-stream DiT diffusion decoder** with Glyph Encoder and decoupled GRPO post-training.
   - **`GLM-OCR` (Jan 30, 2026):** Open-weight document OCR release.
   - **CogVideoX & CogView3–4:** **CogVideoX** combines a **3D Causal VAE** with an **Expert Transformer using Expert AdaLN** (separate modulation streams for text vs. video inside joint attention). **CogView3** introduced **Relay Diffusion** (cascaded low-res layout -> relay super-resolution). **CogView4-6B** replaced the external T5 encoder with a **GLM-4 language model encoder** for bilingual ZH/EN prompt fidelity and text rendering.

## Operational Reliability & Cluster Lessons

- **Early-Warning Gradient Telemetry (GLM-130B):** Monitoring layer-wise gradient norm ratios caught embedding spikes *prior* to full FP16 divergence, motivating the `alpha = 0.1` gradient shrink.
- **Depth-vs.-EP-Comm Trade-Off (GLM-4.5 → GLM-5):** Stepping down from `92` layers (355B) to `80` layers in paper prose (`78` main + `1` MTP in HF checkpoint, 744B) illustrates how extreme MoE scale shifts optimal depth-to-width balance once per-layer All-to-All dispatch latency dominates.
- **Router/Head Precision Hygiene:** GLM-4.5/slime preserves **BF16** for core training weights while using online block-wise **FP8** quantization for rollouts and FP8 KV cache; low-bit serving recipes leave routers, gating layers, and `lm_head` unquantized to preserve quality.
- **Agentic Thinking Modes (GLM-4.6/4.7):** Expanded native context `128K -> 200K` (~15%–30% fewer output tokens on reasoning/tool tasks) and introduced **Interleaved / Preserved / Turn-level Thinking** for stable multi-turn coding agents.

## Disclosure Boundaries

- **Primary verified (`T1`–`T3`):** GLM-130B (`96 x DGX-A100 40GB`, `400B` tokens, 70 layers, `EGS alpha=0.1`, DeepNorm, 1D RoPE), GLM-4 (`10T` tokens, 150K merged tokenizer), GLM-4.5 (`355B/32B`, `Air 106B/12B`, `92` layers, `160+1` experts, `23T` tokens with `15T` boundary in prose and `7T` code/reasoning in Fig. 3 / Z.ai blog, Muon + QK-Norm + partial RoPE + MTP, BF16 train / FP8 rollout via `slime`), GLM-5 (`744B/~40B`, `80` layers reported in `arXiv:2602.15763` prose / `78` main + `1` MTP in `zai-org/GLM-5/config.json`, `256` experts, `28.5T` tokens, `DSA`, multi-vendor domestic chip adaptation), `GLM-5.1` (Apr 2026), `GLM-5.2` (Jun 2026, native `1M` ctx + `IndexCache` `arXiv:2603.12201`, `2.9×` FLOP reduction), `GLM-5.3` (Aug 2026, post-trained on `GLM-5.2` base), **`GLM-5.3-Flash`** (Aug 2026, MIT, `320B/18B`, `30T` MM tokens, `glm5_next`: `34 KDA + 11 DSA`, `mHC hc_mult=4`, `288+1` experts, `1M` ctx, `FP8`), `GLM-5V-Turbo` (`arXiv:2604.26752`), `GLM-Image` (`9B` AR + `7B` DiT), `GLM-OCR`, and CogVideoX/CogView3–4 architectures.
- **Secondary / unverified (`T4`):** Press claims of `100K`-chip Huawei Ascend 910B training clusters for GLM-5 are not confirmed in the retrieved primary arXiv abstract.
- **Explicitly undisclosed:** Exact pre-training GPU counts, interconnect topologies, MFU, fault rates, and checkpointing intervals for GLM-4, GLM-4.5/4.6/4.7, GLM-5, and CogVideoX/CogView4.
