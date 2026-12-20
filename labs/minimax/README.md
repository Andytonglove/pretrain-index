---
id: minimax
name: MiniMax
region: China
openness: hybrid
primary_accelerators:
  - NVIDIA H800 80GB SXM5
interconnects:
  - NVLink intra-node (TP=8 H800 benchmarks)
  - High-speed RDMA / InfiniBand (exact topology undisclosed)
flagship_models:
  - MiniMax-01 / MiniMax-Text-01 & VL-01 (2025)
  - MiniMax-M1 (2025)
  - MiniMax-M2 (2026)
  - Hailuo / VTP (2025)
summary: Long-context systems pioneer behind LASP/LASP+/LASP-2 linear-attention sequence parallelism, Global Router token-drop mitigation, MiniMax-01 (456B/45.9B 7:1 Lightning hybrid, 1M train / 4M infer), CISPO RL (512 H800s), MiniMax-M2's notable pivot back to full GQA + full-dim QK-Norm, and VTP visual tokenizers.
hardware_fleet:
  - cluster_or_fleet: MiniMax-01 Training & Benchmarking Fleet
    accelerators: NVIDIA H800
    scale: Undisclosed (11.4T text + 512B VL tokens; H800 TP=8 W8A16 serving benchmark)
    interconnect: NVLink + RDMA (exact cluster topology undisclosed)
    frameworks:
      - Custom LASP+ (linear attention SP)
      - Varlen Ring Attention
      - Expert Tensor Parallelism (ETP) with overlapped All-to-All
    models:
      - MiniMax-Text-01 (456B/45.9B)
      - MiniMax-VL-01 (456B/45.9B)
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: MiniMax-M1 RL Cluster
    accelerators: NVIDIA H800 80GB SXM5
    scale: 512 GPUs (3 weeks full RL run)
    interconnect: NVLink + RDMA (exact topology undisclosed)
    frameworks:
      - CISPO RL stack
      - 7:1 Lightning Attention long-context engine
    models:
      - MiniMax-M1 (456B/45.9B, 40K & 80K RL budgets)
    evidence_tier: T3_production_adopted
  - cluster_or_fleet: MiniMax-M2 Fleet
    accelerators: Undisclosed (Hopper FP8 target hardware; no GPU SKU disclosed in arXiv:2605.26494)
    scale: Undisclosed
    interconnect: Undisclosed
    frameworks:
      - Native block-scaled FP8 (float8_e4m3fn, 128x128 blocks in HF checkpoint) with EP
      - Full GQA (standard KV-cache serving, prefix caching, and speculative decoding compatibility)
    models:
      - MiniMax-M2 (229.9B/9.8B, 62 layers, 256 experts top-8)
    evidence_tier: T3_production_adopted
signature_techniques:
  - lightning-attention-linear
  - lasp-linear-attention-sequence-parallelism
  - context-parallelism-ring-ulysses
  - global-router-token-drop-mitigation
  - grouped-query-attention
  - qk-norm
  - multi-token-prediction
  - fine-grained-and-shared-experts-moe
  - fp8-blockwise-training
  - vtp-semantic-visual-tokenizer-pretraining
recipes:
  - minimax-01-stack
sources:
  - title: "MiniMax-01: Scaling Foundation Models with Lightning Attention"
    url: https://arxiv.org/abs/2501.08313
    kind: paper
  - title: Linear Attention Sequence Parallelism
    url: https://arxiv.org/abs/2404.02882
    kind: paper
  - title: "LASP-2: Rethinking Sequence Parallelism for Linear Attention and Its Hybrid"
    url: https://arxiv.org/abs/2502.07563
    kind: paper
  - title: "MiniMax-M1: Scaling Test-Time Compute Efficiently with Lightning Attention"
    url: https://arxiv.org/abs/2506.13585
    kind: paper
  - title: "The MiniMax-M2 Series: Mini Activations Unleashing Max Real-World Intelligence"
    url: https://arxiv.org/abs/2605.26494
    kind: paper
  - title: MiniMax-M2 Model Weights & Config (Hugging Face)
    url: https://huggingface.co/MiniMaxAI/MiniMax-M2
    kind: docs
  - title: Towards Scalable Pre-training of Visual Tokenizers for Generation
    url: https://arxiv.org/abs/2512.13687
    kind: paper
  - title: MiniMax-01 Repository
    url: https://github.com/MiniMax-AI/MiniMax-01
    kind: repository
  - title: MiniMax VTP Repository
    url: https://github.com/MiniMax-AI/VTP
    kind: repository
