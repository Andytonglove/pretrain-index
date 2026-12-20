---
id: low-comm-muon-decentralized-pretraining
name: Combining Orthogonalized Optimizers (Muon) with Low-Communication Decentralized Training (DiLoCo / DeMo)
status: active-frontier
modalities:
  - text
  - multimodal
scale_regimes:
  - small-mid
  - large
related_techniques:
  - muon-optimizer
  - diloco-and-low-comm-training
  - decentralized-elastic-mesh-opendiloco
  - qk-clip-muonclip
  - polar-express-and-normuon
  - cautious-weight-decay
summary: "DiLoCo/Streaming DiLoCo currently use AdamW as the inner optimizer and Nesterov SGD as the outer optimizer; replacing either inner or outer optimization with orthogonalized Muon updates over WAN-linked GPU islands remains largely uncharacterized."
---

## Problem Statement

`diloco-and-low-comm-training` unlocks multi-datacenter pre-training over commodity WAN links (`100×–500×` less communication), while `muon-optimizer` delivers `~1.5×–2×` IsoFLOP efficiency over AdamW. Combining them cleanly could dramatically lower the cost of open decentralized frontier runs—yet inner Muon updates drift faster across singular subspaces between outer syncs (`H = 50–500`), and outer Nesterov SGD does not orthogonalize aggregated pseudo-gradients!

## Why Prior Attempts Stalled

- Outer pseudo-gradients `Δ = θ_global - θ_local` accumulate hundreds of nonlinear local steps; naively applying Newton-Schulz orthogonalization on `Δ` without matching RMS scaling or cautious weight decay can overshoot island basin boundaries.

## Candidate Hypotheses for Agents to Test

1. **Inner Muon + Outer Nesterov vs Inner AdamW + Outer Orthogonalized Pseudo-Gradient:** Run a controlled `300M -> 1B` 4-island IsoFLOP sweep (`H = 50, 100, 200`) comparing all four `(inner ∈ {AdamW, Muon}) × (outer ∈ {Nesterov, Polar-Express-Muon})` combinations!
2. **4-Bit Quantized Outer Sync with Muon:** Test whether `Streaming DiLoCo`'s 4-bit outer pseudo-gradient compression preserves Muon's singular spectrum or requires `16×16` Hadamard rotation before outer quantization.
