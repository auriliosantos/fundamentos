import { z } from "zod";

export const MathFormSchema = z.enum([
  "equivalent",
  "lowest-terms",
  "simplified",
  "factored",
  "expanded",
  "scientific-notation",
  "interval",
  "inequality",
  "percentage",
]);

export const LessonFrontmatterSchema = z.object({
  id: z.string().min(1),
  nodeId: z.string().min(1),
  order: z.number().int().min(1),
  title: z.object({
    ptBR: z.string().min(1),
    en: z.string().min(1),
  }),
  estimatedMinutes: z.number().int().min(15).max(25),
  visual: z.enum(["number-line", "pemdas-tree", "fraction-bar", "ratio-scale", "percent-grid", "scientific-scale"]),
  sources: z
    .array(
      z.object({
        ref: z.string().min(1),
        section: z.string().min(1),
      })
    )
    .min(1),
  exerciseFile: z.string().min(1),
});

export type LessonFrontmatter = z.infer<typeof LessonFrontmatterSchema>;

export const ReferenceCaseSchema = z.object({
  userLatex: z.string().min(1),
  expectedLatex: z.string().min(1),
  shouldPass: z.boolean().default(true),
});

export const ExerciseItemSchema = z.object({
  id: z.string().min(1),
  promptPtBR: z.string().min(1),
  form: MathFormSchema,
  hintsPtBR: z.array(z.string().min(1)).min(1),
  referenceCases: z.array(ReferenceCaseSchema).min(1),
});

export const AuditAiItemSchema = z.object({
  id: z.string().min(1),
  promptPtBR: z.string().min(1),
  aiSteps: z.array(z.string().min(1)).min(2),
  faultyStepIndex: z.number().int().min(0),
  errorTypes: z.array(z.string().min(1)).min(2),
  correctErrorType: z.string().min(1),
  explanationPtBR: z.string().min(1),
});

export const ExercisePackSchema = z.object({
  lessonId: z.string().min(1),
  nodeId: z.string().min(1),
  exercises: z.array(ExerciseItemSchema).min(1),
  auditAi: AuditAiItemSchema,
});

export type ExercisePack = z.infer<typeof ExercisePackSchema>;

export const GlossaryEntrySchema = z.object({
  termPtBR: z.string().min(1),
  termEn: z.string().min(1),
  definitionPtBR: z.string().min(1),
  nodeId: z.string().min(1),
});

export const GlossarySchema = z.array(GlossaryEntrySchema).min(1);
