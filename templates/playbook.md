---
id: playbook-kebab-id
name: Diagnostic or Hill-Climbing Playbook Name
target_scale_regimes:
  - small-mid
  - large
symptoms:
  - loss-spike
summary: "When to invoke this playbook and what decision sequence an agent should follow."
techniques:
  - qk-norm
---

## Triage Checklist (Cheapest to Most Invasive)

1. Step 1 (`config-only`)
2. Step 2 (`local-module`)
3. Step 3 (`optimizer-loop` / `distributed-kernel`)

## Diagnostic Signals to Log

- List exact tensors/scalars to record before mutating the stack.
