## What Does This PR Add or Change?

- [ ] New technique (`techniques/<category>/<id>.md`)
- [ ] New empirical observation appended to `observations[]` (positive, neutral, mixed, or negative!)
- [ ] New composed recipe (`recipes/<id>.md`), playbook (`playbooks/<id>.md`), or open problem (`open-problems/<id>.md`)
- [ ] Engine / CLI / MCP / UI improvement

## Evidence & Quality Checklist

- [ ] Checked for duplicates with `npm run cli -- search "<keywords>"`
- [ ] All prose and pseudocode are clean-room original (CC0-1.0 compatible; no copy-pasted paper text or proprietary code)
- [ ] Every reported metric in `observations[]` includes a verified `source_url` and specific `locator` (table, section, figure, PR, or run log)
- [ ] Typed lite-graph `edges` (`requires`, `synergizes_with`, `conflicts_with`, `evolved_from`) reference valid technique IDs
- [ ] `npm run check && npm test` passes locally with `0` errors and `0` warnings
