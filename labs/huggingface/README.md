---
id: huggingface
name: Hugging Face (HuggingFaceTB, BigCode, BigScience, Nanotron)
region: Global (France / USA)
openness: open-weights-and-data
primary_accelerators:
  - NVIDIA A100 80GB
  - NVIDIA H100 80GB SXM5
interconnects:
  - NVLink
  - Omni-Path 100 Gbps
  - InfiniBand
flagship_models:
  - BLOOM 176B (2022)
  - StarCoder2 3B/7B/15B (2024)
  - SmolLM2 135M/360M/1.7B (2024-2025)
  - SmolVLM / SmolVLM2 (2025)
  - SmolLM3 3B (2025)
summary: Open-science leader combining public/coalition supercomputing (Jean Zay, NVIDIA Eos) with H100 ablation clusters to release full pre-training recipes, Nanotron/Datatrove/Lighteval stacks, and landmark open corpora (FineWeb, FineWeb-Edu, FineMath, The Stack v2).
hardware_fleet:
  - cluster_or_fleet: Jean Zay Supercomputer (CNRS / IDRIS / GENCI)
    accelerators: NVIDIA A100 80GB
    scale: 384 active GPUs (48 nodes x 8 GPUs, plus 4 spare nodes)
    interconnect: NVLink intra-node + 100 Gbps Omni-Path inter-node
    frameworks:
      - Megatron-DeepSpeed
    models:
      - BLOOM 176B
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: NVIDIA Eos Supercomputer (BigCode Coalition)
    accelerators: NVIDIA DGX H100
    scale: Undisclosed node slice (coalition split across ServiceNow, HF, NVIDIA)
    interconnect: NVLink intra-node + InfiniBand inter-node
    frameworks:
      - NVIDIA NeMo
    models:
      - StarCoder2 15B
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: HuggingFaceTB H100 Ablation & Pre-Training Fleet
    accelerators: NVIDIA H100 80GB SXM5
    scale: 256 GPUs (SmolLM2), 384 GPUs (SmolLM3), up to 512 GPUs (Ultra-Scale Playbook sweeps)
    interconnect: NVLink (TP=8 intra-node) + InfiniBand inter-node
    frameworks:
      - Nanotron
      - Picotron
      - Datatrove
      - Lighteval
    models:
      - SmolLM2 135M/360M/1.7B
      - SmolLM3 3B
      - FineWeb / FineWeb-Edu / FineMath ablations
      - Ultra-Scale Playbook (4,100+ experiments / 16,000+ runs)
    evidence_tier: T1_replicated_ablation
signature_techniques:
  - nope-and-hybrid-irope
  - document-packing-intra-doc-masking
  - wsd-schedule
  - fp32-precision-islands-and-wd-masks
  - model-based-quality-filtering
  - heuristic-and-url-rule-filtering
  - minhash-and-exact-deduplication
  - synthetic-textbook-rephrasing
  - repository-level-code-packing-toposort
  - fill-in-the-middle-fim
  - vlm-connectors-perceiver-qformer-pixel-unshuffle
  - 5d-parallelism-topology-mapping
  - context-parallelism-ring-ulysses
  - pipeline-parallelism-1f1b-interleaved
  - pipeline-parallelism-zero-bubble-dualpipe
  - alibi-linear-position-biases
  - embedding-gradient-shrinking
  - sliding-window-and-hybrid-local-global-attention
  - zero-fsdp-sharding
  - rope-and-context-extension
  - reasoning-cot-midtraining-corpora
recipes:
  - smollm-3-stack
