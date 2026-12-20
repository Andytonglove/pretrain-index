---
id: anthropic
name: Anthropic
region: United States
openness: closed-frontier
primary_accelerators:
  - AWS Trainium2 / Trainium3 (Project Rainier >1M Trainium2 + up to 5 GW expansion)
  - Google Cloud TPU (up to 1M TPUs + multi-GW next-gen Broadcom TPU deal)
  - NVIDIA GPUs (Microsoft Azure up to 1 GW Grace Blackwell / Vera Rubin + SpaceX Colossus 1 >220k GPUs)
interconnects:
  - AWS NeuronLink-v3 (1.28 TB/s bidir/chip, 64-chip UltraServer)
  - AWS EFAv3 (12.8 Tbps/UltraServer)
  - Google Cloud TPU Optical ICI & DCN
  - NVIDIA NVLink / InfiniBand / Ethernet (Azure & Colossus 1; exact SKUs undisclosed)
flagship_models:
  - Claude 2 (2023)
  - Claude 3 Haiku / Sonnet / Opus (2024)
  - Claude 3.5 Sonnet / Haiku (2024)
  - Claude 3.7 Sonnet (2025)
  - Claude 4 Opus / Sonnet (2025)
  - Claude Sonnet 4.5 / Haiku 4.5 / Opus 4.5 (2025)
  - Claude Opus 4.6 / Sonnet 4.6 / Opus 4.7 / Opus 4.8 (2026)
  - Claude Mythos Preview / Project Glasswing (2026)
  - Claude Fable 5 / Mythos 5 / Sonnet 5 / Opus 5 (2026)
  - Claude Opus 5.5 / Sonnet 5.5 / Haiku 5.5 (2026)
  - Claude Fable 5.2 / Mythos 5.1 (2026; referenced in Anthropic research posts)
