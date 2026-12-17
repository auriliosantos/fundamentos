## Context

Tracks 2–6 in `docs/knowledge-graph.json` currently have 19 coarse placeholder nodes (`t2-*` through `t6-*`). Completing the platform's end-to-end curriculum requires decomposing these nodes to fine granularity (`120–240` min), authoring lessons and deterministic exercises + AI audits for all 19 nodes (`L55`–`L73`), and adding **Graduated Assessment (Reasoning Essays)** evaluated strictly via structured self-assessment rubrics and commented answer keys (never LLM-graded).

## Goals / Non-Goals

**Goals:**
- Upgrade all 19 Tracks 2–6 nodes in `docs/knowledge-graph.json` to `"granularity": "fine"` with realistic `estimatedMinutes` (120–240 min), preserving DAG validity (`validateKnowledgeGraph`).
- Add optional `rubricEssay` (`RubricEssaySchema`) to `ExercisePackSchema` in `packages/content-schema/src/schema.ts` and render a self-assessment rubric UI in `LessonPlayer.tsx`.
- Author 19 lessons (`L55`–`L73`) and 19 exercise packs covering CS (Track 2), Physics & Chemistry (Track 3), Electronics & Embedded (Track 4), Biomedical Bridge (Track 5), and Medical Systems Validation (Track 6, including rubric-guided reasoning essays and no copyrighted standard text).
- Add bilingual (`pt-BR` / `en`) glossary entries for Tracks 2–6 in `content/glossary.json`.

**Non-Goals:**
- Implementing Track 7 backlog modules (Track 7 remains `"status": "backlog"`).
- Reproducing copyrighted ISO/IEC standard text (lessons reference official clause themes and public ANVISA RDCs conceptually).

## Decisions

- **Optional `rubricEssay` on `ExercisePackSchema`:** Making `rubricEssay` optional keeps all 54 existing Track 0–1 exercise packs valid while enabling structured self-assessment rubrics (criteria checklist + learner response + commented answer key) on Track 5–6 and capstone packs.
- **Fine-grained upgrade in place:** Keeping the 19 node IDs (`t2-*`..`t6-*`) and upgrading `granularity: "fine"` preserves all existing DAG prerequisite edges including Track 7 backlog links.

## Risks / Trade-offs

- [Non-math conceptual questions in Tracks 2–6] → Mitigation: pair each Track 2–6 exercise pack with quantitative engineering/physics/clinical calculations verified by `@fundamentos/math-engine` plus targeted "Audit the AI" and `rubricEssay` items.
