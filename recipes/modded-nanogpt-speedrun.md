---
id: modded-nanogpt-speedrun
name: modded-nanogpt 124M Speedrun Stack (2024–2025+ rolling)
year: 2024
scale_regime: tiny-speedrun
modalities:
  - text
params_total: "124M"
params_active: "124M"
tokens: "0.8B-10B"
summary: "Community-driven fixed-target (3.28 FineWeb val loss on 8xH100) hill-climbing benchmark pioneering Muon, parameter-free QK-Norm, and WSD/trapezoidal cooldown schedules."
techniques:
  - pre-ln-rmsnorm
  - rope-and-context-extension
  - qk-norm
  - gated-attention
  - value-residual-learning
  - logit-softcapping
  - muon-optimizer
  - polar-express-and-normuon
  - cautious-weight-decay
  - adamw-decoupled
  - wsd-schedule
  - checkpoint-averaging-wsm
sources:
  - title: "modded-nanogpt"
    url: "https://github.com/KellerJordan/modded-nanogpt"
    kind: repository
---

## Stack Overview

`modded-nanogpt` turns LLM pre-training into a rapid, controlled wall-clock hill-climbing loop on 8xH100 (targeting `<= 3.28` FineWeb validation loss in minutes). Launched in **2024** (`year: 2024`), this entry tracks the **rolling 2024–2025+ record stack** that served as the public incubator for `muon-optimizer`, value residuals, U-Net skip connections, and aggressive trapezoidal/WSD cooldown schedules. Three listed additions—`gated-attention`, `polar-express-and-normuon`, and `cautious-weight-decay`—entered the speedrun record table during **2025**.

## Key Differentiators vs Prior Era

- Replaced AdamW on all 2D hidden matrices with `muon-optimizer` (keeping `adamw-decoupled` for embeddings and `lm_head`).
- Adopted parameter-free `qk-norm` + `pre-ln-rmsnorm` to sustain aggressive peak learning rates without logit blowups.
- Switched from cosine decay to short, steep trapezoidal/`wsd-schedule` cooldowns.

## Known Scale-Transfer Caveats

- Because the speedrun optimizes wall-clock time to 3.28 val loss at `124M`, some later speedrun tricks (e.g., extreme micro-architectural hacks or zero-WD Muon) require careful adaptation (like Moonlight's decoupled WD + RMS matching) before transferring to `10B+` multi-trillion runs.