summary: Closed-frontier safety-focused lab executing a multi-GW tri-silicon strategy across AWS Trainium (>1M Trainium2 live, up to 5 GW), Google Cloud TPUs (up to 1M TPUs + multi-GW Broadcom deal), and NVIDIA GPUs (up to 1 GW Azure GB/VR + SpaceX Colossus 1), while advancing mechanistic interpretability, GRAM modular pre-training, and capability pacing.
hardware_fleet:
  - cluster_or_fleet: AWS Project Rainier & 5 GW Trainium Expansion
    accelerators: AWS Trainium2 (96 GB HBM3, 2.9 TB/s BW, ~667 TFLOPs BF16 / ~1,299 TFLOPs FP8 per chip; 64 chips per UltraServer = 6 TB HBM, 185 TB/s BW, 83.2 PFLOPs dense FP8) plus Trainium3 (late 2026) and Trainium4 roadmap
    scale: Over 1,000,000 Trainium2 chips live (Apr 2026); expanded agreement secures up to 5 GW over 10 years (> $100B AWS commitment), with nearly 1 GW total Trainium2 + Trainium3 online by end of 2026
    interconnect: NeuronLink-v3 (1.28 TB/s bidir/chip intra-UltraServer) + EFAv3 (12.8 Tbps per 64-chip UltraServer)
    frameworks:
      - AWS Neuron SDK (undisclosed internal compiler extensions)
      - Internal distributed training stack (undisclosed)
    models:
      - Frontier Claude training and serving workloads
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Google Cloud & Broadcom TPU Fleet
    accelerators: Google Cloud TPUs (including TPU v7 Ironwood referenced in Oct 2025 expansion; next-gen TPU deal with Broadcom starting 2027)
    scale: Up to 1,000,000 TPUs (>1 GW planned, Oct 2025) plus multiple gigawatts of next-generation TPU capacity starting in 2027 (Apr 2026)
    interconnect: Google Cloud TPU ICI / OCS torus + DCN
    frameworks:
      - JAX / XLA (publicly undisclosed exact internal training framework)
    models:
      - Claude family training & serving workloads
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Microsoft Azure + NVIDIA Partnership Fleet
    accelerators: NVIDIA Grace Blackwell and Vera Rubin systems
    scale: $30B Azure compute commitment; initially up to 1 GW of compute capacity (announced Nov 18, 2025)
    interconnect: Undisclosed per-cluster topology (Azure NVIDIA rack-scale / IB / Ethernet)
    frameworks:
      - Undisclosed (deep NVIDIA design/engineering partnership)
    models:
      - Claude training & serving workloads on Azure
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: SpaceX / Colossus 1 Compute Deal
    accelerators: NVIDIA GPUs (exact SKU mix undisclosed in Anthropic announcement)
    scale: All compute capacity at Colossus 1 (>300 MW, >220,000 NVIDIA GPUs; announced May 6, 2026); plus expressed interest in multi-GW orbital AI compute
    interconnect: Undisclosed in Anthropic announcement
    frameworks:
      - Undisclosed
    models:
      - Claude Pro / Max, Claude Code, and API capacity
    evidence_tier: T3_production_adopted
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
  - title: Anthropic and Amazon Expand Collaboration for Up to 5 Gigawatts of New Compute (Apr 2026)
    url: https://www.anthropic.com/news/anthropic-amazon-compute
    kind: blog
  - title: Expanding Our Use of Google Cloud TPUs and Services (Oct 2025)
    url: https://www.anthropic.com/news/expanding-our-use-of-google-cloud-tpus-and-services
    kind: blog
  - title: Anthropic Expands Partnership with Google and Broadcom for Multiple Gigawatts of Compute (Apr 2026)
    url: https://www.anthropic.com/news/google-broadcom-partnership-compute
    kind: blog
  - title: Microsoft, NVIDIA, and Anthropic Announce Strategic Partnerships (Nov 2025)
    url: https://www.anthropic.com/news/microsoft-nvidia-anthropic-announce-strategic-partnerships
    kind: blog
  - title: Higher Usage Limits for Claude and a Compute Deal with SpaceX (May 2026)
    url: https://www.anthropic.com/news/higher-limits-spacex
    kind: blog
  - title: New Compute Partnership with Anthropic (SpaceX Super Intelligence, May 2026)
    url: https://spacexsi.com/news/anthropic-compute-partnership
    kind: blog
  - title: Claude Sonnet 4.5 Announcement (Sep 2025)
    url: https://www.anthropic.com/news/claude-sonnet-4-5
    kind: blog
  - title: Claude Haiku 4.5 Announcement (Oct 2025)
    url: https://www.anthropic.com/news/claude-haiku-4-5
    kind: blog
  - title: Claude Opus 4.5 Announcement (Nov 2025)
    url: https://www.anthropic.com/news/claude-opus-4-5
    kind: blog
  - title: Claude Opus 4.6 Announcement (Feb 2026)
    url: https://www.anthropic.com/news/claude-opus-4-6
    kind: blog
  - title: Claude Sonnet 4.6 Announcement (Feb 2026)
    url: https://www.anthropic.com/news/claude-sonnet-4-6
    kind: blog
  - title: Claude Mythos Preview (Apr 2026)
    url: https://www.anthropic.com/research/mythos-preview
    kind: report
  - title: Project Glasswing (Apr 2026)
    url: https://www.anthropic.com/news/project-glasswing
    kind: blog
  - title: Claude Opus 4.7 Announcement (Apr 2026)
    url: https://www.anthropic.com/news/claude-opus-4-7
    kind: blog
  - title: Claude Opus 4.8 Announcement (May 2026)
    url: https://www.anthropic.com/news/claude-opus-4-8
    kind: blog
  - title: Claude Fable 5 and Claude Mythos 5 (Jun 2026)
    url: https://www.anthropic.com/news/claude-fable-5-mythos-5
    kind: blog
  - title: Redeploying Claude Fable 5 (Jul 2026)
    url: https://www.anthropic.com/news/redeploying-fable-5
    kind: blog
  - title: Claude Sonnet 5 Announcement (Jun 2026)
    url: https://www.anthropic.com/news/claude-sonnet-5
    kind: blog
  - title: Claude Opus 5 Announcement (Jul 2026)
    url: https://www.anthropic.com/news/claude-opus-5
    kind: blog
  - title: Claude Opus 5.5 Announcement (Sep 2026)
    url: https://www.anthropic.com/news/claude-opus-5-5
    kind: blog
  - title: Claude Sonnet 5.5 Announcement (Sep 2026)
    url: https://www.anthropic.com/news/claude-sonnet-5-5
    kind: blog
  - title: Claude Haiku 5.5 Announcement (Oct 2026)
    url: https://www.anthropic.com/news/claude-haiku-5-5
    kind: blog
  - title: Measuring Model Capabilities for Pacing the Frontier (Dec 2026)
    url: https://www.anthropic.com/research/measuring-capabilities-pacing-frontier
    kind: report
  - title: Expanding Safeguards on AI Research (Dec 2026)
    url: https://www.anthropic.com/news/expanding-safeguards-ai-research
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
  - title: Emotion Concepts and Their Function in a Large Language Model (2026)
    url: https://transformer-circuits.pub/2026/emotions/index.html
    kind: report
  - title: Natural Language Autoencoders Produce Unsupervised Explanations of LLM Activations (2026)
    url: https://transformer-circuits.pub/2026/nla/index.html
    kind: report
  - title: Verbalizable Representations Form a Global Workspace in Language Models (2026)
    url: https://transformer-circuits.pub/2026/workspace/index.html
    kind: report
  - title: Interpretability Team Priorities Update (Dec 2026)
    url: https://transformer-circuits.pub/2026/priorities-update/index.html
    kind: report
  - title: Circuits Updates — December 2026
    url: https://transformer-circuits.pub/2026/december-update/index.html
    kind: report
  - title: "Gradient Routing: Masking Gradients to Localize Computation in Neural Networks"
    url: https://arxiv.org/abs/2410.04332
    kind: paper
  - title: "Beyond Data Filtering: Knowledge Localization for Capability Removal in LLMs (SGTM)"
    url: https://arxiv.org/abs/2512.05648
    kind: paper
  - title: Modular Pretraining Enables Access Control (GRAM)
    url: https://arxiv.org/abs/2607.08077
    kind: paper
