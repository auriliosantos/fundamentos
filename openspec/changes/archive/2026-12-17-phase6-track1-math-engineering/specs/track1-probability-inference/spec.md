## ADDED Requirements

### Requirement: Probability and statistical inference lessons, exercises, and distribution visual
The system SHALL provide lessons, deterministic exercises, and "Audit the AI" items for `t1-prob-foundations`, `t1-prob-distributions-clt`, and `t1-statistical-inference`, and support `distribution-curve` in `InteractiveVisual.tsx`, plus Track 1 glossary entries.

#### Scenario: Probability and inference content validates
- **WHEN** `pnpm validate:content` runs
- **THEN** all 3 probability/statistics lessons, exercise packs, and glossary entries pass validation
