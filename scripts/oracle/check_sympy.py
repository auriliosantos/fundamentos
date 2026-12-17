#!/usr/bin/env python3
"""
Dev-only SymPy oracle (NOT used in grading or CI).
Checks all Track 0 exercise referenceCases (l01-l38) and math-engine test cases
against SymPy and reports any disagreements.
"""
import json
import os
import re
import subprocess
import sympy as sp
from sympy.parsing.sympy_parser import (
    parse_expr,
    standard_transformations,
    implicit_multiplication_application,
    convert_xor,
)

TRANSFORMS = standard_transformations + (
    implicit_multiplication_application,
    convert_xor,
)

X_SYM = sp.Symbol("x", real=True)


def latex_to_sympy_str(s: str) -> str:
    s = s.strip()
    s = s.replace("\\times", "*").replace("\\cdot", "*")
    s = s.replace("\\pi", "pi").replace("\\infty", "oo").replace("∞", "oo")
    while "\\frac{" in s:
        m = re.search(r"\\frac\{([^{}]+)\}\{([^{}]+)\}", s)
        if not m:
            break
        s = s[: m.start()] + f"(({m.group(1)})/({m.group(2)}))" + s[m.end() :]
    s = re.sub(r"\\sqrt\{([^{}]+)\}", r"sqrt(\1)", s)
    s = re.sub(r"\|([^|]+)\|", r"Abs(\1)", s)
    s = re.sub(r"\\left|\\right", "", s)
    s = s.replace("{", "(").replace("}", ")")
    return s


def parse_math(s: str):
    if s.strip().endswith("%"):
        inner = s.strip()[:-1]
        if inner.endswith("\\"):
            inner = inner[:-1]
        val = parse_expr(
            latex_to_sympy_str(inner),
            local_dict={"x": X_SYM, "e": sp.E, "i": sp.I, "pi": sp.pi},
            transformations=TRANSFORMS,
        )
        return sp.nsimplify(val, rational=True) / sp.Integer(100)
    expr_str = latex_to_sympy_str(s)
    expr = parse_expr(
        expr_str,
        local_dict={"x": X_SYM, "e": sp.E, "i": sp.I, "pi": sp.pi},
        transformations=TRANSFORMS,
    )
    return sp.nsimplify(expr, rational=True)


def check_equivalence(user_latex: str, expected_latex: str, form: str):
    if form == "interval":
        norm = lambda x: x.replace("\\infty", "oo").replace("∞", "oo").replace(" ", "")
        mu = re.match(r"^([(\[])([^,]+),([^)\]]+)([)\]])$", norm(user_latex))
        me = re.match(r"^([(\[])([^,]+),([^)\]]+)([)\]])$", norm(expected_latex))
        if not mu or not me:
            return False, "invalid-interval"
        if mu.group(1) != me.group(1) or mu.group(4) != me.group(4):
            return False, "bracket-mismatch"
        try:
            def eq_bound(a, b):
                if a == b:
                    return True
                if "oo" in a or "oo" in b:
                    return a == b
                return sp.simplify(parse_math(a) - parse_math(b)) == 0

            b1 = eq_bound(mu.group(2), me.group(2))
            b2 = eq_bound(mu.group(3), me.group(3))
            return bool(b1 and b2), "ok" if (b1 and b2) else "bound-mismatch"
        except Exception as exc:
            return None, f"parse-err: {exc}"

    if form == "inequality":
        def parse_ineq(raw):
            clean = raw.replace("\\le", "<=").replace("\\ge", ">=").replace(" ", "")
            for op in ("<=", ">=", "<", ">"):
                idx = clean.find(op)
                if idx > 0:
                    return clean[:idx], op, clean[idx + len(op) :]
            return None

        iu = parse_ineq(user_latex)
        ie = parse_ineq(expected_latex)
        if not iu or not ie:
            return False, "not-inequality"
        try:
            du = sp.simplify(parse_math(iu[0]) - parse_math(iu[2]))
            de = sp.simplify(parse_math(ie[0]) - parse_math(ie[2]))
            fn = {
                "<": lambda v: v < -1e-9,
                "<=": lambda v: v <= 1e-9,
                ">": lambda v: v > 1e-9,
                ">=": lambda v: v >= -1e-9,
            }
            for pt in [-10, -3.5, -1, 0, 1, 3.5, 10]:
                vu = float(du.subs(X_SYM, pt).evalf())
                ve = float(de.subs(X_SYM, pt).evalf())
                if fn[iu[1]](vu) != fn[ie[1]](ve):
                    return False, "inequality-mismatch"
            return True, "ok"
        except Exception as exc:
            return None, f"parse-err: {exc}"

    try:
        eu = parse_math(user_latex)
        ee = parse_math(expected_latex)
        diff = sp.simplify(eu - ee)
        return diff == 0, "ok" if diff == 0 else f"diff={diff}"
    except Exception as exc:
        return None, f"parse-err: {exc}"


def extract_math_engine_cases(root: str):
    test_file = os.path.join(root, "packages/math-engine/test/math-engine.test.ts")
    with open(test_file, "r", encoding="utf-8") as f:
        lines = f.read().splitlines()
    pattern = re.compile(r'^\s*\["((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"\s*,\s*"([^"]+)"\s*,\s*(true|false)\s*\]')
    cases = []
    for line_no, line in enumerate(lines, 1):
        m = pattern.match(line)
        if m:
            u = m.group(1).replace("\\\\", "\\")
            e = m.group(2).replace("\\\\", "\\")
            cases.append((f"math-engine.test.ts:L{line_no}", u, e, m.group(3), m.group(4) == "true"))
    return cases


