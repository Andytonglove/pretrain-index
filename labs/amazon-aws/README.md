---
id: amazon-aws
name: Amazon / AWS (Nova, Ergo & Trainium)
region: United States
openness: hybrid
primary_accelerators:
  - AWS Trainium3
  - AWS Trainium2
  - AWS Trainium1
  - NVIDIA GPUs (internal split undisclosed)
interconnects:
  - NeuronLink-v4 / NeuronSwitch-v1 (up to 144 Trainium3 chips)
  - NeuronLink-v3 (4×4×4 3D Torus)
  - NeuronLink-v2 (2D Torus / 4D-HyperCube)
  - EFAv3 (12.8 Tbps per Trn2 UltraServer)
  - EFAv2 (800–1,600 Gbps)
flagship_models:
  - Amazon Nova Micro (2024–2025)
  - Amazon Nova Lite / Pro (2024–2025)
  - Amazon Nova Premier (2025, 1M context)
  - Amazon Nova Canvas / Reel (2024–2025)
  - Amazon Nova 2 Lite / Pro / Omni / Sonic (2025, 1M context)
  - Amazon Ergo-1.0 (1.1T total / 55B active MoE, 1M ctx, open weights, re:Invent 2026)
summary: Operates the largest non-NVIDIA, non-TPU custom silicon AI cloud fleet (Trainium1, 64-chip Trainium2 UltraServers, 144-chip Trainium3 UltraServers with native MXFP8/MXFP4, plus Trainium3SR disaggregated decode and Trainium4 2H 2027 preview) alongside closed Amazon Nova / Nova 2 models and the open-weight 1.1T/55B Amazon-FMR/Ergo MoE.
hardware_fleet:
  - cluster_or_fleet: Amazon EC2 Trn3 UltraServer (EC2 UltraClusters 3.0)
    accelerators: AWS Trainium3 (3nm, NeuronCore-v4, 144 GB HBM3e, 4.9 TB/s, ~2.52 PF FP8, native MXFP8/MXFP4)
    scale: Up to 144 Trainium3 chips per UltraServer (362 PF FP8, 20.7 TB HBM3e, 706 TB/s aggregate HBM BW; multi-UltraServer UltraClusters)
    interconnect: NeuronLink-v4 + NeuronSwitch-v1 all-to-all fabric (~2-2.56 TB/s/chip)
    frameworks:
      - AWS Neuron SDK (v2.34.1, Dec 2026)
      - Neuron Kernel Interface (NKI)
      - PyTorch / JAX
    models:
      - Amazon Ergo / Nova 2 / next-generation training & inference (internal splits undisclosed)
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Amazon EC2 Trn2 UltraServer (EC2 UltraClusters)
    accelerators: AWS Trainium2 (96 GB HBM, 2.9 TB/s per chip)
    scale: 64 chips per UltraServer (4× 16-chip Trn2 nodes; multi-UltraServer petabit UltraClusters)
    interconnect: NeuronLink-v3 (4×4×4 3D torus scale-up) + 12.8 Tbps EFAv3 (scale-out)
    frameworks:
      - AWS Neuron SDK / compiler
      - Neuron Kernel Interface (NKI)
      - PyTorch / JAX
    models:
      - Amazon Nova (Trainium-vs-NVIDIA split undisclosed)
      - External frontier workloads (e.g., Anthropic Project Rainier)
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: Amazon EC2 trn1.32xlarge / trn1n.32xlarge
    accelerators: AWS Trainium1 (dual NeuronCores, 512 GB total HBM per instance)
    scale: 16 chips per instance
    interconnect: NeuronLink-v2 (2D Torus / 4D-HyperCube) + 800 Gbps EFAv2 (1,600 Gbps on trn1n)
    frameworks:
      - AWS Neuron SDK
      - PyTorch / JAX
    models:
      - Undisclosed internal / customer workloads
    evidence_tier: T3_production_adopted
signature_techniques:
  - 5d-parallelism-topology-mapping
  - tensor-sequence-parallelism
  - rdma-congestion-control-rail-fabrics
  - triton-tile-compiler-kernel-codesign
  - synchronous-multicluster-ai-wan-training
  - sliding-window-and-hybrid-local-global-attention
  - aux-loss-free-moe-balancing
  - fine-grained-and-shared-experts-moe
  - mxfp8-microscaling-pretraining
  - nvfp4-fp4-pretraining
