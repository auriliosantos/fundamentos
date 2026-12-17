import { ComputeEngine } from "@cortex-js/compute-engine";

export type MathForm =
  | "equivalent"
  | "lowest-terms"
  | "simplified"
  | "factored"
  | "expanded"
  | "scientific-notation"
  | "interval"
  | "inequality"
  | "percentage";

export interface MathCheckResult {
  ok: boolean;
  reason?:
    | "empty"
    | "not-equivalent"
    | "not-lowest-terms"
    | "not-simplified"
    | "not-factored"
    | "not-expanded"
    | "not-scientific-notation"
    | "mantissa-out-of-range"
    | "invalid-interval"
    | "bracket-mismatch"
    | "not-inequality"
    | "inequality-mismatch"
    | "missing-percent-sign";
}

let sharedEngine: ComputeEngine | null = null;

function getEngine(): ComputeEngine {
  if (!sharedEngine) {
    sharedEngine = new ComputeEngine();
  }
  return sharedEngine;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

type AstNode = string | number | boolean | AstNode[] | Record<string, unknown>;

function normAst(node: AstNode): AstNode {
  if (!Array.isArray(node)) return node;
  if (node[0] === "Delimiter" && node.length >= 2) {
    return normAst(node[1] as AstNode);
  }
  const op = node[0] === "InvisibleOperator" ? "Multiply" : node[0];
  return [op as AstNode, ...node.slice(1).map((c) => normAst(c))];
}

function normalizePercentForEquiv(latex: string): string {
  return latex
    .replace(/(\d+(?:\.\d+)?)\s*\\%/g, "($1/100)")
    .replace(/(\d+(?:\.\d+)?)\s*%/g, "($1/100)");
}

function isEquivalent(ce: ComputeEngine, userLatex: string, expectedLatex: string): boolean {
  const uEq = ce.parse(normalizePercentForEquiv(userLatex));
  const eEq = ce.parse(normalizePercentForEquiv(expectedLatex));

  if (uEq.isEqual(eEq)) return true;
  if (ce.box(["Subtract", uEq, eEq]).simplify().isEqual(0)) return true;

  const vars = Array.from(new Set([...uEq.unknowns, ...eEq.unknowns]));
  if (vars.length === 0) {
    const nu = Number(uEq.N().valueOf());
    const ne = Number(eEq.N().valueOf());
    return Number.isFinite(nu) && Number.isFinite(ne) && Math.abs(nu - ne) < 1e-9;
  }

  const pts = [-3.7, -1.3, 0.7, 2.3, 5.1];
  for (let k = 0; k < pts.length; k++) {
    const env: Record<string, number> = {};
    for (let vi = 0; vi < vars.length; vi++) {
      const vName = vars[vi];
      if (vName !== undefined) {
        env[vName] = pts[(k + vi) % pts.length] ?? 1.1;
      }
    }
    const nu = Number(uEq.subs(env).N().valueOf());
    const ne = Number(eEq.subs(env).N().valueOf());
    if (!Number.isFinite(nu) || !Number.isFinite(ne) || Math.abs(nu - ne) > 1e-7) {
      return false;
    }
  }
  return true;
}

function checkInterval(ce: ComputeEngine, userLatex: string, expectedLatex: string): MathCheckResult {
  const norm = (s: string) => s.replace(/\\infty|∞/g, "inf").replace(/\s+/g, "");
  const re = /^([(\[])([^,]+),([^)\]]+)([)\]])$/;
  const mu = norm(userLatex).match(re);
  const me = norm(expectedLatex).match(re);
  if (!mu || !me) return { ok: false, reason: "invalid-interval" };
  if (mu[1] !== me[1] || mu[4] !== me[4]) return { ok: false, reason: "bracket-mismatch" };

  const eqBound = (a: string, b: string): boolean => {
    if (a === b) return true;
    if (a.includes("inf") || b.includes("inf")) return a === b;
    return Boolean(ce.parse(a).isEqual(ce.parse(b)));
  };

  return eqBound(mu[2] ?? "", me[2] ?? "") && eqBound(mu[3] ?? "", me[3] ?? "")
    ? { ok: true }
    : { ok: false, reason: "not-equivalent" };
}

