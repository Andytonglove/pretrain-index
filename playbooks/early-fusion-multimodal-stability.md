---
id: early-fusion-multimodal-stability
name: "Stabilizing Early-Fusion & Unified Multimodal Pre-training"
target_scale_regimes:
  - small-mid
  - large
  - frontier
symptoms:
  - loss-spike
  - logit-explosion
  - grad-norm-explosion
  - val-downstream-mismatch
summary: "Step-by-step diagnostic and remediation playbook when jointly pre-training text with vision, audio, video, or action tokens inside a shared Transformer backbone and hitting modality norm competition or late-run divergence."
techniques:
  - qk-norm
  - z-loss
  - early-fusion-native-multimodal-chameleon
  - transfusion-and-bagel-unified-ar-diffusion
  - pre-ln-rmsnorm
  - adam-beta2-095-eps-tuning
  - fp32-precision-islands-and-wd-masks
  - training-telemetry-rank-entropy-update-norm
---

## Why Multimodal Early Fusion Breaks Differently From Text-Only Runs

When discrete image VQ tokens, continuous patch embeddings, RVQ audio streams, or flow-matching action chunks share a single Transformer with text tokens, **cross-modality norm competition** emerges even at scales (<7B) where pure text runs are completely stable:
- High-entropy modalities (text, semantic audio) and high-autocorrelation modalities (image patches, continuous video latents) induce drastically different activation variance scales inside the shared residual stream.
- In standard Pre-LN Transformers, a single modality's hidden activations can grow 3–10× larger than the other modality, hijacking shared `Q`/`K` dot products and triggering sudden attention entropy collapse and loss divergence **20–40% into training** (as documented in Meta's Chameleon 34B post-mortem).

## Triage Checklist (Cheapest to Most Invasive)

1. **Instrument per-modality telemetry first (`config-only`):**
   - Split loss, gradient norm, residual RMS norm, and max attention logit logging **separately by modality** (`text`, `image`, `audio`, `action`) and by attention interaction (`text→text`, `img→img`, `img→text`). Global averages hide modality collapse until NaNs explode.
2. **Tighten optimizer & logit regularization (`config-only`):**
   - Set AdamW `beta2 = 0.95`, `eps = 1e-8` (or `1e-15` in FP32 master states), and enable output **z-loss** (`1e-4` to `1e-5`) on all discrete modality softmax heads to cap unembedding logit drift.
   - Verify **loss balancing** across modalities: never mix unscaled MSE diffusion/flow loss (magnitude ~0.1–0.5) with token cross-entropy (magnitude ~2.0–8.0) without explicit gradient-norm balancing or a tuned modality loss weight (`lambda_diff` typically `5.0` in Transfusion).
3. **Add QK-Norm & FP32 precision islands (`local-module`):**
   - Apply **per-head RMSNorm to Queries and Keys** (`qk-norm`) inside every shared attention layer—this single change eliminates the vast majority of multimodal attention logit explosions.
   - Keep visual/audio patch projection layers, timestep embeddings, router/gate logits, and all RMSNorm scales in **FP32** (`fp32-precision-islands-and-wd-masks`).
4. **Upgrade normalization topology for high-scale early fusion (`local-module`):**
   - If divergence persists above 10B+ scale with discrete early-fusion tokens, add **Sandwich-LN / Swin-style post-sublayer norm reordering** (Chameleon's fix) to bound residual stream magnitude before each residual addition, and apply **modest dropout (`0.05–0.1`)** or **independent per-modality input LayerNorms** immediately after modality projection so no modality enters the shared trunk at a larger RMS scale.
5. **Decouple modality weights via Mixture-of-Transformers (MoT) (`local-module` → `distributed-kernel`):**
   - If text MMLU/reasoning benchmarks degrade when co-training with continuous visual/video diffusion or continuous robot flow matching ("negative transfer"), switch from shared dense weights to **Mixture-of-Transformers (BAGEL / $\pi_0$ / MMDiT)**—giving each modality separate `QKV`, `O`, `FFN`, and `Norm` weights while keeping full joint self-attention across all tokens.
   - For VLA robotics specifically, apply **stop-gradient knowledge insulation** from the continuous flow head into the VLM KV cache ($\pi_{0.5}$).

## Diagnostic Signals to Log Before Mutating the Stack

- **Modality residual RMS ratio:** `RMS(h_vision) / RMS(h_text)` at layers `0`, `L/2`, and `L-1`. Healthy band: `0.5x – 2.0x`. Ratios `> 5x` predict imminent attention takeover.
- **Cross-modal max attention logit:** Track `max(Q K^T / sqrt(d))` per layer separately for intra-modal vs. cross-modal pairs. Alert if any layer crosses `> 80` before QK-Norm.
- **Per-modality gradient norm ratio:** `||grad_modality_A|| / ||grad_modality_B||` on shared trunk parameters. If one modality accounts for `> 85%` of shared-parameter gradient norm, rebalance loss weights or decouple with MoT.
- **Text-only canary perplexity:** Evaluate a fixed 256-sample text validation slice every 500 steps to catch silent VLM/LLM forgetting early.
