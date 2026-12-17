import { NextResponse } from "next/server";
import { z } from "zod";
import { computeTrack0Placement } from "@fundamentos/core";
import { getDb } from "@/db/client";
import { nodeStates } from "@/db/schema";

const DiagSchema = z.object({
  results: z.array(
    z.object({
      nodeId: z.string(),
      attempts: z.array(
        z.object({
          sessionId: z.string(),
          paramSignature: z.string(),
          correct: z.boolean(),
        })
      ),
    })
  ),
});

export async function POST(req: Request) {
  const { results } = DiagSchema.parse(await req.json());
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
