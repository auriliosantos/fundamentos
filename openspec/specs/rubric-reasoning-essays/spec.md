# rubric-reasoning-essays Specification

## Purpose
TBD - created by archiving change phase7-tracks2-6-systems-medical. Update Purpose after archive.
## Requirements
### Requirement: Structured self-assessment rubric essays
The system SHALL support an optional `rubricEssay` block in `ExercisePackSchema` containing a prompt, structured rubric criteria, and a commented answer key, rendered in `LessonPlayer.tsx` without LLM grading.

#### Scenario: Rubric essay renders and self-assesses locally
- **WHEN** an exercise pack includes `rubricEssay`
- **THEN** `LessonPlayer` displays the prompt, criteria checkboxes, and reveals the commented answer key on learner request

