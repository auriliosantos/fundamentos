## Why

Track 1 (`docs/curriculum-map.md`, `docs/knowledge-graph.json`) builds the university-level mathematics required for Computer Science, Electronics, and Clinical Validation: discrete math/logic, calculus I–III, linear algebra, ODEs/Laplace, and probability/statistical inference.

## What Changes

- Author fine-grained lessons, deterministic exercises, and "Audit the AI" items for all 16 Track 1 nodes:
  - Discrete Math & Logic: `t1-logic-proofs`, `t1-sets-relations-induction`, `t1-combinatorics-recurrences`
  - Calculus & Differential Equations: `t1-calc1-limits-continuity`, `t1-calc1-derivatives`, `t1-calc1-integrals`, `t1-calc2-multivariable`, `t1-calc2-vector-integrals`, `t1-series-taylor`, `t1-odes-laplace`
  - Linear Algebra: `t1-analytic-geo-vectors`, `t1-linear-algebra-systems`, `t1-linear-algebra-eigen`
  - Probability & Statistics: `t1-prob-foundations`, `t1-prob-distributions-clt`, `t1-statistical-inference`
- Extend `@fundamentos/math-engine` as needed for symbolic derivatives, integrals, matrices, and statistical expressions.
- Add domain-appropriate interactive visuals (limits/tangent explorer, matrix transform visualizer, probability distribution plotter).

## Capabilities

### New Capabilities
- `track1-discrete-math-logic`: Lessons, exercises, and AI audits for logic, sets, induction, and combinatorics.
- `track1-calculus-and-odes`: Lessons, exercises, visuals, and AI audits for single/multivariable calculus, Taylor series, and ODEs/Laplace.
- `track1-linear-algebra`: Lessons, exercises, matrix visuals, and AI audits for vectors, linear systems, and eigenvalues.
- `track1-probability-inference`: Lessons, exercises, distribution visuals, and AI audits for probability, CLT, and clinical statistical inference.

### Modified Capabilities
<!-- None -->

## Impact

- `content/lessons/*.mdx`, `content/exercises/*.yaml`, `content/glossary.json`
- `packages/math-engine/src/index.ts`
- `packages/content-schema/src/schema.ts`
- `apps/web/src/components/InteractiveVisual.tsx`
