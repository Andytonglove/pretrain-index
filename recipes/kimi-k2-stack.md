---
id: kimi-k2-stack
name: Kimi K2 1T MoE MuonClip Stack
year: 2025
scale_regime: frontier
modalities:
  - text
params_total: "1T"
params_active: "32B"
tokens: "15.5T"
summary: "1-trillion-parameter sparse MoE (32B active, 384 experts) pairing DeepSeek-style MLA with Moonshot's MuonClip (Muon + decoupled WD + RMS matching + QK-Clip tau=100) for zero-spike training over 15.5T tokens."
techniques:
  - pre-ln-rmsnorm
  - rope-and-context-extension
  - multi-head-latent-attention
  - muon-optimizer
  - qk-clip-muonclip
  - adamw-decoupled
  - aux-loss-free-moe-balancing
sources:
  - title: "Kimi K2: Open Agentic Intelligence"
    url: "https://arxiv.org/abs/2507.20534"
    kind: report
  - title: "Muon is Scalable for LLM Training"
    url: "https://arxiv.org/abs/2502.16982"
    kind: paper
---

## Stack Overview

Kimi K2 proved that `muon-optimizer` scales cleanly all the way to `1T` parameters and `15.5T` tokens—without modifying MLA inference kernels—by adding Moonlight's decoupled weight decay + update-RMS matching (`0.2 * sqrt(max(A, B))`) and `qk-clip-muonclip` (`tau = 100`) to clamp attention logit blowups directly on the Q/K weights.

## Key Differentiators vs Prior Era

- First public 1T-parameter frontier model trained end-to-end with `muon-optimizer` (`qk-clip-muonclip`), capturing higher token efficiency than AdamW with **zero loss spikes** across 15.5T tokens.
- Kept DeepSeek-V3-compatible `multi-head-latent-attention` (reducing head count to 64 vs 128 for inference latency) and `aux-loss-free-moe-balancing` while replacing AdamW on 2D matrices with MuonClip.
