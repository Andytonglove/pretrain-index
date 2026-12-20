---
id: bert-2018-stack
name: "BERT (2018) Bidirectional Encoder MLM Stack"
year: 2018
scale_regime: tiny-speedrun
modalities:
  - text
params_total: "110M (Base) / 340M (Large)"
params_active: "110M (Base) / 340M (Large)"
tokens: "~42.6B seen (900K steps × 256 × 128 + 100K steps × 256 × 512; ~3.3B words)"
summary: "Bidirectional Transformer encoder pre-trained via Masked Language Modeling (15% random masking) and Next Sentence Prediction over BooksCorpus + English Wikipedia with GELU FFNs, learned absolute PE, and Post-LN."
techniques:
  - bidirectional-mlm-pretraining
  - absolute-sinusoidal-and-learned-pe
  - post-ln-and-deepnorm
  - gelu-and-silu-smooth-activations
  - adamw-decoupled
  - bpe-and-vocab-scaling
  - dropout-vs-single-epoch-pretraining
sources:
  - title: "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding"
    url: "https://arxiv.org/abs/1810.04805"
    kind: paper
---

## Stack Overview

BERT stripped away the Transformer decoder to pre-train a deep bidirectional encoder reusable across classification, span extraction, and token-tagging tasks with minimal task-specific heads.

- **Architecture:** 12 layers / `d_model=768` / 12 heads (Base, 110M) and 24 layers / `d_model=1024` / 16 heads (Large, 340M); `post-ln-and-deepnorm` LayerNorm, `gelu-and-silu-smooth-activations` replacing ReLU, and learned `absolute-sinusoidal-and-learned-pe` up to 512 tokens plus segment embeddings.
- **Objectives:** `bidirectional-mlm-pretraining` masking 15% of WordPiece tokens (80% `[MASK]`, 10% random, 10% unchanged) combined with binary Next Sentence Prediction (NSP) on paired sentences.
- **Data & Curriculum:** 30K WordPiece vocabulary (`bpe-and-vocab-scaling` used as the closest taxonomy proxy for WordPiece) trained over BooksCorpus (800M words) + English Wikipedia (2.5B words), repeated ~40 epochs; two-stage `seq_len` curriculum (90% of steps at `seq_len=128`, final 10% at `seq_len=512`, totaling ~42.6B tokens seen).
- **Optimization:** TensorFlow `AdamWeightDecayOptimizer` with decoupled weight decay (`adamw-decoupled`; `lr=1e-4`, `beta1=0.9`, `beta2=0.999`, `eps=1e-6`, `wd=0.01`, dropout `0.1`), 10K linear warmup followed by linear decay over 1M steps (`batch=256` sequences) on 16–64 Cloud TPU chips.

## Key Differentiators vs Prior Era

- Unlocked full left-and-right context conditioning in every layer simultaneously, outperforming ELMo's shallow bidirectional concatenation and GPT-1's causal left-to-right pre-training across GLUE and SQuAD.
- Popularized the pre-train-then-finetune paradigm for NLP alongside two-stage sequence-length pre-training (`128 -> 512`) to save FLOPs on quadratic attention.
- Cemented GELU as the default non-gated activation across subsequent Transformer generations (GPT-2, GPT-3, RoBERTa, ViT).

## Known Unablated / Confounded Choices

- Follow-up work (RoBERTa) later demonstrated that BERT was severely undertrained, that NSP provided negligible or negative value compared to longer contiguous packing, and that dynamic per-epoch masking outperformed static dataset masking.
- Learned absolute positional encodings hard-capped context length at 512 tokens, and repeating a 3.3B-word corpus for 40 epochs relied heavily on `p=0.1` dropout and masking stochasticity rather than unique data scale.
