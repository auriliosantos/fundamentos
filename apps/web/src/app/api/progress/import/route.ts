import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db/client";
import { attempts, fsrsCards, lessonCompletions, nodeStates, rubricEssays } from "@/db/schema";

const MAX_IMPORT_BYTES = 5 * 1024 * 1024; // 5 MiB

const ImportSchema = z.object({
  version: z.literal(1),
  nodeStates: z.array(
    z.object({
      nodeId: z.string().min(1),
      status: z.enum(["locked", "unlocked", "mastered"]),
      masteredAt: z.string().nullable().optional(),
    })
  ),
  attempts: z.array(
    z.object({
      id: z.number().int().optional(),
      nodeId: z.string().min(1),
      sessionId: z.string().min(1),
      paramSignature: z.string().min(1),
      correct: z.boolean(),
      createdAt: z.string().min(1),
    })
  ),
  fsrsCards: z.array(
    z.object({
      id: z.string().min(1),
      nodeId: z.string().min(1),
      prompt: z.string().min(1),
      answer: z.string().min(1),
      state: z.string().min(1),
      stability: z.number(),
      difficulty: z.number(),
      reps: z.number().int().min(0),
      lapses: z.number().int().min(0),
      dueAt: z.string().min(1),
      lastReviewedAt: z.string().nullable().optional(),
    })
  ),
  lessonCompletions: z
    .array(
      z.object({
        lessonId: z.string().min(1),
        nodeId: z.string().min(1),
        completedAt: z.string().min(1),
      })
    )
    .optional()
    .default([]),
  rubricEssays: z
    .array(
      z.object({
        lessonId: z.string().min(1),
        nodeId: z.string().min(1),
        essayText: z.string(),
        checkedCriteriaJson: z.string(),
        updatedAt: z.string().min(1),
      })
    )
    .optional()
    .default([]),
});

export async function POST(req: Request) {
  const rawText = await req.text();
  if (Buffer.byteLength(rawText, "utf8") > MAX_IMPORT_BYTES) {
    return NextResponse.json(
      { error: "Payload too large", maxBytes: MAX_IMPORT_BYTES },
      { status: 413 }
    );
  }

  let json: unknown;
  try {
    json = JSON.parse(rawText);
  } catch {
    return NextResponse.json({ error: "Malformed JSON" }, { status: 400 });
  }

  const parsed = ImportSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid progress payload", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const db = getDb();

  db.transaction((tx) => {
    tx.delete(nodeStates).run();
    tx.delete(attempts).run();
    tx.delete(fsrsCards).run();
    tx.delete(lessonCompletions).run();
    tx.delete(rubricEssays).run();

    for (const ns of data.nodeStates) {
      tx.insert(nodeStates)
        .values({ nodeId: ns.nodeId, status: ns.status, masteredAt: ns.masteredAt ?? null })
        .run();
    }
    for (const att of data.attempts) {
      tx.insert(attempts)
        .values({
          ...(att.id !== undefined ? { id: att.id } : {}),
          nodeId: att.nodeId,
          sessionId: att.sessionId,
          paramSignature: att.paramSignature,
          correct: att.correct,
          createdAt: att.createdAt,
        })
        .run();
    }
    for (const c of data.fsrsCards) {
      tx.insert(fsrsCards)
        .values({ ...c, lastReviewedAt: c.lastReviewedAt ?? null })
        .run();
    }
    for (const lc of data.lessonCompletions) {
      tx.insert(lessonCompletions).values(lc).run();
    }
    for (const re of data.rubricEssays) {
      tx.insert(rubricEssays).values(re).run();
    }
  });

  return NextResponse.json({
    imported: true,
    counts: {
      nodeStates: data.nodeStates.length,
      attempts: data.attempts.length,
      fsrsCards: data.fsrsCards.length,
      lessonCompletions: data.lessonCompletions.length,
      rubricEssays: data.rubricEssays.length,
    },
  });
}
