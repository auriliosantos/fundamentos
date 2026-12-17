# track1-probability-inference Specification

## Purpose
TBD - created by archiving change phase6-track1-math-engineering. Update Purpose after archive.
## Requirements
### Requirement: Probability and statistical inference lessons, exercises, and distribution visual
The system SHALL provide lessons, deterministic exercises, and "Audit the AI" items for `t1-prob-foundations`, `t1-prob-distributions-clt`, and `t1-statistical-inference`, and support `distribution-curve` in `InteractiveVisual.tsx`, plus Track 1 glossary entries.

#### Scenario: Probability and inference content validates
- **WHEN** `pnpm validate:content` runs
- **THEN** all 3 probability/statistics lessons, exercise packs, and glossary entries pass validation

> [!NOTE]
> All Track 1–6 lessons in this capability are currently `status: draft` (unreviewed until maintainer checklist review) and have `< 8` unique items (`0` dynamic generators), so they are marked non-masterable in the UI.
