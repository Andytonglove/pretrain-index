---
id: xai
name: xAI / SpaceX Super Intelligence (SpaceXSI)
region: North America (USA)
openness: hybrid
primary_accelerators:
  - NVIDIA H100
  - NVIDIA H200
  - NVIDIA Blackwell GB200 / GB300
interconnects:
  - NVLink
  - NVIDIA Spectrum-X 400GbE RoCEv2
flagship_models:
  - Grok-1 314B MoE (2024)
  - Grok-2 (2024)
  - Grok-3 (2025)
  - Grok-4 (2025)
  - Grok 4.1 (2025)
  - Grok 4.5 (2026)
  - Grok Voice 2.0 (2026)
  - Grok 4.6 (2026)
  - Grok 4.7 (2026)
summary: Acquired by SpaceX in Feb 2026 as SpaceX Super Intelligence (SpaceXSI, spacexsi.com); built the 100K->200K Hopper Colossus 1 cluster on Spectrum-X 400GbE RoCEv2 (partnering access to Anthropic in May 2026) and trains Grok 4.5–4.7 on tens of thousands of NVIDIA GB300 GPUs with async multi-step RL.
hardware_fleet:
  - cluster_or_fleet: Pre-Colossus External Cloud H100 Clusters
    accelerators: NVIDIA H100
    scale: Undisclosed (reported early OCI rental before self-built pivot)
    interconnect: Standard cloud H100 RDMA (exact topology undisclosed)
    frameworks:
      - Custom JAX + Haiku + Rust stack
    models:
      - Grok-1 / Grok-1.5
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Colossus 1 (Memphis, TN)
    accelerators: NVIDIA H100 + H200 (Supermicro DLC liquid-cooled 4U racks)
    scale: 100,000 H100 (122 days) -> 200,000 Hopper GPUs (+92 days)
    interconnect: NVIDIA Spectrum-X 400GbE Ethernet RoCEv2 (SN5600 Spectrum-4 + BlueField-3 SuperNICs, 3-tier fabric)
    frameworks:
      - Custom distributed stack (undisclosed internals)
    models:
      - Grok-2 (bring-up transition)
      - Grok-3
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Colossus 2 / GB300 Training Fleet (Memphis, TN)
    accelerators: NVIDIA Blackwell GB300 (plus reported GB200, liquid-cooled)
    scale: Tens of thousands of NVIDIA GB300 GPUs officially disclosed for Grok 4.5 (total cluster count undisclosed; secondary news cites ~555K / 1–2 GW)
    interconnect: Blackwell NVLink rack-scale + Spectrum-X Ethernet
    frameworks:
      - Custom pre-training + highly asynchronous verifiable RL stack (undisclosed internals)
    models:
      - Grok-4 / Grok 4.1
      - Grok 4.5 (co-trained with Cursor)
      - Grok 4.6
      - Grok 4.7
    evidence_tier: T3_production_adopted
signature_techniques:
  - sandwich-ln-and-peri-ln
  - logit-softcapping
  - grouped-query-attention
  - rope-and-context-extension
  - fp32-precision-islands-and-wd-masks
  - rdma-congestion-control-rail-fabrics
  - swiglu-and-gated-ffns
  - bpe-and-vocab-scaling
recipes: []
sources:
  - title: "xai-org/grok-1 (open-weights model.py and run.py)"
    url: https://github.com/xai-org/grok-1
    kind: repository
  - title: Open Release of Grok-1
    url: https://spacexsi.com/news/grok-os
    kind: blog
  - title: Colossus Official Overview (SpaceXSI)
    url: https://spacexsi.com/colossus
    kind: docs
  - title: Grok 3 Beta — The Age of Reasoning Agents
    url: https://spacexsi.com/news/grok-3
    kind: blog
  - title: Grok 4
    url: https://spacexsi.com/news/grok-4
    kind: blog
  - title: Grok 4.1
    url: https://spacexsi.com/news/grok-4-1
    kind: blog
  - title: Series E Financing ($20B, Jan 2026)
    url: https://spacexsi.com/news/series-e
    kind: blog
  - title: xAI Joins SpaceX — SpaceX Super Intelligence (Feb 2026)
    url: https://spacexsi.com/news/xai-joins-spacex
    kind: blog
  - title: Anthropic Compute Partnership (Colossus I, May 2026)
    url: https://spacexsi.com/news/anthropic-compute-partnership
    kind: blog
  - title: Grok 4.5 (Jul 2026 — Official GB300 Disclosure)
    url: https://spacexsi.com/news/grok-4-5
    kind: blog
  - title: Grok Voice 2.0 (Jul 2026)
    url: https://spacexsi.com/news/grok-voice-think-fast-2
    kind: blog
  - title: Grok 4.6 (Aug 2026)
    url: https://spacexsi.com/news/grok-4-6
    kind: blog
  - title: Grok 4.7 (Sep 2026)
    url: https://spacexsi.com/news/grok-4-7
    kind: blog
