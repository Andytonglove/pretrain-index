---
id: openai
name: OpenAI
region: United States
openness: hybrid
primary_accelerators:
  - NVIDIA V100 / A100 (legacy Azure supercomputers)
  - NVIDIA H100 80GB SXM5 (Azure ND H100 v5 & multi-cloud)
  - NVIDIA GB200 NVL72 (Azure ND GB200 v6 & Stargate)
interconnects:
  - NVLink 4 / NVLink 5 + NVSwitch
  - NVIDIA Quantum-2 NDR InfiniBand (400G)
  - NVIDIA Quantum-X800 InfiniBand (800G)
flagship_models:
  - GPT-2 (2019)
  - GPT-3 175B (2020)
  - GPT-4 (2023)
  - DALL-E 3 (2023)
  - GPT-4o (2024)
  - o1 / o3 / o4-mini (2024–2025)
  - GPT-4.5 (2025)
  - gpt-oss-120b / gpt-oss-20b (2025)
summary: Closed-frontier pioneer co-designing massive Azure InfiniBand supercomputers (scaling from V100/A100 to H100/GB200 NVL72 and the Stargate initiative) while creating Triton, scaling laws, μP hyperparameter transfer, TopK SAEs at 16M latents, and returning to open weights with MXFP4-quantized gpt-oss MoE reasoning models.
hardware_fleet:
  - cluster_or_fleet: Early Azure AI Supercomputer (GPT-3 / GPT-4 era)
    accelerators: NVIDIA V100 (GPT-3, 10,000 GPUs disclosed) → A100 (GPT-4 era; exact count undisclosed)
    scale: 10,000+ V100s (2020 Azure build); GPT-4 cluster size undisclosed (public reports cite tens of thousands of A100s)
    interconnect: InfiniBand (exact generation varied by phase)
    frameworks:
      - Custom distributed training stack
      - Triton kernels
    models:
      - GPT-3 175B
      - GPT-4
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Azure ND H100 v5 Supercomputers
    accelerators: NVIDIA H100 80GB SXM5 (8 GPUs/VM)
    scale: Undisclosed total GPU count across Azure regions
    interconnect: NVLink 4 + NVSwitch intra-node; 3.2 Tbps/VM Quantum-2 NDR 400G InfiniBand scale-out
    frameworks:
      - Triton
      - Undisclosed internal PyTorch/CUDA distributed stack
    models:
      - GPT-4o
      - o1 / o3 series
      - GPT-4.5
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: gpt-oss Open-Weight Training Fleet (cloud/fabric undisclosed)
    accelerators: NVIDIA H100 GPUs (exact SKU, cloud provider, and interconnect undisclosed in arXiv:2508.10925)
    scale: 2.1M H100-hours for gpt-oss-120b
    interconnect: Undisclosed
    frameworks:
      - PyTorch
      - Triton (expert-optimized kernels)
    models:
      - gpt-oss-120b / 20b
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Azure ND GB200 v6 & Stargate Initiative
    accelerators: NVIDIA GB200 NVL72 Grace Blackwell liquid-cooled racks
    scale: Multi-GW multi-partner buildout announced under Stargate (SoftBank, Oracle, MGX) alongside Azure GB200 deployments; exact live chip counts per model undisclosed
    interconnect: NVLink 5 + Quantum-X800 InfiniBand (800G class)
    frameworks:
      - Undisclosed
    models:
      - Next-generation frontier training & reasoning workloads
    evidence_tier: T4_practitioner_lore
signature_techniques:
  - triton-tile-compiler-kernel-codesign
  - mup-and-completep
  - critical-batch-size-and-batch-warmup
  - sae-monosemanticity-and-circuit-tracing-diagnostics
  - vlm-dense-recaptioning-and-ocr-data-curation
  - attention-sinks-and-quiet-softmax
  - bpe-and-vocab-scaling
recipes:
  - gpt-2-stack
  - gpt-3-stack
