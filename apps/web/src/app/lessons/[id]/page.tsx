import Markdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";
import React from "react";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { loadAllLessons } from "@/lib/content";
import { getDb } from "@/db/client";
import { lessonCompletions, nodeStates, rubricEssays } from "@/db/schema";
import { LessonPlayer } from "@/components/LessonPlayer";

export const dynamic = "force-dynamic";

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const all = loadAllLessons();
  const idx = all.findIndex((l) => l.frontmatter.id === id);
  if (idx < 0) notFound();

  const lesson = all[idx]!;
  const nodeStaticItems = all
    .filter((l) => l.frontmatter.nodeId === lesson.frontmatter.nodeId)
    .reduce((acc, l) => acc + l.exercises.exercises.length, 0);
  const prev = idx > 0 ? all[idx - 1]! : null;
  const next = idx + 1 < all.length ? all[idx + 1]! : null;

  const db = getDb();
  const done = db.select().from(lessonCompletions).where(eq(lessonCompletions.lessonId, id)).get();
  const nodeStateRow = db
    .select()
    .from(nodeStates)
    .where(eq(nodeStates.nodeId, lesson.frontmatter.nodeId))
    .get();
  const savedEssay = db.select().from(rubricEssays).where(eq(rubricEssays.lessonId, id)).get();

  return (
    <LessonPlayer
      key={id}
      frontmatter={lesson.frontmatter}
      body={
        <Markdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
          {lesson.body}
        </Markdown>
      }
      exercises={lesson.exercises}
      initiallyCompleted={Boolean(done)}
      nodeMastered={nodeStateRow?.status === "mastered"}
      nodeStaticItems={nodeStaticItems}
      initialEssay={
        savedEssay
          ? {
              essayText: savedEssay.essayText,
              checkedCriteria: JSON.parse(savedEssay.checkedCriteriaJson) as Record<number, boolean>,
            }
          : null
      }
      prevLesson={prev ? { id: prev.frontmatter.id, title: prev.frontmatter.title } : null}
      nextLesson={next ? { id: next.frontmatter.id, title: next.frontmatter.title } : null}
    />
  );
}
