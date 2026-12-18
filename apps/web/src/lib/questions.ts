import { transfer } from "./transfer";
import { generateParameterizedItems, MASTERY_MIN_UNIQUE_ITEMS } from "@fundamentos/core";

export function questions(nodeId: string, seed: number) {
  const seen = new Set<string>();
  const base = generateParameterizedItems(nodeId, seed, MASTERY_MIN_UNIQUE_ITEMS * 2)
    .filter((item) => {
      if (seen.has(item.promptPtBR)) return false;
      seen.add(item.promptPtBR);
      return true;
    })
    .slice(0, MASTERY_MIN_UNIQUE_ITEMS);
  const applied = transfer(nodeId, seed);
  if (!applied.length) return base;
  return [applied[0]!, ...base.slice(0, 3), applied[1]!, ...base.slice(3, 6)];
}

export function auditOrder(options: string[], seed: number) {
  const choices = [...new Set(options)];
  for (let i = choices.length - 1; i > 0; i--) {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    const j = Math.floor((seed / 4294967296) * (i + 1));
    [choices[i], choices[j]] = [choices[j]!, choices[i]!];
  }
  return choices;
}
