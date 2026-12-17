## Context

Track 1 (`docs/knowledge-graph.json`) spans 16 university-level math nodes across Discrete Math & Logic (3), Calculus & ODEs (7), Linear Algebra (3), and Probability & Statistical Inference (3).

## Goals / Non-Goals

**Goals:**
- Author 16 structured 7-section pedagogy-loop lessons (`L39`–`L54`) and 16 deterministic exercise packs with "Audit the AI" items covering every Track 1 node.
- Add `tangent-explorer`, `matrix-transform`, and `distribution-curve` interactive SVG visuals to `packages/content-schema/src/schema.ts` and `apps/web/src/components/InteractiveVisual.tsx`.
- Add bilingual (`pt-BR` / `en`) glossary entries for Track 1 concepts in `content/glossary.json`.
- Pass `pnpm validate:content` and `pnpm test`.

**Non-Goals:**
- Building a custom symbolic CAS from scratch; `@fundamentos/math-engine` already supports `equivalent`, `factored`, `expanded`, and `lowest-terms` via `@cortex-js/compute-engine`.

## Decisions

- **One focused lesson + exercise pack per Track 1 node (`L39`–`L54`):** Ensures 100% node coverage across all 16 Track 1 nodes while keeping each lesson within 20–25 minutes and every exercise deterministically validated.
- **Three new interactive SVG visuals:** `tangent-explorer` (secant-to-tangent slope / integral area), `matrix-transform` (2×2 linear transformation of unit square & determinant), and `distribution-curve` (bell curve / mean & std deviation).

## Risks / Trade-offs

- [Symbolic expressions with derivatives/integrals or matrices in ComputeEngine] → Mitigation: author deterministic scalar/polynomial/symbolic answers verified directly by `pnpm validate:content`.
