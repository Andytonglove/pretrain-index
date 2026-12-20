---
id: google-deepmind
name: Google DeepMind
region: United States / United Kingdom
openness: hybrid
primary_accelerators:
  - Google TPU v4
  - Google TPU v5e
  - Google TPU v5p
  - Google TPU v6e (Trillium)
  - Google TPU v7 (Ironwood / TPU7x)
interconnects:
  - Optical ICI (3D-MEMS OCS)
  - 3D Torus / 2D Torus
  - Jupiter DCN / WAN (MEMS OCS Spine)
  - RDMA (Ironwood host-bypass)
flagship_models:
  - Chinchilla 70B (2022)
  - PaLM 540B (2022)
  - PaLM 2 (2023)
  - Gemini 1.0 / 1.5 (2023–2024)
  - AlphaFold 3 (2024)
  - Gemma 1 / 2 / 3 / 3n (2024–2025)
  - Genie 1 / 2 / 3 (2024–2025)
  - Gemini 2.5 Pro / Flash (2025)
  - Gemini 3 Pro / Deep Think (2025–2026)
  - Veo 2 / 3 (2024–2025)
summary: Vertical full-stack TPU co-designer running JAX, GSPMD, MegaScale XLA, and Pathways across optically reconfigurable 3D torus pods and multi-datacenter slices, pioneering slice-granularity elasticity, split-phase SDC replay, sandwich RMSNorm, and DiLoCo WAN training.
hardware_fleet:
  - cluster_or_fleet: TPU v4 Pods (Optical 3D Torus)
    accelerators: Google TPU v4 (275 TFLOPs BF16, 32 GiB HBM2/chip, 1,200 GB/s BW; 128x128 MXU x2 TensorCores x4 MXUs/core + SparseCores)
    scale: 4,096 chips/pod (PaLM 540B used 6,144 via 2x3,072; Gemini 1.5 used multiple 4,096-chip pods; Gemma 3 12B used 6,144)
    interconnect: Optical ICI with 3D-MEMS Optical Circuit Switches (OCS) in reconfigurable 3D torus; Jupiter DCN cross-pod
    frameworks:
      - JAX / XLA
      - Pathways
      - GSPMD
    models:
      - Chinchilla 70B
      - PaLM 540B
      - Gemini 1.0
      - Gemini 1.5
      - Gemma 2 9B
      - Gemma 3 12B
      - AlphaFold 3
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: TPU v5e Pods
    accelerators: Google TPU v5e (197 TFLOPs BF16, 16 GiB HBM, 819 GB/s BW, 128x128 MXU, 1 TensorCore / 4 MXUs, 0 SparseCores)
    scale: 256 chips/pod (Gemma 2 2B and Gemma 3 1B used 512 across 2 pods; Gemma 3 4B used 2,048 across slices)
    interconnect: 400 GB/s bidir ICI/chip in 2D torus + Jupiter DCN
    frameworks:
      - JAX / XLA
      - Pathways
      - MaxText
    models:
      - Gemini 1.0 Nano
      - Gemma 1 2B / 7B
      - Gemma 2 2B
      - Gemma 3 1B / 4B
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: TPU v5p Multi-Pod Frontier Fleet
    accelerators: Google TPU v5p (459 TFLOPs BF16, 95 GiB usable HBM / 96 GiB physical, 2,765 GB/s BW, 128x128 MXU, 2 TensorCores x 4 MXUs)
    scale: 8,960 chips/pod (6,144 max single Cloud TPU job; multiple 8,960-chip pods across datacenters for Gemini 2.5; 6,144 chips for Gemma 2/3 27B)
    interconnect: 1,200 GB/s ICI (4,800 Gbps/chip) 3D torus + 3D-MEMS OCS + multi-datacenter Pathways DCN
    frameworks:
      - JAX / XLA
      - Pathways (slice-elasticity + remote Python)
      - GSPMD
      - Orbax
    models:
      - Gemini 2.5 Pro / Flash
      - Gemma 2 27B
      - Gemma 3 27B
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: TPU v6e (Trillium) Fleet
    accelerators: Google TPU v6e (918 TFLOPs BF16, 32 GiB HBM / 31.25 GiB usable, 1,638 GB/s BW, 256x256 MXU, 1 TensorCore x 2 MXUs)
    scale: 256 chips/pod
    interconnect: 800 GB/s ICI per chip in 2D torus + Jupiter DCN
    frameworks:
      - JAX / XLA
      - MaxText
      - Pallas
      - Qwix
    models:
      - Mainstream training & serving fleet
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: TPU v7 (Ironwood / TPU7x) Pods
    accelerators: Google TPU v7 (4,614 TFLOPs FP8 / 2,307 TFLOPs BF16, 192 GiB HBM3E, 7,380 GB/s BW, 256x256 MXU + native FP8, 2 TensorCores, 4 SparseCores)
    scale: Up to 9,216 chips/pod (42.5 exaflops FP8, 1.69 PiB / ~1.90 PB decimal HBM3E/pod); Gemini 3 exact pod count and deployment mapping undisclosed (T4; silicon specs are T3 official docs)
    interconnect: 1,200 GB/s bidir ICI/chip + 3D-MEMS OCS in 3D torus + 100 Gbps DCN/chip + host-bypass RDMA
    frameworks:
      - JAX / XLA
      - Pathways
      - Pallas
    models:
      - Gemini 3 Pro / Deep Think
    evidence_tier: T4_practitioner_lore
