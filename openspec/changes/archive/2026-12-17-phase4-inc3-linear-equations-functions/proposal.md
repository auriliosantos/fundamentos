## Why

After `t0-algebraic-expressions` (L19–L24), the next foundational step in Track 0 (`docs/curriculum-map.md`, `docs/knowledge-graph.json`) is solving linear equations/inequalities and modeling linear relationships on the Cartesian plane. These modules bridge symbolic manipulation to graphical reasoning and are prerequisites for quadratic, exponential, and calculus topics.

## What Changes

- Author lessons and exercise packs for three Track 0 modules:
  - `t0-linear-equations`: 1st-degree equations, linear inequalities (sign flip on negative multiplication/division), and interval notation (`inequality` and `interval` math-engine checks).
  - `t0-cartesian-functions`: Cartesian plane, ordered pairs, domain/range, and function concept.
  - `t0-linear-functions`: Affine functions (`f(x) = ax + b`), slope/rate of change, intercepts, and linear modeling.
- Add interactive visuals in `apps/web/src/components/InteractiveVisual.tsx` (e.g., `cartesian-line` / `inequality-ray`) and register them in `packages/content-schema/src/schema.ts`.
- Add bilingual glossary entries (`pt-BR` / `en`) in `content/glossary.json`.
- Include "Audit the AI" items targeting `auditFocus` from `docs/knowledge-graph.json` (e.g., forgetting to flip inequality signs, confusing slope with y-intercept).

## Capabilities

### New Capabilities
- `track0-linear-equations`: Deterministic lessons, exercises, interval/inequality checks, and AI audit for `t0-linear-equations`.
- `track0-cartesian-linear-functions`: Interactive Cartesian/slope visuals, lessons, exercises, and AI audits for `t0-cartesian-functions` and `t0-linear-functions`.

### Modified Capabilities
<!-- None -->

## Impact

- `content/lessons/*.mdx` & `content/exercises/*.yaml` (new lessons starting at `order: 25`)
- `content/glossary.json`
- `packages/content-schema/src/schema.ts` (new visual enum values)
- `apps/web/src/components/InteractiveVisual.tsx`
