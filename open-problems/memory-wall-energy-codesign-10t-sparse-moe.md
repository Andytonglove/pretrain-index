---
id: memory-wall-energy-codesign-10t-sparse-moe
name: Memory-Wall & Energy Co-Design for 10T+ Sparse MoE Models
status: open
modalities:
  - text
  - multimodal
scale_regimes:
  - frontier
related_techniques:
  - expert-parallelism-deepep
  - fine-grained-and-shared-experts-moe
  - aux-loss-free-moe-balancing
  - peer-product-key-million-experts
  - ultramem-sparse-memory-networks
  - memory-layers-at-scale
  - engram-and-hashed-ngram-memory
  - multi-head-latent-attention
  - nvfp4-fp4-pretraining
  - quantized-optimizer-states-8bit
  - zero-offload-infinity-cpu-nvme
summary: "Decoupling total parameters from active FLOPs in sparse MoEs solves compute scaling at the cost of a dual capacity and bandwidth/energy wall; training and serving 10T+ sparse models sustainably requires radical memory-hierarchy co-design."
---

## Problem Statement

Sparse Mixture-of-Experts (`fine-grained-and-shared-experts-moe`, `aux-loss-free-moe-balancing`) and ultra-sparse parametric memory lookups (`peer-product-key-million-experts`, `ultramem-sparse-memory-networks`, `memory-layers-at-scale`, `engram-and-hashed-ngram-memory`) break the link between total parameter capacity and per-token FLOPs. However, scaling total capacity past `1T–10T+` parameters hits two compounding hardware walls:

1. **Capacity wall:** Storing multi-terabyte expert weights, master weights, optimizer states, and long-context KV caches purely inside high-bandwidth GPU memory (HBM) forces massive node counts whose cluster footprint is dictated by bytes, not FLOPs.
2. **Bandwidth & energy wall:** Irregular, data-dependent token-to-expert routing generates low-arithmetic-intensity memory fetches and heavy `AllToAll` network traffic (`expert-parallelism-deepep`), driving energy per byte moved far above energy per FLOP.

## Why Prior Attempts Stalled

- **Naive offloading tanks MFU:** Pushing weights or optimizer states across PCIe to host DRAM or NVMe (`zero-offload-infinity-cpu-nvme`) relieves HBM capacity but stalls synchronous backward passes whenever routing access patterns cannot be prefetched accurately.
- **Weight/KV compression buys linear factors only:** Low-precision training (`nvfp4-fp4-pretraining`), quantized optimizer states (`quantized-optimizer-states-8bit`), and latent KV compression (`multi-head-latent-attention`) shrink footprints dramatically—often 2x–8x—without eliminating the asymptotic mismatch as total sparse capacity grows faster than per-package HBM capacity.
- **Irregular sparsity defeats dense systolic arrays:** Moving from dozens of large experts to thousands or millions of fine-grained experts/memory slots improves parameter efficiency in FLOP-normalized papers, yet drastically reduces cache locality and arithmetic intensity on GPU Tensor Cores.
- **Separated hardware & algorithm design:** Architecture papers optimize loss-per-FLOP ignoring fabric energy and rack topology, while systems papers optimize fixed routing patterns without co-designing router predictability for prefetching.

## Candidate Hypotheses for Agents to Test

1. **Decoupled hierarchical parametric memory:** Separate a compact, HBM-resident dense reasoning trunk from ultra-large, infrequently updated cold memory tables placed on tiered flash/DRAM fabrics (building on ideas explored in [Pretraining with Hierarchical Memories](https://arxiv.org/abs/2510.02375)), measuring total system cost-per-loss rather than FLOP-per-loss.
2. **Prefetch-aware predictable routing:** Co-train lightweight router lookahead heads (predicting layer `l + k` expert/memory fetches early) so asynchronous RDMA or High-Bandwidth Flash transfers hide entirely behind intermediate dense compute, revisiting single-node/small-rack sparse deployment concepts such as [Trillion-Parameter MoE in a Box](https://arxiv.org/abs/2609.15636).
3. **Energy-normalized scaling metric:** Augment `chinchilla` / IsoFLOP plots with **Joules-per-BPB** and **HBM+interconnect bytes-moved-per-token** across dense, coarse MoE, fine-grained MoE, and hashed/product-key memory layers.
4. **Extreme-compression sparse expert states:** Test whether storing cold expert weights in 4-bit/sub-4-bit formats with sparse/low-rank optimizer states (`quantized-optimizer-states-8bit`) preserves frontier quality without starving low-frequency expert specialization.
