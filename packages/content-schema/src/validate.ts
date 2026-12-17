import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import matter from "gray-matter";
import { parse as parseYaml } from "yaml";
import { checkMath } from "@fundamentos/math-engine";
import {
  ExercisePackSchema,
  GlossarySchema,
  LessonFrontmatterSchema,
} from "./schema.js";

function findRepoRoot(): string {
  return resolve(process.cwd(), "../..");
}

function main(): void {
  const root = findRepoRoot();
  const kgPath = resolve(root, "docs/knowledge-graph.json");
  const kg = JSON.parse(readFileSync(kgPath, "utf8")) as {
    nodes: Array<{ id: string }>;
  };
  const nodeIds = new Set(kg.nodes.map((n) => n.id));

  const lessonsDir = resolve(root, "content/lessons");
  const exercisesDir = resolve(root, "content/exercises");
  const glossaryPath = resolve(root, "content/glossary.json");

  const lessonFiles = readdirSync(lessonsDir).filter((f) => f.endsWith(".mdx"));
  if (lessonFiles.length === 0) {
    throw new Error("No .mdx lessons found in content/lessons");
  }

  let validatedExercises = 0;
  let validatedChecks = 0;

  for (const file of lessonFiles) {
    const raw = readFileSync(resolve(lessonsDir, file), "utf8");
    const parsed = matter(raw);
    const fm = LessonFrontmatterSchema.parse(parsed.data);

    if (!nodeIds.has(fm.nodeId)) {
      throw new Error(`Lesson ${file} references unknown nodeId: ${fm.nodeId}`);
    }

    const exRaw = readFileSync(resolve(exercisesDir, fm.exerciseFile), "utf8");
    const exPack = ExercisePackSchema.parse(parseYaml(exRaw));

    if (exPack.lessonId !== fm.id || exPack.nodeId !== fm.nodeId) {
      throw new Error(`Exercise pack ${fm.exerciseFile} mismatched lessonId/nodeId`);
    }

    if (exPack.auditAi.faultyStepIndex >= exPack.auditAi.aiSteps.length) {
      throw new Error(`Audit AI faultyStepIndex out of bounds in ${fm.exerciseFile}`);
    }
    if (!exPack.auditAi.errorTypes.includes(exPack.auditAi.correctErrorType)) {
      throw new Error(`Audit AI correctErrorType missing from errorTypes in ${fm.exerciseFile}`);
    }

    if (fm.nodeId.startsWith("t0-")) {
      if (!fm.objectives || fm.objectives.length === 0) {
        throw new Error(`Track 0 lesson ${file} must define non-empty objectives`);
      }
      const objIds = new Set(fm.objectives.map((o) => o.id));
      const covered = new Set<string>();
      for (const ex of exPack.exercises) {
        if (!ex.objectiveId) {
          throw new Error(`Exercise ${ex.id} in ${fm.exerciseFile} is missing objectiveId`);
        }
        if (!objIds.has(ex.objectiveId)) {
          throw new Error(
            `Exercise ${ex.id} in ${fm.exerciseFile} references unknown objectiveId: ${ex.objectiveId}`
          );
        }
        covered.add(ex.objectiveId);
      }
      for (const objId of objIds) {
        if (!covered.has(objId)) {
          throw new Error(
            `Objective ${objId} in ${file} has no covering exercise in ${fm.exerciseFile}`
          );
        }
      }
    }

    for (const ex of exPack.exercises) {
      validatedExercises++;
      for (const rc of ex.referenceCases) {
        validatedChecks++;
        const res = checkMath(rc.userLatex, rc.expectedLatex, ex.form);
        if (res.ok !== rc.shouldPass) {
          throw new Error(
            `Content validation failed in ${fm.exerciseFile} (${ex.id}): ` +
              `user="${rc.userLatex}", expected="${rc.expectedLatex}", form="${ex.form}", ` +
              `expected ok=${rc.shouldPass}, got ok=${res.ok} (${res.reason ?? "ok"})`
          );
        }
      }
    }
  }

  const glossaryRaw = JSON.parse(readFileSync(glossaryPath, "utf8"));
  const glossary = GlossarySchema.parse(glossaryRaw);

  console.log(
    `CONTENT VALIDATION PASS: ${lessonFiles.length} lessons, ${validatedExercises} exercises, ` +
      `${validatedChecks} math-engine checks, ${glossary.length} glossary entries.`
  );
}

main();
