# bilingual-ui-and-portability Specification

## Purpose
TBD - created by archiving change phase5-platform-mastery-fsrs. Update Purpose after archive.
## Requirements
### Requirement: Bilingual UI switcher and JSON progress portability
The system SHALL provide a `pt-BR` / `en` UI language toggle in `AppShell` and JSON export/import endpoints (`/api/progress/export`, `/api/progress/import`) in `/settings`.

#### Scenario: Exporting and importing progress preserves state
- **WHEN** a learner exports JSON progress and imports it back
- **THEN** `attempts`, `node_states`, `lesson_completions`, and `fsrs_cards` are restored

