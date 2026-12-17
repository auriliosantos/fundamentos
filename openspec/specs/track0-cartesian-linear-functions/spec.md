# track0-cartesian-linear-functions Specification

## Purpose
TBD - created by archiving change phase4-inc3-linear-equations-functions. Update Purpose after archive.
## Requirements
### Requirement: Cartesian plane and affine function lessons
The system SHALL provide structured MDX lessons for `t0-cartesian-functions` and `t0-linear-functions` following the 7-section pedagogy loop with cited curriculum sources.

#### Scenario: Lessons validate against schema and knowledge graph
- **WHEN** `pnpm validate:content` runs
- **THEN** all `t0-cartesian-functions` and `t0-linear-functions` lessons pass `LessonFrontmatterSchema` validation and reference valid node IDs

### Requirement: Interactive Cartesian line visual
The system SHALL support a `cartesian-line` visual in `packages/content-schema` and render an interactive SVG coordinate plane in `InteractiveVisual.tsx` plotting `f(x) = ax + b` with adjustable slope `a` and y-intercept `b`.

#### Scenario: Rendering cartesian-line visual
- **WHEN** a lesson specifies `visual: cartesian-line`
- **THEN** `InteractiveVisual` renders a Cartesian grid with axes, adjustable `a` and `b` sliders, and the plotted line `f(x) = ax + b`

### Requirement: Deterministic exercises, AI audits, and bilingual glossary
The system SHALL provide exercise packs with "Audit the AI" items (covering domain restrictions and slope/intercept interpretation) and bilingual (`pt-BR` / `en`) glossary entries in `content/glossary.json`.

#### Scenario: Exercise packs and glossary pass validation
- **WHEN** `pnpm validate:content` runs
- **THEN** all exercises, `auditAi` items, and new `content/glossary.json` entries pass schema and math-engine checks

