import { NextResponse } from "next/server";
import { getDb } from "@/db/client";
import { attempts, fsrsCards, nodeStates } from "@/db/schema";

export async function GET() {
  const db = getDb();
  const payload = {
    exportedAt: new Date().toISOString(),
    version: 1,
    nodeStates: db.select().from(nodeStates).all(),
    attempts: db.select().from(attempts).all(),
    fsrsCards: db.select().from(fsrsCards).all(),
  };

  return new NextResponse(JSON.stringify(payload, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": 'attachment; filename="fundamentos-progress.json"',
    },
  });
}