recipes: []
sources:
  - title: "The Amazon Nova Family of Models: Technical Report and Model Card"
    url: https://arxiv.org/abs/2506.12103
    kind: paper
  - title: "Amazon Nova 2: Multimodal reasoning and generation models"
    url: https://www.amazon.science/publications/amazon-nova-2-multimodal-reasoning-and-generation-models
    kind: paper
  - title: "Amazon EC2 Trn3 UltraServers Announcement (AWS What's New, Dec 2025)"
    url: https://aws.amazon.com/about-aws/whats-new/2025/12/amazon-ec2-trn3-ultraservers/
    kind: blog
  - title: "Amazon EC2 Trn3 Instances Overview"
    url: https://aws.amazon.com/ec2/instance-types/trn3/
    kind: docs
  - title: "AWS EC2 Trainium Instance Types Documentation"
    url: https://docs.aws.amazon.com/ec2/latest/instancetypes/trn.html
    kind: docs
  - title: "AWS Trainium Product Page"
    url: https://aws.amazon.com/ai/machine-learning/trainium/
    kind: docs
  - title: "AWS Neuron SDK v2.34.1 Release (Dec 17, 2026)"
    url: https://github.com/aws-neuron/aws-neuron-sdk/releases/tag/v2.34.1
    kind: repository
  - title: "Amazon-FMR/Ergo Model Card & Weights (1.1T/55B MXFP4 MoE)"
    url: https://huggingface.co/Amazon-FMR/Ergo
    kind: docs
  - title: "Amazon-FMR/Ergo-dspark Speculative Draft Head"
    url: https://huggingface.co/Amazon-FMR/Ergo-dspark
    kind: docs
---

## Hardware Fleet & Interconnect Topology

Amazon / AWS stands apart among frontier model providers by designing, manufacturing, and operating its own non-NVIDIA, non-TPU training ASICs at hyperscale alongside standard GPU instances:

- **EC2 `trn1.32xlarge` & `trn1n.32xlarge` (Trainium1):**
  - **16 Trainium1 chips** per instance (dual NeuronCores per chip), **512 GB total HBM**.
  - Intra-node fabric: **NeuronLink-v2** (2D Torus / 4D-HyperCube topology).
  - Scale-out networking: **800 Gbps EFAv2** on `trn1.32xlarge`, doubled to **1,600 Gbps EFA** on `trn1n.32xlarge` specifically targeting MoE and network-bound collectives.
- **EC2 `Trn2` instance (Trainium2):**
  - Per chip: **96 GB HBM** at **2.9 TB/s** memory bandwidth.
  - **16-chip `Trn2` node:** **1.5 TB HBM**, **20.8 PF dense FP8** (**83.2 PF sparse FP8**).
- **EC2 `Trn2 UltraServer` (Trainium2 scale-up unit):**
  - Couples **4× `Trn2` servers into 64 Trainium2 chips** over extended **NeuronLink-v3** wired in a **4×4×4 3D torus** topology (direct accelerator-to-accelerator OS-bypass communication).
  - Aggregate memory & compute per UltraServer: **6 TB total HBM**, **185 TB/s aggregate HBM bandwidth**, **83.2 PF dense FP8** (**332.8 PF sparse FP8**).
  - Scale-out fabric: **12.8 Tbps EFAv3** per UltraServer connecting petabit-scale **EC2 UltraClusters**.
- **EC2 `Trn3 UltraServers` (Trainium3, announced Dec 2025; shipping 2026):**
  - **Per chip (`NeuronCore-v4`, 3nm):** **144 GB HBM3e** (`1.5×` Trn2), **4.9 TB/s HBM bandwidth** (`1.7×` Trn2), **~2.52 PF FP8**, native **MXFP8 and MXFP4** data types; AWS reports **up to 3× faster than Trn2** and **>5× higher output tokens/MW**.
  - **Scale-up UltraServer (`EC2 UltraClusters 3.0`):** Up to **144 Trainium3 chips** per UltraServer (**362 PF MXFP8, 20.7 TB HBM3e, 706 TB/s aggregate HBM BW**) interconnected via **NeuronLink-v4** + **NeuronSwitch-v1** all-to-all fabric (~2–2.56 TB/s/chip).
