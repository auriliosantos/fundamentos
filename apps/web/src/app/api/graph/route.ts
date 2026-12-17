import { NextResponse } from "next/server";
import { getUnlockedNodeIds } from "@fundamentos/core";
import { getDb } from "@/db/client";
import { lessonCompletions, nodeStates } from "@/db/schema";
import { loadKnowledgeGraph } from "@/lib/content";

export async function GET() {
  const graph = loadKnowledgeGraph();
  const db = getDb();
  const rows = db.select().from(nodeStates).all();
  const completedLessons = db.select().from(lessonCompletions).all().map((r) => r.lessonId);

  const mastered = new Set(rows.filter((r) => r.status === "mastered").map((r) => r.nodeId));
  const unlocked = getUnlockedNodeIds(graph, mastered);

  const states = Object.fromEntries(
    graph.nodes.map((n) => {
      if (n.status === "backlog") return [n.id, "backlog"];
      if (mastered.has(n.id)) return [n.id, "mastered"];
      if (unlocked.has(n.id)) return [n.id, "unlocked"];
      return [n.id, "locked"];
    })
  );

  return NextResponse.json({ graph, states, completedLessons });
}
