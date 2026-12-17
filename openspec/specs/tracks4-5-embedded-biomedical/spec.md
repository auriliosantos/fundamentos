# tracks4-5-embedded-biomedical Specification

## Purpose
TBD - created by archiving change phase7-tracks2-6-systems-medical. Update Purpose after archive.
## Requirements
### Requirement: Fine-grained Electronics, Embedded, and Biomedical modules
The system SHALL mark all 5 Track 4 (`t4-*`) and 2 Track 5 (`t5-*`) nodes as `granularity: "fine"` in `docs/knowledge-graph.json` and provide lessons (`L64`–`L70`) and exercise packs with circuit/signal/safety AI audits.

#### Scenario: Tracks 4 and 5 validate against schema and knowledge graph
- **WHEN** `pnpm validate:content` and `pnpm test` run
- **THEN** all Track 4 and 5 lessons, exercises, and DAG invariants pass

> [!NOTE]
> All Track 1–6 lessons in this capability are currently `status: draft` (unreviewed until maintainer checklist review) and have `< 8` unique items (`0` dynamic generators), so they are marked non-masterable in the UI.
