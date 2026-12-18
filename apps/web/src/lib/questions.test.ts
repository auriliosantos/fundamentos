import { describe, it, expect } from "vitest";
import { TRACK0_ORDERED_MODULES, evaluateMastery } from "@fundamentos/core";
import { checkMath } from "@fundamentos/math-engine";
import { questions, auditOrder } from "./questions";

describe("Questões", () => {
  it.each(TRACK0_ORDERED_MODULES)("gera oito questões distintas em %s", (node) => {
    for (const seed of [0, 1, 27, 2026, 4294967295]) {
      const items = questions(node, seed);
      expect(new Set(items.map((i) => i.paramSignature)).size).toBe(8);
      expect(new Set(items.map((i) => i.promptPtBR)).size).toBe(8);
      expect(items.filter((i) => "hint" in i)).toHaveLength(2);
      for (const item of items) {
        expect(checkMath(item.expectedLatex, item.expectedLatex, item.form).ok, item.promptPtBR).toBe(
          true,
        );
      }
    }
  });
  it("não concede domínio por tentativas repetidas", () => {
    const attempt = { sessionId: "a", paramSignature: "x", correct: true };
    expect(evaluateMastery(Array(8).fill(attempt), "diagnostic").mastered).toBe(false);
  });
  it("preserva opções e ordem durante a auditoria", () => {
    const options = ["a", "b", "c"];
    expect(auditOrder(options, 12)).toEqual(auditOrder(options, 12));
    expect(auditOrder(options, 12).sort()).toEqual(options);
  });
});
