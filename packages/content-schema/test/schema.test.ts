import { describe, expect, it } from "vitest";
import { ExercisePackSchema, LessonFrontmatterSchema } from "../src/schema.js";

describe("@fundamentos/content-schema", () => {
  it("enforces 15-25 min lesson duration and non-empty sources", () => {
    const valid = LessonFrontmatterSchema.safeParse({
      id: "l01-test",
      nodeId: "t0-arithmetic-fluency",
      order: 1,
      title: { ptBR: "Teste", en: "Test" },
      estimatedMinutes: 20,
      visual: "number-line",
      sources: [{ ref: "BNCC EF06MA03", section: "EF06MA03" }],
      exerciseFile: "l01-test.yaml",
    });
    expect(valid.success).toBe(true);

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

  it("validates exercise form constraints and auditAi schema", () => {
    const parsed = ExercisePackSchema.safeParse({
      lessonId: "l01-test",
      nodeId: "t0-arithmetic-fluency",
      exercises: [
        {
          id: "ex-1",
          promptPtBR: "Simplifique 6/8",
          form: "lowest-terms",
          hintsPtBR: ["Divida por 2"],
          referenceCases: [{ userLatex: "\\frac{3}{4}", expectedLatex: "\\frac{6}{8}", shouldPass: true }],
        },
      ],
      auditAi: {
        id: "audit-1",
        promptPtBR: "Audite",
        aiSteps: ["P1", "P2"],
        faultyStepIndex: 1,
        errorTypes: ["Erro A", "Erro B"],
        correctErrorType: "Erro A",
        explanationPtBR: "Explicação",
      },
    });
    expect(parsed.success).toBe(true);
  });
});
