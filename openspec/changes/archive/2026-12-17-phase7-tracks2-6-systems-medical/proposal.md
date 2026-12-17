## Why

Tracks 2–6 in `docs/knowledge-graph.json` are currently coarse placeholder nodes. To achieve Fundamentos' end goal—auditing AI-generated software, electronics, firmware, biomedical instrumentation, and medical-device regulatory artifacts (IEC 62304, ISO 14971, IEC 60601-1, IEC 62366-1, ISO 13485, IEC 81001-5-1, ANVISA RDC 657/2022 & RDC 751/2022)—these tracks must be decomposed into fine-grained modules and paired with rubric-guided reasoning essays.

## What Changes

- Decompose coarse nodes in `docs/knowledge-graph.json` and `docs/curriculum-map.md` into fine-grained 2–6 h modules for:
  - Track 2: Computer Science (Programming, Algorithms/Complexity, Architecture/Testing, Databases, OS/Networks, Theory of Computation)
  - Track 3: Physics & Chemistry (Mechanics, E&M, Waves/Semiconductors)
  - Track 4: Electronics & Embedded Systems (Circuits, Signals/DSP/Control, Analog/Digital, MCU/RTOS/Buses, PCB/Power/EMC)
  - Track 5: Biomedical Bridge (Physiology for Biosignals, Biomedical Instrumentation & Patient Safety)
  - Track 6: Medical Systems Validation (IEC 62304, ISO 14971, ISO 13485, ANVISA RDC 657/751, IEC 60601-1, IEC 62366-1, IEC 81001-5-1, Capstone Audit)
- Implement **Graduated Assessment (Reasoning Essays)** per `docs/scope.md`: unlocked after mastery/streak thresholds, evaluated strictly via structured self-assessment rubrics and commented answer keys (never LLM-graded for mastery).
- Cross-link Track 6 usability/requirements (`IEC 62366-1`) with Track 7 backlog nodes as specified in `docs/scope.md`.

## Capabilities

### New Capabilities
- `rubric-reasoning-essays`: Structured rubric self-assessment and case-study UI/schema (non-LLM mastery).
- `tracks2-3-cs-and-physics`: Fine-grained curriculum decomposition and content for CS and Physics/Chemistry.
- `tracks4-5-embedded-biomedical`: Fine-grained curriculum decomposition, circuit/signal audit labs, and biomedical instrumentation content.
- `track6-medical-validation`: Fine-grained regulatory/safety validation modules and capstone audit (no copyrighted standard text reproduced).

### Modified Capabilities
<!-- None -->

## Impact

- `docs/knowledge-graph.json` & `docs/curriculum-map.md`
- `packages/content-schema/src/schema.ts` (rubric/essay schema)
- `content/lessons/*.mdx`, `content/exercises/*.yaml`, `content/glossary.json`
- `apps/web/src/*` (rubric self-assessment UI & SQLite persistence)
