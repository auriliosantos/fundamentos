import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db/client";
import { lessonCompletions } from "@/db/schema";

const CompleteSchema = z.object({
  lessonId: z.string().min(1),
  nodeId: z.string().min(1),
});

export async function POST(req: Request) {
  const { lessonId, nodeId } = CompleteSchema.parse(await req.json());
  const db = getDb();
  const completedAt = new Date().toISOString();

  db.insert(lessonCompletions)
    .values({ lessonId, nodeId, completedAt })
    .onConflictDoUpdate({
      target: lessonCompletions.lessonId,
      set: { completedAt },
    })
    .run();

  return NextResponse.json({ completed: true, lessonId, completedAt });
}
