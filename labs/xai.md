---
id: xai
name: xAI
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
summary: Extreme-velocity frontier infrastructure builder that stood up the 100K->200K Hopper Colossus cluster on NVIDIA Spectrum-X 400GbE RoCEv2 in Memphis (95% effective throughput), expanding to GB200/GB300 in Colossus 2; Grok-1 source code verifies pre+post RMSNorm, 30.0 tanh soft-capping, exact variance multipliers, and FP32 MoE routing.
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
  - cluster_or_fleet: Colossus 2 Expansion (Memphis, TN)
    accelerators: NVIDIA Blackwell GB200 / GB300 (liquid-cooled)
    scale: Multi-gigawatt footprint reported (exact GPU count undisclosed)
    interconnect: Blackwell NVLink rack-scale + Spectrum-X Ethernet
    frameworks:
      - Custom pre-training + verifiable RL stack (undisclosed internals)
    models:
      - Grok-4
    evidence_tier: T4_practitioner_lore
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
    url: https://x.ai/news/grok-os
    kind: blog
  - title: Grok 3 Beta — The Age of Reasoning Agents
    url: https://x.ai/news/grok-3
    kind: blog
  - title: Grok 4
    url: https://x.ai/news/grok-4
    kind: blog
---

## Hardware Fleet & Interconnect Topology

xAI's defining competitive wedge is extreme data-center buildout velocity paired with large-scale **Ethernet RoCEv2** training:

- **Grok-1 / 1.5 (Late 2023 – Early 2024):** Trained on external cloud NVIDIA H100 clusters (secondary news reports cite Oracle Cloud Infrastructure prior to building Memphis) using a custom **JAX + Haiku + Rust** distributed training and data-loading stack.
- **Colossus 1 (Memphis, TN — Grok-2 bring-up → Grok-3, Feb 2025):**
  - **Bring-up velocity:** Brought **100,000 NVIDIA H100 GPUs** online in **122 days** (`19` days from first rack to training start), then doubled to **200,000 Hopper GPUs (H100 + H200)** roughly `92` days later.
  - **Racks & cooling:** **Supermicro Direct-to-Chip (DLC) liquid-cooled** 4U racks with CDUs.
  - **Interconnect (breakthrough RoCEv2 reference):** **3-tier NVIDIA Spectrum-X 400GbE Ethernet RoCEv2** fabric built from **SN5600 switches (Spectrum-4 ASIC)** and **BlueField-3 SuperNICs** (using adaptive routing/packet spraying and fine-grained congestion control). Reported **`95%` effective data throughput** (vs. `~60%` standard Ethernet) with **zero packet drops or latency degradation** from flow collisions across 100K–200K GPUs.
- **Colossus 2 (Grok-4, Jul 2025+):** Secondary/news reporting describes Colossus 1 + Colossus 2 scaling with **NVIDIA Blackwell GB200 / GB300** liquid-cooled clusters at a multi-gigawatt site footprint (reportedly supplemented by on-site turbines and battery Megapacks), combining Blackwell NVLink rack domains with Spectrum-X Ethernet. Exact GB200/GB300 counts, training token budgets, and internal storage fabrics are undisclosed.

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
3. **Compute Shift Toward Verifiable RL & Synthetic Trajectories (`Grok-3` → `Grok-4`):**
   - `Grok-3` reportedly applied `~10×` the pre-training compute of `Grok-2` on Colossus alongside early reasoning/search integration. `Grok-4` redirected a markedly larger fraction of Colossus capacity into **large-scale verifiable RL** (math, code execution, tool use) and synthetic trajectory generation/self-correction.

## Operational Reliability & Cluster Lessons

- **Congestion-Free Multi-Tier Ethernet at Scale:** The primary disclosed systems lesson from Colossus 1 is eliminating ECMP flow-collision tail latency over Ethernet via Spectrum-4 adaptive routing + BlueField-3 SuperNICs, achieving zero packet drops and `95%` data throughput compared to `~60%` baseline Ethernet.
- **Physical Power & Liquid Cooling Co-Design:** Reaching 100K GPUs in 122 days (19 days from first rack to active training) relied on pre-integrated liquid-cooled Supermicro 4U racks and rapid power/cooling staging (with secondary reporting noting on-site gas turbines and Megapacks for load smoothing during subsequent expansion).
- **Undisclosed Reliability Internals:** xAI has **not** published Colossus MTBF, daily GPU failure rates, silent-data-corruption (SDC) scrubbing policies, checkpoint-save cadence, or MFU / goodput numbers.

## Disclosure Boundaries

- **Primary Verified Disclosures (`T3`):** Grok-1 `314B` MoE architecture, exact scaling multipliers, pre+post RMSNorm, `30.0` tanh logit soft-cap, FP32 router softmax, `QW8Bit` format (`github.com/xai-org/grok-1`), and official release pages `x.ai/news/grok-os`, `x.ai/news/grok-3`, and `x.ai/news/grok-4` (all HTTP 200 verified).
- **Search-Verified Official / Secondary Reporting (`T3`/`T4`):** Colossus 1 `100K → 200K` Hopper GPUs, `122`-day bring-up, Supermicro DLC racks, NVIDIA Spectrum-X (`SN5600` + `BlueField-3`, `95%` throughput, zero packet drops) — note that `blogs.nvidia.com` returned HTTP 403 to direct headless fetch and is therefore cited descriptively here without an unverified URL. Early OCI rental for Grok-1, Colossus 2 GB200/GB300 counts, power turbine/Megapack details, and `~10×` Grok-3 compute claims are secondary/news-sourced (`T4`).
- **Undisclosed:** Full internal architectures, parameter/active counts, token budgets, batch sizes, optimizers, loss functions, data mixes, storage fabrics, and post-Grok-1 training codebases for `Grok-2`, `Grok-3`, and `Grok-4`.
