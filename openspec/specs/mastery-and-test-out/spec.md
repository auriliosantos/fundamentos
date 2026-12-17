# mastery-and-test-out Specification

## Purpose
TBD - created by archiving change phase5-platform-mastery-fsrs. Update Purpose after archive.
## Requirements
### Requirement: Parameterized item generation and mastery gating
The system SHALL provide a deterministic parameterized exercise generator in `@fundamentos/core` producing unique `paramSignature` items, and enforce `>= 80%` accuracy across `>= 8` unique items and `>= 2` distinct sessions for module mastery (`>= 1` session for `test-out`).

#### Scenario: Parameterized generator produces unique items
- **WHEN** `generateParameterizedItems(nodeId, seed, 8)` is called
- **THEN** 8 items with distinct `paramSignature` values and valid `expectedLatex` answers are returned

#### Scenario: Multi-exercise and test-out mode in LessonPlayer
- **WHEN** a learner completes exercises or takes the 8-item Test-Out challenge in `LessonPlayer`
- **THEN** each submission is checked deterministically via `@fundamentos/math-engine` and persisted via `/api/practice/submit`

