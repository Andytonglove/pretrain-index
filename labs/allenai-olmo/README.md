---
id: allenai-olmo
name: Allen Institute for AI (AI2 — OLMo, OLMoE, Molmo)
region: North America (USA) / Global HPC
openness: open-weights-and-data
primary_accelerators:
  - AMD Instinct MI250X
  - NVIDIA A100 40GB
  - NVIDIA H100 80GB HBM3
interconnects:
  - HPE Slingshot-11
  - InfiniBand 400G (2-tier rail-optimized)
  - Google Cloud GPUDirect-TCPXO
flagship_models:
  - OLMo 1 1B/7B (2024)
  - OLMoE 1B-7B (2024)
  - OLMo 2 7B/13B/32B (2024-2025)
  - OLMo 3 7B/32B & Olmo 3.1 (2025-2026)
  - Olmo Hybrid 7B (2026, Gated DeltaNet)
  - Olmo-Research-Preview-72B-A4B-Base (Dec 2026)
  - FlexOlmo (2025)
  - OlmoEarth v1 / v1.2 / v1.3 (2025-2026)
  - Molmo / Molmo2 / Molmo 3 4B/8B (2024-2026)
summary: Fully open frontier research lab pioneering reproducible, multi-vendor training (AMD MI250X Slingshot-11 on LUMI, NVIDIA A100, H100 rail-opt IB on Jupiter, and H100 GPUDirect-TCPXO on Augusta) plus gold-standard stability recipes (OLMo 2 norm placement, QK-Norm, Z-loss, Dolmino souping) and fully open Dolma 1-3 corpora.
hardware_fleet:
  - cluster_or_fleet: LUMI Supercomputer (CSC Finland)
    accelerators: AMD Instinct MI250X (128 GB dual-chip modules)
    scale: Up to 256 nodes x 4 MI250X (2,048 logical GCDs / 1,024 physical GPUs)
    interconnect: HPE Slingshot-11 + AMD ROCm
    frameworks:
      - PyTorch FSDP (OLMo)
    models:
      - OLMo 1 1B/7B
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: MosaicML Cluster (Australia)
    accelerators: NVIDIA A100 40GB
    scale: 8-GPU nodes (total node count undisclosed in verified summary)
    interconnect: 800 Gbps node interconnect
    frameworks:
      - PyTorch FSDP (OLMo)
    models:
      - OLMo 1 7B (secondary vendor validation)
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Jupiter H100 Cluster
    accelerators: NVIDIA H100 80GB HBM3 (700W, 2x Xeon Platinum 8468, 2 TB DDR5, 18 TB NVMe)
    scale: 1,024 GPUs (128 nodes x 8)
    interconnect: 2-tier rail-optimized 400 Gbps InfiniBand (8x400G = 3.2 Tbps/host)
    frameworks:
      - OLMo / OLMo-core (PyTorch FSDP2)
      - Beaker
    models:
      - OLMo 2 7B/13B
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Augusta (Google Cloud AI Hypercomputer)
    accelerators: NVIDIA H100 80GB
    scale: 1,280 GPUs (160 nodes x 8)
    interconnect: GPUDirect-TCPXO + gVNIC + Jupiter DCN + Titanium
    frameworks:
      - OLMo-core (PyTorch FSDP2 + torch.compile)
      - Beaker
      - Open Instruct (post-training)
    models:
      - OLMo 2 32B (>1,800 tok/s/GPU, ~38% MFU)
      - OLMo 3 7B (~7,700 tok/s/GPU, ~43% MFU) & 32B (~1,960 tok/s/GPU, ~41% MFU; 1,024 dedicated H100s reported in arXiv:2512.13961)
    evidence_tier: T3_production_adopted
signature_techniques:
  - sandwich-ln-and-peri-ln
  - qk-norm
  - z-loss
  - adam-beta2-095-eps-tuning
  - fp32-precision-islands-and-wd-masks
  - midrun-branching-annealing-ab-eval
  - mid-training-annealing-cooldown
  - checkpoint-averaging-wsm
  - dropless-moe-megablocks
  - moe-aux-load-balance-loss
  - moe-router-z-loss
  - sliding-window-and-hybrid-local-global-attention
  - gated-deltanet-linear-attention
  - kimi-delta-attention-kda
  - mup-and-completep
  - rope-and-context-extension
  - document-packing-intra-doc-masking
  - zero-fsdp-sharding
  - silent-data-corruption-and-straggler-mitigation
  - rdma-congestion-control-rail-fabrics
  - swiglu-and-gated-ffns
  - pdf-latex-ocr-math-extraction
  - minhash-and-exact-deduplication
