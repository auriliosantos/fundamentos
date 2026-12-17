# fsrs-review-queue Specification

## Purpose
TBD - created by archiving change phase5-platform-mastery-fsrs. Update Purpose after archive.
## Requirements
### Requirement: FSRS daily spaced-repetition review queue
The system SHALL schedule mastered node review cards using FSRS (`Again=1`, `Hard=2`, `Good=3`, `Easy=4`) and expose due cards via `/api/fsrs` and `/review`.

#### Scenario: Rating a card Good advances dueAt
- **WHEN** a due FSRS card is rated `Good (3)`
- **THEN** its interval increases by at least 1 day and `dueAt` moves into the future

