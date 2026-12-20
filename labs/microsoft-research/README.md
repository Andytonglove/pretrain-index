---
id: microsoft-research
name: Microsoft Research (Phi, BitNet & DeepSpeed)
region: United States (Global)
openness: open-weights
primary_accelerators:
  - NVIDIA H100
  - Microsoft Maia 200 (SDLA custom accelerator)
interconnects:
  - Azure InfiniBand (Quantum-2 NDR)
flagship_models:
  - Phi-4-14B (2024) & Phi-4-reasoning / Mini-Reasoning (2025)
  - Phi-4-reasoning-vision-15B (2026)
  - Phi-3-Mini / Small / Medium (2024)
  - BitNet b1.58 2B4T (2025) & BitNet-Embedding-0.6B/270M (2026)
  - Phi-1 / Phi-2 (2023)
summary: Pioneers data-centric synthetic textbook pre-training (Phi-1 to Phi-4 and Phi-4 reasoning/vision), native 1.58-bit ternary LLMs/embeddings trained from scratch (BitNet), Maia 200 SDLA custom AI silicon (10.1 PF FP4 / 5.1 PF FP8 / 7 TB/s), Dion/Dion3 orthogonal optimizers, and the DeepSpeed distributed stack (ZeRO, ZeRO++, Ulysses).
hardware_fleet:
  - cluster_or_fleet: Azure H100 Training Cluster (Phi-4-14B)
    accelerators: NVIDIA H100 80GB
    scale: 1,920 GPUs (× 21 days)
    interconnect: Undisclosed in Phi-4 report (Azure H100 fabric)
    frameworks:
      - DeepSpeed (ZeRO / ZeRO++ / Ulysses ecosystem)
      - PyTorch
    models:
      - Phi-4-14B
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Azure H100 Reference Cluster (Phi-3-Mini)
    accelerators: NVIDIA H100 80GB
    scale: 512 GPUs (documented reference)
    interconnect: Undisclosed in Phi-3 report
    frameworks:
      - PyTorch
      - DeepSpeed
    models:
      - Phi-3-Mini (3.8B)
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: BitNet b1.58 2B4T Pre-Training Run
    accelerators: Undisclosed (trained over 4T tokens)
    scale: Undisclosed
    interconnect: Undisclosed
    frameworks:
      - PyTorch
      - bitnet.cpp (inference)
    models:
      - BitNet b1.58 2B4T (2.4B total params)
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Microsoft Maia 200 Custom AI Accelerator (SDLA)
    accelerators: Maia 200 (10,145 TFLOP/s FP4, 5,072 TFLOP/s FP8, 750W TDP, 7 TB/s HBM BW)
    scale: Rack/pod scale-out architecture (exact deployed fleet count undisclosed)
    interconnect: Software Defined Locally Accessed Dataflow Architecture (SDLA)
    frameworks:
      - Custom explicitly programmed dataflow stack
    models:
      - Large-scale AI acceleration / inference workloads
    evidence_tier: T3_production_adopted
signature_techniques:
  - zero-fsdp-sharding
  - zero-plusplus-quantized-collectives
  - zero-offload-infinity-cpu-nvme
  - context-parallelism-ring-ulysses
  - synthetic-textbook-rephrasing
  - bitnet-158-qat-from-scratch
  - relu-squared-activation
  - rope-and-context-extension
  - dion-and-dion2-distributed-orthonormalized
  - dion3-nordion2-full-stack-orthogonal
