---
id: ibm-research
name: IBM Research (Granite)
region: United States (Global)
openness: open-weights
primary_accelerators:
  - NVIDIA A100 (Vela)
  - NVIDIA H100 SXM5 (Blue Vela)
  - NVIDIA B200 NVL72 (CoreWeave — Granite 4.2)
interconnects:
  - GPUDirect RDMA over RoCEv2 Ethernet (Vela)
  - InfiniBand NDR (Blue Vela)
  - 72-GPU NVLink + Fat-Tree NDR 400G InfiniBand (CoreWeave B200 NVL72)
flagship_models:
  - Granite 4.2 3B/8B/30B Reasoning (2026)
  - Granite 4.1 3B/8B/30B Dense (2026)
  - Granite 4.0 H-Small (32B/9B) / H-Tiny (7B/1B) (2025)
  - Granite 3.2 (2025)
  - Granite 3.1 (128K context, 2024)
  - Granite 3.0 (2024)
summary: Trains enterprise IP-indemnified Apache 2.0 Granite models — moving from 9:1 Mamba-2/Transformer MoE hybrids (Granite 4.0) back to pure dense decoder-only models (Granite 4.1/4.2, ~15T tokens, 512K ctx) for fine-tuning ergonomics — on Vela (virtualized RoCEv2), Blue Vela (H100 NDR IB), and CoreWeave B200 NVL72 (Granite 4.2).
hardware_fleet:
  - cluster_or_fleet: Vela (IBM Cloud AI Supercomputer)
    accelerators: NVIDIA A100
    scale: ~1,500 GPUs
    interconnect: 2-tier spine-leaf CLOS Ethernet with GPUDirect RDMA over RoCEv2 (SR-IOV + KVM)
    frameworks:
      - PyTorch / Megatron-style distributed training
      - Linux KVM + SR-IOV virtualization stack
    models:
      - Earlier Granite generations & IBM foundation models (BERT/Megatron/T5/NMT benchmarks)
    evidence_tier: T2_single_ablation
  - cluster_or_fleet: Blue Vela (IBM On-Premises Supercomputer)
    accelerators: NVIDIA H100 80GB SXM5 (8× per node, dual 48-core CPUs)
    scale: H100 SuperPods (exact total GPU count undisclosed in scout sources)
    interconnect: InfiniBand NDR
    frameworks:
      - PyTorch / Megatron-style distributed training
    models:
      - Granite 3.0 / 3.1 / 3.2 / 4.0 / 4.1
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: CoreWeave B200 NVL72 Cluster
    accelerators: NVIDIA B200 (GB200 NVL72 rack domain)
    scale: 72-GPU NVLink domain (total cluster GPU count undisclosed)
    interconnect: 72-GPU NVLink intra-rack + non-blocking Fat-Tree NDR 400 Gb/s InfiniBand inter-rack
    frameworks:
      - PyTorch distributed training (packed seq 131,072, global batch 128)
    models:
      - Granite 4.2 (3B / 8B / 30B Reasoning)
    evidence_tier: T3_production_adopted
signature_techniques:
  - mamba-2-structured-state-space
  - hybrid-ssm-transformer-interleaving
  - mup-and-completep
  - pii-toxicity-and-opt-out-filtering
  - rdma-congestion-control-rail-fabrics
  - synchronous-multicluster-ai-wan-training
