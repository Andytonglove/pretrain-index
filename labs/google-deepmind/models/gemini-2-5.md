---
id: gemini-2-5
lab: google-deepmind
kind: model
title: Gemini 2.5 — Multi-Pod TPU v5p Elasticity & Split-Phase SDC Replay
year: 2025
summary: Multi-datacenter TPU v5p frontier run detailing slice-granularity elastic training (surviving multiple faults/hour in tens of seconds at ~97% throughput) and split-phase deterministic SDC replay achieving 93.4% productive TPU compute.
techniques:
  - slice-granularity-elastic-training
  - silent-data-corruption-and-straggler-mitigation
  - in-memory-p2p-and-unified-checkpointing
sources:
  - title: "Gemini 2.5: Pushing the Frontier with Advanced Reasoning, Multimodality, Long Context, and Next Generation Agentic Capabilities"
    url: https://arxiv.org/abs/2507.06261
    kind: paper
---

## Hardware & Multi-Pod Execution
- **Fleet:** Multiple **8,960-chip TPU v5p pods** distributed across geographic datacenters connected over Google's Jupiter DCN fabric and orchestrated as a single logical program via **Pathways**.
- **Slice-Granularity Elasticity:** Rather than aborting and restarting the entire global job when a single host or optical link fails, Pathways drops only the affected TPU slice in-flight and resumes on healthy slices within **tens of seconds**, maintaining **~97% effective throughput** even under multiple hardware faults per hour.

## Split-Phase Silent Data Corruption (SDC) Defense
- **Mechanism:** Deterministically replays **any step flagged with suspicious metrics** (**~0.25%** of all training steps) with per-device intermediate checksums to isolate silent hardware bit-flips before they poison weights permanently.
- **Production Telemetry:** Reported **~6% of flagged replay discrepancies** traced to genuine hardware corruption, while keeping **93.4% of total TPU compute** productive across the multi-datacenter run.

## Disclosure Boundaries
- **Verified (`T3`):** Multi-pod 8,960-chip TPU v5p fleet, slice-granularity elasticity recovery latency & throughput, split-phase SDC replay overhead, and 93.4% productive TPU compute (`arXiv:2507.06261`).
- **Undisclosed:** Exact total/active MoE parameter counts, total training tokens, exact number of concurrent pods, and internal optimizer hyperparameters.
