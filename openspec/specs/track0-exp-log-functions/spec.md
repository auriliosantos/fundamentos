# track0-exp-log-functions Specification

## Purpose
TBD - created by archiving change phase4-inc4-quadratics-exp-log. Update Purpose after archive.
## Requirements
### Requirement: Exponential and logarithmic functions lessons
The system SHALL provide structured MDX lessons for `t0-exp-log-functions` covering exponential growth/decay, Euler's number `e`, logarithm laws, and domain restrictions (`x > 0`).

#### Scenario: Exponential and logarithmic lessons validate against schema
- **WHEN** `pnpm validate:content` runs
- **THEN** all `t0-exp-log-functions` lessons pass `LessonFrontmatterSchema` validation

### Requirement: Interactive exponential/logarithmic curve visual
The system SHALL support `exp-log-curve` in `packages/content-schema` and render an interactive SVG visual in `InteractiveVisual.tsx` showing inverse symmetry between `b^x` and `log_b(x)`.

#### Scenario: Rendering exp-log-curve visual
- **WHEN** a lesson specifies `visual: exp-log-curve`
- **THEN** `InteractiveVisual` renders the exponential and logarithmic curves with adjustable base parameter

### Requirement: Deterministic exercises, AI audits, and bilingual glossary
The system SHALL provide exercise packs with "Audit the AI" items (invalid `log(a + b)` expansion, `log10` vs `ln` confusion, and `log(x <= 0)` domain violations) and bilingual glossary entries in `content/glossary.json`.

#### Scenario: Exercise packs and glossary pass validation
- **WHEN** `pnpm validate:content` runs
- **THEN** all `t0-exp-log-functions` exercises and glossary entries pass validation