sources:
  - title: "SmolLM3: smol, multilingual, long-context reasoner"
    url: https://huggingface.co/blog/smollm3
    kind: blog
  - title: "The Ultra-Scale Playbook: Training LLMs on GPU Clusters"
    url: https://huggingface.co/spaces/nanotron/ultrascale-playbook
    kind: docs
  - title: "BLOOM: A 176B-Parameter Open-Access Multilingual Language Model"
    url: https://arxiv.org/abs/2211.05100
    kind: paper
  - title: "StarCoder: may the source be with you!"
    url: https://arxiv.org/abs/2305.06161
    kind: paper
  - title: "StarCoder 2 and The Stack v2: The Next Generation"
    url: https://arxiv.org/abs/2402.19173
    kind: paper
  - title: "The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale"
    url: https://arxiv.org/abs/2406.17557
    kind: paper
  - title: "SmolLM2: When Smol Goes Big — Data-Centric Training of a Small Language Model"
    url: https://arxiv.org/abs/2502.02737
    kind: paper
  - title: "Building and better understanding vision-language models: insights and future directions (Idefics3)"
    url: https://arxiv.org/abs/2408.12637
    kind: paper
  - title: "SmolVLM: Redefining small and efficient multimodal models"
    url: https://arxiv.org/abs/2504.05299
    kind: paper
  - title: "FineVision: Open Data Is All You Need"
    url: https://arxiv.org/abs/2510.17269
    kind: paper
  - title: "HuggingFaceM4/FineVision Dataset"
    url: https://huggingface.co/datasets/HuggingFaceM4/FineVision
    kind: docs
  - title: "HuggingFaceFW/finepdfs Dataset"
    url: https://huggingface.co/datasets/HuggingFaceFW/finepdfs
    kind: docs
  - title: "HuggingFaceFW/fineweb-2 Dataset"
    url: https://huggingface.co/datasets/HuggingFaceFW/fineweb-2
    kind: docs
  - title: "huggingface/nanotron Repository"
    url: https://github.com/huggingface/nanotron
    kind: repository
  - title: "huggingface/picotron Repository"
    url: https://github.com/huggingface/picotron
    kind: repository
---

## Hardware Fleet & Interconnect Topology

Hugging Face operates primarily as an open-science coalition builder and disciplined medium-scale H100 experimenter rather than a monolithic 100K-GPU hyperscaler:

- **Jean Zay (CNRS/IDRIS/GENCI, France — BLOOM 176B, 2022):** Trained over 117 days (March–July 2022) on **384 active NVIDIA A100 80GB GPUs** (`48` active nodes × 8 GPUs plus `4` hot-spare nodes). Each node paired AMD EPYC CPUs with `512 GB` host RAM and `640 GB` aggregate GPU VRAM, connected via intra-node NVLink and an inter-node **100 Gbps Omni-Path** fabric. Training ran on a customized **Megatron-DeepSpeed** 3D-parallelism stack (`TP + PP + ZeRO/DP`).
- **BigCode Coalition Fleet (StarCoder2, 2024):** Compute was federated across three partners: **ServiceNow** trained `StarCoder2-3B`, **Hugging Face** trained `StarCoder2-7B`, and **NVIDIA** trained `StarCoder2-15B` via **NVIDIA NeMo** on the **NVIDIA Eos** DGX H100 supercomputer (NVLink intra-node + InfiniBand inter-node). Exact GPU counts and GPU-hours for the `3B`/`7B` runs and Eos slice remain undisclosed in the verified sources here.
- **HuggingFaceTB H100 Fleet (FineWeb / SmolLM2 / SmolLM3 / Ultra-Scale Playbook, 2024–2025):**
  - **SmolLM2 (`135M`/`360M`/`1.7B`, `11T` tokens):** Trained on **256 NVIDIA H100 GPUs** (NVLink + InfiniBand) using **Nanotron**, **Datatrove**, and **Lighteval**.
  - **SmolLM3 (`3B`, `11.2T` tokens):** Trained on **384 NVIDIA H100 GPUs** (`24 days` wall-clock) with the same Nanotron/Datatrove/Lighteval stack.
  - **Ultra-Scale Playbook (2025):** Empirical 5D-parallelism benchmark sweeps covering **4,100+ scaling experiments** (`16,000+` total runs including iterative tests) on up to **512 NVIDIA H100 GPUs** (`TP=8` inside a single NVLink node, InfiniBand inter-node), accompanied by **Picotron**, a single-file educational PyTorch twin of Nanotron.
  - **Data Curation Ablations:** Standardized `1.8B` models trained for `350B` tokens across H100 nodes powered the FineWeb, FineWeb-Edu, and FineMath evaluations.
- **Storage & Checkpoint Fabric:** Undisclosed specific vendor/bandwidth details beyond `Datatrove` distributed CPU filtering over Common Crawl snapshots and **Software Heritage (SWH)** provenance identifiers (`SWHIDs`) for The Stack v2.

## Niche & Signature Pre-Training Techniques