---

## Hardware Fleet & Interconnect Topology

Following an upsized **\$20B Series E** (Jan 6, 2026), **SpaceX acquired xAI on Feb 2, 2026**, operating the lab as **SpaceX Super Intelligence (SpaceXSI)** at `spacexsi.com` (`x.ai/news` and `x.ai/colossus` now redirect/serve there). The folder ID `xai` is kept stable for existing graph and API links.

xAI/SpaceXSI's defining competitive wedge is extreme data-center buildout velocity paired with large-scale **Ethernet RoCEv2** training:

- **Grok-1 / 1.5 (Late 2023 – Early 2024):** Trained on external cloud NVIDIA H100 clusters (secondary news reports cite Oracle Cloud Infrastructure prior to building Memphis) using a custom **JAX + Haiku + Rust** distributed training and data-loading stack.
- **Colossus 1 (Memphis, TN — Grok-2 bring-up → Grok-3, Feb 2025; Anthropic partnership, May 2026):**
  - **Bring-up velocity (`spacexsi.com/colossus`):** **122 days** to first training run (`42K`-GPU elastic job on Day 123, Sep 2024), **80K+ GPUs** for Grok 3 (Day 245, Jan 2025), and doubled in **92 more days** to **200,000 Hopper GPUs** (Day 276, Feb 2025).
  - **Racks & cooling:** **Supermicro Direct-to-Chip (DLC) liquid-cooled** 4U racks with CDUs.
  - **Interconnect (breakthrough RoCEv2 reference):** **3-tier NVIDIA Spectrum-X 400GbE Ethernet RoCEv2** fabric built from **SN5600 switches (Spectrum-4 ASIC)** and **BlueField-3 SuperNICs** (using adaptive routing/packet spraying and fine-grained congestion control). Reported **`95%` effective data throughput** (vs. `~60%` standard Ethernet) with **zero packet drops or latency degradation** from flow collisions across 100K–200K GPUs.
  - **External Compute Partnership (May 6, 2026):** Signed an agreement providing **Anthropic** access to **Colossus I** compute capacity.
- **Colossus 2 / GB300 Fleet (Grok-4 → Grok 4.7, 2025–2026):** In the official **Grok 4.5** release (Jul 16, 2026), SpaceXSI provided its first primary **GB300** disclosure: *"Grok 4.5 was trained across **tens of thousands of NVIDIA GB300 GPUs**, with training and stability techniques designed for large-scale runs."* This upgrades GB300 adoption from `T4` rumor to **`T3_production_adopted`**. The official `/colossus` page does **not** disclose Colossus 2's total GPU count; secondary analysts/news reporting citing `~555K GPUs` / `1–2 GW` (plus on-site turbines and Megapacks) remains **`T4_practitioner_lore`**.

## Niche & Signature Pre-Training Techniques

1. **Source-Verified Grok-1 Architecture (`xai-org/grok-1/main/model.py` & `run.py`):**
   - **Topology:** `314B` total parameters, MoE with **`8` experts / top-2 routing**, `64` layers, `emb_size = 6,144` (`48 × 128`), `widening_factor = 8` (GeGLU FFN), **GQA** (`48` Q heads / `8` KV heads, `key_size = 128`), **RoPE**, `sequence_len = 8,192`, `vocab_size = 131,072` (`128 × 1024` SentencePiece).
   - **Pre + Post RMSNorm (`Sandwich-LN`) on Both Sub-Layers:** Directly inside `DecoderLayer.__call__`, xAI applies `layer_norm` *before and after* both `MHABlock` and `MoELayer` inside the residual branch:
     - `h += layer_norm(MHABlock(...)(layer_norm(h)))`
     - `h += layer_norm(MoELayer(...)(layer_norm(h)))`
   - **Attention Logit Soft-Capping (`30.0`):** In `MultiHeadAttention`, logits are multiplied by `attn_output_multiplier = 0.08838834764831845` (`1 / sqrt(128)`), then bounded via `30.0 * jnp.tanh(attn_logits / 30.0)` before softmax to stop logit explosion and softmax saturation.
   - **Exact Embedding & Output Variance Multipliers:** Hard-coded `embedding_multiplier_scale = 78.38367176906169` (`sqrt(6144)`) and `output_multiplier_scale = 0.5773502691896257` (`1 / sqrt(3)`).
   - **FP32 MoE Router Softmax:** `Router._compute_routing_prob` casts inputs to `jnp.float32`, asserts `routing_logits.dtype == jnp.float32`, and evaluates `jax.nn.softmax` strictly in FP32 with padding-mask zeroing.
   - **Open Release Quantization:** Ships `QuantizedWeight8bit` (`QW8Bit`) checkpoints in `runners.py` / `model.py` for compact weight distribution.
