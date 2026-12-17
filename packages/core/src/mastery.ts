export interface AttemptRecord {
  sessionId: string;
  paramSignature: string;
  correct: boolean;
}

export interface MasteryEvaluation {
  mastered: boolean;
  uniqueItems: number;
  correctCount: number;
  accuracy: number;
  distinctSessions: number;
  reasons: string[];
}

export const MASTERY_MIN_ACCURACY = 0.8;
export const MASTERY_MIN_UNIQUE_ITEMS = 8;
export const MASTERY_MIN_SESSIONS = 2;

/**
 * Evaluates mastery using the platform rule:
 * >= 80% accuracy across >= 8 unique (non-repeated parameter set) items.
 * Regular module mastery requires >= 2 distinct sessions; test-out/diagnostic allow 1 session.
 */
export function evaluateMastery(
  attempts: readonly AttemptRecord[],
  mode: "module" | "test-out" | "diagnostic" = "module"
): MasteryEvaluation {
  const bySignature = new Map<string, AttemptRecord>();
  for (const att of attempts) {
    // Keep the first attempt per parameter signature so retries don't inflate score
    if (!bySignature.has(att.paramSignature)) {
      bySignature.set(att.paramSignature, att);
    }
  }

  const uniqueAttempts = Array.from(bySignature.values());
  const uniqueItems = uniqueAttempts.length;
  const correctCount = uniqueAttempts.filter((a) => a.correct).length;
  const accuracy = uniqueItems > 0 ? correctCount / uniqueItems : 0;
  const distinctSessions = new Set(uniqueAttempts.map((a) => a.sessionId)).size;

  const requiredSessions = mode === "module" ? MASTERY_MIN_SESSIONS : 1;
  const reasons: string[] = [];

  if (uniqueItems < MASTERY_MIN_UNIQUE_ITEMS) {
    reasons.push(`Need at least ${MASTERY_MIN_UNIQUE_ITEMS} unique items (got ${uniqueItems})`);
  }
  if (accuracy < MASTERY_MIN_ACCURACY) {
    reasons.push(`Need at least ${MASTERY_MIN_ACCURACY * 100}% accuracy (got ${(accuracy * 100).toFixed(0)}%)`);
  }
  if (distinctSessions < requiredSessions) {
    reasons.push(`Need at least ${requiredSessions} distinct sessions (got ${distinctSessions})`);
  }

  return {
    mastered: reasons.length === 0,
    uniqueItems,
    correctCount,
    accuracy,
    distinctSessions,
    reasons,
  };
}