1. **SmolLM3 Architecture & Optimization Blueprint (`3B`, `36L`, `d=2048`, GQA `16Q/4KV`):**
   - **3:1 Hybrid RoPE / NoPE (`iRoPE`):** Drops Rotary Position Embeddings on every 4th layer (`27` RoPE, `9` NoPE), preserving short-context fidelity while stabilizing long-context extrapolation (`4K → 64K` native → `128K` via **YaRN**).
   - **Intra-Document Masking (`document_mask`):** Block-diagonal causal masking stops cross-document attention bleed across packed `64K` sequences.
   - **Zero Embedding Weight Decay:** Following OLMo 2, sets AdamW weight decay to `0.0` specifically on embedding tables to keep norms healthy over `11.2T` tokens.
   - **WSD Schedule & 3-Stage Curriculum:** Uses Warmup-Stable-Decay (`2,000`-step warmup, peak LR `2e-4`, linear decay to `0` over the final `10%`). Tokens progress from general multilingual web/code/math (`~8T` Stage 1) to higher-quality web + **Stack-Edu** + **MegaMath/FineMath** (Stage 2) to heavy math/code/reasoning upsampling (Stage 3).
   - **Dual-Mode `/think` vs. `/no_think` Toggle:** A single checkpoint dynamically switches between extended reasoning traces and direct responses via system-prompt tags (`/think`, `/no_think`, or `enable_thinking=True/False`).
2. **FineWeb, FineWeb-Edu, FineMath, FineWeb2, FinePDFs, FineVision & Cosmopedia Data Science:**
   - **C4 `{}` Heuristic Bug Exposed:** FineWeb's `Datatrove` audit demonstrated that standard C4 filtering inadvertently discarded lines containing structural braces `{}` — severely degrading code and LaTeX math pre-training.
   - **Educational Classifier Sweet Spot:** Annotating web text on a `0–5` scale with `Llama-3-70B-Instruct` and filtering to **score ≥ 3** discarded **~92%** of raw web data (`15T` FineWeb → `1.3T` FineWeb-Edu; `5.4T` at score ≥ 2), driving large gains on `MMLU`/`ARC`/`OpenBookQA`. Over-filtering exclusively toward dense academic papers *hurt* commonsense benchmarks (`HellaSwag`, `PIQA`).
   - **FineMath (`34B` / `54B` tokens):** Trained `finemath-classifier` via `Llama-3.1-70B-Instruct` annotations targeting clear step-by-step explanations rather than terse proofs (`FineMath-3+` = `34B`; combined with `InfiWebMath` = `54B`).
   - **FineWeb2 (`1,000+` languages):** Multilingual extension of the FineWeb curation pipeline (`HuggingFaceFW/fineweb-2`, 417K downloads).
   - **FinePDFs (2026):** Large-scale PDF extraction corpus (`HuggingFaceFW/finepdfs`, updated Apr 3, 2026, 122K downloads) plus pre-blended mixes such as `finepdfs_edu_50BT-dclm_30BT-fineweb_edu_20BT`.
   - **FineVision (`arXiv:2510.17269`, updated `v2` May 20, 2026):** **`24M` unified VLM samples** drawn from **`>200` open sources** (`HuggingFaceM4/FineVision` and `FineVisionMax`).
   - **Cosmopedia / Cosmopedia v2:** Large open synthetic textbook/story corpora paired with web data for small-model sample efficiency.
3. **StarCoder2 & The Stack v2 (`619` Languages, `SWHID` Provenance):**
   - **Beyond Raw Source Files:** Combined repo-level packing (`<file_sep>` between sibling files) with **GitHub issues, pull requests, Jupyter/Kaggle notebooks**, and documentation, trained with **FIM** (`<fim_prefix>`, `<fim_suffix>`, `<fim_middle>`, both PSM and SPM) and a hybrid `16,384` context / `4,096` sliding-window attention layout (`3T+` tokens for `3B`/`7B`, `4T+` tokens for `15B`).
4. **SmolVLM Aggressive `3×3` (`9×`) Pixel Shuffle Compression:**
   - Whereas `IDEFICS3` used `2×2` pixel shuffle (`4×` spatial-to-depth reduction) on `364×364` SigLIP tiles, **SmolVLM / SmolVLM2-2.2B** (`SmolLM2-1.7B` backbone + `SigLIP-SO400M`) switched to **`384×384`** images with `14×14` patches (`floor(384/14) = 27`, yielding a **`27×27` patch grid** divisible by `3`) to perform **`3×3` (`9×`) pixel shuffle**, compressing each tile to **81 visual tokens** (`9×9`). By contrast, **`SmolVLM-256M`** pairs `SmolLM2-135M` with `SigLIP-B/16` (`512×512` images, `16×16` patches → `32×32` patch grid, **`4×4` pixel shuffle** → **64 visual tokens**). Both variants enable multi-frame video and multi-image inference within an `8 GB` VRAM edge envelope.
