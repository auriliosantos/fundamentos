## Context

Completing Track 0 requires `t0-trigonometry`, `t0-complex-numbers`, and `t0-vectors-2d`, which unlock Track 1 calculus, analytic geometry, and ODEs/Laplace.

## Goals / Non-Goals

**Goals:**
- Author lessons L35–L38 (`t0-trigonometry`, `t0-complex-numbers`, `t0-vectors-2d`) and deterministic exercise packs with "Audit the AI" items.
- Add `unit-circle`, `complex-plane`, and `vector-2d` interactive SVG visuals to `apps/web/src/components/InteractiveVisual.tsx` and register them in `packages/content-schema/src/schema.ts`.
- Add bilingual (`pt-BR` / `en`) glossary entries for radians, unit circle, complex conjugate, Argand plane, and dot product in `content/glossary.json`.
- Pass `pnpm validate:content` and `pnpm test`.

**Non-Goals:**
- Platform mastery/FSRS persistence changes (covered in `phase5`) or Track 1 modules (covered in `phase6`).

## Decisions

- **4 lessons (L35–L38):**
  - `L35`: Right-triangle trigonometry & unit circle (`t0-trigonometry`)
  - `L36`: Radians, sine/cosine waves & Pythagorean identity (`t0-trigonometry`)
  - `L37`: Complex numbers, conjugate & Argand plane (`t0-complex-numbers`)
  - `L38`: 2D vectors, Euclidean norm, dot product & projection (`t0-vectors-2d`)
- **Interactive SVG visuals:** Dedicated SVG renderers for `unit-circle` (angle slider showing `cos θ`, `sin θ`), `complex-plane` (real/imaginary sliders showing `z` and conjugate `z̄`), and `vector-2d` (component sliders showing vector arrow and norm).

## Risks / Trade-offs

- [Complex unit `i` parsing in `@cortex-js/compute-engine`] → Mitigation: verify every complex-number reference case with `pnpm validate:content` before finalizing.
