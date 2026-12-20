---
id: anthropic
name: Anthropic
region: United States
openness: closed-frontier
primary_accelerators:
  - AWS Trainium2 (Trn2 UltraServer / Project Rainier)
  - Google Cloud TPU (v5p / v6e / Ironwood commitment)
  - NVIDIA GPUs (undisclosed fleet mix)
interconnects:
  - AWS NeuronLink-v3 (1.28 TB/s bidir/chip, 64-chip UltraServer)
  - AWS EFAv3 (12.8 Tbps/UltraServer)
  - Google Cloud TPU Optical ICI & DCN
flagship_models:
  - Claude 2 (2023)
  - Claude 3 Haiku / Sonnet / Opus (2024)
  - Claude 3.5 Sonnet / Haiku (2024)
  - Claude 3.7 Sonnet (2025)
  - Claude 4 Opus / Sonnet (2025)
summary: Closed-frontier safety-focused lab executing a deliberate tri-silicon strategy across AWS Trainium2 (Project Rainier ~500k+ chips), Google Cloud TPUs (up to 1M-chip commitment), and NVIDIA GPUs, while pioneering mechanistic interpretability (induction heads, SAEs, attribution graphs) and pre-training gradient routing.
hardware_fleet:
  - cluster_or_fleet: AWS Project Rainier (EC2 Trn2 UltraClusters)
    accelerators: AWS Trainium2 (96 GB HBM3, 2.9 TB/s BW, ~667 TFLOPs BF16 / ~1,299 TFLOPs FP8 per chip; 64 chips per UltraServer = 6 TB HBM, 185 TB/s BW, 83.2 PFLOPs dense FP8)
    scale: Nearly 500,000 Trainium2 chips online across multiple US datacenters (public roadmap to 1M+ chips)
    interconnect: NeuronLink-v3 (1.28 TB/s bidir/chip intra-UltraServer) + EFAv3 (12.8 Tbps per 64-chip UltraServer)
    frameworks:
      - AWS Neuron SDK (undisclosed internal compiler extensions)
      - Internal distributed training stack (undisclosed)
    models:
      - Next-generation Claude frontier models
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Google Cloud TPU Fleet (Expansion Partnership)
    accelerators: Google Cloud TPUs (including TPU v7 Ironwood architecture referenced in October 2025 expansion)
    scale: Commitment to access and scale up to 1,000,000 TPUs (>1 GW planned capacity)
    interconnect: Google Cloud TPU ICI / OCS torus + DCN
    frameworks:
      - JAX / XLA (publicly undisclosed exact internal training framework)
    models:
      - Claude family training & serving workloads
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: NVIDIA GPU Fleet
    accelerators: NVIDIA data-center GPUs (exact SKUs and counts undisclosed)
    scale: Undisclosed
    interconnect: Undisclosed
    frameworks:
      - Undisclosed
    models:
      - Claude training / research / serving workloads
    evidence_tier: T4_practitioner_lore
signature_techniques:
  - critical-batch-size-and-batch-warmup
  - mechanistic-probing-induction-head-tracking
  - sae-monosemanticity-and-circuit-tracing-diagnostics
  - pretraining-capability-filtering-and-gradient-routing
