---
id: olmo-3-stack
name: "OLMo 3 (2025–2026) Open 3:1 SWA/YaRN Flow & Olmo Hybrid GDN Variant"
year: 2025
scale_regime: large
modalities:
  - text
params_total: "7B / 32B (plus 7B Olmo Hybrid)"
params_active: "7B / 32B"
tokens: "5.9T Dolma 3 + 100B Dolmino + 50B (7B) / 100B (32B) Longmino"
summary: "AllenAI's fully open-weights, open-data, open-code dense stack (7B & 32B, 65,536 ctx) pairing 3:1 Sliding Window Attention (w=4096) + YaRN global layers with Dolma 3 / Dolmino / Longmino curricula and FSDP2 + torch.compile (~41–43% MFU on 1,024 H100s), later extended by Olmo Hybrid replacing SWA with Gated DeltaNet."
techniques:
  - sliding-window-and-hybrid-local-global-attention
  - rope-and-context-extension
  - qk-norm
  - z-loss
  - pre-ln-rmsnorm
  - adamw-decoupled
  - adam-beta2-095-eps-tuning
  - wsd-schedule
  - mid-training-annealing-cooldown
  - checkpoint-averaging-wsm
  - gated-deltanet-linear-attention
  - zero-fsdp-sharding
sources:
  - title: "OLMo 3"
    url: "https://arxiv.org/abs/2512.13961"
    kind: report
  - title: "Olmo Hybrid: From Theory to Practice and Back"
    url: "https://arxiv.org/abs/2604.03444"
    kind: paper
---

## Stack Overview

OLMo 3 extends `olmo-2-stack` into the most transparent full-lifecycle open pre-training blueprint at `7B` and `32B` scale — releasing weights, intermediate checkpoints, data corpora, training scripts, and cluster throughput telemetry end-to-end.

- **Hybrid 3:1 Attention Architecture:** Uses **Sliding Window Attention (`w = 4096`)** in **3 of every 4 layers** and full global attention with **YaRN** (`theta = 5e5`) in every 4th layer, bounding long-context KV-cache growth while supporting **`65,536`-token** native context.
- **Inherited Stability Defaults (`olmo-2-stack`):** Keeps post-sublayer RMSNorm placement inside the residual branch, **`qk-norm`**, output **`z-loss` (`1e-5`)**, zero weight decay on embeddings, and AdamW (`eps = 1e-8`, `adam-beta2-095-eps-tuning`).
- **3-Stage Open Data Curriculum:**
  1. **Stage 1 (`Dolma 3`):** **`5.9T` tokens** general pre-training.
  2. **Stage 2 (`Dolmino`):** **`100B` tokens** curated math, code, and reasoning mid-training annealing plus checkpoint souping (`checkpoint-averaging-wsm`).
  3. **Stage 3 (`Longmino`):** **`50B` tokens (7B)** or **`100B` tokens (32B)** extending native context to **`65,536` tokens**.
- **Systems & Verified Throughput:** Trained via open-source `OLMo-core` (`FSDP2` + `torch.compile`) on **1,024 dedicated NVIDIA H100 80GB GPUs** (initial `5T` tokens on `512` H100s), achieving **~7,700 tok/s/GPU (~43% MFU)** for OLMo 3 `7B` and **~1,960 tok/s/GPU (~41% MFU)** for OLMo 3 `32B`.

### Olmo Hybrid Follow-Up (`arXiv:2604.03444`, April 2026)

In a controlled `7B` comparison against OLMo 3 `7B`, **Olmo Hybrid** keeps the core training setup largely matched while **replacing the Sliding Window Attention layers with `gated-deltanet-linear-attention` (GDN) layers**:

- **Controlled Scaling Win:** Outperforms OLMo 3 `7B` across standard pre-training and mid-training evaluations with measurably better scaling efficiency (not merely lower inference memory).
- **Theory-to-Practice Loop:** Demonstrates formally that hybrid attention + linear-RNN architectures express computations beyond either pure Transformers or pure linear RNNs (such as code execution tasks), helping explain observed downstream/scaling advantages.

## Key Differentiators vs Prior Era

- Upgraded `olmo-2-stack` from pure global attention (`4K` base) to **3:1 SWA/YaRN hybrid attention** extending cleanly to **`65,536` tokens** via staged `Dolma 3` → `Dolmino` → `Longmino` corpora.
- Published end-to-end open-weight **reproducibility metadata**, including exact H100 counts, `FSDP2 + torch.compile` MFU numbers (`41–43%`), and full annealing/long-context data mixes.
- Enabled one of the cleanest public `7B` controlled architectural comparisons (`OLMo 3 7B` SWA vs **`Olmo Hybrid`** Gated DeltaNet) without confounding data or post-training changes.

## Known Unablated / Confounded Choices

- OLMo 3's headline improvements over OLMo 2 simultaneously combine `3:1` SWA/YaRN attention, `Dolma 3` (new curation/mixing), `Dolmino`/`Longmino` mid-training, and updated post-training flows.
- `Olmo Hybrid` (`arXiv:2604.03444`) isolates GDN vs SWA cleanly at `7B`, but `32B+` and `100B+` MoE transfer of the same controlled comparison remains open.
