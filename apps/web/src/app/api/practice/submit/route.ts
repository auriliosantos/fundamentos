import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { createFsrsCard, evaluateMastery } from "@fundamentos/core";
import { checkMath, type MathForm } from "@fundamentos/math-engine";
import { getDb } from "@/db/client";
import { attempts, fsrsCards, nodeStates } from "@/db/schema";

const SubmitSchema = z.object({
  nodeId: z.string().min(1),
  sessionId: z.string().min(1),
  paramSignature: z.string().min(1),
  userLatex: z.string(),
  expectedLatex: z.string().min(1),
  form: z.string().default("equivalent"),
  mode: z.enum(["module", "test-out"]).default("module"),
});

export async function POST(req: Request) {
  const body = SubmitSchema.parse(await req.json());
  const check = checkMath(body.userLatex, body.expectedLatex, body.form as MathForm);

  const db = getDb();
  const nowIso = new Date().toISOString();

  db.insert(attempts)
    .values({
      nodeId: body.nodeId,
      sessionId: body.sessionId,
      paramSignature: body.paramSignature,
      correct: check.ok,
      createdAt: nowIso,
    })
    .run();

  const nodeAttempts = db
    .select()
    .from(attempts)
    .where(eq(attempts.nodeId, body.nodeId))
    .all();

  const mastery = evaluateMastery(nodeAttempts, body.mode);
  if (mastery.mastered) {
    db.insert(nodeStates)
      .values({ nodeId: body.nodeId, status: "mastered", masteredAt: nowIso })
      .onConflictDoUpdate({
        target: nodeStates.nodeId,
        set: { status: "mastered", masteredAt: nowIso },
      })
      .run();

    // Seed an FSRS review card if none exists for this node
    const existingCards = db
      .select()
      .from(fsrsCards)
      .where(eq(fsrsCards.nodeId, body.nodeId))
      .all();

    if (existingCards.length === 0) {
      const card = createFsrsCard(
        `card-${body.nodeId}-1`,
        body.nodeId,
        `Revisão de ${body.nodeId}: resolva ${body.expectedLatex} (${body.form})`,
        body.expectedLatex
      );
      db.insert(fsrsCards).values(card).run();
    }
  }

  return NextResponse.json({ check, mastery });
}