recipes: []
sources:
  - title: "Textbooks Are All You Need (Phi-1)"
    url: https://arxiv.org/abs/2306.11644
    kind: paper
  - title: "Phi-3 Technical Report"
    url: https://arxiv.org/abs/2404.14219
    kind: paper
  - title: "Phi-4 Technical Report"
    url: https://arxiv.org/abs/2412.08905
    kind: paper
  - title: "The Era of 1-bit LLMs (BitNet b1.58)"
    url: https://arxiv.org/abs/2402.17764
    kind: paper
  - title: "BitNet b1.58 2B4T Technical Report"
    url: https://arxiv.org/abs/2504.12285
    kind: paper
  - title: "Microsoft BitNet / bitnet.cpp Repository"
    url: https://github.com/microsoft/BitNet
    kind: repository
  - title: "BitNet b1.58 2B4T Model Card"
    url: https://huggingface.co/microsoft/bitnet-b1.58-2B-4T
    kind: docs
  - title: "ZeRO: Memory Optimizations Toward Training Trillion Parameter Models"
    url: https://arxiv.org/abs/1910.02054
    kind: paper
  - title: "ZeRO++: Extremely Efficient Collective Communication for Giant Model Training"
    url: https://arxiv.org/abs/2306.10209
    kind: paper
  - title: "DeepSpeed-Ulysses: System Optimizations for Enabling Training Extreme Long Sequence Transformer Models"
    url: https://arxiv.org/abs/2309.14509
    kind: paper
  - title: "Dion: Distributed Orthonormalized Updates"
    url: https://arxiv.org/abs/2504.05295
    kind: paper
  - title: "Dion3: Full-Stack Orthogonal Updates"
    url: https://arxiv.org/abs/2608.11612
    kind: paper
  - title: "microsoft/dion Official Repository (Dion, Dion2, Dion3 / NorDion2)"
    url: https://github.com/microsoft/dion
    kind: repository
  - title: "Maia 200: A Software Defined Dataflow System for Large-scale AI Acceleration"
    url: https://arxiv.org/abs/2608.24664
    kind: paper
  - title: "Phi-4-reasoning Technical Report"
    url: https://arxiv.org/abs/2504.21318
    kind: paper
  - title: "Phi-4-Mini-Reasoning: Exploring the Limits of Small Reasoning Language Models in Math"
    url: https://arxiv.org/abs/2504.21233
    kind: paper
  - title: "Phi-4-reasoning-vision-15B Technical Report"
    url: https://arxiv.org/abs/2603.03975
    kind: paper
  - title: "microsoft/Phi-4-reasoning-vision-15B Model Card"
    url: https://huggingface.co/microsoft/Phi-4-reasoning-vision-15B
    kind: docs
  - title: "microsoft/BitNet-Embedding-0.6B Model Card"
    url: https://huggingface.co/microsoft/BitNet-Embedding-0.6B
    kind: docs
  - title: "microsoft/BitNet-Embedding-270M Model Card"
    url: https://huggingface.co/microsoft/BitNet-Embedding-270M
    kind: docs
---

## Hardware Fleet & Interconnect Topology

Microsoft Research runs Phi and BitNet pre-training on Microsoft Azure GPU infrastructure, while shipping DeepSpeed as an open-source distributed runtime used across the broader ecosystem:

- **Phi-4-14B (`arXiv:2412.08905`):** Trained on **1,920 NVIDIA H100-80G GPUs** for **21 days** (Oct–Nov 2024) over **9.8 trillion tokens**.
- **Phi-3 family (`arXiv:2404.14219`):** Scaled from the mobile-oriented **3.8B Mini** (benchmarked on a **512-H100** cluster reference) to Small, Medium, and Vision variants supporting **128K context**.
- **BitNet b1.58 2B4T (`arXiv:2504.12285`):** Pre-trained from scratch at **~2B (2.4B total) parameters** over **4 trillion tokens**; exact accelerator count, hardware SKU, and interconnect fabric are not disclosed in the technical report.
- **Maia 200 Custom AI Accelerator (`arXiv:2608.24664`, Aug 25, 2026):** Microsoft's *Software Defined Locally Accessed Dataflow Architecture (SDLA)* system — **10,145 TFLOP/s FP4**, **5,072 TFLOP/s FP8**, **750W TDP**, **7 TB/s HBM bandwidth** — using explicitly programmed, data-movement-centric dataflow engines targeting large-scale AI acceleration and inference efficiency.
- **Interconnect & storage disclosures:** Exact pod topology, RDMA congestion settings, switch fabric counts, and checkpoint storage tier details are **undisclosed** in the Phi-3, Phi-4, and BitNet b1.58 2B4T reports.
- **DeepSpeed systems lineage:**
  - **ZeRO** (`arXiv:1910.02054`): Stages 1/2/3 partitioning of optimizer states, gradients, and parameters.
  - **ZeRO++** (`arXiv:2306.10209`): Adds block-quantized weight all-gather (`qwZ`), hierarchical cross-node weight partitioning (`hpZ`), and quantized gradient all-to-all (`qgZ`), cutting collective communication volume by **up to 4×** on bandwidth-constrained clusters (`zero-plusplus-quantized-collectives`).
  - **DeepSpeed-Ulysses** (`arXiv:2309.14509`): Attention-head / sequence parallelism via all-to-all collectives, maintaining constant per-device communication overhead as sequence lengths scale toward million-token contexts.