recipes: []
sources:
  - title: AWS Project Rainier — Trainium2 AI Supercomputer Announcement
    url: https://www.aboutamazon.com/news/aws/aws-project-rainier-ai-trainium-chips-compute-cluster
    kind: blog
  - title: Expanding Our Use of Google Cloud TPUs and Services (Oct 2025)
    url: https://www.anthropic.com/news/expanding-our-use-of-google-cloud-tpus-and-services
    kind: blog
  - title: An Empirical Model of Large-Batch Training (originally published at OpenAI)
    url: https://arxiv.org/abs/1812.06162
    kind: paper
  - title: Scaling Laws for Neural Language Models (Kaplan/McCandlish/Amodei lineage, originally published at OpenAI)
    url: https://arxiv.org/abs/2001.08361
    kind: paper
  - title: In-context Learning and Induction Heads
    url: https://arxiv.org/abs/2209.11895
    kind: paper
  - title: Toy Models of Superposition
    url: https://arxiv.org/abs/2209.10652
    kind: paper
  - title: Scaling Monosemanticity — Extracting Interpretable Features from Claude 3 Sonnet
    url: https://transformer-circuits.pub/2024/scaling-monosemanticity/index.html
    kind: report
  - title: Circuit Tracing — Revealing Computational Graphs in Language Models
    url: https://transformer-circuits.pub/2025/attribution-graphs/index.html
    kind: report
  - title: "Gradient Routing: Masking Gradients to Localize Computation in Neural Networks"
    url: https://arxiv.org/abs/2410.04332
    kind: paper
  - title: "Beyond Data Filtering: Knowledge Localization for Capability Removal in LLMs (SGTM)"
    url: https://arxiv.org/abs/2512.05648
    kind: paper
---

## Hardware Fleet & Interconnect Topology

Unlike single-vendor labs locked into either NVIDIA InfiniBand or Google TPUs, Anthropic operates an intentionally diversified **tri-silicon compute strategy** spanning **AWS Trainium2**, **Google Cloud TPUs**, and **NVIDIA GPUs**.

| Fleet / Partnership | Accelerator | Per-Chip Specs | Node / Domain | Scale-Out Fabric | Disclosed Scale | Evidence |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **AWS Project Rainier** | AWS Trainium2 (Annapurna Labs) | **96 GB HBM**, **2.9 TB/s** BW, ~667 TFLOPs BF16 / ~1,299 TFLOPs FP8 | **Trn2 UltraServer**: 64 chips (4× `trn2.48xlarge`), 6 TB HBM, 185 TB/s BW, 83.2 PFLOPs dense FP8 | **NeuronLink-v3** (**1.28 TB/s** bidir/chip) intra-UltraServer; **EFAv3** (**12.8 Tbps**/UltraServer) scale-out | **~500,000 chips** online; roadmap to **1M+ chips** | T3 |
| **Google Cloud TPU Partnership** | Google Cloud TPUs (incl. Ironwood generation) | See Google DeepMind dossier (`v5p`/`v6e`/`v7`) | TPU pods & optical 3D torus | Google TPU ICI + 3D-MEMS OCS + DCN | Expansion announced Oct 2025: **up to 1,000,000 TPUs** (>1 GW) | T3 |
| **NVIDIA GPU Fleet** | NVIDIA GPUs (exact SKUs undisclosed) | Undisclosed | Undisclosed | Undisclosed | Undisclosed | T4 |

### Multi-Cloud Infrastructure Reality
- **Project Rainier Significance:** Built by AWS across multiple US datacenters (including Indiana sites), Project Rainier represents >5× the compute Anthropic used for prior-generation Claude runs and serves as the largest public production validation of custom AWS Trainium2 silicon and NeuronLink/EFAv3 scale-out.
- **Software Portability Requirement:** Operating frontier pre-training across three distinct ASIC families (Trainium2, TPU, NVIDIA GPU) implies heavy internal abstraction layers decoupling model definitions and kernel scheduling from vendor-specific collectives — however, **Anthropic has not publicly disclosed its internal pre-training software stack, sharding framework, checkpoint storage fabric, or kernel compiler**.

## Niche & Signature Pre-Training Techniques

Because Anthropic keeps Claude's production architecture, parameter counts, and pre-training hyperparams strictly confidential, its public pre-training contributions concentrate on **scaling theory lineage, mechanistic diagnostics, and pre-training capability localization**:

