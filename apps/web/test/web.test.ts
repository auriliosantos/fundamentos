import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { hasDomainGenerator } from "@fundamentos/core";

let tmpDir: string;

beforeAll(() => {
  tmpDir = mkdtempSync(join(tmpdir(), "fundamentos-web-test-"));
  process.env.FUNDAMENTOS_DB_PATH = join(tmpDir, "test.db");
});

afterAll(() => {
  try {
    rmSync(tmpDir, { recursive: true, force: true });
  } catch {
    // SQLite handle may remain open on Windows until process exit
  }
});

describe("@fundamentos/web", () => {
  it("defaults server binding to 127.0.0.1 in scripts/serve.mjs", () => {
    const serveScript = readFileSync(resolve(process.cwd(), "scripts/serve.mjs"), "utf8");
    expect(serveScript).toContain('process.env.FUNDAMENTOS_HOST || "127.0.0.1"');
  });

  it("enforces test-out gating and module mastery across sessions", async () => {
    expect(hasDomainGenerator("t0-arithmetic-fluency")).toBe(true);
    expect(hasDomainGenerator("t0-powers-roots")).toBe(true);
    expect(hasDomainGenerator("t6-capstone-audit")).toBe(false);

    const { POST: submitPractice } = await import("../src/app/api/practice/submit/route");
    const req = new Request("http://127.0.0.1/api/practice/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nodeId: "t0-arithmetic-fluency",
        sessionId: "s1",
        paramSignature: "2+3*4",
        userLatex: "14",
        expectedLatex: "14",
        form: "simplified",
        mode: "module",
      }),
    });
    // The legacy request contains its own answer key and no lesson identity.
    expect((await submitPractice(req)).status).toBe(400);
    const { loadAllLessons } = await import("../src/lib/content");
    const { questions } = await import("../src/lib/questions");
    const lesson = loadAllLessons().find(l => l.frontmatter.nodeId === "t0-arithmetic-fluency")!;
    const item = questions(lesson.frontmatter.nodeId, 42)[0]!;
    const submit = (userLatex: string) => submitPractice(new Request("http://127.0.0.1/api/practice/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        lessonId: lesson.frontmatter.id, seed: 42, index: 0,
        mode: "practice", userLatex, expectedLatex: "999999",
      }),
    }));
    const res = await submit(item.expectedLatex);
    expect(res.status).toBe(200);
    const body = (await res.json()) as { check: { ok: boolean }; mastery: { mastered: boolean; uniqueItems: number } };
    expect(body.check.ok).toBe(true);
    expect(body.mastery.uniqueItems).toBe(1);
    expect(body.mastery.mastered).toBe(false);
    const retry = await (await submit("999999")).json();
    expect(retry.check.ok).toBe(false);
    expect(retry.mastery.uniqueItems).toBe(1);
    expect(retry.mastery.correctCount).toBe(1);
  });

  it("requires distinct diagnostic questions and rejects client-provided scores", async () => {
    const { POST } = await import("../src/app/api/diagnostic/submit/route");
    const send = (body: unknown) => POST(new Request("http://127.0.0.1/api/diagnostic/submit", {
      method: "POST", body: JSON.stringify(body),
    }));
    expect((await send({ results: [] })).status).toBe(400);
    expect((await send({ seed: 1, screening: false, rounds: [["1"]] })).status).toBe(400);
    const triage = await send({ seed: 1, screening: true, rounds: [["999999", "999999"]] });
    expect(await triage.json()).toEqual({ stop: true });
  });

  it("persists rubric essays and gates essay section behind completion/mastery", async () => {
    const { POST: saveEssay } = await import("../src/app/api/lessons/essay/route");
    const res = await saveEssay(
      new Request("http://127.0.0.1/api/lessons/essay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lessonId: "l71-medical-standards-samd",
          nodeId: "t6-medical-standards-samd",
          essayText: "Controle de unidade mg/ug com teste de fronteira.",
          checkedCriteria: { "0": true, "1": true, "2": false },
        }),
      })
    );
    expect(res.status).toBe(200);
    const json = (await res.json()) as { ok: boolean };
    expect(json.ok).toBe(true);

    // Verify LessonPlayer gates rubricEssay behind (completed || nodeMastered)
    const playerSrc = readFileSync(resolve(process.cwd(), "src/components/LessonPlayer.tsx"), "utf8");
    expect(playerSrc).toContain("!(completed || nodeMastered)");
  });

  it("rejects malformed, partial, oversized, and wrong-version JSON imports without touching DB, and supports lossless round-trip", async () => {
    const { GET: exportProgress } = await import("../src/app/api/progress/export/route");
    const { POST: importProgress } = await import("../src/app/api/progress/import/route");

    const beforeRes = await exportProgress();
    const beforePayload = await beforeRes.text();
    const beforeParsed = JSON.parse(beforePayload) as {
      version: number;
      attempts: Array<unknown>;
      rubricEssays: Array<unknown>;
    };
    expect(beforeParsed.version).toBe(1);
    expect(beforeParsed.attempts.length).toBeGreaterThanOrEqual(1);
    expect(beforeParsed.rubricEssays.length).toBeGreaterThanOrEqual(1);

    // 1. Malformed JSON
    const rMalformed = await importProgress(
      new Request("http://127.0.0.1/api/progress/import", { method: "POST", body: "{not-json" })
    );
    expect(rMalformed.status).toBe(400);

    // 2. Partial payload (missing attempts & fsrsCards)
    const rPartial = await importProgress(
      new Request("http://127.0.0.1/api/progress/import", {
        method: "POST",
        body: JSON.stringify({ version: 1, nodeStates: [] }),
      })
    );
    expect(rPartial.status).toBe(400);

    // 3. Wrong version
    const rWrongVer = await importProgress(
      new Request("http://127.0.0.1/api/progress/import", {
        method: "POST",
        body: JSON.stringify({ version: 99, nodeStates: [], attempts: [], fsrsCards: [] }),
      })
    );
    expect(rWrongVer.status).toBe(400);

    // 4. Oversized payload (> 5 MiB)
    const oversized = "x".repeat(5 * 1024 * 1024 + 10);
    const rOversized = await importProgress(
      new Request("http://127.0.0.1/api/progress/import", { method: "POST", body: oversized })
    );
    expect(rOversized.status).toBe(413);

    // Verify DB was NOT touched by any of the 4 rejected imports
    const afterReject = JSON.parse(await (await exportProgress()).text()) as typeof beforeParsed;
    expect(afterReject.attempts).toEqual(beforeParsed.attempts);
    expect(afterReject.rubricEssays).toEqual(beforeParsed.rubricEssays);

    // 5. Lossless round-trip export -> import -> export
    const rOk = await importProgress(
      new Request("http://127.0.0.1/api/progress/import", { method: "POST", body: beforePayload })
    );
    expect(rOk.status).toBe(200);
    const afterRoundTrip = JSON.parse(await (await exportProgress()).text()) as typeof beforeParsed;
    expect(afterRoundTrip.attempts).toEqual(beforeParsed.attempts);
    expect(afterRoundTrip.rubricEssays).toEqual(beforeParsed.rubricEssays);
  });
});
