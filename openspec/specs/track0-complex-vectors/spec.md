# track0-complex-vectors Specification

## Purpose
TBD - created by archiving change phase4-inc5-trig-complex-vectors. Update Purpose after archive.
## Requirements
### Requirement: Complex numbers and 2D vectors lessons and visuals
The system SHALL provide structured MDX lessons for `t0-complex-numbers` and `t0-vectors-2d`, and support `complex-plane` and `vector-2d` in `packages/content-schema` and `InteractiveVisual.tsx`.

#### Scenario: Complex and vector lessons validate
- **WHEN** `pnpm validate:content` runs
- **THEN** all `t0-complex-numbers` and `t0-vectors-2d` lessons pass schema validation

### Requirement: Deterministic exercises, AI audits, and bilingual glossary
The system SHALL provide exercise packs with "Audit the AI" items (wrong conjugate sign, `arg(z)` quadrant error, norm vs component sum) and bilingual glossary entries in `content/glossary.json`.

#### Scenario: Complex and vector exercises and glossary pass validation
- **WHEN** `pnpm validate:content` runs
- **THEN** all exercises, audit items, and glossary entries pass validation

