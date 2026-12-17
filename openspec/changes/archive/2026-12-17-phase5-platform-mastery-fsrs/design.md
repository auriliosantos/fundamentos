## Context

The platform already has SQLite persistence (`attempts`, `node_states`, `lesson_completions`, `fsrs_cards`), `evaluateMastery` (`>= 80%` across `>= 8` unique items and `>= 2` distinct sessions), FSRS scheduling (`packages/core/src/fsrs.ts`), `/review`, `/settings` (JSON export/import), and bilingual `AppShell` chrome. However:
1. `computeTrack0Placement` (`packages/core/src/diagnostic.ts`) and `/diagnostic` only cover the first 2–5 Track 0 modules instead of all 10 Track 0 modules (`t0-arithmetic-fluency` through `t0-vectors-2d`).
2. `packages/core` lacks a deterministic parameterized exercise generator (`generateParameterizedItems`) to produce `>= 8` unique non-repeating items for module mastery and test-out.
3. `LessonPlayer.tsx` only displays the first exercise in `exercises.exercises` rather than stepping through all exercises in the pack and offering a parameterized test-out flow.

## Goals / Non-Goals

**Goals:**
- Add `generateParameterizedItems(nodeId, seed, count)` in `packages/core/src/generator.ts` with unit tests in `packages/core/test/core.test.ts`.
- Expand `TRACK0_ORDERED_MODULES` in `packages/core/src/diagnostic.ts` to all 10 Track 0 modules and update `apps/web/src/app/diagnostic/page.tsx` accordingly.
- Update `LessonPlayer.tsx` to allow cycling through all exercises in the pack and launching an 8-item parameterized **Test-Out** challenge that calls `/api/practice/submit` with `mode: "test-out"`.
- Verify FSRS queue, bilingual UI toggle, and JSON export/import remain intact and tested.

**Non-Goals:**
- Replacing SQLite with Postgres or adding multi-user authentication (self-hosted single-user local-first invariant).

## Decisions

- **Deterministic PRNG (`mulberry32`) for parameterized items:** Using a seeded PRNG in `packages/core/src/generator.ts` guarantees unique `paramSignature`s per seed while keeping unit tests 100% deterministic.
- **Test-out inside `LessonPlayer`:** Adding a "Desafio Test-Out (8 itens)" mode directly in `LessonPlayer.tsx` reuses `/api/practice/submit` (`mode: "test-out"`) and `@fundamentos/math-engine` without duplicating API routes.

## Risks / Trade-offs

- [Changing `TRACK0_ORDERED_MODULES` could affect existing diagnostic test] → Mitigation: update/verify `packages/core/test/core.test.ts` so both partial placement and full Track 0 placement are tested.
