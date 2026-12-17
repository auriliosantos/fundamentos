## 1. Schema, Knowledge Graph & Rubric UI

- [x] 1.1 Add `RubricEssaySchema` (optional `rubricEssay`) to `packages/content-schema/src/schema.ts`
- [x] 1.2 Render `rubricEssay` self-assessment rubric and commented answer key in `apps/web/src/components/LessonPlayer.tsx`
- [x] 1.3 Upgrade Tracks 2–6 nodes in `docs/knowledge-graph.json` to `"granularity": "fine"` with 120–240 min estimates
- [x] 1.4 Add Tracks 2–6 bilingual glossary entries (`pt-BR` / `en`) in `content/glossary.json`

## 2. Tracks 2–6 Lessons & Exercises (L55–L73)

- [x] 2.1 Author Track 2 CS lessons & exercises (`l55`–`l60`: `t2-programming-fundamentals` through `t2-theory-of-computation`)
- [x] 2.2 Author Track 3 Physics & Chemistry lessons & exercises (`l61`–`l63`: `t3-mechanics-essentials`, `t3-electricity-magnetism`, `t3-waves-semiconductors`)
- [x] 2.3 Author Track 4 Electronics & Embedded lessons & exercises (`l64`–`l68`: `t4-circuit-analysis` through `t4-pcb-power-emc`)
- [x] 2.4 Author Track 5 Biomedical Bridge lessons & exercises (`l69`–`l70`: `t5-biosignals-physiology`, `t5-biomedical-instrumentation-safety`, with `rubricEssay`)
- [x] 2.5 Author Track 6 Medical Validation & Capstone lessons & exercises (`l71`–`l73`: `t6-medical-standards-samd`, `t6-medical-hardware-security-usability`, `t6-capstone-audit`, with `rubricEssay`)

## 3. Verification

- [x] 3.1 Run `pnpm validate:content` and `pnpm test` and verify all checks pass
