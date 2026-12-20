---
id: gpt-3-stack
name: "GPT-3 (2020) 175B Dense Autoregressive Stack"
year: 2020
scale_regime: frontier
modalities:
  - text
params_total: "175B"
params_active: "175B"
tokens: "300B"
summary: "First frontier-scale dense decoder-only Transformer (96 layers, d_model=12288, Pre-LN, alternating dense/locally banded sparse attention, 3.2M-token batch, cosine LR) demonstrating emergent few-shot in-context learning."
techniques:
  - absolute-sinusoidal-and-learned-pe
  - gelu-and-silu-smooth-activations
  - bpe-and-vocab-scaling
  - adamw-decoupled
  - cosine-lr-schedule
  - critical-batch-size-and-batch-warmup
  - minhash-and-exact-deduplication
  - xavier-kaiming-gpt2-residual-init
sources:
  - title: "Language Models are Few-Shot Learners"
    url: "https://arxiv.org/abs/2005.14165"
    kind: paper
---

## Stack Overview

GPT-3 scaled the GPT-2 decoder-only blueprint (`gpt-2-stack`) by over 100x in parameters and ~30x in tokens to test whether scale alone induces zero- and few-shot task generalization without gradient updates.

- **Architecture:** 96 layers, `d_model=12288`, 96 attention heads (`d_head=128`), `d_ff=49152` with `gelu-and-silu-smooth-activations`, `context=2048`, learned `absolute-sinusoidal-and-learned-pe`, standard **Pre-LN LayerNorm** (not RMSNorm; omitted from `techniques:` because the repo has no dedicated Pre-LN LayerNorm node), and alternating dense and locally banded sparse attention layers (Sparse Transformer pattern).
- **Tokenization & Data:** 50,257 byte-level BPE vocab (`bpe-and-vocab-scaling`); 300B training tokens sampled non-uniformly from filtered Common Crawl (60%), WebText2 (22%), Books1 (8%), Books2 (8%), and Wikipedia (3%) (rounded percentages from Table 2.2 of Brown et al. 2020; sum = 101%) after classifier-based quality filtering and fuzzy Spark MinHashLSH deduplication (predating the `minhash-and-exact-deduplication` 2021 reference node by one year).
- **Optimization:** `adamw-decoupled` (`beta1=0.9`, `beta2=0.95`, `eps=1e-8`, `wd=0.1`, grad clip `1.0`), peak `lr=6e-5` (scaled down monotonically across the 8-model ladder from 125M to 175B), `cosine-lr-schedule` decaying to 10% over 260B tokens followed by constant 10% LR for the final 40B tokens, and `critical-batch-size-and-batch-warmup` ramping batch size from 32K to 3.2M tokens over 4B–12B tokens.
- **Systems:** Trained on Microsoft Azure V100 clusters with model/tensor parallelism and zero dropout (single-epoch regime on most web tokens).

## Key Differentiators vs Prior Era

- Demonstrated that scaling dense autoregressive LMs to 175B unlocks strong zero-shot, one-shot, and few-shot in-context learning, shifting the field away from task-specific fine-tuning toward prompting.
- Established the `beta2=0.95` + `wd=0.1` + batch-size warmup (`32K -> 3.2M` tokens) optimization recipe adopted verbatim by nearly every subsequent dense LLM for years.
- Highlighted curated dataset reweighting (heavily up-sampling WebText2, Books, and Wikipedia relative to raw Common Crawl) and introduced explicit n-gram benchmark decontamination audits.

## Known Unablated / Confounded Choices

- Severely undertrained relative to later `chinchilla-stack` and `llama-3-stack` laws (1.7 tokens/param vs 20–1000+ tokens/param).
- Alternating Sparse Transformer attention layers were shipped in the production family without a controlled 175B ablation versus pure dense attention, and subsequent frontier models reverted to pure dense (or GQA/MLA/hybrid) attention until 2025.
- A bug in the original 13-gram decontamination script left partial benchmark overlap, motivating the stricter `benchmark-decontamination-and-canary-probes` protocols used in later reports.
