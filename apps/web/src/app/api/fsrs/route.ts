import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getDueFsrsCards, scheduleFsrsCard, type FsrsCard, type FsrsRating } from "@fundamentos/core";
import { getDb } from "@/db/client";
import { fsrsCards } from "@/db/schema";

export async function GET() {
  const db = getDb();
  const all = db.select().from(fsrsCards).all() as FsrsCard[];
  const due = getDueFsrsCards(all);
  return NextResponse.json({ due, total: all.length });
}

const ReviewSchema = z.object({
  cardId: z.string().min(1),
  rating: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
});

export async function POST(req: Request) {
  const { cardId, rating } = ReviewSchema.parse(await req.json());
  const db = getDb();
  const found = db.select().from(fsrsCards).where(eq(fsrsCards.id, cardId)).get() as
    | FsrsCard
    | undefined;

  if (!found) {
    return NextResponse.json({ error: "Card not found" }, { status: 404 });
  }

  const { card: updated, intervalDays } = scheduleFsrsCard(found, rating as FsrsRating);
  db.update(fsrsCards)
    .set({
      state: updated.state,
      stability: updated.stability,
      difficulty: updated.difficulty,
      reps: updated.reps,
      lapses: updated.lapses,
      dueAt: updated.dueAt,
      lastReviewedAt: updated.lastReviewedAt,
    })
    .where(eq(fsrsCards.id, cardId))
    .run();

  return NextResponse.json({ card: updated, intervalDays });
}