sources:
  - title: An Empirical Model of Large-Batch Training
    url: https://arxiv.org/abs/1812.06162
    kind: paper
  - title: Language Models are Unsupervised Multitask Learners (GPT-2)
    url: https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf
    kind: paper
  - title: Scaling Laws for Neural Language Models
    url: https://arxiv.org/abs/2001.08361
    kind: paper
  - title: Language Models are Few-Shot Learners (GPT-3)
    url: https://arxiv.org/abs/2005.14165
    kind: paper
  - title: Tensor Programs V — Tuning Large Neural Networks via Zero-Shot Hyperparameter Transfer (μP)
    url: https://arxiv.org/abs/2203.03466
    kind: paper
  - title: GPT-4 Technical Report
    url: https://arxiv.org/abs/2303.08774
    kind: paper
  - title: Improving Image Generation with Better Captions (DALL-E 3)
    url: https://cdn.openai.com/papers/dall-e-3.pdf
    kind: paper
  - title: Scaling and Evaluating Sparse Autoencoders (16M Latents on GPT-4)
    url: https://arxiv.org/abs/2406.04093
    kind: paper
  - title: OpenAI Triton Repository
    url: https://github.com/openai/triton
    kind: repository
  - title: Learning to Reason with LLMs (o1)
    url: https://openai.com/index/learning-to-reason-with-llms
    kind: blog
  - title: Announcing The Stargate Project
    url: https://openai.com/index/announcing-the-stargate-project
    kind: blog
  - title: Introducing gpt-oss
    url: https://openai.com/index/introducing-gpt-oss
    kind: blog
  - title: gpt-oss-120b & gpt-oss-20b Model Card / Technical Report
    url: https://arxiv.org/abs/2508.10925
    kind: paper
---

## Hardware Fleet & Interconnect Topology

OpenAI historically co-designed dedicated InfiniBand GPU supercomputers inside **Microsoft Azure** — transitioning through V100, A100, **H100 (`ND H100 v5`)**, and **GB200 NVL72 (`ND GB200 v6`)** — before launching the multi-partner **Stargate** infrastructure initiative (with SoftBank, Oracle, and MGX) to scale beyond single-cloud power and datacenter constraints.

| Era / Fleet | Accelerators | Intra-Node / Rack Domain | Scale-Out Fabric | Disclosed Scale | Evidence |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Azure AI Supercomputer (2020)** | NVIDIA V100 | NVLink | High-speed InfiniBand | 10,000+ GPUs (public Microsoft milestone) | T3 |
| **GPT-4 Training Fleet (2022–2023)** | NVIDIA A100 (Azure) | NVLink / NVSwitch | InfiniBand | Undisclosed (no official count in `arXiv:2303.08774`) | T4 |
| **Azure `ND H100 v5` Fleet (2023–2025)** | NVIDIA H100 80GB SXM5 (8 GPUs/VM) | NVLink 4 + NVSwitch | **3.2 Tbps/VM** NVIDIA **Quantum-2 NDR 400G InfiniBand** | Undisclosed | T3 |
| **Azure `ND GB200 v6` & Stargate (2025+)** | NVIDIA GB200 NVL72 (liquid-cooled Grace Blackwell) | **NVLink 5** + NVSwitch | **Quantum-X800 InfiniBand** (800G class) | Stargate announced as multi-partner US buildout; exact per-run GPU counts undisclosed | T3/T4 |

### Compiler & Software Contributions
- **Triton (`github.com/openai/triton`):** OpenAI authored the Python-like tile-based GPU language and MLIR-backed compiler widely adopted across the entire industry for fused FlashAttention, MoE, FP8/FP4 quantization, and custom normalization kernels without hand-writing low-level CUDA PTX.
- **Internal Stack Opacity:** OpenAI does not disclose its internal distributed training framework, checkpointing storage fabric, failure-recovery software, or exact parallelism layout (`TP/PP/CP/EP/DP`) for flagship proprietary models.

## Niche & Signature Pre-Training Techniques

