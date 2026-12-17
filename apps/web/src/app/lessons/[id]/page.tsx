import React from "react";
import { notFound } from "next/navigation";
import { loadLessonById } from "@/lib/content";
import { LessonPlayer } from "@/components/LessonPlayer";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lesson = loadLessonById(id);
  if (!lesson) notFound();

  return (
    <LessonPlayer
      frontmatter={lesson.frontmatter}
      body={lesson.body}
      exercises={lesson.exercises}
    />
  );
}
