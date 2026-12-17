## Why

Quadratic, exponential, and logarithmic functions (`t0-quadratic-functions`, `t0-exp-log-functions`) are essential prerequisites for calculus, signal decay, pharmacokinetics, and algorithmic complexity in Tracks 1–5.

## What Changes

- Author lessons and exercise packs for:
  - `t0-quadratic-functions`: Quadratic equations, discriminant, vertex/parabola symmetry, and factoring/Bhaskara connection.
  - `t0-exp-log-functions`: Exponential growth/decay, Euler's number `e`, logarithm laws, and log-linear scales.
- Add interactive SVG visuals (`parabola-explorer`, `exp-log-curve`) in `InteractiveVisual.tsx` and `packages/content-schema/src/schema.ts`.
- Add "Audit the AI" items covering discriminant sign errors, invalid log-of-sum identities (`log(a + b) != log(a) + log(b)`), and domain restrictions (`log(x)` for `x <= 0`).
- Add bilingual glossary entries in `content/glossary.json`.

## Capabilities

### New Capabilities
- `track0-quadratic-functions`: Lessons, exercises, parabola visual, and AI audit for `t0-quadratic-functions`.
- `track0-exp-log-functions`: Lessons, exercises, exponential/log visual, and AI audit for `t0-exp-log-functions`.

### Modified Capabilities
<!-- None -->

## Impact

- `content/lessons/*.mdx` & `content/exercises/*.yaml`
- `content/glossary.json`
- `packages/content-schema/src/schema.ts`
- `apps/web/src/components/InteractiveVisual.tsx`
