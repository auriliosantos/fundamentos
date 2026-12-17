## ADDED Requirements

### Requirement: Calculus, Taylor series, and ODEs/Laplace lessons and visual
The system SHALL provide lessons, deterministic exercises, and "Audit the AI" items for all 7 Calculus & ODE nodes (`t1-calc1-limits-continuity` through `t1-odes-laplace`) and support `tangent-explorer` in `InteractiveVisual.tsx`.

#### Scenario: Calculus and ODEs content validates
- **WHEN** `pnpm validate:content` runs
- **THEN** all 7 calculus/ODE lessons and exercise packs pass schema and math-engine validation
