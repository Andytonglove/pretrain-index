---
id: diffusion-flow-matching-training-checklist
name: "Zero-Bug Diffusion & Flow-Matching Pre-training Checklist (DiT / MMDiT / Video)"
target_scale_regimes:
  - tiny-speedrun
  - small-mid
  - large
  - frontier
symptoms:
  - slow-convergence
  - loss-spike
  - logit-explosion
  - val-downstream-mismatch
summary: "Pre-flight and diagnostic checklist catching the silent implementation bugs that waste 80% of compute in image, video, and 3D diffusion/flow-matching pre-training runs."
techniques:
  - latent-diffusion-and-vae-kl-bottleneck
  - dit-and-mmdit-adaln-zero
  - rectified-flow-and-logit-normal-sampling
  - classifier-free-guidance-and-conditioning-dropout
  - repa-representation-alignment-diffusion
  - qk-norm
  - checkpoint-averaging-wsm
  - progressive-resolution-fps-video-curriculum
---

## Why Diffusion & Flow Runs Fail Silently

Unlike autoregressive language models where a broken causal mask or shifted target produces immediate `loss = 0.0` or `loss = 10.0`, diffusion and flow-matching models with subtle sign errors, unnormalized VAE latents, or broken noise schedules still show a smooth, reassuringly decreasing MSE curve while generating washed-out, blurry, or misaligned samples!

## Pre-Flight & Triage Checklist (Cheapest to Most Invasive)

1. **Verify exact VAE latent unit-variance scaling (`data-pipeline` / `config-only`):**
   - Measure global (or per-channel) mean $\mu$ and standard deviation $\sigma$ of cached VAE latents over 10,000 training samples.
   - Normalize every latent via `z_norm = (z - mu) / sigma` (or `z * scale_factor`) so `mean(z_norm) ≈ 0.0` and `std(z_norm) ≈ 1.0`.
   - *Failure signature:* Unscaled VAE latents (`std = 3.5` or `std = 0.2`) mismatch the unit-Gaussian noise prior $\epsilon \sim \mathcal{N}(0, I)$, causing severe color casts, oversaturation, or failure to converge at high noise levels.
2. **Audit flow sign convention & zero-terminal-SNR endpoints (`config-only`):**
   - Write down ONE convention and assert it in both training loss AND ODE sampler:
     - Convention A (SD3/FLUX): $x_t = (1 - t) x_0 + t \epsilon$, target velocity $v = \epsilon - x_0$, inference integrates from $t=1 \to 0$ via $x_{t-\Delta t} = x_t - \Delta t \cdot v_\theta(x_t, t)$.
     - Convention B (Lipman): $x_t = t x_1 + (1 - t) \epsilon$, target velocity $v = x_1 - \epsilon$, inference integrates from $t=0 \to 1$.
   - *Failure signature:* Mixing signs yields decreasing MSE loss on $t \approx 0.5$ but pure static noise during ODE sampling.
   - If using discrete DDPM/VP-SDE instead of Rectified Flow, enforce **Zero-Terminal-SNR** (`alpha_bar_T = 0`) and v-prediction so images can actually render pure black and pure white.
3. **Check `adaLN-Zero` initialization & QK-Norm (`local-module`):**
   - Confirm the final linear layer projecting timestep + class/text conditioning into `(shift, scale, gate)` inside every DiT/MMDiT block is **zero-initialized** (`weight = 0, bias = 0`) and that scaling uses `(1 + scale)` rather than `scale`.
   - Enable **QK-Norm** on every attention head before scaling past 512px or multi-second video latents.
4. **Apply resolution-dependent timestep shifting & logit-normal sampling (`config-only`):**
   - Use **logit-normal timestep sampling** (`t = sigmoid(N(0, 1))`) so training focuses on perceptually decisive mid-SNR timesteps.
   - When stepping up resolution or video frame count ($256\text{px} \to 512\text{px} \to 1024\text{px}$ or $1\text{s} \to 5\text{s}$), shift the noise schedule toward higher noise via $t' = \frac{s \cdot t}{1 + (s - 1) t}$ with $s \approx \sqrt{\text{tokens}_{\text{new}} / \text{tokens}_{\text{base}}}$ (typically `s = 3.0` for 1024px images and `s = 5.0–7.0` for 720p video). Without shifting, higher-resolution images have excessive pixel redundancy and become trivially easy to denoise, collapsing global composition.
5. **Confirm Classifier-Free Guidance (CFG) null-conditioning dropout (`config-only`):**
   - Drop text/class conditioning with probability `10%–15%` during training, replacing it with a true empty string `""` (or dedicated learned null token)—**verify** the null embedding used during CFG inference is bit-for-bit identical to the one dropped during training!
6. **Accelerate early/mid convergence with REPA (`local-module`):**
   - Add a **REPA** cosine-similarity projection loss aligning hidden states at roughly `1/3` network depth (`layer 8` of a 24-layer DiT) against a frozen DINOv2 (for images) or V-JEPA / VideoMAE (for video) feature map. Typically cuts steps-to-target-FID dramatically (e.g., **3×–10×** conservatively, and **>17.5×** on SiT-XL/2 per `arxiv:2410.06940`) with near-zero inference overhead (the MLP projector is discarded after training).
7. **Always evaluate EMA weights, never raw online weights (`optimizer-loop`):**
   - Maintain a decoupled FP32 **EMA** copy of weights (`decay = 0.999` early, `0.9999` late, or Karras Power-EMA). Raw AdamW weights oscillate step-to-step and consistently score 2–5× worse FID than EMA weights.

## Diagnostic Signals to Log

- **Per-timestep-bin loss (`t ∈ [0, 0.2], [0.2, 0.4], ..., [0.8, 1.0]`):** Overall mean MSE is noisy because high-noise bins have inherently different variance. Track loss in 5–10 fixed stratified timestep bins on a fixed validation batch!
- **One-step clean-latent prediction sanity (`x0_hat = x_t - t * v_pred`):** Visually render `VAE.decode(x0_hat)` at `t = 0.5` every 1,000 steps; recognizable global shapes should appear far earlier than full 30-step ODE generations.
- **Velocity norm check:** Verify `std(v_pred)` approaches `sqrt(2) ≈ 1.414` (since `std(eps - x0) = sqrt(1 + 1)` for unit-variance independent `x0` and `eps`). Persistent drift away from `1.41` signals a VAE scaling bug.