signature_techniques:
  - chinchilla-isoflop-scaling
  - parallel-transformer-blocks
  - z-loss
  - batch-skipping-and-checkpoint-rollback
  - span-corruption-and-ul2-denoising
  - multilingual-temperature-sampling-unimax
  - logit-softcapping
  - qk-norm
  - sandwich-ln-and-peri-ln
  - zero-centered-rmsnorm
  - sliding-window-and-hybrid-local-global-attention
  - pretraining-logit-distillation
  - late-stage-qat-paretoq-cooldown
  - nested-elastic-supernet-pretraining
  - per-layer-embeddings-ple
  - slice-granularity-elastic-training
  - diloco-and-low-comm-training
  - silent-data-corruption-and-straggler-mitigation
  - in-memory-p2p-and-unified-checkpointing
  - all-atom-pairformer-biomolecular-pretraining
  - action-conditioned-world-models-genie
recipes:
  - chinchilla-stack
  - palm-2022-stack
  - gemma-3-stack
  - alphafold-3-stack
sources:
  - title: Training Compute-Optimal Large Language Models (Chinchilla)
    url: https://arxiv.org/abs/2203.15556
    kind: paper
  - title: Pathways — Asynchronous Distributed Dataflow for ML
    url: https://arxiv.org/abs/2203.12533
    kind: paper
  - title: PaLM — Scaling Language Modeling with Pathways
    url: https://arxiv.org/abs/2204.02311
    kind: paper
  - title: TPU v4 — An Optically Reconfigurable Supercomputer for Machine Learning
    url: https://arxiv.org/abs/2304.01433
    kind: paper
  - title: PaLM 2 Technical Report
    url: https://arxiv.org/abs/2305.10403
    kind: paper
  - title: DiLoCo — Distributed Low-Communication Training of Language Models
    url: https://arxiv.org/abs/2311.08105
    kind: paper
  - title: Gemini — A Family of Highly Capable Multimodal Models
    url: https://arxiv.org/abs/2312.11805
    kind: paper
  - title: Genie — Generative Interactive Environments
    url: https://arxiv.org/abs/2402.15391
    kind: paper
  - title: Gemini 1.5 — Unlocking Multimodal Understanding Across Millions of Tokens
    url: https://arxiv.org/abs/2403.05530
    kind: paper
  - title: Gemma — Open Models Based on Gemini Research and Technology
    url: https://arxiv.org/abs/2403.08295
    kind: paper
  - title: Accurate Structure Prediction of Biomolecular Interactions with AlphaFold 3
    url: https://www.nature.com/articles/s41586-024-07487-w
    kind: paper
  - title: Gemma 2 — Improving Open Language Models at a Practical Size
    url: https://arxiv.org/abs/2408.00118
    kind: paper
  - title: Streaming DiLoCo with Overlapping Communication
    url: https://arxiv.org/abs/2501.18512
    kind: paper
  - title: Gemma 3 Technical Report
    url: https://arxiv.org/abs/2503.19786
    kind: paper
  - title: "Gemini 2.5: Pushing the Frontier with Advanced Reasoning, Multimodality, Long Context, and Next Generation Agentic Capabilities"
    url: https://arxiv.org/abs/2507.06261
    kind: paper
  - title: Decoupled DiLoCo for Resilient Distributed Pre-training
    url: https://arxiv.org/abs/2604.21428
    kind: paper
  - title: MaxText Open-Source JAX/TPU Training Framework
    url: https://github.com/AI-Hypercomputer/maxtext
    kind: repository
  - title: Google Cloud TPU v5e Documentation
    url: https://cloud.google.com/tpu/docs/v5e
    kind: docs
  - title: Google Cloud TPU v5p Documentation
    url: https://cloud.google.com/tpu/docs/v5p
    kind: docs
  - title: Google Cloud TPU v6e (Trillium) Documentation
    url: https://cloud.google.com/tpu/docs/v6e
    kind: docs
  - title: Google Cloud TPU Ironwood (TPU7x) Documentation
    url: https://cloud.google.com/tpu/docs/tpu7x
    kind: docs
