## ADDED Requirements

### Requirement: Discrete math and logic lessons and exercises
The system SHALL provide lessons, deterministic exercises, and "Audit the AI" items for `t1-logic-proofs`, `t1-sets-relations-induction`, and `t1-combinatorics-recurrences`.

#### Scenario: Discrete math content validates
- **WHEN** `pnpm validate:content` runs
- **THEN** all 3 discrete math lessons and exercise packs pass schema and math-engine validation
