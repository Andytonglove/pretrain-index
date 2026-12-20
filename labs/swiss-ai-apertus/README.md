---
id: swiss-ai-apertus
name: Swiss AI Initiative / CSCS (Apertus)
region: Europe (Switzerland)
openness: open-weights-and-data
primary_accelerators:
  - NVIDIA Grace Hopper GH200
interconnects:
  - NVLink-C2C 900 GB/s
  - HPE Slingshot-11 (Dragonfly)
flagship_models:
  - Apertus 8B (2025)
  - Apertus 70B (2025)
summary: Fully open, EU-compliant European frontier consortium led by ETH Zurich, EPFL, and CSCS on the Alps supercomputer (4,096 GH200 superchips over Slingshot-11 Dragonfly), stress-testing xIELU, AdEMAMix, and Goldfish Loss at 70B / 15T tokens with retroactive robots.txt opt-out compliance across 1,800+ languages.
hardware_fleet:
  - cluster_or_fleet: Alps Supercomputer (CSCS, Lugano, Switzerland — HPE Cray EX)
    accelerators: NVIDIA Grace Hopper GH200 Superchip (96 GB HBM3 + 480 GB LPDDR5X = 576 GB unified)
    scale: 4,096 GH200 GPUs (Apertus 70B run)
    interconnect: NVLink-C2C 900 GB/s bidirectional (intra-superchip) + HPE Slingshot-11 Dragonfly
    frameworks:
      - Megatron-LM (topology-aware Slingshot-11 tuning)
    models:
      - Apertus 8B
      - Apertus 70B
    evidence_tier: T3_production_adopted
signature_techniques:
  - xielu-trainable-activation
  - ademamix-dual-ema-momentum
  - goldfish-loss-memorization-mitigation
  - pii-toxicity-and-opt-out-filtering
  - qk-norm
  - wsd-schedule
  - rope-and-context-extension
recipes:
  - apertus-stack
sources:
  - title: "Apertus: Democratizing Open and Compliant LLMs for Global Language Environments"
    url: https://arxiv.org/abs/2509.14233
    kind: paper
  - title: "Deriving Activation Functions Using Integration (xIELU)"
    url: https://arxiv.org/abs/2411.13010
    kind: paper
  - title: "The AdEMAMix Optimizer: Better, Faster, Older"
    url: https://arxiv.org/abs/2409.03137
    kind: paper
  - title: "Be Like a Goldfish, Don't Memorize! Mitigating Memorization in Generative LLMs"
    url: https://arxiv.org/abs/2406.10209
    kind: paper
---

## Hardware Fleet & Interconnect Topology

Swiss AI / CSCS runs **Apertus** on one of Europe's flagship **non-x86, coherent-memory** supercomputers:

- **Alps Supercomputer (CSCS, Lugano, Switzerland — HPE Cray EX):**
  - **Accelerator Unit:** **NVIDIA Grace Hopper GH200 Superchip**, tightly coupling an ARM Grace CPU with a Hopper GPU via cache-coherent **NVLink-C2C at `900 GB/s` bidirectional** (`~7×` PCIe Gen5). Each superchip exposes **`96 GB` HBM3 + `480 GB` LPDDR5X** (`576 GB` unified addressable memory pool).
  - **Scale:** **Apertus 70B** trained across **`4,096` GH200 GPUs**.
  - **Fabric Topology:** **HPE Slingshot-11** configured in a **Dragonfly** topology rather than a standard fat-tree InfiniBand fabric.
  - **Training Stack Implications:** Coherent `480 GB` LPDDR5X host memory per GPU dramatically simplifies checkpoint staging, dataloader buffering, and CPU-offload paths compared to x86 + PCIe Hopper nodes, while Dragonfly Slingshot-11 demands **topology-aware Megatron-LM collective tuning** to avoid inter-group hop congestion.
  - **Undisclosed Specs:** Exact aggregate storage-fabric bandwidth (Lustre/NVMe tier) and per-run GPU-hours for `Apertus 8B` vs. `70B` were not surfaced in the verified scout notes.

## Niche & Signature Pre-Training Techniques

