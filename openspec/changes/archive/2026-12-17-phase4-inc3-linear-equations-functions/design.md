## Context

Track 0 currently covers L01–L24 (`t0-arithmetic-basics`, `t0-fractions-ratios`, `t0-powers-roots`, `t0-algebraic-expressions`). The next three prerequisite-linked nodes in `docs/knowledge-graph.json` are:
1. `t0-linear-equations` (prerequisites: `t0-algebraic-expressions`)
2. `t0-cartesian-functions` (prerequisites: `t0-linear-equations`)
3. `t0-linear-functions` (prerequisites: `t0-cartesian-functions`)

`packages/math-engine` already supports `inequality` and `interval` check forms, and `packages/content-schema` already includes `"inequality"` and `"interval"` in `MathFormSchema`. However, `LessonFrontmatterSchema.visual` and `apps/web/src/components/InteractiveVisual.tsx` do not yet include interactive visuals for inequalities on a number line (`inequality-ray`) or affine functions on a Cartesian plane (`cartesian-line`).

## Goals / Non-Goals

**Goals:**
- Author 6–7-section pedagogy-loop lessons (`order: 25` onwards) and deterministic exercise packs with "Audit the AI" items for `t0-linear-equations`, `t0-cartesian-functions`, and `t0-linear-functions`.
- Add `inequality-ray` and `cartesian-line` interactive SVG visuals to `apps/web/src/components/InteractiveVisual.tsx` and register them in `packages/content-schema/src/schema.ts`.
- Add bilingual (`pt-BR` / `en`) glossary entries for linear equations, inequalities, Cartesian coordinates, domain/range, slope, and intercepts in `content/glossary.json`.
- Keep all content passing `pnpm validate:content` and `pnpm test`.

**Non-Goals:**
- Implementing quadratic, exponential, or trigonometric modules (covered in `phase4-inc4` and `phase4-inc5`).
- Changing FSRS or mastery persistence rules (covered in `phase5`).

## Decisions

- **Lesson granularity (6 lessons, L25–L30):** Two lessons per module keeps each lesson within the 15–25 minute target while covering equations + inequalities (`L25`, `L26`), Cartesian plane + function/domain (`L27`, `L28`), and affine slope/intercept + linear modeling (`L29`, `L30`).
- **Two new visual types (`inequality-ray`, `cartesian-line`):** Extending `LessonFrontmatterSchema.visual` with these two enum values and rendering dedicated SVG controls in `InteractiveVisual.tsx` gives learners direct manipulation of inequality sign-flipping (negative multiplier) and affine parameters `a` (slope) and `b` (y-intercept).
- **Deterministic math-engine forms:** Use `equivalent` for equation solutions (single value or simplified expression), `inequality` for inequality solutions in `x`, and `interval` for interval-notation exercises, matching `packages/math-engine/src/index.ts`.

## Risks / Trade-offs

- [Interval/inequality parsing edge cases in `@cortex-js/compute-engine`] → Mitigation: validate every exercise reference case via `pnpm validate:content` during authoring.
- [UI layout overflow on narrow viewports for SVG visuals] → Mitigation: use responsive `viewBox` attributes matching existing `InteractiveVisual.tsx` patterns.