---

## Hardware Fleet & Interconnect Topology

Google DeepMind is the only major frontier lab operating end-to-end vertical co-design across custom ASICs (TPU), optical circuit-switched datacenter fabrics, compiler infrastructure (XLA/GSPMD/Pallas), distributed runtime (Pathways), and model architectures.

| TPU Gen | Peak Compute / Chip | HBM / Chip | HBM BW / Chip | MXU Array | ICI Interconnect | Max Pod Size | Topology | Evidence |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TPU v4** | 275 TFLOPs BF16 (~2.1× TPU v3 perf; 2.7× perf/W) | 32 GiB HBM2 | 1,200 GB/s | 128×128 (2 TensorCores × 4 MXUs = 8 MXUs + SparseCores) | Optical ICI + 3D-MEMS OCS (<5% cost, <3% power) | **4,096 chips** | Reconfigurable 3D Torus | T2/T3 |
| **TPU v5e** | **197 TFLOPs BF16** | **16 GiB** | **819 GB/s** | 128×128 (1 TensorCore, 4 MXUs, 0 SparseCores) | **400 GB/s** bidir ICI | **256 chips** | 2D Torus | T3 |
| **TPU v5p** | **459 TFLOPs BF16** | **95 GiB** usable (96 GiB physical) | **2,765 GB/s** | 128×128 (2 TensorCores × 4 MXUs = 8 MXUs; 16,384 MACs/cycle) | **1,200 GB/s** (4,800 Gbps/chip) | **8,960 chips** (6,144 max public Cloud job) | 3D Torus + OCS | T3 |
| **TPU v6e (Trillium)** | **918 TFLOPs BF16** | **32 GiB** (31.25 GiB usable) | **1,638 GB/s** | **256×256** (1 TensorCore × 2 MXUs = 2 MXUs; 65,536 MACs/cycle) | **800 GB/s** / chip | **256 chips** | 2D Torus | T3 |
| **TPU v7 (Ironwood)** | **4,614 TFLOPs FP8** / **2,307 TFLOPs BF16** (42.5 EF FP8/pod) | **192 GiB HBM3E** (1.69 PiB / ~1.90 PB decimal per pod) | **7,380 GB/s** | **256×256** + native **FP8** (2 TensorCores, 4 SparseCores) | **1,200 GB/s** bidir ICI + OCS + 100 Gbps DCN + host-bypass RDMA | **9,216 chips** | 3D Torus + OCS | T3 (silicon) / T4 (Gemini 3 mapping) |

### Flagship Run-to-Pod Mapping
- **PaLM 540B (2022):** 6,144 TPU v4 chips across 2 × 3,072-chip pods (12-way TP + in-pod DP + host DP across pods).
- **Gemini 1.0 (2023):** Multiple TPU v4 and v5e pods across datacenters (exact total chip count undisclosed).
- **Gemini 1.5 (2024):** Multiple 4,096-chip TPU v4 pods across multiple datacenters.
- **Gemma 2 (2024):** Physical 3D torus shapes — 2B on 512 TPU v5e (2×16×16, multi-pod over 256-chip max pod); 9B on 4,096 TPU v4 (8×16×32); 27B on 6,144 TPU v5p (8×24×32).
- **Gemma 3 (2025):** Logical `(Data, Seq, Replica)` sharding axes (Table 2, not physical torus shapes) — 1B on 512 TPU v5e (D=16, S=16, R=2; 2T tokens, multi-pod); 4B on 2,048 TPU v5e (D=16, S=16, R=8; 4T, multi-pod); 12B on 6,144 TPU v4 (D=16, S=16, R=24; 12T); 27B on 6,144 TPU v5p (D=24, S=8, R=32; 14T).
- **Gemini 2.5 (2025):** Multiple 8,960-chip TPU v5p pods across multiple datacenters.
- **Gemini 3 (2025–2026):** Deployed across TPU v7 (Ironwood) alongside v5p/v6e fleet (exact pod counts undisclosed).

