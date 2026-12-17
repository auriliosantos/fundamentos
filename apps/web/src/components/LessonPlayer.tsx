"use client";

import React, { useState } from "react";
import { checkMath, type MathForm } from "@fundamentos/math-engine";
import type { ExercisePack, LessonFrontmatter } from "@fundamentos/content-schema";
import { useApp } from "@/components/AppShell";
import { InteractiveVisual } from "@/components/InteractiveVisual";

export function LessonPlayer({
  frontmatter,
  body,
  exercises,
}: {
  frontmatter: LessonFrontmatter;
  body: string;
  exercises: ExercisePack;
}) {
  const { locale, t } = useApp();
  const [answer, setAnswer] = useState("");
  const [hintIdx, setHintIdx] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [selectedStep, setSelectedStep] = useState<number>(0);
  const [selectedError, setSelectedError] = useState<string>(exercises.auditAi.errorTypes[0] ?? "");
  const [auditResult, setAuditResult] = useState<string | null>(null);

  const ex = exercises.exercises[0]!;
  const refCase = ex.referenceCases[0]!;

  async function handlePracticeSubmit(e: React.FormEvent) {
    e.preventDefault();
    const localCheck = checkMath(answer, refCase.expectedLatex, ex.form as MathForm);
    setFeedback(localCheck.ok ? t("correctMsg") : `${t("incorrectMsg")} (${localCheck.reason ?? ""})`);

    await fetch("/api/practice/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nodeId: frontmatter.nodeId,
        sessionId: `web-${new Date().toISOString().slice(0, 10)}`,
        paramSignature: `${ex.id}-${answer.trim()}`,
        userLatex: answer,
        expectedLatex: refCase.expectedLatex,
        form: ex.form,
      }),
    });
  }

  function handleAuditSubmit(e: React.FormEvent) {
    e.preventDefault();
    const ok =
      selectedStep === exercises.auditAi.faultyStepIndex &&
      selectedError === exercises.auditAi.correctErrorType;
    setAuditResult(
      ok ? `${t("auditPass")} ${exercises.auditAi.explanationPtBR}` : t("auditFail")
    );
  }

  return (
    <article style={{ display: "grid", gap: "1rem" }}>
      <header className="card">
        <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
          {frontmatter.nodeId} • {frontmatter.estimatedMinutes} min
        </div>
        <h1 style={{ margin: "0.25rem 0" }}>
          {locale === "pt-BR" ? frontmatter.title.ptBR : frontmatter.title.en}
        </h1>
        <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
          Fontes: {frontmatter.sources.map((s) => s.section).join(" | ")}
        </div>
      </header>

      <InteractiveVisual type={frontmatter.visual} />

      <section className="card" style={{ whiteSpace: "pre-wrap" }}>
        {body}
      </section>

      <section className="card">
        <h2>Prática Auto-Corrigida ({ex.form})</h2>
        <p>{ex.promptPtBR}</p>
        <form onSubmit={handlePracticeSubmit} style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <input
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Ex: \frac{3}{4} ou 14"
            aria-label="Math answer"
            style={{ padding: "0.45rem 0.6rem", minWidth: "240px" }}
          />
          <button type="submit" className="btn">{t("checkAnswer")}</button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setHintIdx((i) => Math.min(ex.hintsPtBR.length, i + 1))}
          >
            {t("showHint")}
          </button>
        </form>
        {hintIdx > 0 && (
          <ul style={{ marginTop: "0.5rem", color: "var(--text-muted)" }}>
            {ex.hintsPtBR.slice(0, hintIdx).map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        )}
        {feedback && <p style={{ fontWeight: 600 }}>{feedback}</p>}
      </section>

      <section className="card">
        <h2>{t("auditTitle")}</h2>
        <p>{exercises.auditAi.promptPtBR}</p>
        <ol>
          {exercises.auditAi.aiSteps.map((st, idx) => (
            <li key={idx} style={{ marginBottom: "0.35rem" }}>
              <label style={{ cursor: "pointer" }}>
                <input
                  type="radio"
                  name="audit-step"
                  checked={selectedStep === idx}
                  onChange={() => setSelectedStep(idx)}
                />{" "}
                {st}
              </label>
            </li>
          ))}
        </ol>
        <form onSubmit={handleAuditSubmit} style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", alignItems: "center" }}>
          <label>
            {t("auditPrompt")}{" "}
            <select
              value={selectedError}
              onChange={(e) => setSelectedError(e.target.value)}
              style={{ padding: "0.4rem" }}
            >
              {exercises.auditAi.errorTypes.map((et) => (
                <option key={et} value={et}>{et}</option>
              ))}
            </select>
          </label>
          <button type="submit" className="btn">{t("auditVerify")}</button>
        </form>
        {auditResult && <p style={{ fontWeight: 600 }}>{auditResult}</p>}
      </section>
    </article>
  );
}
