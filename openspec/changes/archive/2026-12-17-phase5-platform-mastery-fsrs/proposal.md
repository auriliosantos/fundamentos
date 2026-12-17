## Why

While Track 0 content is being expanded, the platform still needs the full Phase 3/MVP behavioral features specified in `docs/scope.md` and `docs/tech-stack.md`: strict mastery gating (`>= 80%` across `>= 8` randomized items over `>= 2` distinct sessions), test-out, adaptive diagnostic placement, FSRS daily review, bilingual UI switching, and JSON progress backup.

## What Changes

- Implement randomized parameterized exercise generation (seeded/non-repeating parameter sets) in `@fundamentos/core` and `apps/web`.
- Enforce the `docs/scope.md` mastery rule (`>= 80%` accuracy on `>= 8` unseen parameterized items across `>= 2` distinct sessions) for node unlock, test-out, and diagnostic placement.
- Add a dedicated **FSRS Daily Review** queue UI and API backed by SQLite (`apps/web/src/db/schema.ts`).
- Add **Adaptive Diagnostic Placement** for Track 0 so learners can place directly into their frontier node.
- Add a **Bilingual UI Switcher (`pt-BR` / `en`)** for interface chrome and **JSON Export / Import** for full local progress portability.

## Capabilities

### New Capabilities
- `mastery-and-test-out`: Parameterized item generation and multi-session mastery/test-out enforcement.
- `adaptive-diagnostic`: Track 0 adaptive placement flow from arithmetic to vectors/complex numbers.
- `fsrs-review-queue`: Daily spaced-repetition review queue for concepts, formulas, and AI audit traps.
- `bilingual-ui-and-portability`: `pt-BR`/`en` UI language toggle and JSON progress export/import.

### Modified Capabilities
<!-- None -->

## Impact

- `packages/core/src/*` (mastery rules, FSRS scheduling, diagnostic state machine)
- `packages/content-schema/src/schema.ts` (parameterized exercise templates if needed)
- `apps/web/src/app/*` & `apps/web/src/db/*` (new routes, UI pages, SQLite tables)
