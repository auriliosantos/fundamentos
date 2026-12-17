## 1. Core Generator & Full Track 0 Diagnostic

- [x] 1.1 Add `packages/core/src/generator.ts` (`generateParameterizedItems`) and export it from `packages/core/src/index.ts`
- [x] 1.2 Expand `TRACK0_ORDERED_MODULES` in `packages/core/src/diagnostic.ts` to cover all 10 Track 0 modules
- [x] 1.3 Add unit tests for `generateParameterizedItems` and full Track 0 diagnostic placement in `packages/core/test/core.test.ts`

## 2. Web UI Integration

- [x] 2.1 Expand `DIAG_ITEMS` in `apps/web/src/app/diagnostic/page.tsx` across Track 0 modules
- [x] 2.2 Update `apps/web/src/components/LessonPlayer.tsx` to support stepping through all exercises in the pack and running an 8-item parameterized Test-Out challenge

## 3. Verification

- [x] 3.1 Run `pnpm test` and `pnpm validate:content` and verify all checks pass
