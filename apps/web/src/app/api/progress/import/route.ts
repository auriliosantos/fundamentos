import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db/client";
import { attempts, fsrsCards, nodeStates } from "@/db/schema";

const ImportSchema = z.object({
  version: z.number().int().min(1),
  nodeStates: z.array(
    z.object({
      nodeId: z.string(),
      status: z.string(),
      masteredAt: z.string().nullable().optional(),
    })
  ),
  attempts: z.array(
    z.object({
      nodeId: z.string(),
      sessionId: z.string(),
      paramSignature: z.string(),
      correct: z.boolean(),
      createdAt: z.string(),
    })
  ),
  fsrsCards: z.array(
    z.object({
      id: z.string(),
      nodeId: z.string(),
      prompt: z.string(),
      answer: z.string(),
      state: z.string(),
      stability: z.number(),
      difficulty: z.number(),
      reps: z.number().int(),
      lapses: z.number().int(),
      dueAt: z.string(),
      lastReviewedAt: z.string().nullable().optional(),
    })
  ),
});

export async function POST(req: Request) {
  const data = ImportSchema.parse(await req.json());
  const db = getDb();

  db.delete(nodeStates).run();
  db.delete(attempts).run();
  db.delete(fsrsCards).run();

  for (const ns of data.nodeStates) {
    db.insert(nodeStates)
      .values({ nodeId: ns.nodeId, status: ns.status, masteredAt: ns.masteredAt ?? null })
      .run();
  }
  for (const att of data.attempts) {
    db.insert(attempts).values(att).run();
  }
  for (const c of data.fsrsCards) {
    db.insert(fsrsCards)
      .values({ ...c, lastReviewedAt: c.lastReviewedAt ?? null })
      .run();
  }

  return NextResponse.json({ imported: true, counts: {
    nodeStates: data.nodeStates.length,
    attempts: data.attempts.length,
    fsrsCards: data.fsrsCards.length,
  }});
}
