# track0-linear-equations Specification

## Purpose
TBD - created by archiving change phase4-inc3-linear-equations-functions. Update Purpose after archive.
## Requirements
### Requirement: Linear equations and inequalities lessons
The system SHALL provide structured MDX lessons for `t0-linear-equations` following the 7-section pedagogy loop with cited curriculum sources and `order` starting at 25.

#### Scenario: Linear equations and inequalities lessons validate against schema
- **WHEN** `pnpm validate:content` runs
- **THEN** all `t0-linear-equations` lessons pass `LessonFrontmatterSchema` validation and reference `t0-linear-equations` in `docs/knowledge-graph.json`

### Requirement: Deterministic inequality and interval exercises
The system SHALL provide YAML exercise packs for `t0-linear-equations` using `equivalent`, `inequality`, and `interval` check forms, plus an "Audit the AI" item targeting inequality sign-flip errors when multiplying or dividing by a negative number.

#### Scenario: Reference cases pass math-engine validation
- **WHEN** `pnpm validate:content` executes all `referenceCases` for `t0-linear-equations`
- **THEN** every `shouldPass: true` case succeeds and every `shouldPass: false` case fails deterministically

### Requirement: Interactive inequality ray visual
The system SHALL support an `inequality-ray` visual in `packages/content-schema` and render an interactive SVG number-line ray in `InteractiveVisual.tsx` demonstrating open/closed endpoints and sign reversal.

#### Scenario: Rendering inequality-ray visual
- **WHEN** a lesson specifies `visual: inequality-ray`
- **THEN** `InteractiveVisual` renders interactive parameter controls and an SVG ray with open or closed endpoint markers

