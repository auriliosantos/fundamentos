import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  computeTrack0Placement,
  createFsrsCard,
  evaluateMastery,
  generateParameterizedItems,
  getDueFsrsCards,
  getUnlockedNodeIds,
  hasDomainGenerator,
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

  it("mastery rule: fails at 79% accuracy (15/19) and passes at 80% accuracy (8/10)", () => {
    const seventyNinePct = Array.from({ length: 19 }, (_, i) => ({
      sessionId: i < 10 ? "s1" : "s2",
      paramSignature: `p79-${i}`,
      correct: i < 15,
    }));
    expect(evaluateMastery(seventyNinePct, "module").accuracy).toBeLessThan(0.8);
    expect(evaluateMastery(seventyNinePct, "module").mastered).toBe(false);

    const eightyPct = Array.from({ length: 10 }, (_, i) => ({
      sessionId: i < 5 ? "s1" : "s2",
      paramSignature: `p80-${i}`,
      correct: i < 8,
    }));
    expect(evaluateMastery(eightyPct, "module").accuracy).toBe(0.8);
    expect(evaluateMastery(eightyPct, "module").mastered).toBe(true);
  });

  it("mastery rule: fails with 7 unique items and passes with 8 unique items", () => {
    const sevenItems = Array.from({ length: 7 }, (_, i) => ({
      sessionId: i < 4 ? "s1" : "s2",
      paramSignature: `seven-${i}`,
      correct: true,
    }));
    expect(evaluateMastery(sevenItems, "module").mastered).toBe(false);

    const eightItems = Array.from({ length: 8 }, (_, i) => ({
      sessionId: i < 4 ? "s1" : "s2",
      paramSignature: `eight-${i}`,
      correct: true,
    }));
    expect(evaluateMastery(eightItems, "module").mastered).toBe(true);
  });

  it("mastery rule: fails with 1 session in module mode and passes with 2 distinct sessions", () => {
    const oneSession = Array.from({ length: 8 }, (_, i) => ({
      sessionId: "s1",
      paramSignature: `p-${i}`,
      correct: true,
    }));
    expect(evaluateMastery(oneSession, "module").mastered).toBe(false);

    const twoSessions = Array.from({ length: 8 }, (_, i) => ({
      sessionId: i < 4 ? "s1" : "s2",
      paramSignature: `p-${i}`,
      correct: true,
    }));
    expect(evaluateMastery(twoSessions, "module").mastered).toBe(true);
  });

  it("mastery rule: deduplicates repeated paramSignature attempts", () => {
    const repeatedParams = Array.from({ length: 10 }, (_, i) => ({
      sessionId: i < 5 ? "s1" : "s2",
      paramSignature: "same-param",
      correct: true,
    }));
    const evalRes = evaluateMastery(repeatedParams, "module");
    expect(evalRes.uniqueItems).toBe(1);
    expect(evalRes.mastered).toBe(false);
  });

  it("mastery rule: test-out mode allows 1 session when >=8 unique items and >=80% accuracy", () => {
    const singleSession = Array.from({ length: 8 }, (_, i) => ({
      sessionId: "test-out-1",
      paramSignature: `to-${i}`,
      correct: true,
    }));
    expect(evaluateMastery(singleSession, "test-out").mastered).toBe(true);
  });

  it("FSRS: schedules card forward on Good/Easy and increases stability", () => {
    const t0 = new Date("2026-12-17T12:00:00Z");
    const card = createFsrsCard("c1", "t0-arithmetic-fluency", "2+3*4", "14", t0);
    expect(getDueFsrsCards([card], t0)).toHaveLength(1);

    const { card: cGood, intervalDays } = scheduleFsrsCard(card, 3, t0);
    expect(intervalDays).toBeGreaterThanOrEqual(1);
    expect(cGood.state).toBe("review");
    expect(getDueFsrsCards([cGood], t0)).toHaveLength(0);
  });

  it("FSRS: resets interval and increments lapses on Again", () => {
    const t0 = new Date("2026-12-17T12:00:00Z");
    const card = createFsrsCard("c1", "t0-arithmetic-fluency", "2+3*4", "14", t0);
    const { card: cGood, intervalDays } = scheduleFsrsCard(card, 3, t0);

    const tLater = new Date(t0.getTime() + intervalDays * 86_400_000);
    const { card: cAgain, intervalDays: resetDays } = scheduleFsrsCard(cGood, 1, tLater);
    expect(resetDays).toBe(0);
    expect(cAgain.lapses).toBe(1);
    expect(cAgain.state).toBe("relearning");
  });

  it("diagnostic placement: stops at first non-mastered Track 0 module", () => {
    const passItems = Array.from({ length: 8 }, (_, i) => ({
      sessionId: "diag-1",
      paramSignature: `d-${i}`,
      correct: true,
    }));
    const failItems = Array.from({ length: 8 }, (_, i) => ({
      sessionId: "diag-1",
      paramSignature: `f-${i}`,
      correct: i < 4,
    }));

    const placement = computeTrack0Placement([
      { nodeId: "t0-arithmetic-fluency", attempts: passItems },
      { nodeId: "t0-fractions-ratios", attempts: failItems },
    ]);
    expect(placement.masteredNodeIds).toEqual(["t0-arithmetic-fluency"]);
    expect(placement.recommendedStartNodeId).toBe("t0-fractions-ratios");
  });

  it("diagnostic placement: recommends t1-logic-proofs when all Track 0 modules pass", () => {
    const t0Nodes = [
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
    const passItems = Array.from({ length: 8 }, (_, i) => ({
      sessionId: "diag-all",
      paramSignature: `ok-${i}`,
      correct: true,
    }));
    const placement = computeTrack0Placement(t0Nodes.map((nodeId) => ({ nodeId, attempts: passItems })));
    expect(placement.masteredNodeIds).toEqual(t0Nodes);
    expect(placement.recommendedStartNodeId).toBe("t1-logic-proofs");
  });

  it("test-out gating: generates 8 unique items for every Track 0 node and disables fallback for Track 1-6", () => {
    const t0Nodes = [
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
    for (const nodeId of t0Nodes) {
      expect(hasDomainGenerator(nodeId)).toBe(true);
      const items = generateParameterizedItems(nodeId, 101, 8);
      expect(items).toHaveLength(8);
      expect(new Set(items.map((i) => i.paramSignature)).size).toBe(8);
      expect(items.every((i) => Boolean(i.objectiveId))).toBe(true);
    }

    expect(hasDomainGenerator("t6-capstone-audit")).toBe(false);
    expect(generateParameterizedItems("t6-capstone-audit", 101, 8)).toEqual([]);
  });
});
