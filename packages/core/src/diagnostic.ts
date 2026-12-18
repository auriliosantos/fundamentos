import { evaluateMastery, type AttemptRecord } from "./mastery.js";

export interface DiagnosticModuleResult {
  nodeId: string;
  attempts: AttemptRecord[];
}

export interface DiagnosticPlacement {
  masteredNodeIds: string[];
  recommendedStartNodeId: string;
}

export const TRACK0_ORDERED_MODULES = [
  "t0-arithmetic-fluency",
  "t0-fractions-ratios",
  "t0-powers-roots",
  "t0-algebraic-expressions",
  "t0-linear-equations",
  "t0-cartesian-functions",
  "t0-linear-functions",
  "t0-quadratic-functions",
  "t0-exp-log-functions",
  "t0-trigonometry",
  "t0-complex-numbers",
  "t0-vectors-2d",
];

/**
 * Places a learner along Track 0 (simple -> complex) using the shared mastery rule.
 * Stops advancing once a module fails mastery, recommending that node as the starting point.
 */
export function computeTrack0Placement(results: readonly DiagnosticModuleResult[]): DiagnosticPlacement {
  const masteredNodeIds: string[] = [];
  const byNode = new Map(results.map((r) => [r.nodeId, r.attempts]));

  for (const nodeId of TRACK0_ORDERED_MODULES) {
    const attempts = byNode.get(nodeId) ?? [];
    const evalRes = evaluateMastery(attempts, "diagnostic");
    if (evalRes.mastered) {
      masteredNodeIds.push(nodeId);
    } else {
      return { masteredNodeIds, recommendedStartNodeId: nodeId };
    }
  }

  return {
    masteredNodeIds,
    recommendedStartNodeId: "t1-logic-proofs",
  };
}
