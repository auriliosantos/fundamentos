export interface BilingualText {
  ptBR: string;
  en: string;
}

export interface CurriculumRef {
  source: string;
  url: string;
  retrievedAt: string;
  excerpt: string;
}

export interface KnowledgeNode {
  id: string;
  track: number;
  granularity: "fine" | "coarse";
  status?: "active" | "backlog" | "draft";
  supportsTestOut?: boolean;
  difficulty: number;
  estimatedMinutes: number;
  title: BilingualText;
  prerequisites: string[];
  crossLinks?: string[];
  curriculumRefs: CurriculumRef[];
  openResources?: CurriculumRef[];
  auditFocus: string;
}

export interface TrackMeta {
  id: number;
  slug: string;
  status?: "active" | "backlog" | "draft";
  title: BilingualText;
}

export interface KnowledgeGraph {
  schemaVersion: string;
  generatedAt: string;
  scope: string;
  tracks: TrackMeta[];
  nodes: KnowledgeNode[];
}

export interface GraphValidationResult {
  valid: boolean;
  errors: string[];
  rootIds: string[];
}

/**
 * Validates structural and provenance invariants of the knowledge graph DAG.
 */
export function validateKnowledgeGraph(graph: KnowledgeGraph): GraphValidationResult {
  const errors: string[] = [];
  const ids = new Set<string>();
  const byId = new Map<string, KnowledgeNode>();

  for (const node of graph.nodes) {
    if (!node.id || ids.has(node.id)) {
      errors.push(`Duplicate or empty node id: ${node.id}`);
    }
    ids.add(node.id);
    byId.set(node.id, node);

    if (node.granularity === "fine") {
      if (node.estimatedMinutes < 120 || node.estimatedMinutes > 360) {
        errors.push(`Fine node ${node.id} estimatedMinutes=${node.estimatedMinutes} must be 120-360`);
      }
      if (node.curriculumRefs.length === 0) {
        errors.push(`Fine node ${node.id} must have at least one curriculumRef`);
      }
    }
  }

  const adj = new Map<string, string[]>();
  const inDeg = new Map<string, number>();
  for (const id of ids) {
    adj.set(id, []);
    inDeg.set(id, 0);
  }

  for (const node of graph.nodes) {
    for (const prereq of node.prerequisites) {
      if (!byId.has(prereq)) {
        errors.push(`Node ${node.id} references missing prerequisite ${prereq}`);
        continue;
      }
      adj.get(prereq)?.push(node.id);
      inDeg.set(node.id, (inDeg.get(node.id) ?? 0) + 1);
    }
    for (const linkId of node.crossLinks ?? []) {
      if (!byId.has(linkId)) {
        errors.push(`Node ${node.id} references missing crossLink ${linkId}`);
      }
    }
  }

  const roots = graph.nodes.filter((n) => n.prerequisites.length === 0);
  for (const r of roots) {
    if (r.track !== 0) {
      errors.push(`Root node ${r.id} must be in Track 0 (found Track ${r.track})`);
    }
  }

  const queue = roots.map((r) => r.id);
  const visited = new Set<string>(queue);
  let processed = 0;

  while (queue.length > 0) {
    const cur = queue.shift()!;
    processed++;
    for (const next of adj.get(cur) ?? []) {
      visited.add(next);
      const deg = (inDeg.get(next) ?? 0) - 1;
      inDeg.set(next, deg);
      if (deg === 0) queue.push(next);
    }
  }

  if (processed !== graph.nodes.length) {
    errors.push(`Cycle detected in knowledge graph (${processed}/${graph.nodes.length} processed)`);
  }
  if (visited.size !== graph.nodes.length) {
    errors.push(`Unreachable nodes detected (${visited.size}/${graph.nodes.length} reachable)`);
  }

  return {
    valid: errors.length === 0,
    errors,
    rootIds: roots.map((r) => r.id),
  };
}

/**
 * Returns node IDs whose prerequisites are all mastered (or have no prerequisites).
 */
export function getUnlockedNodeIds(
  graph: KnowledgeGraph,
  masteredNodeIds: ReadonlySet<string>
): Set<string> {
  const unlocked = new Set<string>();
  for (const node of graph.nodes) {
    if (node.status === "backlog") continue;
    const allPrereqsMet = node.prerequisites.every((p) => masteredNodeIds.has(p));
    if (allPrereqsMet) {
      unlocked.add(node.id);
    }
  }
  return unlocked;
}
