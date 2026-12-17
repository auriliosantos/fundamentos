## Context

Following `phase4-inc3-linear-equations-functions` (L25–L30), the next Track 0 modules in `docs/knowledge-graph.json` are `t0-quadratic-functions` and `t0-exp-log-functions`.

## Goals / Non-Goals

**Goals:**
- Author lessons L31–L34 (`t0-quadratic-functions` and `t0-exp-log-functions`) and deterministic exercise packs with "Audit the AI" items.
- Add `parabola-explorer` and `exp-log-curve` interactive SVG visuals to `apps/web/src/components/InteractiveVisual.tsx` and register them in `packages/content-schema/src/schema.ts`.
- Add bilingual (`pt-BR` / `en`) glossary entries for discriminant, vertex, exponential decay, and logarithm laws in `content/glossary.json`.
- Pass `pnpm validate:content` and `pnpm test`.

**Non-Goals:**
- Trigonometry, complex numbers, or 2D vectors (covered in `phase4-inc5`).

## Decisions

- **4 lessons (L31–L34):** Two lessons for quadratics (equations/discriminant + vertex/parabola modeling) and two lessons for exponentials/logarithms (exponential growth/decay + logarithm laws and domain).
- **Interactive SVG visuals:** `parabola-explorer` plots `y = a(x - h)^2 + k` with sliders for `a` and `h` (or `c`); `exp-log-curve` plots `y = b^x` alongside `y = log_b(x)` and the `y = x` symmetry line.

## Risks / Trade-offs

- [Logarithm notation differences (`\ln` vs `\log_e` vs `\log`) in ComputeEngine] → Mitigation: test all reference cases with `pnpm validate:content` and use standard LaTeX (`\ln`, `\log_{10}`) verified by `checkMath`.
