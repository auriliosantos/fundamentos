# track1-linear-algebra Specification

## Purpose
TBD - created by archiving change phase6-track1-math-engineering. Update Purpose after archive.
## Requirements
### Requirement: Linear algebra lessons, exercises, and matrix visual
The system SHALL provide lessons, deterministic exercises, and "Audit the AI" items for `t1-analytic-geo-vectors`, `t1-linear-algebra-systems`, and `t1-linear-algebra-eigen`, and support `matrix-transform` in `InteractiveVisual.tsx`.

#### Scenario: Linear algebra content validates
- **WHEN** `pnpm validate:content` runs
- **THEN** all 3 linear algebra lessons and exercise packs pass schema and math-engine validation

> [!NOTE]
> All Track 1–6 lessons in this capability are currently `status: draft` (unreviewed until maintainer checklist review) and have `< 8` unique items (`0` dynamic generators), so they are marked non-masterable in the UI.