recipes: []
sources:
  - title: "The Infrastructure Powering IBM's Gen AI Model Development (Vela)"
    url: https://arxiv.org/abs/2407.05467
    kind: paper
  - title: "IBM Granite Official Overview"
    url: https://www.ibm.com/granite
    kind: docs
  - title: "IBM Granite GitHub Organization"
    url: https://github.com/ibm-granite
    kind: repository
  - title: "IBM Granite Hugging Face Hub"
    url: https://huggingface.co/ibm-granite
    kind: docs
  - title: "Granite 4.1 Release Blog (Apr 29, 2026)"
    url: https://huggingface.co/blog/ibm-granite/granite-4-1
    kind: blog
  - title: "ibm-granite/granite-4.1-language-models"
    url: https://github.com/ibm-granite/granite-4.1-language-models
    kind: repository
  - title: "Granite 4.1 30B Base Model Card"
    url: https://huggingface.co/ibm-granite/granite-4.1-30b-base
    kind: docs
  - title: "Granite 4.2 Release Blog (Aug 25, 2026)"
    url: https://huggingface.co/blog/ibm-granite/granite-4-2
    kind: blog
  - title: "ibm-granite/granite-4.2-language-models"
    url: https://github.com/ibm-granite/granite-4.2-language-models
    kind: repository
  - title: "Granite 4.2 30B Model Card"
    url: https://huggingface.co/ibm-granite/granite-4.2-30b
    kind: docs
  - title: "Granite Switch 4.1 30B / 4.2 Preview & Multimodal Releases"
    url: https://huggingface.co/ibm-granite/granite-switch-4.1-30b
    kind: docs
  - title: "Granite Switch 4.2 Preview Model Card"
    url: https://huggingface.co/ibm-granite/granite-switch-4.2-preview
    kind: docs
  - title: "Granite Speech 4.1 2B NAR Model Card"
    url: https://huggingface.co/ibm-granite/granite-speech-4.1-2b-nar
    kind: docs
  - title: "Granite Docling v2 2B Model Card"
    url: https://huggingface.co/ibm-granite/granite-docling-v2-2b
    kind: docs
  - title: "Granite Vision 5.0 4B Model Card"
    url: https://huggingface.co/ibm-granite/granite-vision-5.0-4b
    kind: docs
  - title: "Granite Embedding 97M Multilingual R2 Model Card"
    url: https://huggingface.co/ibm-granite/granite-embedding-97m-multilingual-r2
    kind: docs
---

## Hardware Fleet & Interconnect Topology

IBM Research operates two distinct, complementary training supercomputers documented in public systems literature and Granite releases:

- **Vela (IBM Cloud; `arXiv:2407.05467`, *"The infrastructure powering IBM's Gen AI model development"*, and companion ASPLOS 2025 paper *"Vela: A Virtualized LLM Training System with GPU Direct and RoCE"*):**
  - Cloud-native cluster of **~1,500 NVIDIA A100 GPUs**.
  - **Virtualized bare-metal-parity design:** Runs full **Linux KVM virtualization** with **SR-IOV NIC passthrough** and **peer-to-peer DMA (GPUDirect RDMA)** directly over standard **RoCEv2 Ethernet** rather than InfiniBand.
  - **Network fabric:** 2-tier spine-leaf CLOS Ethernet with explicitly tuned **ECMP hashing, QoS priority profiles, congestion control, and switch buffer thresholds** to eliminate Ethernet packet drops and hash collisions under collective traffic.
  - **Measured performance:** **`≤5%` end-to-end virtualization overhead** relative to bare metal across LLM training workloads (BERT, Megatron, T5, NMT), achieving **~80% of ideal scaling throughput** on a 50B decoder model.
- **Blue Vela (On-Premises Supercomputer):**
  - Built from **NVIDIA H100 SuperPods** (8× H100 SXM5 80GB GPUs and dual 48-core CPUs per node) interconnected via **NDR InfiniBand** and powered by **100% renewable energy**.
  - Primary compute engine for large-scale **Granite 3.0+** pre-training runs.
- **CoreWeave B200 NVL72 Cluster (Granite 4.2, Aug 2026):**
  - IBM expanded beyond Blue Vela H100s to train **Granite 4.2** on a **CoreWeave-hosted B200 NVL72 cluster** featuring a **72-GPU NVLink intra-rack domain** and a **non-blocking Fat-Tree NDR 400 Gb/s InfiniBand** inter-rack fabric (packed sequence length `131,072`, global batch `128`).

## Niche & Signature Pre-Training Techniques

