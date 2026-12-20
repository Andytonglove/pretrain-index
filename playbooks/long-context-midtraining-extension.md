---
id: long-context-midtraining-extension
name: Long-Context Mid-Training & Context Extension
target_scale_regimes:
  - small-mid
  - large
  - frontier
symptoms:
  - long-context-degradation
  - oom-activation-memory
  - val-downstream-mismatch
  - low-mfu
summary: "Ordered operational playbook for extending a pre-trained model from 4K-8K context to 128K-1M+ tokens via positional scaling, replay-balanced curricula, and parallel attention without degrading short-context capabilities."
techniques:
  - rope-and-context-extension
  - nope-and-hybrid-irope
  - longrope-non-uniform-extension
  - sequence-length-curriculum
  - document-packing-intra-doc-masking
  - context-parallelism-ring-ulysses
  - striped-attention-loongtrain-2d-cp
  - sliding-window-and-hybrid-local-global-attention
  - native-sparse-attention-nsa
  - deepseek-sparse-attention-dsa
  - continual-pretraining-replay-and-scheduling
  - rope-and-long-context-scaling-laws
---

## Triage Checklist (Cheapest to Most Invasive)

Execute steps in order and gate each transition on the logged signals below so you do not burn context-parallel GPU hours on a misconfigured positional scheme or toxic data mix.

1. **`config-only` — Audit Positional Scaling & Target-Length Overshoot:** Increase the RoPE base frequency (`rope-and-context-extension`, often ABF scaling) or verify non-uniform frequency factors (`longrope-non-uniform-extension`) so the maximum effective wavelength covers the target window. When possible, schedule the final stage slightly *past* the advertised evaluation length (e.g., extend beyond 128K if serving 128K) to avoid boundary-position under-training, as emphasized in [ProLong](https://arxiv.org/abs/2410.02660). Confirm the serving KV-cache memory budget before locking the target window.
2. **`config-only` — Enforce Attention Masking & Learning-Rate Hygiene:** Verify strict intra-document causal masking (`document-packing-intra-doc-masking`) so packed short documents do not leak cross-document dependencies into long-range attention heads. If extending from a fully decayed checkpoint, re-warm gently and cap peak LR below the main pre-training peak to prevent overwriting local positional circuits.
3. **`data-pipeline` — Rebalance Long Documents With Short-Context Replay:** Never train exclusively on giant web dumps or books. Mix curated naturally long sources (multi-file code repositories, technical books, long papers, scientific corpora) with a substantial slice of high-quality **short-context replay** (`continual-pretraining-replay-and-scheduling`) so reasoning, coding, and knowledge benchmarks do not regress. Verify that document length histograms actually populate the upper half of the sequence window rather than padding/packing unrelated short text to fill the length.
4. **`local-module` — Stage Context-Length Curriculum (`sequence-length-curriculum`):** Ramp sequence length in geometric stages (e.g., `8K -> 32K -> 128K -> 512K+`) while adjusting micro-batch size so global tokens-per-step stays roughly constant (`rope-and-long-context-scaling-laws`). For architectures using hybrid positional or attention patterns—such as interleaved RoPE/NoPE (`nope-and-hybrid-irope`), local-to-global sliding windows (`sliding-window-and-hybrid-local-global-attention`), or lightning/linear hybrids like [MiniMax-01](https://arxiv.org/abs/2501.08313)—keep the local/global ratio aligned with the serving cache budget.
5. **`distributed-kernel` — Enable Context Parallelism & Sparse Attention:** Once activations exceed single-device HBM even with selective activation checkpointing, shard the sequence dimension using Ring/Ulysses CP (`context-parallelism-ring-ulysses`) or 2D striped CP (`striped-attention-loongtrain-2d-cp`) to eliminate causal load imbalance across ranks. At 128K–1M+ scale where dense quadratic attention dominates step time, evaluate learned/block sparse attention (`native-sparse-attention-nsa`, `deepseek-sparse-attention-dsa`) during continued pre-training.

## Diagnostic Signals to Log

Record these signals on a fixed held-out suite before and after every curriculum stage:

- **Per-distance validation NLL / BPB buckets:** Compute loss stratified by token position (e.g., `0–4K`, `4K–16K`, `16K–64K`, `64K–128K`, `128K+`) on truly long held-out code repos and books; flat or falling late-bucket loss confirms positional adaptation.
- **Effective attention entropy & sink mass by distance:** Log per-layer attention entropy and first-token sink weight across distance buckets; sharp entropy collapse at long offsets indicates RoPE wavelength aliasing or untrained extrapolation.
- **Mid-context vs. edge retrieval delta:** Measure exact and semantic retrieval accuracy at the 10%, 50%, and 90% depth positions (avoid relying on lexical Needle-in-a-Haystack alone, which saturates early).
- **Short-context regression suite:** Track standard short-context perplexity (`<=4K`) and core reasoning/coding proxy benchmarks at every stage boundary.
- **Per-token KV-cache footprint & CP balance:** Log theoretical serving KV bytes/token alongside per-rank forward/backward latency skew under Context Parallelism (`p99 / p50` rank step time).

## Failure Traps & Rollback Criteria

- **Lexical NIAH Illusion:** Passively optimizing for 100% synthetic Needle-in-a-Haystack while ignoring multi-hop reasoning, summarization, and distractor-heavy semantic retrieval masks severe effective context decay.
- **Short-Context Forgetting After Pure Long-Doc Runs:** If core `<=4K` validation BPB worsens beyond noise (e.g., >0.01–0.02 BPB) or short-context benchmarks drop meaningfully across two checkpoints, **stop and roll back** to the pre-extension checkpoint, increase short-context high-quality replay, and reduce extension LR.
- **Packed-Cross-Document Shortcut Leak:** Missing intra-document attention masks create fake long-range correlations between concatenated documents, yielding deceptively low training loss and collapsed real-document retrieval. Always run a 1-batch mask unit test asserting that perturbing document `i` changes zero logits in document `j != i`.
- **Causal Imbalance Stalls Under CP:** Naive contiguous sequence splitting leaves early ranks idle during causal backward passes; switch to zigzag/striped partitioning before attributing low MFU to kernel overhead.
