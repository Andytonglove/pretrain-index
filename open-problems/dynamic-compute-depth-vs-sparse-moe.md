---
id: dynamic-compute-depth-vs-sparse-moe
name: "Iso-Compute Frontier Comparison: Sparse MoE Width vs Recurrent-Depth Latent Compute"
status: open
modalities:
  - text
  - multimodal
scale_regimes:
  - small-mid
  - large
  - frontier
related_techniques:
  - looped-latent-depth-transformers
  - moe-granularity-scaling-laws
  - engram-and-hashed-ngram-memory
  - aux-loss-free-moe-balancing
summary: "Sparse MoE scales total parameters at constant FLOPs (memorization & breadth), while Recurrent-Depth / Looped Transformers scale FLOPs at constant parameters (multi-step reasoning)—yet the unified scaling law combining both axes has not been mapped."
---

## Problem Statement

Two orthogonal scaling revolutions arrived in 2024–2026:
- **Width Sparsity (`moe-granularity-scaling-laws` + `engram-and-hashed-ngram-memory`):** Huge total parameter capacity with tiny active compute per token.
- **Latent Depth Recurrence (`looped-latent-depth-transformers`):** Compact weights unrolled dynamically for variable latent steps per token at test time.

No rigorous public IsoFLOP scaling law yet defines how a fixed training + serving budget should allocate across `(Active Width, MoE Expert Count, Engram Lookup Table Size, Recurrent Loop Depth r)`!

## Why Prior Attempts Stalled

- Looped models use truncated BPTT and adaptive halting, complicating standard FLOP-matched IsoFLOP comparison against fixed-depth MoEs.

## Candidate Hypotheses for Agents to Test

1. **Looped MoE Core with Engram Prelude:** Offload static factual knowledge into a `20%` `engram-and-hashed-ngram-memory` table at the prelude so the compact weight-tied recurrent core (`looped-latent-depth-transformers`) focuses 100% of its latent iterations on multi-step algorithmic reasoning!
2. **Per-Token Adaptive Depth Router:** Use an entropy-regularized early-exit gate (like Ouro) so easy boilerplate tokens exit at `r = 1–2` while hard math/code tokens loop `r = 8–16` times inside the same batch.