- **re:Invent 2026 Silicon Roadmap (Dec 2026):**
  - **`Trainium3SR`:** Disaggregated prefill+decode system pairing Trainium3 (prefill) with a dedicated SRAM-based Annapurna decode ASIC, powering low-latency *Turbo mode* for Amazon Ergo.
  - **`Trainium4` (*announced / not yet shipped, targeting 2H 2027*):** Reported targets from re:Invent 2026 announcements include **10× FP4/FP8 compute**, **5× memory BW**, **2× memory capacity**, **2× power efficiency**, **2× NeuronLink BW**, **>1,000-chip scale-up domain**, and **Computed Permutation Trellis Coding (CPTC)** 4-bit quantization.
- **Software stack:** **AWS Neuron** compiler/SDK (**`v2.34.1`**, Dec 17, 2026) supporting PyTorch and JAX frontends, paired with the **Neuron Kernel Interface (NKI)** for bare-metal tile-level kernel authoring directly on NeuronCores.
- **Ecosystem reach:** Beyond AWS's own Nova family, Trainium2 UltraServers serve external frontier workloads — notably Anthropic's Project Rainier EC2 UltraCluster (**>1,000,000 Trainium2 chips live as of Apr 2026**, see [Anthropic](../anthropic/README.md)) and Apple's AXLearn framework, which maintains portability across TPU, NVIDIA GPU, and AWS Trainium.

## Niche & Signature Pre-Training Techniques

1. **Custom Non-NVIDIA Topology-Aware Co-Design (`NeuronLink-v3` 3D Torus + `EFAv3`):**
   - Unlike fat-tree NVLink-72/IB domains, Trainium2 pairs a **64-chip 3D torus scale-up fabric** (minimizing hop counts for tensor and pipeline parallelism inside an UltraServer) with **12.8 Tbps EFAv3** scale-out links across UltraClusters.
   - Compilers and training scripts must map TP/SP/PP groups cleanly onto torus axes rather than assuming uniform all-to-all NVSwitch bandwidth.

2. **Bare-Metal NeuronCore Kernel Authoring (`NKI`):**
   - Standard CUDA/Triton kernels do not execute on Trainium silicon. Achieving peak dense/sparse FP8 utilization relies on the **AWS Neuron compiler** plus custom **NKI** kernels for fused attention, collectives, and memory-layout management on NeuronCore SRAM/HBM hierarchies.

3. **Amazon Nova Multimodal Portfolio (`arXiv:2506.12103`):**
   - Covers text (**Nova Micro**), multimodal text/image/document/video (**Nova Lite**, **Nova Pro**), a long-context teacher (**Nova Premier**, **1M-token context**), image generation (**Nova Canvas**), and video generation (**Nova Reel**).
   - Model architecture ratios, tokenizer specifics, optimizer choices, and loss/curriculum recipes are **not disclosed** in `arXiv:2506.12103`.

4. **Network-Doubled `trn1n` Variants for Communication-Heavy Topologies:**
   - AWS explicitly offers dual-bandwidth networking (`1,600 Gbps EFA` on `trn1n.32xlarge` vs. `800 Gbps` on `trn1.32xlarge`) to decouple scale-out collective bandwidth from chip FLOPs — directly addressing MoE all-to-all and high-TP/PP-ratio bottlenecks on custom ASICs.

5. **Amazon Nova 2 (Dec 2, 2025):**
   - Official Amazon Science publication covers **Nova 2 Lite**, **Pro**, **Omni** (unified text/image/video/audio in + text/image out), and **Sonic** (speech-to-speech), up to **1M context**, with configurable extended thinking (`low`/`medium`/`high`). Parameter counts and training cluster split remain undisclosed.

