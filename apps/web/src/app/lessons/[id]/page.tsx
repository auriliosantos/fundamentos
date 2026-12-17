import React from "react";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { loadAllLessons } from "@/lib/content";
import { getDb } from "@/db/client";
import { lessonCompletions } from "@/db/schema";
import { LessonPlayer } from "@/components/LessonPlayer";

export const dynamic = "force-dynamic";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const all = loadAllLessons();
  const idx = all.findIndex((l) => l.frontmatter.id === id);
  if (idx < 0) notFound();

  const lesson = all[idx]!;
  const prev = idx > 0 ? all[idx - 1]! : null;
  const next = idx + 1 < all.length ? all[idx + 1]! : null;

  const db = getDb();
  const done = db
    .select()
    .from(lessonCompletions)
    .where(eq(lessonCompletions.lessonId, id))
    .get();

  return (
    <LessonPlayer
      frontmatter={lesson.frontmatter}
      body={lesson.body}
      exercises={lesson.exercises}
      initiallyCompleted={Boolean(done)}
      prevLesson={prev ? { id: prev.frontmatter.id, title: prev.frontmatter.title } : null}
      nextLesson={next ? { id: next.frontmatter.id, title: next.frontmatter.title } : null}
    />
  );
}