---

## Hardware Fleet & Interconnect Topology

Unlike single-vendor labs locked into either NVIDIA InfiniBand or Google TPUs, Anthropic operates an intentionally diversified, multi-gigawatt **tri-silicon compute strategy** spanning **AWS Trainium2/3/4**, **Google Cloud TPUs**, and **NVIDIA GPUs** (via Microsoft Azure and SpaceX Colossus 1).

| Fleet / Partnership | Accelerator | Per-Chip / Node Specs | Scale-Out Fabric | Disclosed Scale & Dates | Evidence |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **AWS Project Rainier & 5 GW Expansion** | AWS Trainium2 (plus Trainium3 late 2026 & Trainium4 roadmap) | Trn2: **96 GB HBM**, **2.9 TB/s** BW, ~667 TFLOPs BF16 / ~1,299 TFLOPs FP8; **Trn2 UltraServer**: 64 chips, 6 TB HBM, 185 TB/s BW, 83.2 PFLOPs dense FP8 | **NeuronLink-v3** (**1.28 TB/s** bidir/chip) intra-UltraServer; **EFAv3** (**12.8 Tbps**/UltraServer) scale-out | **>1,000,000 Trainium2 chips live** (Apr 20, 2026); **up to 5 GW** new capacity / **>\$100B over 10 years**, with **nearly 1 GW** Trainium2 + Trainium3 online by end of 2026 | T3 |
| **Google Cloud + Broadcom TPU Partnership** | Google Cloud TPUs (incl. TPU v7 Ironwood & next-gen Broadcom TPU) | See Google DeepMind dossier (`v5p`/`v6e`/`v7`/`8t`) | Google TPU ICI + 3D-MEMS OCS + DCN | Oct 2025: **up to 1,000,000 TPUs** (>1 GW); Apr 6, 2026: **multiple gigawatts** of next-gen TPU capacity starting in **2027** | T3 |
| **Microsoft Azure + NVIDIA Partnership** | **NVIDIA Grace Blackwell & Vera Rubin** systems | Rack-scale NVIDIA architectures (exact per-cluster SKUs undisclosed) | Undisclosed (Azure NVIDIA fabric) | Nov 18, 2025: **\$30B Azure compute commitment**; initially **up to 1 GW** capacity with NVIDIA Grace Blackwell & Vera Rubin | T3 |
| **SpaceX / Colossus 1 Compute Deal** | NVIDIA GPUs (exact SKU mix undisclosed by Anthropic) | Undisclosed in Anthropic post | Undisclosed in Anthropic post | May 6, 2026: all compute capacity at **Colossus 1** (**>300 MW**, **>220,000 NVIDIA GPUs**); plus expressed interest in **multi-GW orbital AI compute** | T3 |