### Fabric, Storage & Compiler Stack
- **3D-MEMS Optical Circuit Switches (OCS):** Both intra-pod TPU v4/v5p/v7 ICI and the inter-block **Jupiter Evolving** datacenter spine use 3D-MEMS optical mirrors instead of rigid electrical Clos spines, enabling fault-tolerant topology wraparound, live upgrades, **~40% lower networking power**, and **~30% lower capex**.
- **SparseCores:** Dedicated dataflow processors inside TPU v4 (carried forward into subsequent generations including Ironwood) accelerate sparse embedding lookups **5–7× vs CPUs** using only **~5% of die area and power**.
- **Pathways Runtime:** Single-controller asynchronous distributed dataflow orchestrator spanning multiple pods across datacenters over Jupiter DCN/WAN with decoupled control and data planes, achieving ~100% parity with rigid SPMD at 2,048 TPUs.
- **Compiler & Quantization Stack:** `GSPMD` shards single-device JAX programs automatically; the **MegaScale XLA** compiler pass statically schedules collectives to overlap with MXU compute. Custom **Pallas** kernels recover utilization on MoE and block-sparse workloads after the **128×128 → 256×256 MXU** tile-size shift (v6e/v7). In open-source `MaxText`, Google deprecated **AQT** in favor of **Qwix** for FP8/INT8 quantization.
- **Multi-Tier Checkpointing (Orbax / MTC):** Evolves from disk checkpoints to **node-local ramdisk → in-cluster peer replication → durable GCS**. **Replica-parallel saving** distributes sharded writes (`1/n` per replica) to avoid single-primary DCN bottlenecks, and the **Colocated Python API** moves state directly between device memory and host/storage without funneling through the central Pathways controller.

## Niche & Signature Pre-Training Techniques

- **Slice-Granularity Elasticity (`arXiv:2507.06261`):** At multi-8,960-chip pod scale, hardware faults occur multiple times per hour. Rather than halting the whole job for 10+ minutes to reschedule, Pathways drops only the faulted slice in-flight and continues on surviving slices. Interruptions shrink to **tens of seconds** while sustaining **~97% throughput** during recovery.
- **Split-Phase SDC Detection + Deterministic Replay (`arXiv:2507.06261`):** Pathways' central controller triggers parallel "remote python" worker checks; anomalous steps invoke immediate **deterministic replay with per-device intermediate checksum comparisons**, pinning intermittent silent data corruption (SDC) to specific hardware within **minutes** instead of hours.
- **Gemma 2 → Gemma 3 Architectural Shift:**
  - *Gemma 2:* 1:1 local (4,096) / global (8,192) interleaving, **sandwich RMSNorm** (pre + post norm around attention and FFN), attention logit soft-capping (**50.0**) and final logit soft-capping (**30.0**), and logit distillation for 2B/9B.
  - *Gemma 3:* Switched to **5:1** local (1,024) / global interleaving with **decoupled RoPE bases (`10K` local, `1M` global)**; replaced attention soft-capping with **QK-Norm** for FlashAttention compatibility; added inference-time **Pan & Scan** adaptive cropping over a frozen **417M SigLIP** (`896×896`, 256 soft tokens/crop); trained with **256-logit sampled teacher distillation** and a **5,000-step QAT cooldown** targeting int4 per-channel, int4 per-block, and switched FP8.