- **Predictable Scaling at ≤1/1,000× Compute (`GPT-4`, `arXiv:2303.08774`):** Built an internal deep-learning optimization stack capable of forecasting GPT-4's final cross-entropy loss and key benchmark scores (e.g., HumanEval) from experimental runs consuming **$\le 1/1{,}000\text{th}$** of the flagship run's compute — extending earlier power-law scaling (`arXiv:2001.08361`), critical batch-size noise scales (`arXiv:1812.06162`), and **µP zero-shot hyperparameter transfer** (`arXiv:2203.03466`, **led by Microsoft Research**, co-authored with OpenAI).
- **Dense Synthetic Recaptioning (`DALL-E 3`):** Showed that noisy web alt-text severely limits text-image adherence; training a bespoke image captioner to re-caption the entire pre-training image corpus with rich, faithful descriptions unlocked dramatic prompt-following gains without changing the base diffusion architecture.
- **K-Sparse (TopK) Autoencoders at 16M Latents (`arXiv:2406.04093`):** Replaced fragile $L_1$ sparsity penalties with a direct **TopK activation** (`k`-sparse autoencoder) paired with auxiliary dead-latent revival loss and initialization tweaks, mapping clean SAE scaling laws up to a **16-million-latent autoencoder trained on 40B tokens of GPT-4 activations**.
- **Inference-Time Reasoning Scaling (`o1` / `o3` paradigm):** Pivoted frontier scaling beyond pure next-token pre-training FLOPs toward reinforcement learning over internal chain-of-thought reasoning traces, trading test-time compute smoothly for accuracy on math, code, and science.
- **`gpt-oss-120b` & `gpt-oss-20b` Open-Weight Architecture (`arXiv:2508.10925`, Aug 2025):** OpenAI's first major Apache 2.0 open-weight release since GPT-2 exposed concrete modern OpenAI design choices (trained on H100 GPUs with PyTorch/Triton; cloud/fabric undisclosed):
  - **`gpt-oss-120b`:** ~117B total / **5.1B active** params (Top-4 out of 128 MoE experts across 36 layers), **131K context (`131,072` tokens)** via **YaRN RoPE** (`factor=32` from released HF `config.json`, i.e., `131,072 / 4,096`), tokenizer **`o200k_harmony`** (superset of GPT-4o / o4-mini vocab).
  - **`gpt-oss-20b`:** ~21B total / **3.6B active** params (Top-4 out of 32 experts across 24 layers), **131K context (`131,072` tokens)**.
  - **Attention Tricks:** Adopts **alternating sliding-window attention (128-token window) and full causal GQA**, plus **learned per-head softmax attention sinks** to stabilize long-context attention allocation.
  - **Native MXFP4 MoE Quantization:** MoE weights quantized to OCP **MXFP4** (`E2M1` + 8-bit shared block exponent) during post-training, allowing `gpt-oss-120b` to serve on a **single 80 GB GPU** (e.g., H100/MI300X class) and `gpt-oss-20b` inside **16 GB**.

## Operational Reliability & Cluster Lessons

- **Zero Public Fault / Goodput Telemetry:** OpenAI has not published MTBF, unexpected interruption counts, hardware failure breakdowns, SDC rates, MFU, or goodput figures for GPT-3, GPT-4, GPT-4o, o1/o3, GPT-4.5, or `gpt-oss`.
- **Silent-Bug Forecasting Payoff:** The `GPT-4 Technical Report` notes that achieving predictable scaling across three orders of magnitude required substantial infrastructure debugging to catch subtle numerical and optimization bugs *before* committing the full flagship run — demonstrating that small-scale forecasting pipelines double as pre-training regression tests.
- **Unverified Frontier Hardware Limits:** Secondary reporting frequently discusses "Stargate" as a \$100B+ / multi-GW multi-phase buildout, and describes GPT-4 as a multi-expert MoE trained on A100s; **none of those specific architecture or dollar/chip-count estimates are officially confirmed in primary OpenAI technical reports**.

## Disclosure Boundaries

- **Primary verified (`T1`–`T3`):** GPT-2 & GPT-3 recipes, scaling laws (`arXiv:2001.08361`), critical batch size (`arXiv:1812.06162`), µP (`arXiv:2203.03466`), GPT-4 predictable-scaling disclosure ($\le 1/1{,}000\text{th}$ compute), DALL-E 3 synthetic recaptioning, TopK SAE scaling (`arXiv:2406.04093`, 16M latents / 40B tokens), Triton compiler (`openai/triton`), Azure `ND H100 v5` / `ND GB200 v6` infrastructure specs, Stargate official announcement, and full **`gpt-oss-120b` / `gpt-oss-20b`** weights & architecture (`arXiv:2508.10925`).
- **Secondary / unconfirmed reporting (`T4`):** Specific GPU counts for GPT-4 / GPT-4o / o1 / GPT-4.5, internal rumors of GPT-4 expert count / parameter count, and external Stargate cost/GW timelines beyond official announcements.
- **Genuinely undisclosed:** Architecture, parameter/expert counts, token budgets, data recipes, precision formats (FP8/FP4), parallelism layouts, optimizer hyperparameters, and fault/goodput telemetry for **GPT-4, GPT-4o, o1/o3/o4, GPT-4.5**, and subsequent closed flagship models.