### Multi-Cloud Infrastructure Reality
- **Project Rainier & 5 GW AWS Scale-Out:** In April 2026, Anthropic confirmed it actively uses **over one million Trainium2 chips** to train and serve Claude, expanding its AWS commitment past **\$100B over ten years** for **up to 5 GW** spanning Graviton and Trainium2 through Trainium4 (nearly 1 GW of Trainium2 + Trainium3 targeted by end of 2026).
- **NVIDIA & SpaceX Additions (late 2025–2026):** The November 2025 Microsoft/NVIDIA partnership upgraded Anthropic's NVIDIA footprint to a formal `T3`-verified **up to 1 GW** Grace Blackwell / Vera Rubin commitment plus **\$30B** on Azure. The May 6, 2026 SpaceX deal added **Colossus 1** (>300 MW, >220,000 NVIDIA GPUs) primarily to raise Claude Code, Pro/Max, and API serving limits immediately.
- **Software Portability Requirement:** Running frontier workloads across three ASIC families (Trainium, TPU, NVIDIA GPU) implies strong internal abstraction layers decoupling model definitions and kernel scheduling from vendor collectives — however, **Anthropic has not publicly disclosed its internal pre-training software stack, sharding framework, checkpoint storage fabric, or kernel compiler**.

## 2025–2026 Model Lineup Evolution

Anthropic shipped a rapid cadence from late 2025 through late 2026 and introduced a new flagship tier **above Opus**, split between public safeguarded **Claude Fable** and restricted trusted-access **Claude Mythos** (e.g., Project Glasswing / cyber verification):

- **Late 2025 bridge:** Claude Sonnet 4.5 (`2025-09-29`), Haiku 4.5 (`2025-10-15`), Opus 4.5 (`2025-11-24`).
- **H1 2026:** Claude Opus 4.6 (`2026-02-05`), Sonnet 4.6 (`2026-02-17`), **Mythos Preview / Project Glasswing** (`2026-04-07`), Opus 4.7 (`2026-04-16`), Opus 4.8 (`2026-05-28`), **Fable 5 & Mythos 5** (`2026-06-09`; redeployed `2026-07-01`), Sonnet 5 (`2026-06-30`).
- **H2 2026:** Opus 5 (`2026-07-24`), Opus 5.5 (`2026-09-22`), Sonnet 5.5 (`2026-09-28`), Haiku 5.5 (`2026-10-07`). **Claude Mythos 5.1** and **Claude Fable 5.2** are referenced verbatim in Anthropic's December 2026 research/policy posts (*Measuring model capabilities for pacing the frontier* and *Expanding safeguards on AI research*), without separate `/news/` launch URLs verified here.

## Niche & Signature Pre-Training Techniques

Because Anthropic keeps Claude's production architecture, parameter counts, and pre-training hyperparameters strictly confidential, its public pre-training contributions focus on **scaling theory lineage, mechanistic diagnostics, modular capability localization, and frontier pacing**:

- **Empirical Scaling Laws & Critical Batch Size Lineage:** Anthropic's founders authored the foundational empirical scaling laws (`arXiv:2001.08361`) and large-batch training noise-scale model (`arXiv:1812.06162`) — both originally published at **OpenAI** — establishing power-law loss predictability across $N$, $D$, and $C$ before later Chinchilla IsoFLOP revisions updated the compute-optimal token-to-parameter ratio.
- **Induction Head Phase Transition Probing (`arXiv:2209.11895`):** Tracks the sharp mid-training formation of two-head induction circuits (`[A][B] ... [A] -> [B]`) as a mechanistic diagnostic coinciding with the sudden emergence of in-context learning.
- **Dictionary Learning / SAEs & Circuit Tracing (2024–2025):** Showed sparse autoencoders (SAEs) obey predictable compute/dictionary-size scaling laws on **Claude 3 Sonnet** (`Scaling Monosemanticity`, 2024), then extended static single-layer dictionaries to cross-layer computational graphs using transcoders (`Circuit Tracing / Attribution Graphs`, 2025).
- **Pre-Training Gradient Routing → SGTM → GRAM (`arXiv:2410.04332`, `arXiv:2512.05648`, `arXiv:2607.08077`):**
  - **Gradient Routing** (Oct 2024, MATS/FAR AI predecessor) and **SGTM** (Dec 2025, Anthropic co-authored) mask gradients during backpropagation so sensitive dual-use data updates only an isolated removable parameter subset ("absorption property"; ~7× more adversarial retraining steps to recover than shallow post-training unlearning).
  - **GRAM — *Modular Pretraining Enables Access Control*** (`arXiv:2607.08077`, Jul 9, 2026) extends this line to dual-use access control during pre-training via modular parameter isolation so restricted capabilities can be removed or gated without training separate models from scratch.