recipes:
  - olmo-2-stack
  - olmo-3-stack
sources:
  - title: "OLMo: Accelerating the Science of Language Models"
    url: https://arxiv.org/abs/2402.00838
    kind: paper
  - title: "Dolma: an Open Corpus of Three Trillion Tokens for Language Model Pretraining Research"
    url: https://arxiv.org/abs/2402.00159
    kind: paper
  - title: allenai/OLMo repository
    url: https://github.com/allenai/OLMo
    kind: repository
  - title: "OLMoE: Open Mixture-of-Experts Language Models"
    url: https://arxiv.org/abs/2409.02060
    kind: paper
  - title: allenai/OLMoE repository
    url: https://github.com/allenai/OLMoE
    kind: repository
  - title: "2 OLMo 2 Furious"
    url: https://arxiv.org/abs/2501.00656
    kind: paper
  - title: OLMo 2 32B blog post
    url: https://allenai.org/blog/olmo2-32B
    kind: blog
  - title: allenai/OLMo-core repository
    url: https://github.com/allenai/OLMo-core
    kind: repository
  - title: "Olmo 3"
    url: https://arxiv.org/abs/2512.13961
    kind: paper
  - title: Olmo 3 blog post
    url: https://allenai.org/blog/olmo3
    kind: blog
  - title: "Molmo and PixMo: Open Weights and Open Data for State-of-the-Art Vision-Language Models"
    url: https://arxiv.org/abs/2409.17146
    kind: paper
  - title: "Molmo2: Open Weights and Data for Vision-Language Models with Video Understanding"
    url: https://arxiv.org/abs/2601.10611
    kind: paper
  - title: Molmo 3 blog post
    url: https://allenai.org/blog/molmo3
    kind: blog
  - title: "Olmo Hybrid: From Theory to Practice and Back"
    url: https://arxiv.org/abs/2604.03444
    kind: paper
  - title: Olmo Hybrid blog post
    url: https://allenai.org/blog/olmo-hybrid
    kind: blog
  - title: "allenai/Olmo-Hybrid-7B Model Card"
    url: https://huggingface.co/allenai/Olmo-Hybrid-7B
    kind: docs
  - title: "allenai/Olmo-3.1-32B-Think Model Card"
    url: https://huggingface.co/allenai/Olmo-3.1-32B-Think
    kind: docs
  - title: "allenai/Olmo-Research-Preview-72B-A4B-Base Model Card"
    url: https://huggingface.co/allenai/Olmo-Research-Preview-72B-A4B-Base
    kind: docs
  - title: "allenai/Molmo3-8B Model Card"
    url: https://huggingface.co/allenai/Molmo3-8B
    kind: docs
  - title: "allenai/dolma3.5_pool Dataset"
    url: https://huggingface.co/datasets/allenai/dolma3.5_pool
    kind: docs
  - title: "FlexOlmo: Open Language Models for Flexible Data Use"
    url: https://arxiv.org/abs/2507.07024
    kind: paper
  - title: "OlmoEarth: Stable Latent Image Modeling for Multimodal Earth Observation"
    url: https://arxiv.org/abs/2511.13655
    kind: paper
  - title: "OlmoEarth v1.2: A more efficient family of OlmoEarth models"
    url: https://arxiv.org/abs/2605.20804
    kind: paper
  - title: "OlmoEarth v1.3: Embeddings"
    url: https://arxiv.org/abs/2610.32294
    kind: paper
  - title: OlmoEarth v1.3 blog post
    url: https://allenai.org/blog/olmoearth-v1-3
    kind: blog
---

## Hardware Fleet & Interconnect Topology

AllenAI (AI2) runs one of the most hardware-diverse open-science training fleets in the field — proving reproducible LLM recipes across **AMD ROCm / Slingshot-11**, **NVIDIA InfiniBand**, and **Google Cloud GPUDirect-TCPXO**:

- **LUMI (CSC Finland — OLMo 1, Feb 2024):** Scaled up to **256 nodes × 4 AMD Instinct MI250X** dual-chip modules (`128 GB` HBM per module = `8` logical GCDs/node, **`2,048` logical GPUs / `1,024` physical MI250X**) interconnected by **HPE Slingshot-11** running **AMD ROCm** + PyTorch **FSDP**.
- **MosaicML Cluster (Australia — OLMo 1):** Parallel **8× NVIDIA A100-40GB** nodes (`800 Gbps` interconnect) validated vendor portability across CUDA and ROCm during `2T–2.5T`-token training.
- **Jupiter (OLMo 2 `7B`/`13B`):** **1,024 NVIDIA H100 80GB HBM3 GPUs** (`128` servers × 8, `700W`, dual Xeon Platinum 8468, `2 TB` DDR5, `18 TB` local NVMe) connected via a **2-tier rail-optimized 400 Gbps InfiniBand** fabric (`8×400G = 3.2 Tbps/host`).
- **Augusta (Google Cloud AI Hypercomputer — OLMo 2 `32B`, OLMo 3 `7B`/`32B`):** **160 nodes × 8 H100 GPUs (`1,280` GPUs)** networked via **GPUDirect-TCPXO + gVNIC + Jupiter DCN + Titanium** (Ethernet-based custom host/NIC offload). Orchestrated through **Beaker** and trained on **`OLMo-core`** (`PyTorch FSDP2`, `torch.compile()`, custom attention/norm kernels):
  - `OLMo 2 32B`: **`>1,800 tok/s/GPU` (`~38% MFU`)**.
  - `OLMo 3 7B` (BF16, `seq=8,192`): **`~7,700 tok/s/GPU` (`~43% MFU`)**.
  - `OLMo 3 32B` (BF16, `seq=8,192`): **`~1,960 tok/s/GPU` (`~41% MFU`)**.
  - Note on OLMo 3 GPU slice: while Augusta totals `1,280` H100 GPUs (`160 × 8`), `arXiv:2512.13961` explicitly reports **`1,024` dedicated H100 GPUs** for the OLMo 3 runs (with the initial `5T` tokens run on `512` H100s; the paper does not name Augusta directly).
- **OLMoE-1B-7B (Sep 2024):** Open-stack GPU clusters using PyTorch FSDP + **MegaBlocks** dropless MoE kernels across `5.1T` tokens.

## Niche & Signature Pre-Training Techniques

1. **OLMo 1 Cross-Vendor Precision Hygiene (`arXiv:2402.00838`):**
   - Non-parametric `LayerNorm` (no affine gain/bias), AdamW (`β1=0.9`, `β2=0.95`, `ε=1e-5`), global `l2` grad clipping, **FP32 sharded master weights and optimizer states**, BF16 materialized blocks, and **FP32 cross-GPU gradient reductions** for portable AMD MI250X / NVIDIA A100 convergence. `OLMo-0424` subsequently added QKV clipping after early loss spikes.
2. **OLMo 2 Gold-Standard Open Stability Recipe (`arXiv:2501.00656`):**
   - **Post-Sublayer `RMSNorm` Inside Residual Branch (`x = x + RMSNorm(Sublayer(x))`):** Frequently mislabeled Post-LN; preserves an identity residual highway while bounding sub-layer outputs before addition.
   - **QK-Norm + Output Z-Loss (`1e-5`, per `arXiv:2501.00656` Table 1 & official `allenai/OLMo` YAMLs; §3.3.3 prose contains a `1e-4` typo):** Eliminates late-run attention and output logit spikes across `4T–6T` tokens.
   - **AdamW `ε` Tightened (`1e-5 → 1e-8`, §3.4.1):** Improves late-stage adaptive step precision.
   - **Zero Embedding Weight Decay (§3.4.2):** Progressed `Yes → Yes → No` across OLMo iterations to avoid embedding-norm collapse over trillions of tokens.
   - **Micro-Annealing & Dolmino Model Souping:** Forks cheap `~50B`-token cooldown branches off a shared trunk checkpoint (50/50 candidate source vs. baseline web) to test data mixes directly at target scale. `OLMo 2 7B` annealed **`3` independent `50B`-token branches** with randomized data orders and uniformly averaged their weights (**souping**); `13B`/`32B` scaled mid-training mixes to `100B`/`300B` tokens.