function checkInequality(ce: ComputeEngine, userLatex: string, expectedLatex: string): MathCheckResult {
  const parseIneq = (s: string) => {
    const clean = s.replace(/\\le/g, "<=").replace(/\\ge/g, ">=").replace(/\s+/g, "");
    for (const op of ["<=", ">=", "<", ">"] as const) {
      const idx = clean.indexOf(op);
      if (idx > 0) {
        return { lhs: clean.slice(0, idx), op, rhs: clean.slice(idx + op.length) };
      }
    }
    return null;
  };
  const iu = parseIneq(userLatex);
  const ie = parseIneq(expectedLatex);
  if (!iu || !ie) return { ok: false, reason: "not-inequality" };

  const eu = ce.parse(`(${iu.lhs}) - (${iu.rhs})`);
  const ee = ce.parse(`(${ie.lhs}) - (${ie.rhs})`);
  const testPts = [-10, -3.5, -3, -2.5, -1, 0, 1, 2.5, 3, 3.5, 10];
  const evalOp = (val: number, op: string) =>
    op === "<" ? val < -1e-9 : op === "<=" ? val <= 1e-9 : op === ">" ? val > 1e-9 : val >= -1e-9;

  for (const x of testPts) {
    const vu = Number(eu.subs({ x }).N().valueOf());
    const ve = Number(ee.subs({ x }).N().valueOf());
    if (evalOp(vu, iu.op) !== evalOp(ve, ie.op)) {
      return { ok: false, reason: "inequality-mismatch" };
    }
  }
  return { ok: true };
}

function isLowestTerms(node: AstNode): boolean {
  if (typeof node === "number" && Number.isInteger(node)) return true;
  if (Array.isArray(node) && node[0] === "Negate" && typeof node[1] === "number" && Number.isInteger(node[1])) {
    return true;
  }
  const checkFrac = (n: AstNode): boolean => {
    if (!Array.isArray(n) || (n[0] !== "Rational" && n[0] !== "Divide")) return false;
    const rawNum = n[1];
    const p =
      typeof rawNum === "number"
        ? rawNum
        : Array.isArray(rawNum) && rawNum[0] === "Negate" && typeof rawNum[1] === "number"
          ? -rawNum[1]
          : NaN;
    const q = typeof n[2] === "number" ? n[2] : NaN;
    if (!Number.isInteger(p) || !Number.isInteger(q) || q <= 1) return false;
    return gcd(p, q) === 1;
  };
  if (checkFrac(node)) return true;
  if (Array.isArray(node) && node[0] === "Negate" && node[1] !== undefined && checkFrac(node[1])) {
    return true;
  }
  return false;
}

function hasUnexpanded(node: AstNode): boolean {
  if (!Array.isArray(node)) return false;
  if (
    node[0] === "Multiply" &&
    node.slice(1).some((c) => Array.isArray(c) && (c[0] === "Add" || c[0] === "Subtract"))
  ) {
    return true;
  }
  if (
    node[0] === "Power" &&
    Array.isArray(node[1]) &&
    (node[1][0] === "Add" || node[1][0] === "Subtract")
  ) {
    return true;
  }
  return node.slice(1).some(hasUnexpanded);
}

/**
 * Deterministically validates a learner's LaTeX math answer against an expected LaTeX
 * expression, enforcing both mathematical equivalence and optional structural form constraints.
 */
export function checkMath(
  userLatex: string,
  expectedLatex: string,
  form: MathForm = "equivalent"
): MathCheckResult {
  const trimmed = userLatex.trim();
  if (!trimmed) return { ok: false, reason: "empty" };

  const ce = getEngine();

  if (form === "interval") return checkInterval(ce, trimmed, expectedLatex);
  if (form === "inequality") return checkInequality(ce, trimmed, expectedLatex);

  if (!isEquivalent(ce, trimmed, expectedLatex)) {
    return { ok: false, reason: "not-equivalent" };
  }

  if (form === "equivalent") return { ok: true };

  const rawAst = normAst(ce.parse(trimmed, { canonical: false }).json as AstNode);

  if (form === "lowest-terms") {
    return isLowestTerms(rawAst) ? { ok: true } : { ok: false, reason: "not-lowest-terms" };
  }

  if (form === "simplified") {
    const simpAst = normAst(ce.parse(trimmed).simplify().json as AstNode);
    return JSON.stringify(rawAst) === JSON.stringify(simpAst)
      ? { ok: true }
      : { ok: false, reason: "not-simplified" };
  }

  if (form === "factored") {
    const ok = Array.isArray(rawAst) && (rawAst[0] === "Multiply" || rawAst[0] === "Power");
    return ok ? { ok: true } : { ok: false, reason: "not-factored" };
  }

  if (form === "expanded") {
    return !hasUnexpanded(rawAst) ? { ok: true } : { ok: false, reason: "not-expanded" };
  }

  if (form === "scientific-notation") {
    const m = trimmed
      .replace(/\s+/g, "")
      .match(/^(-?\d+(?:\.\d+)?)(?:\\times|\*)10\^\{?(-?\d+)\}?$/);
    if (!m) return { ok: false, reason: "not-scientific-notation" };
    const mantissa = Math.abs(parseFloat(m[1] ?? "0"));
    return mantissa >= 1 && mantissa < 10
      ? { ok: true }
      : { ok: false, reason: "mantissa-out-of-range" };
  }

  if (form === "percentage") {
    return trimmed.endsWith("%") ? { ok: true } : { ok: false, reason: "missing-percent-sign" };
  }

  return { ok: false, reason: "not-equivalent" };
}
