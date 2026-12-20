---
id: data-curation-and-decontamination-pipeline
name: Data Curation, Filtering & Benchmark Decontamination Pipeline
target_scale_regimes:
  - tiny-speedrun
  - small-mid
  - large
  - frontier
symptoms:
  - val-downstream-mismatch
  - late-stage-plateau
  - slow-convergence
summary: "Stage-by-stage data curation and decontamination checklist—from compliance gating and heuristics through fuzzy dedup, classifier scoring, and n-gram overlap audits—before freezing pre-training shards."
techniques:
  - heuristic-and-url-rule-filtering
  - pii-toxicity-and-opt-out-filtering
  - html-extraction-and-markdown-table-preservation
  - pdf-latex-ocr-math-extraction
  - ccnet-kenlm-perplexity-filtering
  - minhash-and-exact-deduplication
  - softdedup-and-d4-diversification
  - model-based-quality-filtering
  - importance-resampling-and-multidim-selection
  - benchmark-decontamination-and-canary-probes
  - synthetic-textbook-rephrasing
  - document-packing-intra-doc-masking
---

## Triage Checklist (Cheapest to Most Invasive)

Apply filtering from cheapest deterministic rules to compute-intensive classifiers and decontamination sweeps, logging survival rates and spot-checking random rejected/accepted samples at every stage.

1. **`data-pipeline` — Compliance, Domain & PII/Opt-Out Gating:** Enforce source allow/blocklists, license/robots opt-out metadata, and URL/domain filtering (`heuristic-and-url-rule-filtering`, `pii-toxicity-and-opt-out-filtering`) as the very first pass so non-compliant documents never enter downstream caches or synthetic generation pools.
2. **`data-pipeline` — High-Fidelity Text & Structure Extraction:** Verify HTML boilerplate removal preserves code blocks, Markdown tables, and list hierarchy (`html-extraction-and-markdown-table-preservation`), and route PDF/scientific dumps through layout-aware LaTeX/OCR pipelines (`pdf-latex-ocr-math-extraction`). Broken formatting silently ruins math, coding, and table-QA efficiency regardless of model architecture.
3. **`data-pipeline` — Heuristic Quality & Repetition Filters:** Drop empty/truncated pages, extreme symbol-to-alphanumeric ratios, boilerplate cookie/navigation spam, and excessive line/n-gram repetition before spending CPU/GPU cycles on deduplication or classifiers. Tune thresholds separately per language and modality (e.g., code, math, and CJK text fail naive English punctuation filters).
4. **`data-pipeline` — Exact + Fuzzy Deduplication (Per-Dump and Cross-Dump):** Run URL/hash exact deduplication followed by MinHash-LSH fuzzy deduplication (`minhash-and-exact-deduplication`) both *within* each crawl snapshot and *across* snapshots. Consider cluster-level diversification (`softdedup-and-d4-diversification`) when repeating corpora under data-constrained regimes, since aggressive cross-dump dedup can interact with quality yield as documented in [FineWeb](https://arxiv.org/abs/2406.17557).
5. **`data-pipeline` — Classifier-Based Quality Scoring & Resampling:** Score surviving documents with fast lightweight statistical (`ccnet-kenlm-perplexity-filtering`) or neural/fastText quality classifiers (`model-based-quality-filtering`, as popularized by [DCLM](https://arxiv.org/abs/2406.11794)), optionally pairing scores with diversity-preserving resampling (`importance-resampling-and-multidim-selection`) or targeted synthetic rephrasing (`synthetic-textbook-rephrasing`). Always validate new filters via a compute-matched proxy run before scaling to full corpora—never trust classifier score histograms alone.
6. **`data-pipeline` — Decontamination & Shard Freeze Audit:** Run normalized n-gram/suffix overlap scans against every benchmark prompt and answer set (`benchmark-decontamination-and-canary-probes`), including paraphrased/substring checks for high-stakes reasoning/coding evals. Record deterministic shard manifests, content hashes, and sample counts *before* freezing shards for tokenization and packing (`document-packing-intra-doc-masking`).

## Diagnostic Signals to Log

Capture these metrics in a versioned manifest for every corpus build:

- **Stage-by-stage retention & byte yield:** Exact document count, raw bytes, and token count retained after each filter stage, broken down by domain and language.
- **Duplicate cluster distribution:** Histogram of MinHash cluster sizes (p50, p95, max cluster size) and fraction of tokens removed per dump vs. cross-dump.
- **Domain & script entropy:** Shannon entropy of host domains and Unicode script shares; sudden concentration in a few domains signals an over-eager classifier shortcut (e.g., favoring encyclopedic templates or SEO spam).
- **Benchmark overlap counts:** Exact and fuzzy n-gram hit rates (e.g., 8-gram, 13-gram, and suffix matches) before and after decontamination, plus injected canary-string recall checks.
- **Fixed-compute proxy delta:** Downstream benchmark scores and domain-stratified BPB on a controlled compute-matched proxy run (`<=1B` params, fixed tokenizer/seed) comparing candidate corpus `v(k)` vs. baseline `v(k-1)`.

## Failure Traps & Rollback Criteria

- **Classifier-Induced Diversity Collapse:** Over-aggressive quality thresholds (e.g., keeping only top 5% educational scores) inflate short-term textbook benchmarks while stripping dialogue, code edge cases, regional facts, and rare vocabulary, causing mid-run plateaus. Roll back threshold cutoffs if domain entropy drops sharply or non-target proxy domains regress.
- **Cross-Dump Deduplication Over-Pruning:** Deduplicating aggressively across years of web crawls can discard higher-quality refreshed versions of pages or remove nearly all unique tokens in lower-resource languages; compare *newest-kept* vs. *quality-kept* cluster tie-breaking on proxy loss.
- **Silent English-Bias in Heuristics:** Punctuation, whitespace-word-count, and stopword heuristics routinely discard clean CJK, Indic, Arabic, and math/code documents. Inspect 50 random *rejected* samples per language/domain before running at full scale.
- **Decontamination Blindness to Rephrased/Synthetic Data:** Running decontamination only on raw web crawls misses leaked benchmark questions laundered through synthetic textbook or open-dataset mixtures. Always run decontamination *after* synthetic generation and final mixture assembly, and quarantine any shard with unexplained eval spikes.
