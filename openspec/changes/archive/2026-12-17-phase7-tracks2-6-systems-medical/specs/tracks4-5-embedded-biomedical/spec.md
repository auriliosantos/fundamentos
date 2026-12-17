## ADDED Requirements

### Requirement: Fine-grained Electronics, Embedded, and Biomedical modules
The system SHALL mark all 5 Track 4 (`t4-*`) and 2 Track 5 (`t5-*`) nodes as `granularity: "fine"` in `docs/knowledge-graph.json` and provide lessons (`L64`–`L70`) and exercise packs with circuit/signal/safety AI audits.

#### Scenario: Tracks 4 and 5 validate against schema and knowledge graph
- **WHEN** `pnpm validate:content` and `pnpm test` run
- **THEN** all Track 4 and 5 lessons, exercises, and DAG invariants pass
