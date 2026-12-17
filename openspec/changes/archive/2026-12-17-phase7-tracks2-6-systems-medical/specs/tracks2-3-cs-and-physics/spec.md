## ADDED Requirements

### Requirement: Fine-grained CS and Physics/Chemistry modules
The system SHALL mark all 6 Track 2 (`t2-*`) and 3 Track 3 (`t3-*`) nodes as `granularity: "fine"` in `docs/knowledge-graph.json` and provide lessons (`L55`–`L63`) and exercise packs with AI audits.

#### Scenario: Tracks 2 and 3 validate against schema and knowledge graph
- **WHEN** `pnpm validate:content` and `pnpm test` run
- **THEN** all Track 2 and 3 lessons, exercises, and DAG invariants pass