2. **Synchronous 100K–200K GPU RoCEv2 Training:**
   - Demonstrated that standards-based **400GbE Ethernet (Spectrum-X RoCEv2)** with hardware adaptive routing and NIC-switch congestion control can avoid InfiniBand vendor lock-in at 200K-GPU synchronous scale while sustaining `95%` data throughput.
3. **2025–2026 Pre-Training & Post-Training Shifts (`Grok-3` → `Grok 4.7`):**
   - **`Grok-3` → `Grok-4` → `Grok 4.1` (Nov 17, 2025):** `Grok-3` reportedly applied `~10×` the pre-training compute of `Grok-2` on Colossus. `Grok-4` and `Grok 4.1` shifted markedly more capacity into **verifiable RL** (math, code execution, tool use) and synthetic trajectory generation.
   - **`Grok 4.5` (Jul 16, 2026):** Trained alongside **Cursor** across **tens of thousands of NVIDIA GB300 GPUs**, emphasizing heavy data filtering/dedup/quality scoring and a **highly asynchronous RL stack** spanning hundreds of thousands of multi-step SWE/technical tasks with automated + model-based grading (`$2/$6` per M tokens).
   - **`Grok Voice 2.0` (Jul 29, 2026):** Speech-to-speech model (`0.70s` TTFA, `82.9%` AA Speech-to-Speech Quality Index, `1.9%` EN WER / `3.2%` noisy EN WER).
   - **`Grok 4.6` (Aug 12, 2026):** Applies a **longer supplemental pre-training run** than Grok 4.5 using model-generated reasoning/technical data plus an *"improved optimizer and training recipe"*, **self-regenerated SFT trajectories from Grok 4.5** filtered with model-based checks, and agentic RL (incl. **kernel optimization**, web dev, CAD; `$2/$6` per M tokens + `2×` fast variant).
   - **`Grok 4.7` (Sep 21, 2026):** Introduces a **new, larger base model** than Grok 4.6 with a longer RL run on harder multi-hour tasks and native **Grok Bot** harness training (`$2/$6` per M tokens).

## Operational Reliability & Cluster Lessons

- **Congestion-Free Multi-Tier Ethernet at Scale:** The primary disclosed systems lesson from Colossus 1 is eliminating ECMP flow-collision tail latency over Ethernet via Spectrum-4 adaptive routing + BlueField-3 SuperNICs, achieving zero packet drops and `95%` data throughput compared to `~60%` baseline Ethernet.
- **Physical Power & Liquid Cooling Co-Design:** Reaching 100K GPUs in 122 days (19 days from first rack to active training) relied on pre-integrated liquid-cooled Supermicro 4U racks and rapid power/cooling staging (with secondary reporting noting on-site gas turbines and Megapacks for load smoothing during subsequent expansion).
- **Undisclosed Reliability Internals:** xAI has **not** published Colossus MTBF, daily GPU failure rates, silent-data-corruption (SDC) scrubbing policies, checkpoint-save cadence, or MFU / goodput numbers.

## Disclosure Boundaries

- **Primary Verified Disclosures (`T3`):** Grok-1 `314B` MoE architecture, exact scaling multipliers, pre+post RMSNorm, `30.0` tanh logit soft-cap, FP32 router softmax, `QW8Bit` format (`github.com/xai-org/grok-1`); **Series E (`$20B`)**, **SpaceX acquisition (Feb 2, 2026)**, **Anthropic Colossus I compute partnership (May 6, 2026)**, **Colossus 1 timeline** (`122`-day bring-up, `42K` elastic job, `80K+` for Grok 3, `200K` GPUs), **tens of thousands of NVIDIA GB300 GPUs** for Grok 4.5, and official release posts for `Grok-1`, `Grok 3`, `Grok 4`, `Grok 4.1`, `Grok 4.5`, `Grok Voice 2.0`, `Grok 4.6`, and `Grok 4.7` on `spacexsi.com` (all HTTP 200 verified).
- **Secondary / Practitioner Reporting (`T3`/`T4`):** Supermicro DLC racks and NVIDIA Spectrum-X (`SN5600` + `BlueField-3`, `95%` throughput, zero packet drops) — cited descriptively without direct `blogs.nvidia.com` URL. Early OCI rental for Grok-1, **Colossus 2 total GPU count** (`~555K GPUs` / `1–2 GW` reports), power turbine/Megapack details, and `~10×` Grok-3 compute claims remain secondary/news-sourced (`T4`).
- **Undisclosed / No Official Release:** Full internal architectures, parameter/active counts, token budgets, batch sizes, optimizers, loss functions, data mixes, storage fabrics, and post-Grok-1 training codebases for `Grok-2` through `Grok 4.7`, plus Colossus 2 exact total GPU count. As of Dec 20, 2026, **`spacexsi.com/news` has no official release posts** for `Grok 4.2` / `4.20`, `Grok 4.8`, `Grok 4.9`, or `Grok 5`.
