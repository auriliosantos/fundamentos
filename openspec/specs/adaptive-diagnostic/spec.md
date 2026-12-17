# adaptive-diagnostic Specification

## Purpose
TBD - created by archiving change phase5-platform-mastery-fsrs. Update Purpose after archive.
## Requirements
### Requirement: Full Track 0 adaptive diagnostic placement
The system SHALL evaluate all 10 Track 0 modules (`t0-arithmetic-fluency` through `t0-vectors-2d`) in `computeTrack0Placement` and present representative diagnostic items in `/diagnostic`.

#### Scenario: Placement stops at first non-mastered Track 0 module
- **WHEN** a learner passes `t0-arithmetic-fluency` and fails `t0-fractions-ratios`
- **THEN** `computeTrack0Placement` returns `masteredNodeIds: ["t0-arithmetic-fluency"]` and `recommendedStartNodeId: "t0-fractions-ratios"`

#### Scenario: Mastering all Track 0 modules recommends Track 1
- **WHEN** a learner passes all 10 Track 0 modules in diagnostic
- **THEN** `computeTrack0Placement` recommends `"t1-logic-proofs"`

