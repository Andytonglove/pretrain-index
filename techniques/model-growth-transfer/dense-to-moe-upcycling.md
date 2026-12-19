---
id: dense-to-moe-upcycling
name: Sparse Upcycling (Initializing MoE Experts from a Pre-trained Dense Checkpoint)
category: model-growth-transfer
modalities:
  - text
  - vision
  - multimodal
era: 2022
summary: "Converts an existing pre-trained dense Transformer into a sparse MoE by replicating (or partitioning + partially re-initializing) its FFN weights into E experts and adding a freshly initialized router, reclaiming 40%-60% of dense training compute for rapid MoE convergence."
optimizes:
  - compute-efficiency
  - sample-efficiency
evidence_tier: T1_replicated_ablation
aliases:
  - Sparse Upcycling
  - Drop-Upcycling
  - Dense-to-MoE Conversion
scale_regimes:
  - small-mid
  - large
  - frontier
scaling_verdict: regime-dependent
trades_off: []
blast_radius: local-module
symptoms_addressed:
  - slow-convergence
edges:
  requires: []
  synergizes_with:
    - aux-loss-free-moe-balancing
    - moe-granularity-scaling-laws
  conflicts_with: []
  evolved_from: []
observations:
  - source_label: "Sparse Upcycling (Komatsuzaki et al., Google, ICLR 2023)"
    date: "2022-12"
    scale:
      params_total: "T5 & ViT Base/Large/XL"
      precision: "bf16"
    outcome: positive
    metric: "compute_savings_vs_from_scratch"
    delta: "Outperformed from-scratch MoE and continued dense training while requiring <50% of the compute budget of training an MoE from scratch"
    notes: "Copies attention, norms, and embeddings directly; replicates dense FFN into every expert and normalizes top-k weights so step-0 function is preserved."
    source_url: "https://arxiv.org/abs/2212.05055"
    locator: "Section 3-4, Figure 1-4"
  - source_label: "Frontier Scale Tradeoff (Qwen1.5-MoE / Fine-Grained Upcycling vs Scratch)"
    date: "2024-12"
    scale:
      params_total: "14B -> 671B+ multi-trillion horizon"
      precision: "bf16"
    outcome: mixed
    metric: "long_horizon_specialization"
    delta: "Upcycling wins strongly on short-to-medium continual compute budgets (<2T tokens), whereas exact weight cloning can slow expert symmetry-breaking over ultra-long 10T+ runs unless paired with partial re-initialization (Drop-Upcycling) or training from scratch"
    notes: "Key modern trick: split dense FFN neurons across fine-grained experts and randomly re-initialize a fraction (e.g. 20%-50%) of expert weights or add tiny symmetry-breaking noise."
    source_url: "https://arxiv.org/abs/2212.05055"
    locator: "Section 4.3"
sources:
  - title: "Sparse Upcycling: Training Mixture-of-Experts from Dense Checkpoints"
    url: "https://arxiv.org/abs/2212.05055"
    kind: paper
---

## Mechanism

When you already paid to pre-train a strong dense Transformer (e.g., `7B` or `14B`), **Sparse Upcycling** turns it into a sparse MoE without starting from random noise:
1. Copy embeddings, attention layers, and norms directly from the dense checkpoint.
2. Convert each dense FFN into `E` experts—either by cloning the dense FFN (coarse upcycling) or slicing its hidden neurons into `G` fine-grained chunks (`moe-granularity-scaling-laws`) and tiling/re-initializing a fraction (`Drop-Upcycling`) to break symmetry immediately.
3. Initialize the router `W_router` with small variance (`std ~ 0.01–0.02`) and normalize top-`k` gating weights to sum to `1.0` so at step 0 the MoE approximates the exact dense model output (near-zero initial loss shock!).

## Minimal Clean-Room Pseudocode

```python
import torch

@torch.no_grad()
def upcycle_dense_ffn_to_fine_experts(w_dense: torch.Tensor, n_experts: int, granularity: int, reinit_frac: float = 0.25):
    # w_dense: [d_ff, d_model]; slice into `granularity` chunks, tile to `n_experts`, reinit fraction for symmetry breaking
    chunks = w_dense.chunk(granularity, dim=0)
    experts = torch.stack([chunks[i % granularity].clone() for i in range(n_experts)], dim=0)
    if reinit_frac > 0:
        mask = torch.rand(n_experts, chunks[0].size(0), 1, device=w_dense.device) < reinit_frac
        noise = torch.randn_like(experts) * w_dense.std()
        experts = torch.where(mask, noise, experts)
    return experts
```

## Hyperparameter Knobs & Safe Defaults

- **LR re-warmup:** Re-warm LR from `0` to a moderate peak (`~0.3×–0.5×` of scratch peak LR, higher for the newly initialized router!) over `1,000–2,000` steps so fresh router gradients don't corrupt pre-trained attention weights.
- **Symmetry breaking:** Pure identical cloning delays expert divergence; slicing dense FFN neurons across experts (`Qwen1.5-MoE` / `Drop-Upcycling`) accelerates specialization dramatically.

## 100-Step Smoke Test

- Verify step-0 validation loss of the upcycled MoE is within `+0.05` nats of the source dense checkpoint (if loss jumps to `>5.0`, your top-k routing weights aren't normalized to preserve dense output scale!), and track pairwise cosine similarity between expert weights over the first `2,000` steps to confirm experts are actually diverging.

## Tradeoffs, Failure Modes & Scale Behavior

- **When to upcycle vs train from scratch:** Upcycling dominates when you have a fixed/moderate compute budget (`< 2T` tokens) and an existing strong dense checkpoint. When training a brand-new `10T–15T` frontier model (like DeepSeek-V3 or Kimi K2), training the MoE **from scratch** avoids symmetry-breaking drag and matches or beats upcycling cleanly.