- **Gemma 3n Efficiency Stack:** Combines **MatFormer** nested FFN-sliced supernets (e.g., E2B nested inside E4B), **Mix'n'Match** per-layer slicing/skipping (extracting intermediate E3B Pareto points without retraining), and **Per-Layer Embeddings (PLE)** — decoupled token-enhancement embedding tables streamed from fast host/storage per layer instead of consuming scarce accelerator VRAM.
- **Low-Communication WAN Pre-Training (DiLoCo Lineage):** Progresses from **DiLoCo** (`H=500` inner AdamW steps across 8 islands + outer Nesterov momentum, **500× less communication**) → **Streaming DiLoCo** (overlapping sequential parameter-fragment sync with low-bit quantized outer deltas) → **Decoupled DiLoCo** (asynchronous island-to-synchronizer merging with minimum quorum and adaptive grace windows to tolerate stragglers and dead islands).
- **AlphaFold 3 Training Details:** 4-block MSA embedder + 48-block Pairformer (`c_z=128`, `c_s=384`) + EDM-style all-atom diffusion with random rigid augmentation (dropping hard SE(3) equivariance), **per-example global gradient norm clipping at `0.1`** in mini-batch 128, LeCun variance-scaling init, and **cross-distillation from AlphaFold-Multimer v2.3** to suppress spurious helices in intrinsically disordered regions (IDRs).
- **Genie Interactive World Models:** Genie 1 (11B) learns unsupervised from 30,000+ hours of 2D platformer video using three spatiotemporal Transformer components: a video tokenizer, a **Latent Action Model (LAM)** extracting discrete action vocabularies without labels, and a MaskGIT dynamics predictor. Genie 2/3 extend this to 3D interactive worlds (Genie 3 runs real-time 24 fps with promptable world events).
- **Goodput Telemetry (`ml-goodput-measurement`):** Explicitly partitions wall-clock time into **Goodput** (productive step compute) vs **Badput** (XLA compile, dataloader stalls, blocking checkpoints, cluster recovery) in structured dashboards from `jax.process_index() == 0`.

## Operational Reliability & Cluster Lessons

- **PaLM 540B (2022):** Experienced ~20 loss spikes despite `z-loss` (`1e-4 * log^2(Z)`); recovered via manual rollback (~100 steps) and skipping 200–500 data batches.
- **Chinchilla (2022):** Pure BF16 without FP32 master weights or stochastic rounding degraded validation loss, motivating explicit FP32 master state discipline.
- **Gemini 1.0 (2023):** SDC surfaced roughly **once every 1–2 weeks** at TPU v4/v5e frontier scale. Replacing slow disk checkpointing with **redundant in-memory model-state copies** lifted largest-run goodput from **85% → 97%**.
- **Gemini 2.5 (2025):** Hardware faults struck **multiple times per hour** across multi-8,960 TPU v5p pods. Slice-granularity elasticity cut fault recovery from 10+ minutes to tens of seconds, yet roughly **half** of non-compute wall-clock time remained elastic reconfigurations and the other half rare elasticity-failure tails. Roughly **0.25%** of steps triggered deterministic SDC replay (~**6%** confirmed real hardware corruption), and **~4.5%** of computed steps were consumed by model-debugging replays/rollbacks. Net productive TPU compute goodput reached **93.4%**.
- **AlphaFold 3 (2024):** Diffusion heads hallucinate plausible secondary structure inside intrinsically disordered regions unless regularized with AlphaFold-Multimer v2.3 cross-distillation.

## Disclosure Boundaries

- **Primary verified (`T1`–`T3`):** TPU v4/v5e/v5p/v6e/v7 silicon specifications (Google Cloud docs & ISCA 2023), Pathways/GSPMD/MegaScale XLA, PaLM 1/2, Chinchilla, Gemma 1/2/3 architectures & exact pod shapes, Gemini 1.0 goodput (`85% → 97%`), Gemini 2.5 slice-elasticity & SDC telemetry (`0.25%`, `6%`, `93.4%`), AlphaFold 3 training recipe, Genie 1, and DiLoCo / Streaming / Decoupled DiLoCo ablations.
- **Secondary / official blog without full technical report (`T4`):** Ironwood production deployment mapping for Gemini 3, Gemma 3n PLE operational throughput numbers, and Genie 2/3 & Veo 2/3 architecture summaries.
- **Genuinely undisclosed:** Exact total chip counts for Gemini 1.0/2.5/3, parameter and active-expert counts for Gemini 1.5/2.5/3, proprietary pre-training token budgets and mixture ratios, exact FP8/low-precision recipes inside Gemini 3, and post-mortems for Gemini 3 / Veo 3 training runs.