5. **BLOOM Post-Embedding `LayerNorm` Trade-Off (Historical Lesson):**
   - Placed an extra `LayerNorm` immediately after the token embedding lookup alongside **ALiBi** positional biases to eliminate catastrophic loss spikes at `176B` scale. BigScience ablations explicitly documented a **minor zero-shot accuracy penalty** accepted for stability — later superseded across the industry by `0.0` embedding WD, `qk-norm`, `z-loss`, and embedding gradient shrinking.

## Operational Reliability & Cluster Lessons

- **Ultra-Scale Playbook 5D Crossover Rules (up to 512 H100s):**
  - Keep **`TP=8` strictly intra-node** over NVLink; crossing Tensor Parallelism onto InfiniBand collapses MFU unless arithmetic intensity is unusually high.
  - Canonical innermost-to-outermost `DeviceMesh` ordering: **`TP → CP → EP → PP → DP/ZeRO`**.
  - **Zig-Zag Ring Attention:** Fixes causal-mask load imbalance inherent to contiguous Ring Attention across CP ranks, where early ranks finish far sooner than late ranks.
  - Benchmarks **1F1B** vs. **Zero Bubble** vs. bidirectional **DualPipe** pipeline schedules to quantify bubble-removal vs. activation-memory trade-offs.
- **Public Supercomputer Resilience (BLOOM):** Maintained `4` dedicated hot-spare nodes alongside `48` active nodes on Jean Zay (`100 Gbps Omni-Path`) across a `117`-day continuous run. Specific MTBF or checkpoint-cadence figures are not surfaced in the verified scout notes.
- **Reproducible Open Infrastructure:** Separating CPU-bound ingestion (`Datatrove`), GPU-bound 5D training (`Nanotron`), and standardized evals (`Lighteval`) lowered the cost of running controlled `1.8B / 350B`-token data ablations before committing `256–384` H100s to `11T+`-token runs.

## Disclosure Boundaries

- **Primary Verified Disclosures (`T1`–`T3`):** BLOOM Jean Zay hardware (`384` active + `4` spare A100s, `100 Gbps Omni-Path`, `117` days, post-embedding `LayerNorm`, ALiBi), StarCoder2 coalition hosts + `619`-language SWH Stack v2 + `16K/4K` SWA, FineWeb/FineWeb-Edu/FineMath ablations (C4 `{}` bug, `~92%` drop at score ≥ 3, over-filtering degradation), **FineWeb2** (`1,000+` languages), **FinePDFs** (2026), **FineVision** (`arXiv:2510.17269`, 24M samples / >200 sources), SmolLM2 (`256` H100, `11T` tok), SmolLM3 (`384` H100, `24 days`, `3:1` iRoPE, `document_mask`, `wd=0.0`, WSD `2e-4`, dual `/think`), SmolVLM/SmolVLM2-2.2B `3×3` (`9×`) pixel shuffle (`81` tokens per `384×384` image via `27×27` patch grid; `SmolVLM-256M` uses `4×4` on `512×512` → `64` tokens), and Ultra-Scale Playbook (`4,100+` experiments / `16,000+` runs, up to `512` H100s).
- **2026 Maintenance & Release Status (as of Dec 20, 2026):** **No `SmolLM4` or `SmolVLM3` released** on `HuggingFaceTB` (recent additions include `nanowhale-100m`, May 2026, and `SmolLM3-3B-ONNX`, Oct 2026; `SmolLM3-3B` metadata updated Dec 15, 2026). `huggingface/nanotron` remains in maintenance mode (last pushed Oct 8, 2026: CI security + checkpoint config restoration `#433`); `huggingface/picotron` last pushed Aug 26, 2025.
- **Undisclosed / Missing Gaps:** Exact GPU counts, interconnect details, and GPU-hours for `StarCoder2-3B` (ServiceNow), `StarCoder2-7B` (Hugging Face), and the NVIDIA Eos slice for `StarCoder2-15B`; exact checkpoint cadence, silent-data-corruption (SDC) fault rates, and storage-fabric bandwidths for the H100 ablation clusters.