## Niche & Signature Pre-Training Techniques

1. **Seed-Curated Synthetic Textbook & Multi-Agent Rewrite Pre-Training (`Phi-1` → `Phi-4`):**
   - Originated with *Textbooks Are All You Need* (`Phi-1`, 1.3B, `arXiv:2306.11644`), replacing raw web volume with aggressively filtered and LLM-synthesized educational prose.
   - Scaled in **Phi-4-14B** (`arXiv:2412.08905`) to **~50 distinct synthetic dataset types** built through multi-stage, multi-agent prompting pipelines grounded in curated seed material (academic books, Q&A, filtered web). Synthetic data accounts for a large fraction of the **9.8T-token** curriculum (~40% reported in curriculum summaries) alongside filtered public-domain web text.
   - **Pre-training vs. post-training boundary:** **Pivotal Token Search (PTS)** introduced in the Phi-4 Technical Report is explicitly a **post-training DPO technique** (identifying exact decision tokens that flip a reasoning rollout from correct to incorrect to focus preference gradients), **not** a pre-training loss modification.

2. **Native 1.58-Bit Ternary Pre-Training (`BitNet b1.58 2B4T`):**
   - Uses **W1.58A8** quantization from step 0 (`arXiv:2504.12285`, building on `arXiv:2402.17764`): weights are quantized via *absmean* scaling into `{-1, 0, +1}` inside `BitLinear` layers; activations are quantized to INT8 via per-token *absmax*; updates flow through a Straight-Through Estimator (STE) into BF16/FP32 master weights.
   - **Architecture modifications required for ternary stability:**
     - **Squared ReLU (`ReLU²`)** replaces SwiGLU to induce activation sparsity and better quantization behavior.
     - **SubLN** adds an extra RMSNorm before output projections to keep low-precision gradient magnitudes bounded.
     - **Zero bias terms** across linear and normalization layers; RoPE positional encoding; Llama 3 tokenizer (128,256 vocab).
   - **Deployment artifact:** Packed weights occupy **~0.4 GB**, shipped alongside `bitnet.cpp` (`github.com/microsoft/BitNet`) for CPU-efficient ternary inference.

3. **Communication-Quantized Distributed Primitives (`ZeRO++` & `Ulysses`):**
   - Rather than assuming uniform high-bandwidth InfiniBand fabrics, MSR's systems group optimizes for cross-node bandwidth bottlenecks using quantized collectives (`ZeRO++`) and head-sharded all-to-all attention (`Ulysses`), enabling both long-context pre-training and larger effective batch sizes on commodity or multi-tenant cloud clusters.

4. **Sharding-Native Orthogonal Optimizers (`Dion` → `Dion2` → `Dion3` / `NorDion2`):**
   - Developed by Microsoft Research NYC (AI Frontiers) with NYU/Princeton/Dao-AILab collaborators (`github.com/microsoft/dion`), the Dion lineage removes Muon's distributed Newton-Schulz bottleneck across FSDP2/DDP/TP clusters.
   - **Dion (`arXiv:2504.05295`):** Uses amortized low-rank power iteration with error feedback for simultaneous DDP/FSDP2/TP sharding.
   - **Dion3 / `NorDion2` (`arXiv:2608.11612`):** Formally supersedes the unpublished Dion2 draft by combining fractional top-ℓ₁ row orthogonalization ($f = 1/4$ or $1/8$, LR transfer $\eta \propto 1/\sqrt{f}$), NorMuon per-neuron normalization, stabilized `float16` Gram Newton-Schulz with `t=3` restart, symmetric CuteDSL Hopper/Blackwell kernels, and shape-grouped megabatching — cutting optimizer step time up to **6.5×** while improving 1B–14B ClimbMix validation loss (`-0.027` CE / `+0.7` pp at 14B).
    - **Late-2026 `microsoft/dion` maintenance (pushed Dec 14, 2026):** PyTorch 2.13 miscompile fix (`#117`), `split_sizes` LR scaling fix (`#113`), per-head/per-block LR docs (`#123`), and DCP weights-only checkpoint constraint (`#129`).