def main():
    root = os.path.abspath(os.path.join(os.path.dirname(__file__), "../.."))
    dump_cmd = [
        "pnpm", "--filter", "@fundamentos/content-schema", "exec", "node", "-e",
        "const fs=require('fs'),path=require('path'),yaml=require('yaml');"
        "const out=[];"
        "for(const f of fs.readdirSync('../../content/exercises').filter(x=>/^l(0[1-9]|[12][0-9]|3[0-8])-/.test(x)).sort()){"
        "  out.push({file:f,...yaml.parse(fs.readFileSync(path.join('../../content/exercises',f),'utf8'))});"
        "}"
        "console.log(JSON.stringify(out));"
    ]
    res = subprocess.run(dump_cmd, cwd=root, capture_output=True, text=True, check=True, shell=True)
    json_line = [ln for ln in res.stdout.splitlines() if ln.strip().startswith("[")][-1]
    packs = json.loads(json_line)

    total_t0 = 0
    disagreements = []
    for p in packs:
        for ex in p["exercises"]:
            for rc in ex["referenceCases"]:
                total_t0 += 1
                sym_eq, reason = check_equivalence(rc["userLatex"], rc["expectedLatex"], ex["form"])
                if sym_eq is None:
                    disagreements.append((p["file"], ex["id"], rc, f"SymPy error: {reason}"))
                elif rc["shouldPass"] and not sym_eq:
                    disagreements.append((p["file"], ex["id"], rc, f"Expected shouldPass=True, SymPy says NOT equivalent ({reason})"))

    me_cases = extract_math_engine_cases(root)
    for loc, u, e, form, should_pass in me_cases:
        sym_eq, reason = check_equivalence(u, e, form)
        if sym_eq is None:
            disagreements.append((loc, form, {"user": u, "expected": e}, f"SymPy error: {reason}"))
        elif should_pass and not sym_eq:
            disagreements.append((loc, form, {"user": u, "expected": e}, f"Expected true, SymPy says NOT equivalent ({reason})"))

    gen_cmd = [
        "pnpm", "--filter", "@fundamentos/content-schema", "exec", "node", "--import", "tsx", "-e",
        "import { DOMAIN_GENERATOR_NODES, generateParameterizedItems } from '../../packages/core/src/index.ts';"
        "const out=[];"
        "for (const n of DOMAIN_GENERATOR_NODES) out.push({ nodeId: n, items: generateParameterizedItems(n, 777, 50) });"
        "console.log(JSON.stringify(out));"
    ]
    gen_res = subprocess.run(gen_cmd, cwd=root, capture_output=True, text=True, check=True, shell=True)
    gen_json_line = [ln for ln in gen_res.stdout.splitlines() if ln.strip().startswith("[")][-1]
    gen_batches = json.loads(gen_json_line)

    total_gen = 0
    for batch in gen_batches:
        for item in batch["items"]:
            total_gen += 1
            ref = item.get("referenceLatex") or item["expectedLatex"]
            sym_eq, reason = check_equivalence(item["expectedLatex"], ref, item["form"])
            if sym_eq is None or not sym_eq:
                disagreements.append((batch["nodeId"], item["objectiveId"], item, f"Generated mismatch: {reason}"))

    # 4. Negative control: 12 deliberately wrong answers (must ALL be flagged by SymPy)
    negative_controls = [
        ("2 + 3 * 4", "20", "equivalent"),
        ("\\frac{3}{4}", "\\frac{3}{5}", "lowest-terms"),
        ("(x - 3)(x + 3)", "x^2 + 9", "factored"),
        ("x^2 + 5x + 6", "(x + 1)(x + 6)", "expanded"),
        ("4.5 \\times 10^{-3}", "0.045", "scientific-notation"),
        ("25\\%", "0.025", "percentage"),
        ("(3, \\infty)", "[3, \\infty)", "interval"),
        ("x > -4", "x < -4", "inequality"),
        ("2^3 \\cdot 2^2", "2^6", "equivalent"),
        ("\\sqrt{18}", "9\\sqrt{2}", "equivalent"),
        ("3x - 4", "3x + 4", "equivalent"),
        ("\\frac{2\\pi}{3}", "\\frac{3\\pi}{2}", "equivalent"),
    ]
    neg_flagged = 0
    neg_missed = []
    for u, e, form in negative_controls:
        sym_eq, _ = check_equivalence(u, e, form)
        if sym_eq is False:
            neg_flagged += 1
        else:
            neg_missed.append((u, e, form))

    print(f"SymPy Oracle checked {total_t0} Track 0 reference cases, {len(me_cases)} math-engine.test.ts cases, and {total_gen} generated items (50/node).")
    print(f"Negative control: {neg_flagged}/{len(negative_controls)} deliberately wrong answers flagged (missed: {len(neg_missed)}).")
    print("Note: Form constraints (lowest-terms, simplified, factored, expanded, scientific-notation, percentage) are checked by @fundamentos/math-engine only; SymPy checks mathematical equivalence.")
    print(f"Disagreements found: {len(disagreements)}")
    for d in disagreements:
        print(" -", d)


if __name__ == "__main__":
    main()
