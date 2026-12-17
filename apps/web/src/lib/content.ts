import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import matter from "gray-matter";
import { parse as parseYaml } from "yaml";
import type { KnowledgeGraph } from "@fundamentos/core";
import {
  ExercisePackSchema,
  GlossarySchema,
  LessonFrontmatterSchema,
  type ExercisePack,
  type LessonFrontmatter,
} from "@fundamentos/content-schema";

function repoRoot(): string {
  // Works whether cwd is repo root or apps/web
  const cwd = process.cwd();
  return cwd.endsWith("web") ? resolve(cwd, "../..") : cwd;
}

export function loadKnowledgeGraph(): KnowledgeGraph {
  const p = resolve(repoRoot(), "docs/knowledge-graph.json");
  return JSON.parse(readFileSync(p, "utf8")) as KnowledgeGraph;
}

export interface LoadedLesson {
  frontmatter: LessonFrontmatter;
  body: string;
  exercises: ExercisePack;
}

export function loadAllLessons(): LoadedLesson[] {
  const root = repoRoot();
  const lessonsDir = resolve(root, "content/lessons");
  const exercisesDir = resolve(root, "content/exercises");
  const files = readdirSync(lessonsDir).filter((f) => f.endsWith(".mdx"));

  return files
    .map((file) => {
      const parsed = matter(readFileSync(resolve(lessonsDir, file), "utf8"));
      const frontmatter = LessonFrontmatterSchema.parse(parsed.data);
      const exRaw = readFileSync(resolve(exercisesDir, frontmatter.exerciseFile), "utf8");
      const exercises = ExercisePackSchema.parse(parseYaml(exRaw));
      return { frontmatter, body: parsed.content, exercises };
    })
    .sort((a, b) => a.frontmatter.order - b.frontmatter.order);
}

export function loadLessonById(id: string): LoadedLesson | null {
  return loadAllLessons().find((l) => l.frontmatter.id === id) ?? null;
}

export function loadGlossary() {
  const p = resolve(repoRoot(), "content/glossary.json");
  return GlossarySchema.parse(JSON.parse(readFileSync(p, "utf8")));
}