---

## Hardware Fleet & Interconnect Topology

MiniMax discloses targeted GPU counts for specific high-efficiency runs (notably **512 H800 GPUs** for MiniMax-M1 RL) while keeping total pre-training cluster sizes private. Its infrastructure identity centers on **sequence parallelism for ultra-long hybrid contexts** and pragmatic **kernel-ecosystem alignment**:

- **MiniMax-01 (`arXiv:2501.08313`, Jan 2025):** `456B` total / `45.9B` active MoE (80 layers, `d_model=6144`, `32` experts `top-2`), trained on **`11.4T` text tokens** (`7.2T` constant LR + `3.2T` lowered + `1.0T` fast decay) + **`512B` VL tokens**. Benchmarks cite **H800 `TP=8` with `W8A16` (8-bit weight-only) inference**. Its training stack pairs **`LASP+`** (linear attention sequence parallelism), **Varlen Ring Attention** (zero padding waste on packed causal sequences), and **Expert Tensor Parallelism (`ETP`)** with overlapped All-to-All to reach **`1M` training / `4M` inference** context.
- **MiniMax-M1 (`arXiv:2506.13585`, Jun 2025):** Built atop MiniMax-Text-01, completing full long-context RL (40K and 80K thinking budgets) on **`512 x NVIDIA H800 GPUs` in just 3 weeks**, consuming **~25% of DeepSeek-R1's FLOPs** at `100K` generation length thanks to 7:1 Lightning Attention.
- **MiniMax-M2 (`arXiv:2605.26494`, May 2026; `MiniMaxAI/MiniMax-M2` HF checkpoint):** Ultra-sparse **`229.9B` total / `9.8B` active** (~4.3% active ratio, 62 layers, `256` experts `top-8`, **`192K` context / `max_position_embeddings: 196608`**, `rotary_dim: 64`). Its training GPU SKU is **not disclosed** in `arXiv:2605.26494`. The HF checkpoint ships native block-scaled **`FP8` (`float8_e4m3fn`, `weight_block_size: [128, 128]`, leaving `gate`, `e_score_correction_bias`, and `lm_head` unquantized)** and full GQA for standard prefix-caching and speculative-decoding serving integration.

## Niche & Signature Pre-Training Techniques

1. **7:1 Lightning Attention Hybrid (MiniMax-01):** Interleaves **70 Lightning Attention layers with 10 softmax GQA layers** (1 full-attention anchor every 8th block), balancing needle-in-a-haystack retrieval with near-linear FLOPs and KV-cache scaling up to `4M` inference context.
2. **`LASP` / `LASP+` / `LASP-2` / `LASP-2H` Sequence Parallelism:** Exploits linear attention's right-product trick `Q(K^T V)` so only the **fixed-size recurrent state matrix** (independent of sequence length `L`) crosses CP ranks:
   - **`LASP` (`arXiv:2404.02882`):** Point-to-point ring communication, fused kernels, and state caching.
   - **`LASP+` (MiniMax-01):** Overlaps LASP with **Varlen Ring Attention** and **ETP** + overlapped All-to-All.
   - **`LASP-2` / `LASP-2H` (`arXiv:2502.07563`):** Replaces sequential ring dependencies with a **single `AllGather` collective** over sequence-length-independent intermediate states; `LASP-2H` extends directly to hybrid linear+softmax models.
