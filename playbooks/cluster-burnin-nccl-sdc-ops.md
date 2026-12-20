---
id: cluster-burnin-nccl-sdc-ops
name: Cluster Burn-In, NCCL Diagnostics & Silent Data Corruption Ops
target_scale_regimes:
  - large
  - frontier
symptoms:
  - loss-spike
  - grad-norm-explosion
  - low-mfu
  - fp8-fp4-underflow-nan
summary: "Large-scale cluster reliability playbook covering pre-run hardware burn-in, per-rank straggler detection, pre-AllReduce silent data corruption checks, automated node quarantine, and fast rollback."
techniques:
  - preflight-burn-in-and-automated-remediation
  - silent-data-corruption-and-straggler-mitigation
  - rdma-congestion-control-rail-fabrics
  - async-checkpointing-and-elastic-recovery
  - in-memory-p2p-and-unified-checkpointing
  - checkpointless-elastic-fault-tolerance
  - batch-skipping-and-checkpoint-rollback
  - stateful-dataloader-resumption-bugs
  - training-telemetry-rank-entropy-update-norm
  - 5d-parallelism-topology-mapping
---

## Triage Checklist (Cheapest to Most Invasive)

At multi-hundred to multi-thousand GPU scale, silent hardware faults and stragglers masquerade as optimization instabilities and drain effective training goodput. Follow this ops ladder before and during long runs.

1. **`distributed-kernel` — Pre-Run Node Burn-In & Fabric Qualification (`preflight-burn-in-and-automated-remediation`):** Never enroll cold or repaired nodes straight into a synchronous training job. Run automated GEMM + HBM bandwidth soak tests, intra-node NVLink checks, and inter-node InfiniBand/RoCE collective rings (`AllReduce`, `AllToAll`, `ReduceScatter`) across all rails (`rdma-congestion-control-rail-fabrics`), comparing each node's throughput and exact checksum against the healthy fleet baseline. Quarantine any outlier node before launching step 0.
2. **`optimizer-loop` — Enable Lightweight Pre-`AllReduce` SDC Checks (`silent-data-corruption-and-straggler-mitigation`):** Hardware ECC catches memory flips but misses many silent ALU/Tensor Core corruptions (SDC) that inject garbage bits into gradients without raising a CUDA error. Insert cheap pre-`AllReduce` per-rank scalar guards checking `isfinite`, local gradient L2 norm, `max(|g|)`, and exponent outlier counts across shards; halt synchronization and dump the offending rank ID *before* poisoned gradients average across the world.
3. **`config-only` — Instrument Fine-Grained Per-Rank Step Telemetry:** Log decomposed step timing (dataloader stall, forward, backward, TP/CP/EP comm, PP bubble, optimizer step, checkpoint write) separately across ranks (`training-telemetry-rank-entropy-update-norm`). A single thermally throttled GPU, degraded NIC link, or CPU page-cache stall drags every synchronous peer down—appearing globally as unexplained `low-mfu`.
4. **`config-only` — Align Topology Mapping & Checksum Verification (`5d-parallelism-topology-mapping`):** Verify process-group rank placement respects physical NVLink domains, leaf-switch rails, and pipeline-stage adjacency. When verifying determinism or debugging recurring spikes, run identical synthetic batches on suspect nodes vs. a known-good reference node to separate software kernel bugs from faulty silicon.
5. **`optimizer-loop` — Automate Quarantine, Fast Recovery & Stateful Resumption:** Pair asynchronous/in-memory checkpointing (`async-checkpointing-and-elastic-recovery`, `in-memory-p2p-and-unified-checkpointing`) or elastic/checkpointless peer recovery (`checkpointless-elastic-fault-tolerance`) with automated bad-node eviction into a standby spare pool, echoing production incident pipelines from [MegaScale](https://arxiv.org/abs/2402.15627). Audit dataloader state restoration (`stateful-dataloader-resumption-bugs`) in chaos tests so restarts neither silently replay nor skip shards.

## Diagnostic Signals to Log

Continuously export these signals to an out-of-band collector that survives rank crashes:

- **Goodput & MTBF:** Effective useful training wall-time divided by total cluster allocation time, mean time between failures (MTBF), and time-to-recovery (node drain + healthy restore + first steady step).
- **Per-rank step latency `p50 / p95 / p99 / max`:** Track `max - p50` delta per phase (compute vs. collective wait) to isolate slow GPUs, congested rails, or slow hosts.
- **Pre-`AllReduce` gradient distribution:** Per-rank gradient norm median vs. rank outlier ratio (`rank_norm / fleet_median`), NaN/Inf flags, and max-abs tensor values before global reduction.
- **Hardware & link health counters:** GPU clock throttling flags, thermal/power caps, Xid errors, uncorrected ECC counts, NVLink CRC/replay counters, and RDMA packet drops/PFC pauses/ECN marks.
- **Checkpoint integrity & resume cursor:** Shard checksums, async write lag (steps behind live head), and verified dataloader sample offset + RNG state hash across restarts.

## Failure Traps & Rollback Criteria

- **Diagnosing an SDC Node as an Optimizer Bug:** Repeated random loss spikes that vanish only when re-rolling nodes—or trace to one consistent rank/node ID in pre-`AllReduce` norms—are hardware faults, not LR bugs. Quarantine the node first before lowering LR or adding stability patches.
- **Overwriting the Only Healthy Checkpoint:** Never save asynchronously into a single rolling slot before verifying finite loss/grad norms on the written step. Maintain at least one verified fallback checkpoint behind the live window so a latent SDC spike discovered 50–100 steps later can roll back cleanly (`batch-skipping-and-checkpoint-rollback`).
- **Ignoring Stragglers Masked by Collective Wait Time:** Profiling only global rank 0 hides which *other* rank actually caused an `AllReduce` stall. Always record asynchronous per-rank pre-collective timestamps or periodic host-side heartbeat traces.
- **Broken Dataloader State After Restart:** Uncaught bugs in streaming shard cursors after elastic restarts silently repeat early batches and trigger mysterious overfitting or loss-curve kinks. Assert deterministic next-batch token checksums in a 20-step kill-and-resume smoke test before launch.