- **2026 `transformer-circuits.pub` Interpretability Suite:** Expanded mechanistic interpretability with *Emotion Concepts and their Function in a Large Language Model* (Claude Sonnet 4.5), *Natural Language Autoencoders Produce Unsupervised Explanations of LLM Activations* (`2026/nla/`), *Verbalizable Representations Form a Global Workspace in Language Models* (`2026/workspace/`), recurring *Circuits Updates* (through December 2026), and an *Interpretability Team Priorities Update* (Dec 2026) pivoting toward present-day safety and unverbalized misalignment monitoring.
- **Pre-Training Loss vs. Capability Pacing (`2026-12-04`):** In *Measuring model capabilities for pacing the frontier*, Jared Kaplan responded to OpenAI's *Perplexity and Intelligence* (`2026-11-22`) by publishing historical pre-training loss trends alongside **Anthropic's internal Epoch Capabilities Index (AECI)**. Key empirical finding: **Claude 3.5, 3.6, and 3.7 Sonnet** had near-identical pre-training losses while their AECI scores diverged (`130`, `133`, `140`), and OpenAI's `GPT-4o` / `o1` (`~0.904`) and `o3` (`~0.902`) spanned AECI `127 → 142.5 → 149` — showing that post-training RL strongly decouples real capability from raw pre-training loss.
- **AI R&D Safeguards & Training Restrictions (`2026-12-18`):** In *Expanding safeguards on AI research*, Anthropic announced that starting with its next Opus model it will block research on LLM pre-training (data, tokenizers, architectures, optimizers, and scaling), noted targeted training changes since **Claude Fable 5.2** to slow capability gains on pre-training methods and kernels, and disclosed delaying its next major pre-training run by **at least six weeks** to strengthen model-weight security and alignment.

## Operational Reliability & Cluster Lessons

- **Zero Public Production Telemetry:** Unlike Meta (`Llama 3` Table 5) or Google DeepMind (`Gemini 2.5` slice elasticity & SDC telemetry), Anthropic has **not** published hardware fault rates, MTBF, MFU, goodput percentages, checkpointing cadence, loss-spike counts, or SDC detection statistics for any production Claude training run.
- **Strategic Reliability Driver (Multi-Silicon):** Distributing frontier training and serving across AWS Trainium2/3/4, Google Cloud TPUs, Microsoft Azure Grace Blackwell/Vera Rubin, and SpaceX Colossus 1 hedges against single-vendor supply bottlenecks, interconnect constraints, and cloud outages — at the cost of substantial kernel/compiler portability engineering.

## Disclosure Boundaries

- **Primary verified (`T1`–`T3`):** AWS Project Rainier (>1M Trainium2 chips live, up to 5 GW / >\$100B 10-year commitment, nearly 1 GW Trainium2+3 by end of 2026), Google Cloud + Broadcom TPU agreements (up to 1M TPUs Oct 2025; multi-GW next-gen TPUs starting 2027), Microsoft Azure + NVIDIA (\$30B Azure + initially up to 1 GW Grace Blackwell/Vera Rubin), SpaceX Colossus 1 (>300 MW, >220k NVIDIA GPUs), 2025–2026 Claude release announcements listed in `sources`, `transformer-circuits.pub` 2024–2026 reports, `Gradient Routing` (`arXiv:2410.04332`), `SGTM` (`arXiv:2512.05648`), `GRAM` (`arXiv:2607.08077`), *Measuring model capabilities for pacing the frontier* (Dec 2026), and *Expanding safeguards on AI research* (Dec 2026).
- **Secondary / incomplete (`T4`):** Exact launch pages/dates for **Claude Mythos 5.1** and **Claude Fable 5.2** (names verified in Anthropic Dec 2026 posts, but no standalone `/news/` launch URL verified here), exact SKU breakdown inside the SpaceX Colossus 1 cluster as announced by Anthropic, and workload split between training vs. serving across AWS/Google/Azure/SpaceX for individual Claude 4.5–5.5 / Fable / Mythos runs.
- **Genuinely undisclosed:** Every production architectural and optimization hyperparameter of Claude 2–5.5 / Fable / Mythos — dense vs. MoE structure, parameter/active counts, token counts, precision format (BF16/FP8/FP4), attention/positional encodings, optimizer, LR schedule, exact data mixture, internal training frameworks, cluster fault rates, MFU, goodput, and checkpointing infrastructure.