3. **Global Router Token-Drop Mitigation (MiniMax-01):** Under tight GPU memory, small micro-batches produce noisy token-to-expert counts across EP groups, spiking token drop rates. MiniMax-01 inserts an **extra `AllGather` before MoE dispatch** to synchronize token counts across EP groups (GShard-inspired aux loss + global capacity allocation), cutting token drops and stabilizing 456B MoE training. *(Note: secondary analyses also mention FP32 router/log-sum-exp islands; exact PDF section locator remains to be verified before citing as `T2`/`T3`.)*
4. **`CISPO` (MiniMax-M1):** Diagnoses that PPO/GRPO token-update clipping suppresses rare, high-leverage reasoning "fork" tokens (e.g., *"Wait"*, *"Recheck"*). **CISPO clips importance sampling weights directly** instead of the token-level PPO objective, preserving exploration signal on long-horizon RL.
5. **Major Production Reversal — Full GQA Pivot & Full-Dim `QK-Norm` (MiniMax-M2):** In a striking counter-signal to linear-attention hype, **MiniMax-M2 reverted from 7:1 Lightning Attention back to full softmax GQA** (`48 Q / 8 KV`, `head_dim=128`, `192K` / `196,608` ctx). In §2.2.2 of `arXiv:2605.26494`, MiniMax cites (a) degraded multi-hop reasoning and retrieval at >32K context, and (b) linear-attention ecosystem friction — sensitivity to low-precision storage, lack of native prefix caching support, and unclear integration with speculative decoding (without naming specific serving engines in the paper). Directly from the released **`MiniMaxAI/MiniMax-M2` Hugging Face checkpoint** (`modeling_minimax_m2.py` & `config.json`), M2 also introduces **full-dimension `QK-Norm`**, applying **`RMSNorm` across the entire concatenated Q and K projections (`num_heads * head_dim`)** *before* `.view(hidden_shape)` head splitting, partial RoPE (`rotary_dim: 64`), `256` experts (`top-8`, `scoring_func: sigmoid`, `use_routing_bias: true`, plus a tiny residual `router_aux_loss_coef: 0.001`), block-scaled `float8_e4m3fn` (`[128, 128]`), and an **`MTP` module**.
6. **`VTP` — Visual Tokenizer Pre-training (Hailuo, `arXiv:2512.13687`):** Fixes the reconstruction-generation paradox where pixel-reconstruction VAEs optimize `rFID` at the expense of downstream DiT `gFID`. Jointly optimizes **image-text contrastive + SSL + reconstruction losses**, yielding **`65.8%` FID improvement** vs. stagnating autoencoders at 1/10th FLOPs, **`4.1x` faster DiT convergence**, `78.2%` zero-shot ImageNet, `85.7%` linear probe, `0.36 rFID`, and **`1.11 gFID`** on ImageNet `256x256`.

## Operational Reliability & Cluster Lessons

- **Linear Attention's Real-World Ecosystem Tax:** MiniMax is uniquely valuable as a *both-sides* empirical data point — proving Lightning Attention works spectacularly for RL rollout efficiency (`512` H800s, `~25%` of R1's FLOPs at `100K` gen in M1) yet still reverting to **full GQA** in M2 when agentic recall and serving-stack compatibility outweighed theoretical asymptotic FLOP savings.
- **EP Load Skew at Small Micro-Batches:** Global token-count synchronization (`AllGather` before dispatch) is a cheap, clean antidote to micro-batch variance causing silent token dropping in large MoEs.
- **Varlen Packing Efficiency:** Pairing `LASP+` with `Varlen Ring Attention` removes padding waste across packed causal sequences at `1M` training context.

## Disclosure Boundaries

- **Primary verified (`T1`–`T3`):** MiniMax-01 (`456B/45.9B`, 70 Lightning + 10 GQA, `11.4T` text + `512B` VL, `1M` train / `4M` infer, `LASP+`, Varlen Ring, Global Router, H800 `TP=8` `W8A16` benchmark), `LASP` / `LASP-2` / `LASP-2H` papers, MiniMax-M1 (`512` H800s, 3 weeks RL, `CISPO`, `~25%` R1 FLOPs at `100K` gen), MiniMax-M2 architecture & GQA reversal (`arXiv:2605.26494`: `229.9B/9.8B`, `62` layers, `256` experts `top-8`, §2.2.2 prefix-caching/low-precision/speculative-decoding rationale, `MTP`), MiniMax-M2 checkpoint details (`huggingface.co/MiniMaxAI/MiniMax-M2`: full-dim `QK-Norm`, block-scaled `float8_e4m3fn` `[128,128]`, `rotary_dim: 64`, `192K` / `196,608` ctx, `sigmoid` + `use_routing_bias: true` + `router_aux_loss_coef: 0.001`), and `VTP` (`65.8%` FID improvement, `4.1x` faster DiT convergence, `1.11 gFID`).
- **Caveated / needs PDF check:** Claims of FP32 router/log-sum-exp islands in MiniMax-01 are noted from secondary technical analyses pending exact section verification inside the `arXiv:2501.08313` PDF.
- **Explicitly undisclosed:** Total pre-training GPU counts for MiniMax-01 and MiniMax-M2, exact MiniMax-M2 pre-training token count, cluster interconnect switch models, MFU, fault rates, and checkpointing cadence.
