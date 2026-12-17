## ADDED Requirements

### Requirement: Linear algebra lessons, exercises, and matrix visual
The system SHALL provide lessons, deterministic exercises, and "Audit the AI" items for `t1-analytic-geo-vectors`, `t1-linear-algebra-systems`, and `t1-linear-algebra-eigen`, and support `matrix-transform` in `InteractiveVisual.tsx`.

#### Scenario: Linear algebra content validates
- **WHEN** `pnpm validate:content` runs
- **THEN** all 3 linear algebra lessons and exercise packs pass schema and math-engine validation
