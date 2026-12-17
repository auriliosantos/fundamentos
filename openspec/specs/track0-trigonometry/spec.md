# track0-trigonometry Specification

## Purpose
TBD - created by archiving change phase4-inc5-trig-complex-vectors. Update Purpose after archive.
## Requirements
### Requirement: Trigonometry lessons and unit-circle visual
The system SHALL provide structured MDX lessons for `t0-trigonometry` and support `unit-circle` in `packages/content-schema` and `InteractiveVisual.tsx`.

#### Scenario: Trigonometry lessons and unit-circle visual validate
- **WHEN** `pnpm validate:content` runs
- **THEN** all `t0-trigonometry` lessons pass schema validation and `InteractiveVisual` renders the `unit-circle` SVG

### Requirement: Deterministic trigonometry exercises and AI audit
The system SHALL provide exercise packs for `t0-trigonometry` with "Audit the AI" items targeting silent degree/radian mixing.

#### Scenario: Trigonometry exercise packs pass math-engine validation
- **WHEN** `pnpm validate:content` runs
- **THEN** all `t0-trigonometry` reference cases and audit items pass

