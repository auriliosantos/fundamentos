import { NextResponse } from "next/server";
import { getUnlockedNodeIds, hasDomainGenerator, MASTERY_MIN_UNIQUE_ITEMS } from "@fundamentos/core";
import { getDb } from "@/db/client";
import { lessonCompletions, nodeStates } from "@/db/schema";
import { loadAllLessons, loadKnowledgeGraph } from "@/lib/content";

export async function GET() {
  const graph = loadKnowledgeGraph();
  const lessons = loadAllLessons();
  const db = getDb();
  const rows = db.select().from(nodeStates).all();
  const completedLessons = db.select().from(lessonCompletions).all().map((r) => r.lessonId);

  const nodeLessons: Record<string, Array<{ id: string; order: number; title: { ptBR: string; en: string }; status: string }>> = {};
  const nodeStaticCounts: Record<string, number> = {};
  for (const l of lessons) {
    const list = nodeLessons[l.frontmatter.nodeId] ?? [];
    list.push({ id: l.frontmatter.id, order: l.frontmatter.order, title: l.frontmatter.title, status: l.frontmatter.status });
    nodeLessons[l.frontmatter.nodeId] = list;
    nodeStaticCounts[l.frontmatter.nodeId] =
      (nodeStaticCounts[l.frontmatter.nodeId] ?? 0) + l.exercises.exercises.length;
  }

  const nodeMasterability = Object.fromEntries(
    graph.nodes.map((n) => {
      const staticCount = nodeStaticCounts[n.id] ?? 0;
      const hasGenerator = hasDomainGenerator(n.id);
      const uniqueItems = hasGenerator ? Math.max(staticCount, MASTERY_MIN_UNIQUE_ITEMS) : staticCount;
      return [
        n.id,
        {
          uniqueItems,
          requiredItems: MASTERY_MIN_UNIQUE_ITEMS,
          hasGenerator,
          masterable: uniqueItems >= MASTERY_MIN_UNIQUE_ITEMS,
        },
      ];
    })
  );

  const mastered = new Set(rows.filter((r) => r.status === "mastered").map((r) => r.nodeId));
  const unlocked = getUnlockedNodeIds(graph, mastered);

  const states = Object.fromEntries(
    graph.nodes.map((n) => {
      if (n.status === "backlog") return [n.id, "backlog"];
      if (n.status === "draft") return [n.id, "draft"];
      if (mastered.has(n.id)) return [n.id, "mastered"];
      if (unlocked.has(n.id)) return [n.id, "unlocked"];
      return [n.id, "locked"];
    })
  );

  return NextResponse.json({ graph, states, completedLessons, nodeLessons, nodeMasterability });
}