1. **Granite 4.0 Hybrid Mamba-2 / Transformer + MoE (`9:1` Ratio):**
   - Shifts away from pure-Transformer KV-cache scaling in favor of a **9:1 Mamba-2-to-Transformer interleaving ratio** combined with sparse MoE layers:
     - **`Granite-4.0-H-Small`:** **32B total / 9B active** MoE (72 experts).
     - **`Granite-4.0-H-Tiny`:** **7B total / 1B active** MoE hybrid.
     - **`Granite-4.0-H-Micro` / dense:** Compact 3B and 1B variants.
   - Reported enterprise efficiency gains: **>70% inference RAM reduction** on long-context / multi-session workloads and **~2× faster inference** versus comparable pure-Transformer LLMs.

2. **Maximal Update Parametrization (`µP`) for Hybrid MoE Scaling:**
   - Public Hugging Face configs for **`ibm-granite/granite-4.0-h-1b`** and **`granite-4.0-tiny-preview`** specify **`init_method: "mup"`** verbatim, while the production **`h-small`**, **`h-tiny`**, **`h-micro`**, and **`micro`** configs omit `init_method` and instead expose µP scaling multipliers directly (`attention_multiplier`, `embedding_multiplier`, `residual_multiplier`, `logits_scaling`). Together they indicate IBM uses **µP** to transfer optimal learning rates and initialization scaling cleanly from proxy widths up to the hybrid SSM-Transformer-MoE target scale.

3. **Cloud-Native Virtualized RoCEv2 Training (`Vela`):**
   - Challenges the assumption that frontier LLM pre-training strictly requires bare-metal InfiniBand pods. Careful co-tuning of KVM, SR-IOV, GPUDirect RDMA, ECMP, QoS, and switch buffer thresholds keeps Ethernet virtualization tax under **5%** while preserving cloud multi-tenancy and rapid reprovisioning. *(Candidate standalone technique entry `cloud-native-rocev2-virtualized-training` is not yet in the index.)*

4. **Enterprise Data Governance & Apache 2.0 IP Indemnification:**
   - Granite **3.0** (10T–12T tokens; Oct 2024), **3.1** (progressive extension to 128K context; Dec 2024), **3.2** (Feb 2025), and **4.0** (late 2025) ship under **Apache 2.0** backed by IBM IP indemnity on `watsonx.ai` and documented enterprise data provenance, opt-out, PII, and licensing filters.

5. **Granite 4.1 & 4.2 (2026) — Reversal Back to Pure Dense for Fine-Tuning Ergonomics:**
   - **Granite 4.1 (`3B`/`8B`/`30B`, Apache 2.0, Apr 29, 2026):** Intentionally **reverted from Granite 4.0's `9:1` Mamba-2/Transformer MoE hybrid back to pure dense decoder-only `GraniteForCausalLM`** to simplify customer fine-tuning and deployment tooling. Trained on **`~15T` tokens** using a 5-phase schedule (`10T + 2T + 2T + 0.5T` + long-context extension to **`512K`**), with FIM code tokens. Verified `config.json` specs:
     - `granite-4.1-30b-base`: `64L, d=4096, inter=32768, 32Q/8KV, vocab=100352, native ctx=131072, rope_theta=5e7`.
     - `granite-4.1-8b-base`: `40L, d=4096, inter=12800, 32Q/8KV, vocab=100352, ctx=131072, rope_theta=1e7`.
     - `granite-4.1-3b-base`: `40L, d=2560, inter=8192, 40Q/8KV, vocab=100352, ctx=131072, rope_theta=1e7, tie_word_embeddings=true` (+ explicit µP multipliers: `attention_multiplier=0.015625`, `embedding_multiplier=12.0`, `residual_multiplier=0.22`, `logits_scaling=10.0`).
   - **Granite 4.2 (`3B`/`8B`/`30B` Reasoning, Apache 2.0, Aug 25, 2026):** Post-trained from `Granite-4.1-*-base` on **CoreWeave B200 NVL72** with native `<think>...</think>` toggle (incl. low-effort thinking), CoT SFT + multi-stage multi-environment **agentic RL** (`8B`/`30B`), `128K` native / `512K` extended. Note `granite-4.2-8b` `config.json` resets embedding/residual/logits µP multipliers to `1.0` (`attention_multiplier=0.0078125 = 1/128`, `tie_word_embeddings=false`).
   - **Late-2026 Specialized Lineup (Dec 2026):** `granite-switch-4.1-30b`/`-8b` & `granite-switch-4.2-preview`, `granite-speech-4.1-2b-nar`, `granite-docling-v2-2b`/`500m`, **`granite-vision-5.0-4b`** & `4.1-4b` (`granite4_vision`, `deepstack_layer_map`, BLIP-2 Q-Former), and `granite-embedding-97m-multilingual-r2`.

