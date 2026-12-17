import { describe, expect, it } from "vitest";
import { ExercisePackSchema, LessonFrontmatterSchema } from "../src/schema.js";

describe("@fundamentos/content-schema", () => {
  it("accepts valid lesson frontmatter between 15 and 25 minutes", () => {
    const valid = LessonFrontmatterSchema.safeParse({
      id: "l01-test",
      nodeId: "t0-arithmetic-fluency",
      order: 1,
      title: { ptBR: "Teste", en: "Test" },
      estimatedMinutes: 20,
      visual: "number-line",
      sources: [{ ref: "BNCC", section: "EF06MA01" }],
      exerciseFile: "l01-test.yaml",
    });
    expect(valid.success).toBe(true);
  });

  it("rejects lesson duration outside 15-25 minutes or empty sources", () => {
    const tooShort = LessonFrontmatterSchema.safeParse({
      id: "l01-test",
      nodeId: "t0-arithmetic-fluency",
      order: 1,
      title: { ptBR: "Teste", en: "Test" },
      estimatedMinutes: 10,
      visual: "number-line",
      sources: [],
      exerciseFile: "l01-test.yaml",
    });
    expect(tooShort.success).toBe(false);
  });

  it("requires both reviewedBy and reviewedAt when lesson status is reviewed", () => {
    const missingMeta = LessonFrontmatterSchema.safeParse({
      id: "l01-test",
      nodeId: "t0-arithmetic-fluency",
      order: 1,
      status: "reviewed",
      title: { ptBR: "Teste", en: "Test" },
      estimatedMinutes: 20,
      visual: "number-line",
      sources: [{ ref: "BNCC", section: "EF06MA01" }],
      exerciseFile: "l01-test.yaml",
    });
    expect(missingMeta.success).toBe(false);
  });

  it("accepts status reviewed when both reviewedBy and reviewedAt are provided", () => {
    const withMeta = LessonFrontmatterSchema.safeParse({
      id: "l01-test",
      nodeId: "t0-arithmetic-fluency",
      order: 1,
      status: "reviewed",
      reviewedBy: "maintainer",
      reviewedAt: "2026-12-17",
      title: { ptBR: "Teste", en: "Test" },
      estimatedMinutes: 20,
      visual: "number-line",
      sources: [{ ref: "BNCC", section: "EF06MA01" }],
      exerciseFile: "l01-test.yaml",
    });
    expect(withMeta.success).toBe(true);
  });

  it("validates exercise form constraints and auditAi schema", () => {
    const pack = ExercisePackSchema.safeParse({
      lessonId: "l07-fractions-equivalence",
      nodeId: "t0-fractions-ratios",
      exercises: [
        {
          id: "ex-1",
          promptPtBR: "Simplifique 6/8.",
          form: "lowest-terms",
          hintsPtBR: ["Divida por 2."],
          referenceCases: [
            { userLatex: "\\frac{3}{4}", expectedLatex: "\\frac{3}{4}", shouldPass: true },
          ],
        },
      ],
      auditAi: {
        id: "audit-1",
        promptPtBR: "IA resolveu 1/2 + 1/3",
        aiSteps: ["Passo 1: soma numeradores", "Passo 2: soma denominadores = 2/5"],
        faultyStepIndex: 1,
        errorTypes: ["Somou denominadores diretamente", "Erro de sinal"],
        correctErrorType: "Somou denominadores diretamente",
        explanationPtBR: "Precisamos do MMC(2, 3) = 6.",
      },
    });
    expect(pack.success).toBe(true);
  });
});