6. **Amazon Ergo-1.0 (`Amazon-FMR/Ergo`, re:Invent 2026 — Open-Weight `1.1T/55B` MoE):**
   - Shipped in native **`mxfp4`** (`Amazon-FMR/Ergo`), plus `Ergo-bf16`, `Ergo-mxfp8`, `Ergo-dspark` (embedded speculative draft head), and `nvidia/Amazon-FMR-Ergo-NVFP4`. Coding/agentic focus (`74.2%` DeepSWE, `31.5%` FrontierSWE v2 cited in HF model card).
   - **Verified `config.json` (`ErgoForCausalLM`, `model_type: "ergo"`):** `64` layers (`num_dense_blocks=1`, `first_dense_intermediate_size=32768`), `hidden_size=8192`, `64Q / 8KV`, `head_dim=128`, **`global_attention_every_n_layers=4` (3:1 hybrid)** with **`local_attention_window=512`**, `max_position_embeddings=1048576` (`1M` ctx), `rope_theta=1e6`, `vocab_size=262144`, `rms_norm_eps=1e-12`.
   - **MoE:** `256` **non-gated `ReLU²`** routed experts, **`top-8` active** (`moe_intermediate_size=4096`), `shared_intermediate_size=8192`, **`moe_routing_method="sigmoid_topk"`**, **`moe_load_balance_strategy="deepseek"`**, **`moe_routed_scaling_factor=2.828427`** (2√2), **`moe_expert_output_rms_norm=true`**, `moe_latent_size=0`, native `mxfp4`. *(2-projection non-gated `ReLU²` experts yield `63 × 256 × 2 × 8192 × 4096 ≈ 1.08T` routed params, matching the disclosed `1.1T` total / `55B` active footprint.)*

## Operational Reliability & Cluster Lessons

- **Hardware-native communication bypass:** Both NeuronLink-v3 (intra-UltraServer) and EFAv3 (inter-UltraServer) operate with OS-bypass semantics to keep tail latency predictable across large collectives.
- **Compiler/kernel maturity as a bottleneck:** On non-NVIDIA fleets, training velocity often depends less on raw peak FP8 FLOPs (`83.2 PF` dense / `332.8 PF` sparse per UltraServer) and more on graph-compilation time, collective overlap, and kernel coverage in AWS Neuron / NKI.
- **Undisclosed internal Nova ops:** AWS has not publicly disclosed Nova's MFU, training duration, checkpointing interval, hardware fault rates, or SDC remediation metrics.

## Disclosure Boundaries

- **Primary verified disclosures (`T3`):**
  - `trn1.32xlarge` (16 chips, 512 GB HBM, NeuronLink-v2, 800 Gbps EFAv2) / `trn1n.32xlarge` (1,600 Gbps EFA).
  - `Trn2` (16 chips, 1.5 TB HBM, 96 GB / 2.9 TB/s per chip, 20.8 PF dense / 83.2 PF sparse FP8) and `Trn2 UltraServer` (64 chips, 6 TB HBM, 185 TB/s, 83.2 PF dense / 332.8 PF sparse FP8, NeuronLink-v3 3D torus, 12.8 Tbps EFAv3).
  - `Trn3` per-chip specs (3nm, `144 GB` HBM3e, `4.9 TB/s`, `~2.52 PF` FP8, native `MXFP8`/`MXFP4`, up to `3×` faster than Trn2, `>5×` tokens/MW), `Trn3 UltraServer` 144-chip aggregate specs (`362 PF` MXFP8, `20.7 TB` HBM3e, `706 TB/s` aggregate HBM BW, `NeuronLink-v4`/`NeuronSwitch-v1`), and Neuron SDK **`v2.34.1`** (Dec 17, 2026).
  - Amazon Nova model line-up and Premier 1M context (`arXiv:2506.12103`), **Amazon Nova 2** (Lite/Pro/Omni/Sonic, Dec 2, 2025), and **`Amazon-FMR/Ergo`** (`1.1T/55B` MoE, `1M` ctx, 3:1 `SWA-512`+global, `sigmoid_topk` + `deepseek` bias, `mxfp4`/`mxfp8`/`bf16`/`dspark`).
- **Announced / Roadmap Hardware Details (`T4` until shipped & docs finalized):**
  - `Trainium3SR` disaggregated prefill+decode and `Trainium4` (**announced / not yet shipped, targeting 2H 2027**: 10× FP4/FP8, 5× BW, >1,000-chip scale-up, CPTC 4-bit quantization).
- **Undisclosed details (do NOT extrapolate or fabricate):**
  - Exact **parameter counts** (active or total) for Nova / Nova 2 Micro, Lite, Pro, Premier, Omni, Sonic, Canvas, or Reel.
  - Exact **pre-training token counts**, data mixtures, filtering pipelines, or curriculum schedules for Nova, Nova 2, and Ergo.
  - Internal **Trainium-vs-NVIDIA cluster split** used to train Nova, Nova 2, or Ergo (or any pre-release "Olympus" model).
  - Exact precision recipes (e.g., delayed vs. current vs. blockwise FP8 scaling), optimizer hyperparameters, and fault/goodput statistics.
