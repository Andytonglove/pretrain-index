---
id: transformer-2017-stack
name: "Transformer (2017) Encoder-Decoder Baseline"
year: 2017
scale_regime: tiny-speedrun
modalities:
  - text
params_total: "65M (base) / 213M (big)"
params_active: "65M (base) / 213M (big)"
tokens: "~5B (Base) / ~15B (Big) seen on WMT14 EN-DE (100K-300K steps × ~50K src+tgt tok/step)"
summary: "The root encoder-decoder Transformer (Vaswani et al., 2017): Post-LN residuals, sinusoidal positional encodings, scaled dot-product multi-head self/cross-attention, ReLU FFN, shared BPE vocab, and Adam with inverse-sqrt warmup."
techniques:
  - encoder-decoder-cross-attention
  - absolute-sinusoidal-and-learned-pe
  - post-ln-and-deepnorm
  - bpe-and-vocab-scaling
  - xavier-kaiming-gpt2-residual-init
  - dropout-vs-single-epoch-pretraining
sources:
  - title: "Attention Is All You Need"
    url: "https://arxiv.org/abs/1706.03762"
    kind: paper
---

## Stack Overview

The original Transformer replaced recurrent and convolutional sequence-to-sequence encoders with stacked multi-head attention and position-wise feed-forward blocks.

- **Architecture:** 6 encoder + 6 decoder layers (`d_model=512`, `d_ff=2048`, 8 heads for Base at ~65M params; `d_model=1024`, `d_ff=4096`, 16 heads for Big at ~213M params), standard ReLU FFN, `post-ln-and-deepnorm` residual placement (`LayerNorm(x + Sublayer(x))`), `encoder-decoder-cross-attention` in every decoder block, and `absolute-sinusoidal-and-learned-pe` added to scaled token embeddings.
- **Tokenization & Data:** Shared ~37K BPE vocabulary for WMT 2014 English-German (~4.5M sentence pairs) and 32K WordPiece for English-French (~36M pairs); length-grouped token batching (~25K source + ~25K target tokens per step).
- **Regularization & Loss:** Cross-entropy with label smoothing (`epsilon_ls=0.1`), residual/embedding/attention dropout (`p=0.1` Base, `0.3` Big EN-DE), tied source/target/output embeddings.
- **Optimization & Compute:** Adam (`beta1=0.9`, `beta2=0.98`, `eps=1e-9`) with linear warmup (`4,000` steps) followed by inverse-square-root decay; 100K steps (Base) or 300K steps (Big) on 8 NVIDIA P100 GPUs.

## Key Differentiators vs Prior Era

- Eliminated sequential recurrence entirely in favor of parallelizable scaled dot-product self-attention with `O(1)` maximum path length between any two positions.
- Introduced multi-head attention projections enabling distinct subspaces to track local syntax and long-range dependencies simultaneously.
- Paired token-budget batching, label smoothing, and warmup-inverse-sqrt LR scheduling to train WMT14 Big to 28.4 BLEU in 3.5 days on 8 P100s — orders of magnitude less compute than contemporary LSTM/ConvS2S stacks.
- Established the root ancestor node for both bidirectional encoder (`bert-2018-stack`) and decoder-only autoregressive (`gpt-2-stack`, `gpt-3-stack`) lineages.

## Known Unablated / Confounded Choices

- Post-LN placement worked cleanly at 6+6 layers with `4,000`-step warmup, but later failed to scale smoothly to deep stacks without Pre-LN (`pre-ln-rmsnorm`) or DeepNorm initialization scaling.
- Adam with `beta2=0.98`, `eps=1e-9`, and zero decoupled weight decay (`adamw-decoupled` had not yet been widely adopted) coupled step-size sensitivity closely to warmup duration and label smoothing.
- Sinusoidal vs learned absolute positional encodings showed nearly identical BLEU in the paper's ablation table; length extrapolation claims were not stress-tested beyond short WMT sentences.