3. **OLMoE-1B-7B Controlled MoE Ablations (`arXiv:2409.02060`):**
   - `64` fine-grained experts, **top-8 active** (`6.9B` total / `1.3B` active, `5.1T` tokens).
   - **Dropless token-choice routing (MegaBlocks)** beat expert-choice routing.
   - **Aux load-balance loss (`α = 0.01`) + Router Z-loss (`α = 0.001`)** eliminated router collapse; documented **early routing saturation** (`~60%` of top-8 expert assignments already matched final pre-training routes after only `~20B` tokens).
4. **OLMo 3 Hybrid Attention & 3-Stage Open Data Flow (`arXiv:2512.13961`):**
   - **`3/4` Sliding Window Attention (`w = 4,096`) + `1/4` Full Attention with YaRN RoPE (`θ = 5e5`)**, `QK-Norm`, `SwiGLU`, `RMSNorm`, and **document packing with inter-document masking**.
   - **3-Stage Open Curriculum:** (1) **Dolma 3 Mix** (`5.9T` tokens, incl. academic PDFs via **`olmOCR`**), (2) **Dolmino Mix** (`100B` tokens boosting code/math/QA), (3) **Longmino Mix** (`50B` tokens for OLMo 3 `7B` and `100B` tokens for OLMo 3 `32B`, extending context to **`65,536`**).
   - **Open Data Tooling:** Rust-based `datamap-rs`, `duplodocus` deduplication, and `OlmoTrace` lineage tracking across `Base`, `Instruct`, `Think` (`Olmo 3 Think 32B`), and `RL-Zero`.
5. **Molmo / Molmo2 / Molmo 3 Multimodal Lineage (Zero Closed-VLM Distillation):**
   - **Molmo / PixMo:** Speech-transcribed dense captions and 2D pointing data without distilling proprietary VLMs.
   - **Molmo2 (`8B`, Jan 2026, `v4` Apr 2, 2026):** Adds `7` video + `2` multi-image datasets (video pointing & tracking) using **message-tree encoding/packing**, **bidirectional attention on vision tokens**, and a **novel token-weighting strategy** (`38.4 vs. 20.0 F1` video pointing and `56.2 vs. 41.1 J&F` video tracking vs. Gemini 3 Pro reported in abstract).
   - **Molmo 3 (`4B` / `8B`, Dec 3, 2026):** Verified `Molmo3-8B/config.json`: `model_type: "molmo3"`, `36L`, `hidden_size=4096`, `32Q/8KV`, `max_position_embeddings=16384`, with explicit pointing/segmentation/diffusion-mask heads (`mask_diffusion_steps=2`, `point_loc_id`, `point_patch_id`, `point_subpatch_id`, `seg_mask_id`, `corresponding_patch_id`, `center_patch_id`, `pointer_rope_theta=50000.0`). Also shipped `molmoweb2_4B` / `molmoweb2_9B` (`stage1`/`stage2` checkpoints, Dec 16, 2026).
6. **Olmo Hybrid (`arXiv:2604.03444`, Blog Mar 5, 2026) — Gated DeltaNet Replacing SWA:**
   - Verified `allenai/Olmo-Hybrid-7B/config.json`: `model_type: "olmo_hybrid"`, `32L`, `hidden_size=3840`, `intermediate_size=11008`, `30Q/30KV`, `vocab_size=100352`, `max_position_embeddings=65536`. Replaces Olmo 3's sliding-window attention layers with **Gated DeltaNet** linear recurrent layers (`linear_num_key_heads=30`, `linear_num_value_heads=30`, `linear_key_head_dim=96`, `linear_value_head_dim=192`, `linear_conv_kernel_dim=4`, `linear_allow_neg_eigval=true`).
   - Provides theoretical expressivity proof that hybrid recurrence + attention exceeds both pure Transformers and pure linear RNNs (e.g., code execution), validated at 7B outperforming Olmo 3 7B on pre-training and mid-training evals.
