import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { resolve } from "node:path";
import * as schema from "./schema.js";

let dbInstance: ReturnType<typeof drizzle<typeof schema>> | null = null;

export function getDb() {
  if (dbInstance) return dbInstance;

  const dbPath = process.env.FUNDAMENTOS_DB_PATH || resolve(process.cwd(), "fundamentos.db");
  const sqlite = new Database(dbPath);
  sqlite.pragma("journal_mode = WAL");

  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      node_id TEXT NOT NULL,
      session_id TEXT NOT NULL,
      param_signature TEXT NOT NULL,
      correct INTEGER NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS node_states (
      node_id TEXT PRIMARY KEY,
      status TEXT NOT NULL,
      mastered_at TEXT
    );
    CREATE TABLE IF NOT EXISTS lesson_completions (
      lesson_id TEXT PRIMARY KEY,
      node_id TEXT NOT NULL,
      completed_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS fsrs_cards (
      id TEXT PRIMARY KEY,
      node_id TEXT NOT NULL,
      prompt TEXT NOT NULL,
      answer TEXT NOT NULL,
      state TEXT NOT NULL,
      stability REAL NOT NULL,
      difficulty REAL NOT NULL,
      reps INTEGER NOT NULL,
      lapses INTEGER NOT NULL,
      due_at TEXT NOT NULL,
      last_reviewed_at TEXT
    );
    CREATE TABLE IF NOT EXISTS rubric_essays (
      lesson_id TEXT PRIMARY KEY,
      node_id TEXT NOT NULL,
      essay_text TEXT NOT NULL,
      checked_criteria_json TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);

  dbInstance = drizzle(sqlite, { schema });
  return dbInstance;
}