- **Empirical Scaling Laws & Critical Batch Size Lineage:** Anthropic's founders authored the foundational empirical scaling laws (`arXiv:2001.08361`) and large-batch training noise-scale model (`arXiv:1812.06162`) — both originally published at **OpenAI** — establishing power-law loss predictability across $N$, $D$, and $C$ before later Chinchilla IsoFLOP revisions corrected the optimal token-to-parameter ratio.
- **Induction Head Phase Transition Probing (`arXiv:2209.11895`):** Tracks the sharp mid-training formation of two-head induction circuits (`[A][B] ... [A] -> [B]`) as a mechanistic diagnostic coinciding with the sudden emergence of in-context learning.
- **Dictionary Learning / SAE Scaling Laws & Monosemanticity (`Scaling Monosemanticity`, 2024):** Demonstrated that sparse autoencoders (SAEs) obey predictable compute/dictionary-size scaling laws all the way to production **Claude 3 Sonnet**, decomposing polysemantic neurons caused by superposition (`arXiv:2209.10652`) into millions of interpretable monosemantic features (including multilingual, code-vulnerability, deception, and biosecurity concepts).
- **Circuit Tracing via Transcoders & Attribution Graphs (`2025`):** Extends static single-layer SAE feature dictionaries to cross-layer computational graphs using transcoders, tracing causal feature pathways across layers for specific model behaviors.
- **Pre-Training Gradient Routing & Selective Gradient Masking (`SGTM`, `arXiv:2512.05648`):** Addresses the failure mode of imperfect pre-training data filtering (where even trace amounts of mislabeled dual-use data let sample-efficient LLMs reconstruct dangerous capabilities). Builds on **Gradient Routing** (`arXiv:2410.04332`, Oct 2024, MATS/FAR AI lineage; lead author later at Anthropic) via **Selective GradienT Masking (SGTM)** (`arXiv:2512.05648`, Dec 2025, Anthropic co-authored): masking gradients during backpropagation so designated sensitive data updates *only* an isolated subset of removable parameters ("absorption property"). Yields a cleaner retain/forget Pareto frontier and requires roughly **~7× more adversarial retraining steps** to recover removed knowledge than shallow post-training unlearning.

## Operational Reliability & Cluster Lessons

- **Zero Public Production Telemetry:** Unlike Meta (`Llama 3` Table 5) or Google DeepMind (`Gemini 2.5` slice elasticity & SDC telemetry), Anthropic has **not** published hardware fault rates, MTBF, MFU, goodput percentages, checkpointing cadence, loss-spike counts, or SDC detection statistics for any production Claude training run.
- **Strategic Reliability Driver (Multi-Silicon):** Distributing frontier workloads across AWS Trainium2, Google Cloud TPUs, and NVIDIA GPUs hedges against single-vendor supply constraints, interconnect bottlenecks, and cloud-provider outages — at the cost of substantial kernel/compiler maintenance overhead.

## Disclosure Boundaries

- **Primary verified (`T1`–`T3`):** AWS Project Rainier (~500,000 Trainium2 chips, Trn2 UltraServer 64-chip / NeuronLink-v3 / EFAv3 specs, 1M+ roadmap), October 2025 Google Cloud expansion up to 1M TPUs (>1 GW, referencing Ironwood), `transformer-circuits.pub` publications (`Induction Heads`, `Toy Models of Superposition`, `Scaling Monosemanticity` on Claude 3 Sonnet, `Circuit Tracing / Attribution Graphs`), `Gradient Routing` (`arXiv:2410.04332`, MATS/FAR AI predecessor), and `SGTM` (`arXiv:2512.05648`, Anthropic co-authored).
- **Secondary / incomplete (`T4`):** Details of Anthropic's internal NVIDIA GPU fleet allocation and multi-cloud split between training vs serving for individual Claude 3.5 / 3.7 / 4 releases.
- **Genuinely undisclosed:** Every production architectural and optimization hyperparameter of Claude 2–4 — dense vs MoE structure, parameter/active counts, token counts, precision format (BF16/FP8/FP4), attention/positional encodings, optimizer, LR schedule, exact data mixture, training frameworks, cluster fault rates, MFU, goodput, and checkpointing infrastructure.
