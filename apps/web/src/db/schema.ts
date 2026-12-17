import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const attempts = sqliteTable("attempts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  nodeId: text("node_id").notNull(),
  sessionId: text("session_id").notNull(),
  paramSignature: text("param_signature").notNull(),
  correct: integer("correct", { mode: "boolean" }).notNull(),
  createdAt: text("created_at").notNull(),
});

export const nodeStates = sqliteTable("node_states", {
  nodeId: text("node_id").primaryKey(),
  status: text("status").notNull(), // 'locked' | 'unlocked' | 'mastered'
  masteredAt: text("mastered_at"),
});

export const lessonCompletions = sqliteTable("lesson_completions", {
  lessonId: text("lesson_id").primaryKey(),
  nodeId: text("node_id").notNull(),
  completedAt: text("completed_at").notNull(),
});

export const fsrsCards = sqliteTable("fsrs_cards", {
  id: text("id").primaryKey(),
  nodeId: text("node_id").notNull(),
  prompt: text("prompt").notNull(),
  answer: text("answer").notNull(),
  state: text("state").notNull(),
  stability: real("stability").notNull(),
  difficulty: real("difficulty").notNull(),
  reps: integer("reps").notNull(),
  lapses: integer("lapses").notNull(),
  dueAt: text("due_at").notNull(),
  lastReviewedAt: text("last_reviewed_at"),
});

export const rubricEssays = sqliteTable("rubric_essays", {
  lessonId: text("lesson_id").primaryKey(),
  nodeId: text("node_id").notNull(),
  essayText: text("essay_text").notNull(),
  checkedCriteriaJson: text("checked_criteria_json").notNull(),
  updatedAt: text("updated_at").notNull(),
});