5. **Phi-4 Reasoning & Vision Family (2025–2026) and BitNet 2026 Releases:**
   - **`Phi-4-reasoning` (`arXiv:2504.21318`, Apr 2025):** `14B` SFT + outcome-RL (`Phi-4-reasoning-plus`).
   - **`Phi-4-Mini-Reasoning` (`arXiv:2504.21233`, Apr 2025):** `3.8B` 4-stage recipe (long-CoT mid-training, SFT, Rollout DPO, RLVR).
   - **`Phi-4-reasoning-vision-15B` (`arXiv:2603.03975`, Mar 2026):** Verified `config.json`: `model_type: "phi4-siglip"`, `40L`, `hidden_size=5120`, `intermediate_size=17920`, `40Q/10KV`, `max_position_embeddings=32768`, vision encoder `google/siglip2-so400m-patch16-naflex`, `mm_projector_type: "mlp2x_gelu"`, `min_num_patches=256`, `max_num_patches=3600`, hybrid `<think>` / `<nothink>` modes. *(Confirmed no `Phi-5` release or paper as of Dec 20, 2026.)*
   - **BitNet 2026 (`microsoft/BitNet`, pushed Jul 27, 2026):** Shipped **`BitNet-Embedding-0.6B`** / **`270M`** (Jul 20, 2026) and **`VibeASR.cpp`** (ternary ASR inference runtime, Jul 27, 2026).

## Operational Reliability & Cluster Lessons

- **Synthetic data quality & contamination discipline:** Scaling from 1.3B (`Phi-1`) to 14B (`Phi-4`) shifted the primary engineering bottleneck from GPU memory sharding to **seed curation, multi-agent diversity, and avoiding synthetic mode collapse** across ~50 dataset generators.
- **Quantization-aware stability at multi-trillion-token scale:** Naive ternary QAT degrades or stalls without architectural changes; `BitNet b1.58 2B4T` explicitly pairs `BitLinear` with `ReLU²`, SubLN, and bias removal (plus staged weight decay in the technical report) to train stably to 4T tokens.
- **Undisclosed cluster telemetry:** Microsoft Research does not publicly disclose GPU failure rates, mean time between failures (MTBF), silent data corruption (SDC) detection pipelines, checkpoint cadence, or exact MFU achieved during the 21-day Phi-4-14B run.

## Disclosure Boundaries

- **Primary verified disclosures (`T1`–`T3`):**
  - Phi-4-14B compute budget (`1,920` H100-80G × 21 days, `9.8T` tokens, ~50 synthetic dataset types, and PTS as post-training DPO) from `arXiv:2412.08905`.
  - Phi-3-Mini 512-H100 reference and 128K context family scope from `arXiv:2404.14219`.
  - BitNet b1.58 2B4T architecture (`W1.58A8`, `ReLU²`, SubLN, zero biases, 2.4B total params, `4T` tokens, ~0.4 GB packed footprint, Llama 3 128,256 vocab) from `arXiv:2504.12285`, `github.com/microsoft/BitNet`, and `huggingface.co/microsoft/bitnet-b1.58-2B-4T`.
  - DeepSpeed ZeRO (`arXiv:1910.02054`), ZeRO++ (`arXiv:2306.10209`, up to 4× comm reduction), and Ulysses (`arXiv:2309.14509`).
  - **Maia 200** SDLA specs (`10,145 TFLOP/s` FP4, `5,072 TFLOP/s` FP8, `750W` TDP, `7 TB/s` HBM BW) from `arXiv:2608.24664`.
  - **Phi-4-reasoning** (`arXiv:2504.21318`), **Phi-4-Mini-Reasoning** (`arXiv:2504.21233`), **Phi-4-reasoning-vision-15B** (`arXiv:2603.03975`), and 2026 **BitNet** (`BitNet-Embedding-0.6B/270M`, `VibeASR.cpp`).
- **Secondary / summary nuances (`T4`):**
  - Exact synthetic-vs-organic token ratio inside Phi-4 (~40% synthetic cited in secondary summaries) should be cross-checked per training phase against the full report tables.
- **Undisclosed details:**
  - Exact Azure InfiniBand topology, node counts per leaf switch, checkpoint storage fabric, exact BitNet b1.58 2B4T GPU cluster size/hardware, MFU, MTBF, and exact seed-data licensing details for proprietary synthetic pipelines.
