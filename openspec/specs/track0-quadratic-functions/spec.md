# track0-quadratic-functions Specification

## Purpose
TBD - created by archiving change phase4-inc4-quadratics-exp-log. Update Purpose after archive.
## Requirements
### Requirement: Quadratic functions and equations lessons
The system SHALL provide structured MDX lessons for `t0-quadratic-functions` covering quadratic equations, discriminant, vertex symmetry, and factoring/Bhaskara connections.

#### Scenario: Quadratic lessons validate against schema
- **WHEN** `pnpm validate:content` runs
- **THEN** all `t0-quadratic-functions` lessons pass `LessonFrontmatterSchema` validation

### Requirement: Interactive parabola visual
The system SHALL support `parabola-explorer` in `packages/content-schema` and render an interactive SVG parabola in `InteractiveVisual.tsx`.

#### Scenario: Rendering parabola-explorer visual
- **WHEN** a lesson specifies `visual: parabola-explorer`
- **THEN** `InteractiveVisual` renders adjustable parameters and a plotted parabola with its vertex

### Requirement: Deterministic quadratic exercises and AI audit
The system SHALL provide exercise packs for `t0-quadratic-functions` with "Audit the AI" items targeting discriminant sign errors and physically invalid roots.

#### Scenario: Quadratic exercise packs pass math-engine validation
- **WHEN** `pnpm validate:content` runs
- **THEN** all `t0-quadratic-functions` reference cases and audit items pass

