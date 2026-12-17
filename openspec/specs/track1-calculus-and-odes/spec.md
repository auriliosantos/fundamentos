# track1-calculus-and-odes Specification

## Purpose
TBD - created by archiving change phase6-track1-math-engineering. Update Purpose after archive.
## Requirements
### Requirement: Calculus, Taylor series, and ODEs/Laplace lessons and visual
The system SHALL provide lessons, deterministic exercises, and "Audit the AI" items for all 7 Calculus & ODE nodes (`t1-calc1-limits-continuity` through `t1-odes-laplace`) and support `tangent-explorer` in `InteractiveVisual.tsx`.

#### Scenario: Calculus and ODEs content validates
- **WHEN** `pnpm validate:content` runs
- **THEN** all 7 calculus/ODE lessons and exercise packs pass schema and math-engine validation

> [!NOTE]
> All Track 1–6 lessons in this capability are currently `status: draft` (unreviewed until maintainer checklist review) and have `< 8` unique items (`0` dynamic generators), so they are marked non-masterable in the UI.
