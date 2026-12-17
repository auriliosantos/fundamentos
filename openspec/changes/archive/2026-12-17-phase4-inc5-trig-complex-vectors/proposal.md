## Why

Completing Track 0 requires `t0-trigonometry`, `t0-complex-numbers`, and `t0-vectors-2d`, which directly unlock Track 1 (`t1-calc1-limits-continuity`, `t1-analytic-geo-vectors`, `t1-odes-laplace`) and Track 4/5 signal-processing foundations.

## What Changes

- Author lessons and exercise packs for:
  - `t0-trigonometry`: Right-triangle ratios, unit circle, radians vs. degrees, sine/cosine waves, and Pythagorean identity.
  - `t0-complex-numbers`: Imaginary unit `i`, rectangular/polar form, conjugates, and Argand plane.
  - `t0-vectors-2d`: 2D vectors, magnitude/norm, dot product, and geometric projection.
- Add interactive visuals (`unit-circle`, `complex-plane`, `vector-2d`) in `InteractiveVisual.tsx` and `packages/content-schema/src/schema.ts`.
- Add "Audit the AI" items covering degree/radian confusion, quadrant errors in `arg(z)`, wrong complex conjugate signs, and vector norm vs. component sum.
- Add bilingual glossary entries in `content/glossary.json`.

## Capabilities

### New Capabilities
- `track0-trigonometry`: Unit-circle visual, lessons, exercises, and AI audit for `t0-trigonometry`.
- `track0-complex-vectors`: Argand-plane and 2D-vector visuals, lessons, exercises, and AI audits for `t0-complex-numbers` and `t0-vectors-2d`.

### Modified Capabilities
<!-- None -->

## Impact

- `content/lessons/*.mdx` & `content/exercises/*.yaml`
- `content/glossary.json`
- `packages/content-schema/src/schema.ts`
- `apps/web/src/components/InteractiveVisual.tsx`
