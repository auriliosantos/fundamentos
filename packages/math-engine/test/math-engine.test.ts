import { describe, expect, it } from "vitest";
import { checkMath, type MathForm } from "../src/index.js";

const CASES: Array<[string, string, MathForm, boolean]> = [
  // Equivalence (15)
  ["14", "2 + 3 * 4", "equivalent", true],
  ["20", "2 + 3 * 4", "equivalent", false],
  ["0.5", "\\frac{1}{2}", "equivalent", true],
  ["\\frac{2}{4}", "\\frac{1}{2}", "equivalent", true],
  ["-\\frac{3}{4}", "\\frac{-3}{4}", "equivalent", true],
  ["2x + 6", "2(x + 3)", "equivalent", true],
  ["6 + 2x", "2(x + 3)", "equivalent", true],
  ["x^2 - 9", "(x - 3)(x + 3)", "equivalent", true],
  ["x^2 + 9", "(x - 3)(x + 3)", "equivalent", false],
  ["a + b", "b + a", "equivalent", true],
  ["2^3 \\cdot 2^2", "2^5", "equivalent", true],
  ["\\sqrt{18}", "3\\sqrt{2}", "equivalent", true],
  ["0.25", "25\\%", "equivalent", true],
  ["\\frac{1}{4}", "25\\%", "equivalent", true],
  ["x^0", "1", "equivalent", true],

  // Lowest terms (10)
  ["\\frac{3}{4}", "\\frac{3}{4}", "lowest-terms", true],
  ["\\frac{6}{8}", "\\frac{3}{4}", "lowest-terms", false],
  ["0.75", "\\frac{3}{4}", "lowest-terms", false],
  ["-\\frac{2}{3}", "-\\frac{2}{3}", "lowest-terms", true],
  ["\\frac{4}{-6}", "-\\frac{2}{3}", "lowest-terms", false],
  ["5", "\\frac{10}{2}", "lowest-terms", true],
  ["\\frac{10}{2}", "5", "lowest-terms", false],
  ["\\frac{7}{13}", "\\frac{14}{26}", "lowest-terms", true],
  ["\\frac{1}{3} + \\frac{1}{6}", "\\frac{1}{2}", "lowest-terms", false],
  ["\\frac{1}{2}", "\\frac{1}{3} + \\frac{1}{6}", "lowest-terms", true],

  // Simplified (8)
  ["5x", "2x + 3x", "simplified", true],
  ["2x + 3x", "5x", "simplified", false],
  ["x^5", "x^2 \\cdot x^3", "simplified", true],
  ["x^2 \\cdot x^3", "x^5", "simplified", false],
  ["6", "2 + 4", "simplified", true],
  ["2 + 4", "6", "simplified", false],
  ["2x + 6", "2(x + 3)", "simplified", true],
  ["x^2 + 2x + 1", "(x + 1)^2", "simplified", true],

  // Factored (7)
  ["(x - 3)(x + 3)", "x^2 - 9", "factored", true],
  ["x^2 - 9", "(x - 3)(x + 3)", "factored", false],
  ["(x + 2)^2", "x^2 + 4x + 4", "factored", true],
  ["x^2 + 4x + 4", "(x + 2)^2", "factored", false],
  ["2(x + 3)", "2x + 6", "factored", true],
  ["2x + 6", "2(x + 3)", "factored", false],
  ["x(x + 5)", "x^2 + 5x", "factored", true],

  // Expanded (6)
  ["x^2 + 4x + 4", "(x + 2)^2", "expanded", true],
  ["(x + 2)^2", "x^2 + 4x + 4", "expanded", false],
  ["2x + 6", "2(x + 3)", "expanded", true],
  ["2(x + 3)", "2x + 6", "expanded", false],
  ["x^2 - 9", "(x - 3)(x + 3)", "expanded", true],
  ["(x - 3)(x + 3)", "x^2 - 9", "expanded", false],

  // Scientific notation (6)
  ["4.5 \\times 10^{-3}", "0.0045", "scientific-notation", true],
  ["0.0045", "4.5 \\times 10^{-3}", "scientific-notation", false],
  ["45 \\times 10^{-4}", "4.5 \\times 10^{-3}", "scientific-notation", false],
  ["1.2 \\times 10^4", "12000", "scientific-notation", true],
  ["0.12 \\times 10^5", "12000", "scientific-notation", false],
  ["-3.0 \\times 10^2", "-300", "scientific-notation", true],

  // Intervals (6)
  ["(-\\infty, 3]", "(-\\infty, 3]", "interval", true],
  ["(-\\infty, 3)", "(-\\infty, 3]", "interval", false],
  ["(2, 5)", "(2, 5)", "interval", true],
  ["[2, 5)", "(2, 5)", "interval", false],
  ["[0, \\frac{1}{2}]", "[0, 0.5]", "interval", true],
  ["(1, 4)", "(1, 5)", "interval", false],

  // Inequalities (6)
  ["x > -3", "-2x < 6", "inequality", true],
  ["x < -3", "-2x < 6", "inequality", false],
  ["x \\ge 3", "2x + 1 \\ge 7", "inequality", true],
  ["x > 3", "2x + 1 \\ge 7", "inequality", false],
  ["x \\le 5", "x - 2 \\le 3", "inequality", true],
  ["x \\ge 5", "x - 2 \\le 3", "inequality", false],

  // Percentages (4)
  ["25%", "0.25", "percentage", true],
  ["0.25", "25%", "percentage", false],
  ["50%", "\\frac{1}{2}", "percentage", true],
  ["12.5%", "0.125", "percentage", true],

  // Form negative control: mathematically equivalent but WRONG form (7)
  ["\\frac{2}{4}", "\\frac{1}{2}", "lowest-terms", false],
  ["2x + 3x", "5x", "simplified", false],
  ["x^2 + 5x + 6", "(x + 2)(x + 3)", "factored", false],
  ["(x + 2)(x + 3)", "x^2 + 5x + 6", "expanded", false],
  ["1500", "1.5 \\times 10^3", "scientific-notation", false],
  ["0.25", "25\\%", "percentage", false],
  ["(2, 5)", "[2, 5)", "interval", false],
];

describe("@fundamentos/math-engine", () => {
  it("rejects empty input", () => {
    expect(checkMath("   ", "5", "equivalent")).toEqual({ ok: false, reason: "empty" });
  });

  it.each(CASES)(
    "checkMath(%s, %s, %s) -> %s",
    (userLatex, expectedLatex, form, expectedOk) => {
      const res = checkMath(userLatex, expectedLatex, form);
      expect(res.ok).toBe(expectedOk);
    }
  );
});
