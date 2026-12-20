---
id: evo-2-genomics-stack
name: "Evo 2 Single-Nucleotide 1M-BP Genomics Stack"
year: 2025
scale_regime: large
modalities:
  - bio-scientific
params_total: "40B (and 7B sibling) StripedHyena 2 Multi-Hybrid"
params_active: "40B / 7B"
tokens: "9.3T single-nucleotide base pairs (OpenGenome2 across >128k species)"
summary: "Multi-domain genomic foundation model stack combining single-nucleotide byte tokenization, a StripedHyena 2 multi-hybrid convolutional-attention backbone, FP8 linear training with FP32 filter islands, eukaryotic repeat loss down-weighting, and 5-stage context extension to 1M base pairs."
techniques:
  - genomics-long-context-dna-pretraining
  - hybrid-ssm-transformer-interleaving
  - sequence-length-curriculum
  - context-parallelism-ring-ulysses
  - fp8-delayed-vs-current-scaling-recipes
  - pre-ln-rmsnorm
  - adamw-decoupled
sources:
  - title: "Genome modeling and design across all domains of life with Evo 2 (bioRxiv)"
    url: "https://doi.org/10.1101/2025.02.18.638918"
    kind: paper
  - title: "Genome modeling and design across all domains of life with Evo 2 (Nature)"
    url: "https://doi.org/10.1038/s41586-026-10176-5"
    kind: paper
  - title: "ArcInstitute/evo2 Reference Repository"
    url: "https://github.com/ArcInstitute/evo2"
    kind: repository
---

## Stack Overview

Evo 2 scaled biological sequence pre-training across all domains of life (prokaryotes, archaea, eukaryotes, and phages) to 40B parameters and 1,048,576-bp context at single-base resolution:

- **Tokenization & Corpus (OpenGenome2):** Exact **single-nucleotide byte-level tokenization** (no BPE or k-mers, preserving reading frames and exact single-base SNP likelihoods) across 9.3T nucleotides spanning >128,000 genomes, with eukaryotic host-infecting viral pathogens explicitly excluded prior to pre-training.
- **Multi-Hybrid Backbone (StripedHyena 2):** Interleaves three specialized input-dependent convolution operators—short explicit (`Hyena-SE`), medium regularized (`Hyena-MR`), and long implicit (`Hyena-LI`)—with periodic rotary Multi-Head Attention layers (~10–15% of layers) inside a Pre-LN RMSNorm + SwiGLU architecture.
- **Two-Phase Data & Loss Strategy:** Pre-trained first at `8,192 bp` on coding-rich prokaryotic/phage sequences plus eukaryotic gene/flanking windows; then extended across staged mid-training ramps (`8k → 32k → 128k → 512k → 1M bp`) on full eukaryotic chromosomal contigs while **down-weighting loss on repetitive intergenic regions** so distal regulatory modeling does not wash out coding precision.
- **Systems & Precision:** Trained on H100 clusters using NVIDIA Transformer Engine **`DelayedScaling(fp8_format=Format.HYBRID)`** (`fp8-delayed-vs-current-scaling-recipes`, with saved `fp8_extra_state` metadata—not DeepSeek-style `1×128`/`128×128` blockwise FP8), preserving FP32/BF16 precision islands on convolutional filters and normalization, alongside Tensor/Pipeline Parallelism and Context Parallelism across up to 1M-token sequences.

## Key Differentiators vs Prior Era (DNABERT / Nucleotide Transformer / Evo 1)

1. **Single-nucleotide resolution to 1M bp:** Captures both single-base splice/frameshift mutations and megabase-scale eukaryotic enhancer-promoter interactions in one model.
2. **Multi-scale convolutional-attention hybridization (StripedHyena 2):** Achieves sub-quadratic 1M-bp scaling without losing the exact associative recall that periodic attention layers supply.
3. **Eukaryotic repeat down-weighting + 2-stage curriculum:** Solves the eukaryotic repeat-memorization trap that crippled naive whole-genome autoregressive runs.

## Known Unablated / Confounded Choices

- **Optimal attention-to-convolution ratio at 1M bp:** While StripedHyena 2 demonstrated strong gains over pure Hyena-1 and pure Transformers at matched compute, the exact Pareto frontier between StripedHyena 2, Mamba-2/DeltaNet hybrids, and sparse native attention (NSA) on 1M-bp DNA remains open.
- **Phylogenetic prompt conditioning granularity:** Prepending taxonomic lineage tags improves controllable genome generation, but how strongly taxonomic priors bias zero-shot variant effect scoring on poorly annotated non-model eukaryotes needs further controlled study.
