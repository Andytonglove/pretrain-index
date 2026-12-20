---
id: modded-nanogpt-speedrun
name: modded-nanogpt 124M Speedrun Stack (2024–2026 rolling, WR #92)
year: 2026
scale_regime: tiny-speedrun
modalities:
  - text
params_total: "124M (plus 84.6M-row / 65B-param hashed n-gram table in WR #92)"
params_active: "124M"
tokens: "<0.33B-10B (WR #92: <330M tokens)"
summary: "Community-driven fixed-target (3.28 FineWeb val loss on 8xH100) hill-climbing benchmark pioneering Muon, QK-Norm, XSA, canonical logit masking, and WR #92 (PR #360, merged 2026-09-28, 0.665 min / 39.9 s) with ANVIL2, sampled softmax, hashed bigram+trigram tables, full-stack FP8, and CUDA graphs."
techniques:
  - pre-ln-rmsnorm
  - rope-and-context-extension
  - qk-norm
  - gated-attention
  - value-residual-learning
  - logit-softcapping
  - muon-optimizer
  - polar-express-and-normuon
  - per-head-muon-orthogonalization
  - anvil-twin-rail-optimizer
  - cautious-weight-decay
  - adamw-decoupled
  - wsd-schedule
  - checkpoint-averaging-wsm
  - exclusive-self-attention-xsa
  - bigram-hash-sign-trick
  - engram-and-hashed-ngram-memory
  - embedding-untie-and-sparse-row-updates
  - prefix-token-prediction-aux-loss
  - canonical-bpe-logit-masking
  - fp8-delayed-vs-current-scaling-recipes
  - cuda-graphs-and-expandable-segments
sources:
  - title: "modded-nanogpt"
    url: "https://github.com/KellerJordan/modded-nanogpt"
    kind: repository
  - title: "PR #360 — New Record: 0.665 minutes (39.9 seconds): ANVIL2, Sampled-softmax, New Embedding Table, Full-stack fp8"
    url: "https://github.com/KellerJordan/modded-nanogpt/pull/360"
    kind: pull_request
  - title: "PR #253 — Paired-head Muon orthogonalization"
    url: "https://github.com/KellerJordan/modded-nanogpt/pull/253"
    kind: pull_request
  - title: "PR #264 — Learnable Gated XSA"
    url: "https://github.com/KellerJordan/modded-nanogpt/pull/264"
    kind: pull_request
  - title: "PR #317 — Algebraic rewrite of XSA"
    url: "https://github.com/KellerJordan/modded-nanogpt/pull/317"
    kind: pull_request
  - title: "PR #337 — Prefix token prediction auxiliary loss"
    url: "https://github.com/KellerJordan/modded-nanogpt/pull/337"
    kind: pull_request
  - title: "PR #350 — Canonical BPE logit masking during validation"
    url: "https://github.com/KellerJordan/modded-nanogpt/pull/350"
    kind: pull_request
  - title: "PR #416 (open, unmerged) — Stratified 256-LUT CPLM & Stage-4 LR cooldown (29.463 s)"
    url: "https://github.com/KellerJordan/modded-nanogpt/pull/416"
    kind: pull_request
  - title: "PR #433 (open, unmerged) — PS3_64 moe_bank & merged #422/#430 512w kernels (26.968 s)"
    url: "https://github.com/KellerJordan/modded-nanogpt/pull/433"
    kind: pull_request
---

## Stack Overview

`modded-nanogpt` turns LLM pre-training into a rapid, controlled wall-clock hill-climbing loop on 8×H100 (targeting `<= 3.28` FineWeb validation loss in seconds). Launched in 2024 as the public incubator for `muon-optimizer`, value residuals, U-Net skip connections, and aggressive trapezoidal/`wsd-schedule` cooldowns, it progressed through 2025 additions (`gated-attention`, `polar-express-and-normuon`, `cautious-weight-decay`) into a dramatic 2026 systems-and-algorithm wave culminating in **official merged Track 1 World Record #92 (`PR #360`, run `2026-08-30`, merged `2026-09-28`): `0.665 minutes (39.9 seconds)`** (`-27.7 s`, `-41%` vs. WR #91's `1.126 min` / `67.6 s` on identical 8×H100 hardware; the PR title quotes `-34.0 s` / `-46%` against its earlier opening baseline).

### 2026 Merged Milestone Progression (Track 1)

| WR / PR | Date (merged / log) | Record Time | Key Verified Delta |
| --- | --- | --- | --- |
| WR #71–#72 / `PR #191` | `2026-01-07` | ~1.50 min | Paired Head Attention (`-3.5 s`, `-65` steps) and shorter max-seq-len warmup schedule. |
| WR #80 / `PR #253` | `2026-04-08` | `1.406 min` | Paired-head Muon (`per-head-muon-orthogonalization`): orthogonalize Q and K in pairs of heads rather than the full 6-head matrix. |
| WR #81 / `PR #259` | `2026-04-22` (merged `2026-05-24`) | `1.363 min` | MUDDFormer cross-layer skip connections (`-65` steps, `-2.58 s`). |
| WR #82 / `PR #264` | `2026-04-29` | `1.353 min` | Learnable gated Exclusive Self-Attention (`exclusive-self-attention-xsa`). |
| WR #83 / `PR #299` | `2026-05-20` | `1.328 min` | `bigram-hash-sign-trick` on bigram embeddings. |
| WR #85 / `PR #315` | `2026-07-26` | `1.271 min` | MUDD gates and Lightweight Dynamically Composable MHA (`-60` steps, `-3.51 s`). |
| WR #86 / `PR #317` | `2026-07-26` | `1.266 min` | Algebraic rewrite of XSA (mathematically identical, faster execution). |
| WR #88 / `PR #337` | `2026-08-02` | `1.243 min` | `prefix-token-prediction-aux-loss` auxiliary objective. |
| WR #90 / `PR #344` | `2026-09-18` | `1.13 min` | Reduced-width QK (128 → 96), fused Triton QK-Norm/RoPE/KeyOffset, FP8 MLP backward + packed QKV forward/backward. |
| WR #91 / `PR #350` | `2026-09-18` | `1.126 min` | `canonical-bpe-logit-masking` for infeasible token continuations at validation time. |
| **WR #92 / `PR #360`** | **`2026-09-28`** | **`0.665 min (39.9 s)`** | **ANVIL2 (`anvil-twin-rail-optimizer`), sampled softmax over a shared candidate set for early stages, 84.6M-row hashed bigram+trigram table (`engram-and-hashed-ngram-memory`) with sparse row-wise updates (`embedding-untie-and-sparse-row-updates`), depth reduction + mixed-width 64-dim QK / half-width V, full-stack FP8 MLP fwd+bwd, and full `cuda-graphs-and-expandable-segments` capture.** |

### Pending Community Submissions (Unmerged as of `2026-12-20`)

Outside the official merged WR #92 baseline, open Track 1 PRs continue pushing wall-clock time toward sub-30 seconds (tracked separately until formally merged):

- **`PR #416` (`OPEN`):** `29.463 s` (n=21, p=0.00116) — stratified 256-LUT CPLM, Stage-4 LR cooldown, and H100 kernels.
- **`PR #422` (`OPEN`):** `27.837 s` (n=16, `-5.07%`) — H100 attention/MoE/FP8 kernels + n-gram overlap.
- **`PR #430` (`OPEN`):** `27.604 s` (n=16, p=2.21e-9) — 1523-step V/O momentum spectrum.
- **`PR #433` (`OPEN`, opened `2026-12-19`):** `26.968 s` (`-636 ms` vs. `#430` headline `27.604 s`; PR quotes `-948 ms` vs. its paired same-hardware `#430` rerun, n=16, p=6.07e-7) — `PS3_64 moe_bank` plus merged `#422`/`#430` 512w kernels.

## Key Differentiators vs Prior Era

- Replaced AdamW on all 2D hidden matrices with `muon-optimizer` (evolving in 2026 through `per-head-muon-orthogonalization` and twin-rail `anvil-twin-rail-optimizer` with slow-rail-gated cautious decay).
- Shifted from pure `124M` dense optimization to aggressive **parametric-memory + compute-sparsification** at WR #92: an `84.6M`-row hashed bigram+trigram embedding table updated sparsely alongside sampled softmax over shared candidate sets for most of training.
- Pushed kernel-level saturation via mixed-width QK/V projections, algebraic XSA rewrites, full-stack FP8 MLP forward+backward, and full-step `cuda-graphs-and-expandable-segments` capture to eliminate Python/launch overhead below 40 seconds.

## Known Scale-Transfer Caveats

- Because Track 1 optimizes wall-clock time to a fixed `3.28` FineWeb validation loss at `124M` (`<330M` tokens in WR #92), benchmark-specific wins such as `canonical-bpe-logit-masking` (validation-time masking) or extreme 84.6M-row hashed n-gram capacity ratios do not represent general iso-FLOP frontier gains without re-scaling.
- Aggressive optimizer modifications (`anvil-twin-rail-optimizer`, zero-WD variants) and early-stage sampled softmax require decoupled weight decay, RMS matching, and full-softmax cooldown validation before transferring to `10B+` multi-trillion runs.
- Numbers cited for `#416`–`#433` come from open, unmerged PR titles and should be treated as provisional pending maintainer review and merge.