7. **2026 OLMo Ecosystem Expansion (`Olmo 3.1`, `72B-A4B`, `Dolma 3.5`, `FlexOlmo`, `OlmoEarth`):**
   - **Olmo 3.1 (Jan–Oct 2026):** Extended RL schedules and post-training on top of Olmo 3 (`Olmo-3.1-32B-Think` updated Oct 13, 2026; `Olmo-3.1-32B-Instruct`/`-DPO` Jan 5, 2026; `Olmo-3.1-7B-RL-Zero-Math`/`-Code` Jun 25, 2026).
   - **`allenai/Olmo-Research-Preview-72B-A4B-Base` (Dec 19, 2026):** Open-research preview scaling AI2 MoE to **`72B` total / `4B` active** (raw config gated on HF; HF model page public).
   - **Dolma 3.5 Pool:** `allenai/dolma3.5_pool` (updated Jul 10, 2026, alongside Dec 2026 refreshes to `dolma3_pool` and `dolma3_dolmino_pool`).
   - **FlexOlmo (`arXiv:2507.07024`, Jul 2025):** Modular MoE enabling independent expert training without pooling closed datasets and runtime expert activation/deactivation.
   - **OlmoEarth Lineage:** `arXiv:2511.13655` (v1, Nov 2025) → **`arXiv:2605.20804` (v1.2, May–Aug 2026)**: **3.0× fewer GPU training hours** and **2.9× fewer inference MACs** on Sentinel-2 → **`arXiv:2610.32294` (v1.3, Oct 2026)**: 64/128-dim global multimodal EO embeddings.
   - **`allenai/OLMo-core` Late-2026 Commits (pushed Dec 20, 2026):** Confirms active **`OLMo 3.5` vision alignment training** (`#936`, Dec 16, 2026), **FP32 KDA (Kimi Delta Attention) decay preservation** in OLMoDDP/HF exports (`#967`, Dec 2, 2026), and **NanoChat Init / µP / Complete(d)P** (`#955`, Nov 14, 2026).

## Operational Reliability & Cluster Lessons

- **Augusta Silent Straggler Hunting (`GPUDirect-TCPXO`):** AI2 partnered directly with Google engineers to isolate "slow-but-healthy" silent straggler nodes inside Beaker/GPUDirect-TCPXO rings before a single degraded host throttled all `160` nodes (`1,280` H100s).
- **AMD ROCm vs. NVIDIA CUDA Portability:** Keeping FP32 sharded master states, FP32 gradient reductions, and non-parametric norms enabled `OLMo 1` to cross-validate cleanly between **LUMI (MI250X / Slingshot-11)** and **A100** nodes despite immature early ROCm kernel ecosystems.
- **Framework Migration (`OLMo` → `OLMo-core`):** Transitioning to PyTorch `FSDP2` + `torch.compile()` + custom fused attention/norm kernels lifted `32B` Augusta utilization from `~38% MFU` (`OLMo 2`) to **`~41% MFU` (`OLMo 3 32B`)** and **`~43% MFU` (`OLMo 3 7B`)** without abandoning open readability.

## Disclosure Boundaries

- **Primary Verified Disclosures (`T1`–`T3`):** Full open weights, intermediate checkpoints, training code, data corpora (`Dolma 1–3`, `PixMo`), and exact cluster/topology specs verified across live HTTP-200 arXiv papers and official AI2 repos/blogs (`LUMI` `256×4` MI250X, `Jupiter` `1,024` H100 400G rail-opt IB, `Augusta` `160×8` H100 GPUDirect-TCPXO with `1,024` dedicated H100s reported in `arXiv:2512.13961` for OLMo 3, `OLMo 2` `ε=1e-8` / `z_loss=1e-5` / `wd=0` embeddings / `3×50B` souping, `OLMoE` `LB=0.01` / `RZ=0.001`, `OLMo 3` `3/4` SWA + `1/4` YaRN / `5.9T+100B+50B(7B)/100B(32B)`, `Molmo2` message-tree packing).
- **Undisclosed / Not Surfaced in Verified Notes:** Exact GPU count for the MosaicML A100-40GB run and `OLMoE-1B-7B` cluster slice, quantitative MTBF / node-replacement counts on LUMI/Jupiter/Augusta, and checkpoint-save cadence timings.
