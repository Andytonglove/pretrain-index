---
id: exact-deterministic-batch-invariant-pretraining
name: Exact Deterministic & Batch-Invariant Distributed Pre-Training
status: active-frontier
modalities:
  - text
  - multimodal
scale_regimes:
  - small-mid
  - large
  - frontier
related_techniques:
  - batch-invariant-deterministic-kernels
  - token-sum-gradient-accumulation-fix
  - fp8-blockwise-training
  - nvfp4-fp4-pretraining
  - expert-parallelism-deepep
  - silent-data-corruption-and-straggler-mitigation
  - stateful-dataloader-resumption-bugs
summary: "Achieving bitwise-identical forward/backward execution independent of dynamic batching, TP/PP/EP topology, and inference/rollout engines—critical for exact debugging and zero-KL-drift on-policy RL—without severe MFU penalties remains open."
---

## Problem Statement

Modern distributed pre-training and on-policy post-training (especially RLVR) are not bitwise deterministic across runs, micro-batch sizes, or parallelism topologies. Two runs with identical seeds, weights, and token order diverge silently due to floating-point non-associativity `(a + b) + c != a + (b + c)` across different GPU reduction orders, split-K heuristics, and dynamic MoE routing batches.

When training and inference/rollout engines produce slightly different log-probabilities for the exact same trajectory, on-policy RL inherits an uncontrolled off-policy KL gap, and pre-training teams lose the ability to separate subtle software regressions or silent hardware corruptions (`silent-data-corruption-and-straggler-mitigation`) from ordinary run-to-run variance.

## Why Prior Attempts Stalled

- **Batch-size-dependent reduction trees:** High-throughput GEMM, LayerNorm/RMSNorm, and FlashAttention backward kernels dynamically change reduction tile splits based on batch size, sequence length, and SM occupancy, making outputs vary with packing and dynamic batching.
- **Inference-first solutions miss full training complexity:** Recent batch-invariant kernel efforts highlighted by [Thinking Machines (2025)](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/) demonstrate tractable determinism for inference and RL rollout parity (`batch-invariant-deterministic-kernels`), but extending bitwise invariance to full FP8/FP4 backward passes (`fp8-blockwise-training`, `nvfp4-fp4-pretraining`), variable-capacity Expert Parallelism (`expert-parallelism-deepep`), and asynchronous collectives remains unsolved without heavy MFU penalties.
- **Topology coupling:** Changing Data Parallel, Tensor Parallel, or Pipeline Parallel degrees changes global reduction trees and gradient accumulation rounding (`token-sum-gradient-accumulation-fix`), breaking checkpoint-resume bitwise reproducibility across elastic cluster resizes.
- **Non-kernel nondeterminism:** Subtle bugs in distributed dataloader cursor resumption (`stateful-dataloader-resumption-bugs`), atomic adds in embedding/MoE scatters, and stochastic rounding RNG state across ranks compound drift rapidly over thousands of steps.

## Candidate Hypotheses for Agents to Test

1. **Fixed-reduction-order fused kernels:** Prototype batch-invariant matmul, RMSNorm, softmax, and attention backward kernels paired with deterministic tree-based `AllReduce` collectives, measuring the exact MFU and step-time overhead across dense `1B–8B` runs.
2. **Topology-invariant MoE dispatch & tie-breaking:** Replace atomic scatters and order-dependent top-k tie-breakers in sparse MoE routing with deterministic sorted prefix-sum reductions, quantifying whether loss variance across `EP=2` vs. `EP=8` drops to zero.
3. **Train–rollout KL-drift ablation:** Compare on-policy RLVR stability and reward curves with standard kernels vs. batch-invariant forward kernels at matched compute to determine when exact logprob parity pays back its throughput cost.
4. **Checksummed deterministic smoke-test gate:** Quantify how much faster silent data corruption and kernel regression bugs are caught when a small deterministic sub-mesh runs identical fixed-topology micro-batches periodically.
