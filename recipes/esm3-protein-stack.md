---
id: esm3-protein-stack
name: "ESM3 (2024-2025) Multimodal Discrete-Token Protein LM Stack"
year: 2025
scale_regime: large
modalities:
  - bio-scientific
  - multimodal
params_total: "98B (family: 1.4B / 7B / 98B)"
params_active: "98B"
tokens: "771B unique tokens (3.15B seqs, 236M structures, 539M functions)"
summary: "Flagship generative protein LM unifying amino-acid sequence, VQ-tokenized 3D backbone structure, and functional annotations inside parallel discrete token tracks trained with an all-to-all masked generative objective up to 98B params (216 blocks, ~1e24 FLOPs)."
techniques:
  - protein-language-model-pretraining-esm
  - masked-diffusion-lm-pretraining
  - pre-ln-rmsnorm
  - swiglu-and-gated-ffns
  - qk-norm
  - rope-and-context-extension
  - adamw-decoupled
sources:
  - title: "Simulating 500 million years of evolution with a language model (Crossref DOI Metadata)"
    url: "https://api.crossref.org/works/10.1126/science.ads0018"
    kind: paper
  - title: "ESM3 EuropePMC Record (PMID 39818825)"
    url: "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:39818825&format=json"
    kind: docs
---

## Stack Overview

ESM3 extends unimodal protein masked language modeling (`protein-language-model-pretraining-esm`) into a unified multimodal discrete generative foundation model that reasons jointly over **sequence, 3D structure, and biological function** — culminating in the 98B-parameter model (~1.07 × 10²⁴ FLOPs) used to generate functional divergent fluorescent protein `esmGFP`.

- **Multimodal Discrete Tokenization:** Maps three core biological modalities onto synchronized parallel residue-level token tracks summed inside the Transformer residual stream:
  - **Sequence:** 20 standard amino acid tokens (+ special tokens).
  - **Structure:** VQ-VAE **structure tokenizer** quantizing local 3D backbone neighborhoods (with SE(3)-invariant geometry encoding) into a discrete codebook (`4,096` structure tokens).
  - **Function:** Discrete keyword/InterPro/motif annotation tokens representing enzymatic, binding, and domain functions.
- **Architecture:** Deep pre-norm Transformer (`1.4B`, `7B`, and `98B` — the 98B flagship uses **216 blocks**), with **SE(3)-invariant geometric attention** in the first layer to ingest raw 3D coordinate frames directly, `pre-ln-rmsnorm`, **LayerNorm-based `QK-LayerNorm`** (tagged under `qk-norm` rather than RMSNorm QK-Norm), `swiglu-and-gated-ffns`, and `rope-and-context-extension`. (Note: `year: 2025` matches the *Science* publication in January 2025; the bioRxiv preprint and open release occurred in June 2024.)
- **Objective:** Iterative `masked-diffusion-lm-pretraining` ("all-to-all" generative masked language modeling) with varied noise/masking schedules across all three tracks independently — allowing arbitrary conditional generation (e.g., motif + function -> full sequence + structure) via iterative unmasking.
- **Data Scale:** **771B unique tokens** derived from **3.15B protein sequences**, **236M predicted/experimental 3D structures**, and **539M annotated function records** (heavily augmenting experimental PDB data with metagenomic clustering and synthetic structure annotations).

## Key Differentiators vs Prior Era

- Unlike `evo-2-genomics-stack` (raw nucleotide DNA sequences) or AlphaFold-style structure predictors (`alphafold-3-stack`), ESM3 natively tokenizes **3D geometry and functional metadata** as discrete vocabularies for bidirectional generative design.
- Demonstrated scaling of protein LMs across ~2 orders of magnitude (`1.4B -> 7B -> 98B`), discovering emergent structural reasoning and generating `esmGFP` (~58% sequence identity to closest natural GFP).
- Replaced fixed 15% BERT-style masking with varied generative masking schedules (`masked-diffusion-lm-pretraining`), enabling coherent multi-step sampling from empty or partially prompted specifications.

## Known Unablated / Confounded Choices

- The 98B model relies heavily on predicted/synthetic structures (hundreds of millions vs ~200K experimental PDB entries) and metagenomic clustering weights; separating real vs predicted-structure data scaling curves at 98B scale remains unablated.
- Open-weights releases cover the smaller 1.4B tier (`ESM3-open`), while full 7B/98B checkpoints and exact training cluster recipes remain partially closed/API-only.
