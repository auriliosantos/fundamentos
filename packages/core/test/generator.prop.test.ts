import { describe, expect, it } from "vitest";
import * as fc from "fast-check";
import { checkMath, type MathForm } from "@fundamentos/math-engine";
import {
  DOMAIN_GENERATOR_NODES,
  generateParameterizedItems,
  getGeneratorObjectiveIds,
} from "../src/index.js";

describe("Track 0 generator property-based tests (fast-check, 200+ seeds)", () => {
  for (const nodeId of Array.from(DOMAIN_GENERATOR_NODES)) {
    it(`${nodeId}: passes math-engine form checks, avoids degeneracies, and covers all objectives`, async () => {
      const expectedObjectives = getGeneratorObjectiveIds(nodeId);
      expect(expectedObjectives.length).toBeGreaterThanOrEqual(2);

      await fc.assert(
        fc.property(fc.integer({ min: 1, max: 1_000_000 }), (seed) => {
          const count = Math.max(8, expectedObjectives.length);
          const items = generateParameterizedItems(nodeId, seed, count);
          if (items.length !== count) {
            throw new Error(`Expected ${count} items, got ${items.length}`);
          }

          const sigs = new Set<string>();
          const producedObjs = new Set<string>();

          for (const item of items) {
            if (!item.expectedLatex || /\b(NaN|Infinity|undefined)\b/i.test(item.expectedLatex)) {
              throw new Error(`Degenerate expectedLatex: ${item.expectedLatex}`);
            }
            if (/\b(NaN|Infinity|undefined)\b/i.test(item.promptPtBR)) {
              throw new Error(`Degenerate prompt: ${item.promptPtBR}`);
            }
            sigs.add(item.paramSignature);
            producedObjs.add(item.objectiveId);

            const selfCheck = checkMath(item.expectedLatex, item.expectedLatex, item.form as MathForm);
            if (!selfCheck.ok) {
              throw new Error(`Self check failed for ${item.objectiveId} (${item.expectedLatex}, ${item.form}): ${selfCheck.reason}`);
            }

            if (item.referenceLatex) {
              const refCheck = checkMath(item.expectedLatex, item.referenceLatex, item.form as MathForm);
              if (!refCheck.ok) {
                throw new Error(`Ref check failed for ${item.objectiveId} (${item.expectedLatex} vs ${item.referenceLatex}, ${item.form}): ${refCheck.reason}`);
              }
            }
          }

          if (sigs.size !== count) {
            throw new Error(`Duplicate paramSignatures: ${sigs.size} !== ${count}`);
          }
          for (const objId of expectedObjectives) {
            if (!producedObjs.has(objId)) {
              throw new Error(`Missing objectiveId: ${objId}`);
            }
          }
          return true;
        }),
        { numRuns: 200 }
      );
    }, 20000);
  }
});