## Operational Reliability & Cluster Lessons

- **RoCEv2 Ethernet tuning sensitivity:** On Vela, off-the-shelf Ethernet defaults degrade collective throughput dramatically under all-reduce/all-to-all bursts; sustaining ~80% ideal scaling at 50B requires deliberate **ECMP entropy, PFC/ECN congestion control, QoS mapping, and switch buffer sizing** (`arXiv:2407.05467`).
- **Low-overhead cloud agility:** Keeping virtualization overhead `≤5%` lets IBM rapidly reallocate nodes between R&D, evaluation, and full-scale Granite runs without sacrificing multi-node scaling efficiency.
- **On-prem transition for frontier runs:** Even with Vela's strong RoCEv2 results, IBM built **Blue Vela** on H100 SXM5 + NDR InfiniBand for the compute-dense Granite 3.0–4.0 pre-training campaigns.

## Disclosure Boundaries

- **Primary verified disclosures (`T2`–`T3`):**
  - Vela architecture (~1,500 A100 GPUs, Linux KVM + SR-IOV + GPUDirect RoCEv2, 2-tier spine-leaf CLOS, ECMP/QoS/buffer tuning, `≤5%` virtualization overhead, ~80% ideal throughput at 50B) from `arXiv:2407.05467` (July 2024) and its companion ASPLOS 2025 paper.
  - Blue Vela node architecture (H100 SuperPods, 8× H100 SXM5 80GB, dual 48-core CPUs, NDR IB, 100% renewable energy) and Granite 3.0–4.0 lineup (`H-Small` 32B/9B, 72 experts / 10 active; `H-Tiny` 7B/1B, 64 experts / 6 active; `9:1` Mamba-2/Transformer ratio = 36 Mamba + 4 attention layers; `init_method: "mup"` verbatim in `h-1b`/`tiny-preview` and explicit µP multipliers in `h-small`/`h-tiny`/`h-micro`/`micro`; >70% RAM reduction / ~2× inference speedup) from IBM official hubs (`ibm.com/granite`, `github.com/ibm-granite`, `huggingface.co/ibm-granite`).
  - **Granite 4.1** (pure dense `GraniteForCausalLM` reversal, `3B`/`8B`/`30B`, `~15T` tokens, 5-phase schedule to `512K`, Apr 29, 2026), **Granite 4.2** (CoreWeave **B200 NVL72** 72-GPU NVLink + Fat-Tree NDR 400G IB, `<think>` toggle, agentic RL, Aug 25, 2026), and Dec 2026 specialized Granite Switch/Speech/Docling v2/Vision 5.0/Embedding R2 releases from official HF blogs, repos, and raw `config.json` files.
- **Verified citation correction:**
  - `arXiv:2410.21276` is OpenAI's GPT-4o System Card, **not** an IBM Granite 3.0 paper; it is intentionally excluded from `sources`.
- **Undisclosed details:**
  - Exact total GPU count of Blue Vela and the CoreWeave B200 NVL72 allocation, exact token budgets for Granite 4.0 H-Small/H-Tiny, internal MFU, node failure/SDC rates, and full proprietary data-filtering weights/thresholds behind the IP-indemnified corpus.
