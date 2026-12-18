import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { createFsrsCard, evaluateMastery } from "@fundamentos/core";
import { checkMath, type MathForm } from "@fundamentos/math-engine";
import { getDb } from "@/db/client";
import { attempts, fsrsCards, nodeStates } from "@/db/schema";

import { loadAllLessons } from "@/lib/content";
import { questions } from "@/lib/questions";

const SubmitSchema = z.object({
  lessonId: z.string().min(1),
  index: z.number().int().nonnegative(),
  userLatex: z.string().trim().min(1).max(4096),
  seed: z.number().int().min(0).max(4294967295),
  mode: z.enum(["module", "practice", "test-out"]),
});

export async function POST(req: Request) {
  const parsed = SubmitSchema.safeParse(await req.json());
  const invalid = () => NextResponse.json({ error: "Questão inválida" }, { status: 400 });
  if (!parsed.success) return invalid();
  const { lessonId, index, userLatex, mode, seed } = parsed.data;
  const lesson = loadAllLessons().find((l) => l.frontmatter.id === lessonId);
  if (!lesson) return invalid();
  const nodeId = lesson.frontmatter.nodeId;
  const ex = lesson.exercises.exercises[index];
  const item =
    mode === "module"
      ? ex && {
          ...ex,
          expectedLatex:
            ex.referenceCases.find((c) => c.shouldPass)?.expectedLatex ??
            ex.referenceCases[0]!.expectedLatex,
          paramSignature: JSON.stringify([lessonId, ex.id]),
        }
      : questions(nodeId, seed)[index];
  if (!item) return invalid();
  const nowIso = new Date().toISOString();
  const test = mode === "test-out";
  const body = {
    ...item,
    nodeId,
    userLatex,
    sessionId: test ? "exam-" + seed : "study-" + nowIso.slice(0, 10),
    paramSignature: "v2:" + item.paramSignature,
  };
  const check = checkMath(body.userLatex, body.expectedLatex, body.form as MathForm);

  const db = getDb();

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
    .orderBy(attempts.id)
    .all()
    .filter(
      (row) =>
        row.paramSignature.startsWith("v2:") &&
        (test ? row.sessionId === body.sessionId : row.sessionId.startsWith("study-")),
    );

  const mastery = evaluateMastery(nodeAttempts, test ? "test-out" : "module");
  if (mastery.mastered) {
    db.insert(nodeStates)
      .values({ nodeId: body.nodeId, status: "mastered", masteredAt: nowIso })
      .onConflictDoUpdate({
        target: nodeStates.nodeId,
        set: { status: "mastered", masteredAt: nowIso },
      })
      .run();

    // Seed an FSRS review card if none exists for this node
    const existingCards = db.select().from(fsrsCards).where(eq(fsrsCards.nodeId, body.nodeId)).all();

    if (existingCards.length === 0) {
      const card = createFsrsCard(
        `card-${body.nodeId}-1`,
        body.nodeId,
        item.promptPtBR,
        body.expectedLatex,
      );
      db.insert(fsrsCards).values(card).run();
    }
  }

  return NextResponse.json({ check, mastery });
}
