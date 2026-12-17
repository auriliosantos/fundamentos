export type FsrsRating = 1 | 2 | 3 | 4; // 1=Again, 2=Hard, 3=Good, 4=Easy

export type FsrsState = "new" | "learning" | "review" | "relearning";

export interface FsrsCard {
  id: string;
  nodeId: string;
  prompt: string;
  answer: string;
  state: FsrsState;
  stability: number;
  difficulty: number;
  reps: number;
  lapses: number;
  dueAt: string; // ISO timestamp
  lastReviewedAt?: string;
}

const DEFAULT_WEIGHTS = {
  initialStability: { 1: 0.4, 2: 1.2, 3: 3.0, 4: 7.0 } as Record<FsrsRating, number>,
  initialDifficulty: { 1: 7.5, 2: 6.0, 3: 4.5, 4: 3.0 } as Record<FsrsRating, number>,
};

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function createFsrsCard(
  id: string,
  nodeId: string,
  prompt: string,
  answer: string,
  now: Date = new Date()
): FsrsCard {
  return {
    id,
    nodeId,
    prompt,
    answer,
    state: "new",
    stability: 0,
    difficulty: 5.0,
    reps: 0,
    lapses: 0,
    dueAt: now.toISOString(),
  };
}

/**
 * Schedules the next review for a card using an FSRS-inspired stability/difficulty model.
 */
export function scheduleFsrsCard(
  card: FsrsCard,
  rating: FsrsRating,
  now: Date = new Date()
): { card: FsrsCard; intervalDays: number } {
  const prevElapsedDays = card.lastReviewedAt
    ? Math.max(0, (now.getTime() - new Date(card.lastReviewedAt).getTime()) / 86_400_000)
    : 0;

  let nextStability: number;
  let nextDifficulty: number;
  let nextState: FsrsState;
  let nextLapses = card.lapses;

  if (card.state === "new") {
    nextStability = DEFAULT_WEIGHTS.initialStability[rating];
    nextDifficulty = DEFAULT_WEIGHTS.initialDifficulty[rating];
    nextState = rating === 1 ? "learning" : "review";
    if (rating === 1) nextLapses += 1;
  } else if (rating === 1) {
    nextStability = Math.max(0.4, card.stability * 0.45);
    nextDifficulty = clamp(card.difficulty + 0.8, 1.0, 10.0);
    nextState = "relearning";
    nextLapses += 1;
  } else {
    const retrievability = Math.exp(Math.log(0.9) * (prevElapsedDays / Math.max(0.5, card.stability)));
    const ratingFactor = rating === 2 ? 1.2 : rating === 3 ? 2.1 : 2.9;
    const difficultyFactor = (11 - card.difficulty) / 6;
    nextStability = Math.max(
      card.stability + 0.5,
      card.stability * (1 + (ratingFactor - 1) * difficultyFactor * (1.2 - retrievability * 0.4))
    );
    const diffDelta = rating === 2 ? 0.3 : rating === 3 ? -0.15 : -0.5;
    nextDifficulty = clamp(card.difficulty + diffDelta, 1.0, 10.0);
    nextState = "review";
  }

  const intervalDays =
    rating === 1 ? 0 : Math.max(1, Math.round(nextStability));
  const dueMs =
    rating === 1
      ? now.getTime() + 10 * 60_000 // 10 minutes for Again
      : now.getTime() + intervalDays * 86_400_000;

  return {
    intervalDays,
    card: {
      ...card,
      state: nextState,
      stability: Number(nextStability.toFixed(3)),
      difficulty: Number(nextDifficulty.toFixed(3)),
      reps: card.reps + 1,
      lapses: nextLapses,
      lastReviewedAt: now.toISOString(),
      dueAt: new Date(dueMs).toISOString(),
    },
  };
}

export function getDueFsrsCards(cards: readonly FsrsCard[], now: Date = new Date()): FsrsCard[] {
  const nowMs = now.getTime();
  return cards
    .filter((c) => new Date(c.dueAt).getTime() <= nowMs)
    .sort((a, b) => new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime());
}