1. **`xIELU` Trainable Activation (`arXiv:2411.13010`) at `70B / 15T` Scale:**
   - **Expanded Integral of ELU:** Piecewise activation constructed by integrating desired gradient curves — a linearly increasing trainable slope for `x > 0` (similar to `ReLU²`) and a trainable negative-capable gradient for `x < 0`.
   - Validated via iso-compute/iso-param ablations (`1.1B` & `3B` / `125B`-token FineWeb-Edu), outperforming **SwiGLU** and **`ReLU²`** before full production deployment in Apertus `8B` and `70B`.
2. **`AdEMAMix` Optimizer (`arXiv:2409.03137`) Production Stress Test:**
   - Developed by EPFL and Apple, `AdEMAMix` pairs standard fast Adam EMA momentum with a **second slow historical gradient EMA** so updates retain signal from older minibatches.
   - Apertus (`70B`, `15T` tokens) represents the landmark fully open frontier-scale validation of `AdEMAMix` outside controlled small-scale benchmarks.
3. **Goldfish Loss (`arXiv:2406.10209`) for Anti-Memorization:**
   - Deterministically masks `1/k` tokens (`k=50` discussed in Apertus literature) out of the cross-entropy loss via context hashing while **keeping every token visible in the forward attention context**.
   - Disrupts verbatim memorization chains across near-duplicates and multi-epoch training without losing contextual comprehension.
4. **100% Retroactive `robots.txt` & Opt-Out Compliance Across `1,800+` Languages:**
   - Curated **`15T` tokens** spanning **`1,800+` languages** (`~40%` non-English) while **retroactively honoring `robots.txt` exclusions and data-owner opt-outs** — turning EU AI Act transparency and copyright compliance into a hard pre-training filter rather than a post-hoc RLHF refusal patch.
5. **`QK-Norm` + WSD + `65K` Context Extension:**
   - Stabilizes attention logits directly via **`QK-Norm` without logit soft-capping**, paired with a **Warmup-Stable-Decay (`WSD`)** schedule and RoPE context extension up to **`65K`** tokens.

## Operational Reliability & Cluster Lessons

- **Dragonfly Collective Tuning vs. Fat-Tree InfiniBand:** Moving Megatron-LM jobs from fat-tree IB onto Alps' **HPE Slingshot-11 Dragonfly** fabric requires topology-aware rank placement and collective tuning to keep cross-group Dragonfly hops from becoming all-reduce/all-gather bottlenecks at `4,096`-GPU scale.
- **GH200 Coherent Memory Advantage:** `900 GB/s` NVLink-C2C between Grace CPU (`480 GB` LPDDR5X) and Hopper GPU (`96 GB` HBM3) reduces host-device staging stalls during data loading and checkpoint I/O relative to PCIe-attached Hopper clusters.
- **Undisclosed Operational Telemetry:** Specific Alps node-failure rates, MTBF, silent-data-corruption (SDC) incidents, checkpoint cadence, and MFU percentages for the `4,096`-GH200 `70B` run were not surfaced in the verified scout notes.

## Disclosure Boundaries

- **Primary Verified Disclosures (`T2`–`T3`):** Alps GH200 hardware specs (`4,096` GPUs, `96 GB` HBM3 + `480 GB` LPDDR5X, `900 GB/s` NVLink-C2C, Slingshot-11 Dragonfly), `15T` tokens across `1,800+` languages (`~40%` non-English), retroactive `robots.txt` opt-out filtering, `QK-Norm` without soft-capping, WSD schedule, `65K` context (`arXiv:2509.14233`), `xIELU` iso-compute/iso-param ablations (`arXiv:2411.13010`), `AdEMAMix` (`arXiv:2409.03137`), and `Goldfish Loss` (`arXiv:2406.10209`).
- **Undisclosed / Not Surfaced Here:** Exact MFU/goodput, cluster fault rates/MTBF, checkpoint save intervals, and isolated `70B`-scale ablation deltas comparing `AdEMAMix` vs. AdamW or `Goldfish Loss` on vs. off at full `15T`-token compute.
