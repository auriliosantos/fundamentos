import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  computeTrack0Placement,
  createFsrsCard,
  evaluateMastery,
  getDueFsrsCards,
  getUnlockedNodeIds,
  scheduleFsrsCard,
  validateKnowledgeGraph,
  type KnowledgeGraph,
} from "../src/index.js";

describe("@fundamentos/core", () => {
  it("validates docs/knowledge-graph.json invariants", () => {
    const raw = readFileSync(resolve(process.cwd(), "../../docs/knowledge-graph.json"), "utf8");
    const graph = JSON.parse(raw) as KnowledgeGraph;
    const res = validateKnowledgeGraph(graph);
    expect(res.errors).toEqual([]);
    expect(res.valid).toBe(true);
    expect(res.rootIds).toEqual(["t0-arithmetic-fluency"]);
  });

  it("unlocks only nodes whose prerequisites are mastered and ignores backlog", () => {
    const raw = readFileSync(resolve(process.cwd(), "../../docs/knowledge-graph.json"), "utf8");
    const graph = JSON.parse(raw) as KnowledgeGraph;
    const initial = getUnlockedNodeIds(graph, new Set());
    expect(Array.from(initial)).toEqual(["t0-arithmetic-fluency"]);

    const afterFirst = getUnlockedNodeIds(graph, new Set(["t0-arithmetic-fluency"]));
    expect(afterFirst.has("t0-fractions-ratios")).toBe(true);
    expect(afterFirst.has("t0-powers-roots")).toBe(false);
    expect(afterFirst.has("t7-design-thinking-user-research")).toBe(false);
  });

  it("enforces >=80% on >=8 unique items across >=2 sessions for module mastery", () => {
    const singleSession = Array.from({ length: 8 }, (_, i) => ({
      sessionId: "s1",
      paramSignature: `p-${i}`,
      correct: true,
    }));
    expect(evaluateMastery(singleSession, "module").mastered).toBe(false);
    expect(evaluateMastery(singleSession, "test-out").mastered).toBe(true);

    const repeatedParams = Array.from({ length: 10 }, (_, i) => ({
      sessionId: i < 5 ? "s1" : "s2",
      paramSignature: "same-param",
      correct: true,
    }));
    expect(evaluateMastery(repeatedParams, "module").uniqueItems).toBe(1);
    expect(evaluateMastery(repeatedParams, "module").mastered).toBe(false);

    const passing = Array.from({ length: 10 }, (_, i) => ({
      sessionId: i < 5 ? "s1" : "s2",
      paramSignature: `p-${i}`,
      correct: i < 8, // 80%
    }));
    expect(evaluateMastery(passing, "module").mastered).toBe(true);
  });

  it("schedules FSRS cards forward on Good/Easy and resets on Again", () => {
    const t0 = new Date("2026-12-17T12:00:00Z");
    const card = createFsrsCard("c1", "t0-arithmetic-fluency", "2+3*4", "14", t0);
    expect(getDueFsrsCards([card], t0)).toHaveLength(1);

    const { card: cGood, intervalDays } = scheduleFsrsCard(card, 3, t0);
    expect(intervalDays).toBeGreaterThanOrEqual(1);
    expect(cGood.state).toBe("review");
    expect(getDueFsrsCards([cGood], t0)).toHaveLength(0);

    const tLater = new Date(t0.getTime() + intervalDays * 86_400_000);
    const { card: cAgain, intervalDays: resetDays } = scheduleFsrsCard(cGood, 1, tLater);
    expect(resetDays).toBe(0);
    expect(cAgain.lapses).toBe(1);
    expect(cAgain.state).toBe("relearning");
  });

  it("places learner at the first non-mastered Track 0 module in diagnostic", () => {
    const passItems = Array.from({ length: 8 }, (_, i) => ({
      sessionId: "diag-1",
      paramSignature: `d-${i}`,
      correct: true,
    }));
    const failItems = Array.from({ length: 8 }, (_, i) => ({
      sessionId: "diag-1",
      paramSignature: `f-${i}`,
      correct: i < 4, // 50%
    }));

    const placement = computeTrack0Placement([
      { nodeId: "t0-arithmetic-fluency", attempts: passItems },
      { nodeId: "t0-fractions-ratios", attempts: failItems },
    ]);
    expect(placement.masteredNodeIds).toEqual(["t0-arithmetic-fluency"]);
    expect(placement.recommendedStartNodeId).toBe("t0-fractions-ratios");
  });
});
