---
id: amazon-aws
name: Amazon / AWS (Nova & Trainium)
region: United States
openness: closed-frontier
primary_accelerators:
  - AWS Trainium2
  - AWS Trainium1
  - NVIDIA GPUs (internal split undisclosed)
interconnects:
  - NeuronLink-v3 (4×4×4 3D Torus)
  - NeuronLink-v2 (2D Torus / 4D-HyperCube)
  - EFAv3 (12.8 Tbps per UltraServer)
  - EFAv2 (800–1,600 Gbps)
flagship_models:
  - Amazon Nova Micro (2024–2025)
  - Amazon Nova Lite / Pro (2024–2025)
  - Amazon Nova Premier (2025, 1M context)
  - Amazon Nova Canvas / Reel (2024–2025)
summary: Operates the largest non-NVIDIA, non-TPU custom silicon AI cloud fleet (Trainium1 and 64-chip Trainium2 UltraServers with NeuronLink-v3 3D torus and 12.8 Tbps EFAv3) alongside the proprietary Amazon Nova foundation model suite.
hardware_fleet:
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
recipes: []
sources:
  - title: "The Amazon Nova Family of Models: Technical Report and Model Card"
    url: https://arxiv.org/abs/2506.12103
    kind: paper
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
- **Software stack:** **AWS Neuron** compiler/SDK supporting PyTorch and JAX frontends, paired with the **Neuron Kernel Interface (NKI)** for bare-metal tile-level kernel authoring directly on NeuronCores.
- **Ecosystem reach:** Beyond AWS's own Nova family, Trainium2 UltraServers serve external frontier workloads — notably Anthropic's Project Rainier EC2 UltraCluster (reported at ~500K Trainium2 chips scaling further) and Apple's AXLearn framework, which maintains portability across TPU, NVIDIA GPU, and AWS Trainium.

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

## Operational Reliability & Cluster Lessons

- **Hardware-native communication bypass:** Both NeuronLink-v3 (intra-UltraServer) and EFAv3 (inter-UltraServer) operate with OS-bypass semantics to keep tail latency predictable across large collectives.
- **Compiler/kernel maturity as a bottleneck:** On non-NVIDIA fleets, training velocity often depends less on raw peak FP8 FLOPs (`83.2 PF` dense / `332.8 PF` sparse per UltraServer) and more on graph-compilation time, collective overlap, and kernel coverage in AWS Neuron / NKI.
- **Undisclosed internal Nova ops:** AWS has not publicly disclosed Nova's MFU, training duration, checkpointing interval, hardware fault rates, or SDC remediation metrics.

## Disclosure Boundaries

- **Primary verified disclosures (`T3`):**
  - `trn1.32xlarge` (16 chips, 512 GB HBM, NeuronLink-v2, 800 Gbps EFAv2) / `trn1n.32xlarge` (1,600 Gbps EFA).
  - `Trn2` (16 chips, 1.5 TB HBM, 96 GB / 2.9 TB/s per chip, 20.8 PF dense / 83.2 PF sparse FP8) and `Trn2 UltraServer` (64 chips, 6 TB HBM, 185 TB/s, 83.2 PF dense / 332.8 PF sparse FP8, NeuronLink-v3 3D torus, 12.8 Tbps EFAv3).
  - Amazon Nova model line-up and Premier 1M context from `arXiv:2506.12103`.
- **Undisclosed details (do NOT extrapolate or fabricate):**
  - Exact **parameter counts** (active or total) for Nova Micro, Lite, Pro, Premier, Canvas, or Reel.
  - Exact **pre-training token counts**, data mixtures, filtering pipelines, or curriculum schedules.
  - Internal **Trainium-vs-NVIDIA cluster split** used to train Nova (or any pre-release "Olympus" model).
  - Exact precision recipes (e.g., delayed vs. current vs. blockwise FP8 scaling), optimizer hyperparameters, and fault/goodput statistics.
