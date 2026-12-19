---
id: recipe-kebab-id
name: Model or Speedrun Recipe Name
year: 2025
scale_regime: frontier # tiny-speedrun | small-mid | large | frontier
modalities:
  - text
params_total: "671B"
params_active: "37B"
tokens: "14.8T"
summary: "1-2 sentence overview of the composed training stack and what frontier delta it achieved."
techniques:
  - qk-norm
sources:
  - title: "Technical Report"
    url: "https://arxiv.org/abs/0000.00000"
    kind: report
---

## Stack Overview

Summarize architecture, optimizer, precision, data schedule, and parallelism choices.

## Key Differentiators vs Prior Era

Highlight the 3-5 deltas that actually moved the frontier.

## Known Unablated / Confounded Choices

List components shipped together without isolated public ablations.
