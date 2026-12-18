import { NextResponse } from "next/server";
import { z } from "zod";
import { computeTrack0Placement } from "@fundamentos/core";
import { getDb } from "@/db/client";
import { nodeStates } from "@/db/schema";

import { TRACK0_ORDERED_MODULES, MASTERY_MIN_UNIQUE_ITEMS } from "@fundamentos/core";
import { checkMath, type MathForm } from "@fundamentos/math-engine";
import { questions } from "@/lib/questions";

const DiagSchema = z.object({
  seed: z.number().int().min(0).max(4294967295),
  screening: z.boolean(),
  rounds: z
    .array(z.array(z.string().trim().min(1).max(4096)).max(MASTERY_MIN_UNIQUE_ITEMS))
    .min(1)
    .max(TRACK0_ORDERED_MODULES.length),
});

export async function POST(req: Request) {
  const parsed = DiagSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Diagnóstico inválido" }, { status: 400 });
  const { seed, rounds } = parsed.data;
  if (
    rounds.some(
      (answers, i) =>
        answers.length !==
        (parsed.data.screening && i === rounds.length - 1 ? 2 : MASTERY_MIN_UNIQUE_ITEMS),
    )
  ) {
    return NextResponse.json({ error: "Quantidade inválida" }, { status: 400 });
  }
  if (parsed.data.screening) {
    const node = TRACK0_ORDERED_MODULES[rounds.length - 1]!;
    const items = questions(node, seed);
    const stop = rounds
      .at(-1)!
      .every((answer, i) => !checkMath(answer, items[i]!.expectedLatex, items[i]!.form as MathForm).ok);
    return NextResponse.json({ stop });
  }
  const results = rounds.map((answers, index) => {
    const nodeId = TRACK0_ORDERED_MODULES[index]!;
    const attempts = questions(nodeId, seed).map((item, i) => ({
      sessionId: "diagnostic-" + seed,
      paramSignature: item.paramSignature,
      correct: checkMath(answers[i]!, item.expectedLatex, item.form as MathForm).ok,
    }));
    return { nodeId, attempts };
  });
  const placement = computeTrack0Placement(results);
  const db = getDb();
  const nowIso = new Date().toISOString();

  for (const nodeId of placement.masteredNodeIds) {
    db.insert(nodeStates)
      .values({ nodeId, status: "mastered", masteredAt: nowIso })
      .onConflictDoUpdate({
        target: nodeStates.nodeId,
        set: { status: "mastered", masteredAt: nowIso },
      })
      .run();
  }

  return NextResponse.json(placement);
}
