## ADDED Requirements

### Requirement: Medical systems validation modules and capstone audit
The system SHALL mark all 3 Track 6 (`t6-*`) nodes as `granularity: "fine"` in `docs/knowledge-graph.json`, provide lessons (`L71`–`L73`) and exercise packs with `rubricEssay` self-assessment and AI audits (without reproducing copyrighted standard text), and add Tracks 2–6 glossary entries.

#### Scenario: Track 6 and glossary pass validation
- **WHEN** `pnpm validate:content` and `pnpm test` run
- **THEN** all Track 6 lessons, exercise packs, `rubricEssay` items, and glossary entries pass validation
