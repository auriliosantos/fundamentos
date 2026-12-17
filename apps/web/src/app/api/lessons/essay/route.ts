import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db/client";
import { rubricEssays } from "@/db/schema";

const EssaySchema = z.object({
  lessonId: z.string().min(1),
  nodeId: z.string().min(1),
  essayText: z.string(),
  checkedCriteria: z.record(z.string(), z.boolean()),
});

export async function POST(req: Request) {
  const body = EssaySchema.parse(await req.json());
  const db = getDb();
  const nowIso = new Date().toISOString();

  db.insert(rubricEssays)
    .values({
      lessonId: body.lessonId,
      nodeId: body.nodeId,
      essayText: body.essayText,
      checkedCriteriaJson: JSON.stringify(body.checkedCriteria),
      updatedAt: nowIso,
    })
    .onConflictDoUpdate({
      target: rubricEssays.lessonId,
      set: {
        essayText: body.essayText,
        checkedCriteriaJson: JSON.stringify(body.checkedCriteria),
        updatedAt: nowIso,
      },
    })
    .run();

  return NextResponse.json({ ok: true, updatedAt: nowIso });
}
