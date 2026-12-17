"use client";

import React, { useState } from "react";
import Link from "next/link";
import { checkMath, type MathForm } from "@fundamentos/math-engine";
import { generateParameterizedItems, hasDomainGenerator, MASTERY_MIN_UNIQUE_ITEMS } from "@fundamentos/core";
import type { ExercisePack, LessonFrontmatter } from "@fundamentos/content-schema";
import { useApp } from "@/components/AppShell";
import { InteractiveVisual } from "@/components/InteractiveVisual";

interface NavLesson {
  id: string;
  title: { ptBR: string; en: string };
}

export function LessonPlayer({
  frontmatter,
  body,
  exercises,
  initiallyCompleted = false,
  nodeMastered = false,
  nodeStaticItems = 0,
  initialEssay = null,
  prevLesson = null,
  nextLesson = null,
}: {
  frontmatter: LessonFrontmatter;
  body: string;
  exercises: ExercisePack;
  initiallyCompleted?: boolean;
  nodeMastered?: boolean;
  nodeStaticItems?: number;
  initialEssay?: { essayText: string; checkedCriteria: Record<number, boolean> } | null;
  prevLesson?: NavLesson | null;
  nextLesson?: NavLesson | null;
}) {
  const { locale, t } = useApp();
  const [exIndex, setExIndex] = useState(0);
  const [testOutMode, setTestOutMode] = useState(false);
  const hasGenerator = hasDomainGenerator(frontmatter.nodeId);
  const uniqueItemsAvailable = hasGenerator
    ? Math.max(nodeStaticItems, MASTERY_MIN_UNIQUE_ITEMS)
    : nodeStaticItems;
  const isNodeMasterable = uniqueItemsAvailable >= MASTERY_MIN_UNIQUE_ITEMS;
  const [testOutItems] = useState(() => generateParameterizedItems(frontmatter.nodeId, 2026, 8));
  const [testOutIdx, setTestOutIdx] = useState(0);
  const [testOutFeedback, setTestOutFeedback] = useState<string | null>(null);
  const [answer, setAnswer] = useState("");
  const [hintIdx, setHintIdx] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [practicePassed, setPracticePassed] = useState(initiallyCompleted);
  const [selectedStep, setSelectedStep] = useState<number>(0);
  const [selectedError, setSelectedError] = useState<string>(exercises.auditAi.errorTypes[0] ?? "");
  const [auditResult, setAuditResult] = useState<string | null>(null);
  const [auditPassed, setAuditPassed] = useState(initiallyCompleted);
  const [completed, setCompleted] = useState(initiallyCompleted);
  const [essayText, setEssayText] = useState(initialEssay?.essayText ?? "");
  const [checkedCriteria, setCheckedCriteria] = useState<Record<number, boolean>>(
    initialEssay?.checkedCriteria ?? {}
  );
  const [showAnswerKey, setShowAnswerKey] = useState(false);
  const [essaySavedMsg, setEssaySavedMsg] = useState<string | null>(null);

  const ex = exercises.exercises[exIndex] ?? exercises.exercises[0]!;
  const refCase = ex.referenceCases[0]!;
  const activeTestOutItem = testOutItems[testOutIdx];

  async function markCompletedIfReady(nextPractice: boolean, nextAudit: boolean) {
    if (nextPractice && nextAudit && !completed) {
      setCompleted(true);
      await fetch("/api/lessons/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId: frontmatter.id, nodeId: frontmatter.nodeId }),
      });
    }
  }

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

    if (localCheck.ok) {
      setPracticePassed(true);
      await markCompletedIfReady(true, auditPassed);
    }
  }

  async function handleTestOutSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!activeTestOutItem) return;
    const localCheck = checkMath(answer, activeTestOutItem.expectedLatex, activeTestOutItem.form as MathForm);
    const res = await fetch("/api/practice/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nodeId: frontmatter.nodeId,
        sessionId: "test-out-session",
        paramSignature: activeTestOutItem.paramSignature,
        userLatex: answer,
        expectedLatex: activeTestOutItem.expectedLatex,
        form: activeTestOutItem.form,
        mode: "test-out",
      }),
    });
    const data = (await res.json()) as { mastery?: { mastered: boolean; uniqueItems: number; accuracy: number } };
    const statusText = localCheck.ok ? t("correctMsg") : t("incorrectMsg");
    setTestOutFeedback(
      `${statusText} (${data.mastery?.uniqueItems ?? testOutIdx + 1}/8, ${Math.round((data.mastery?.accuracy ?? 0) * 100)}%)` +
        (data.mastery?.mastered ? " — Módulo dominado via Test-Out!" : "")
    );
    setAnswer("");
    if (testOutIdx < testOutItems.length - 1) {
      setTestOutIdx((i) => i + 1);
    }
  }

  async function handleAuditSubmit(e: React.FormEvent) {
    e.preventDefault();
    const ok =
      selectedStep === exercises.auditAi.faultyStepIndex &&
      selectedError === exercises.auditAi.correctErrorType;
    setAuditResult(
      ok ? `${t("auditPass")} ${exercises.auditAi.explanationPtBR}` : t("auditFail")
    );
    if (ok) {
      setAuditPassed(true);
      await markCompletedIfReady(practicePassed, true);
    }
  }

  async function handleSaveEssay() {
    const res = await fetch("/api/lessons/essay", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        lessonId: frontmatter.id,
        nodeId: frontmatter.nodeId,
        essayText,
        checkedCriteria,
      }),
    });
    if (res.ok) {
      setEssaySavedMsg("Autoavaliação salva localmente no SQLite.");
    }
  }

  return (
    <article style={{ display: "grid", gap: "1rem" }}>
      {frontmatter.status === "draft" && (
        <div
          role="alert"
          className="card"
          style={{ borderColor: "var(--warn)", color: "var(--warn)", fontWeight: 700 }}
        >
          ⚠ não revisado — esta lição ainda está em status <code>draft</code> e aguarda revisão conforme{" "}
          <code>docs/content-review-checklist.md</code>.
        </div>
      )}
      {!isNodeMasterable && (
        <div className="card" style={{ borderColor: "var(--warn)", fontSize: "0.9rem" }}>
          ⚠ Módulo não dominável: possui {uniqueItemsAvailable}/{MASTERY_MIN_UNIQUE_ITEMS} itens únicos
          exigidos pela regra de maestria (≥ 8). Test-out desabilitado até haver gerador específico de domínio.
        </div>
      )}
      <header className="card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
          <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
            {frontmatter.nodeId} • {frontmatter.estimatedMinutes} min
          </div>
          {completed && (
            <span
              style={{
                fontSize: "0.8rem",
                fontWeight: 700,
                color: "var(--success)",
                border: "1px solid var(--success)",
                borderRadius: "999px",
                padding: "0.15rem 0.6rem",
              }}
            >
              ✓ {t("lessonCompleted")}
            </span>
          )}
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
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
          <h2 style={{ margin: 0 }}>
            {testOutMode ? `Test-Out (${testOutIdx + 1}/8)` : `Prática Auto-Corrigida (${exIndex + 1}/${exercises.exercises.length} • ${ex.form})`}
          </h2>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            {!testOutMode && exercises.exercises.length > 1 && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setExIndex((i) => (i + 1) % exercises.exercises.length);
                  setAnswer("");
                  setFeedback(null);
                  setHintIdx(0);
                }}
              >
                Próximo exercício
              </button>
            )}
            <button
              type="button"
              className="btn-secondary"
              disabled={!hasGenerator}
              title={!hasGenerator ? "Test-out desabilitado: módulo sem gerador específico de domínio" : undefined}
              onClick={() => {
                setTestOutMode((m) => !m);
                setAnswer("");
                setFeedback(null);
                setTestOutFeedback(null);
              }}
            >
              {!hasGenerator
                ? "Test-Out desabilitado"
                : testOutMode
                  ? "Voltar à prática"
                  : "Modo Test-Out (8 itens)"}
            </button>
          </div>
        </div>
        {testOutMode && activeTestOutItem ? (
          <>
            <p>{locale === "pt-BR" ? activeTestOutItem.promptPtBR : activeTestOutItem.promptEn}</p>
            <form onSubmit={handleTestOutSubmit} style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              <input
                type="text"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Resposta..."
                aria-label="Test-out answer"
                style={{ padding: "0.45rem 0.6rem", minWidth: "240px" }}
              />
              <button type="submit" className="btn">{t("checkAnswer")}</button>
            </form>
            {testOutFeedback && <p style={{ fontWeight: 600 }}>{testOutFeedback}</p>}
          </>
        ) : (
          <>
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
          </>
        )}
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

      {exercises.rubricEssay && (
        <section className="card">
          <h2>Ensaio de Raciocínio e Autoavaliação (Rubrica)</h2>
          {!(completed || nodeMastered) ? (
            <p style={{ color: "var(--text-muted)" }}>
              🔒 Desbloqueado após concluir a prática determinística e o Audit the AI desta lição (ou dominar o módulo).
            </p>
          ) : (
            <>
              <p>{exercises.rubricEssay.promptPtBR}</p>
              <textarea
                rows={4}
                value={essayText}
                onChange={(e) => setEssayText(e.target.value)}
                placeholder="Escreva sua justificativa técnica antes de conferir a rubrica..."
                style={{ width: "100%", padding: "0.5rem", marginBottom: "0.75rem" }}
              />
              <ul style={{ listStyle: "none", paddingLeft: 0 }}>
                {exercises.rubricEssay.rubricCriteria.map((c, idx) => (
                  <li key={idx} style={{ marginBottom: "0.35rem" }}>
                    <label style={{ cursor: "pointer" }}>
                      <input
                        type="checkbox"
                        checked={Boolean(checkedCriteria[idx])}
                        onChange={(e) =>
                          setCheckedCriteria((prev) => ({ ...prev, [idx]: e.target.checked }))
                        }
                      />{" "}
                      {c}
                    </label>
                  </li>
                ))}
              </ul>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                <button type="button" className="btn" onClick={handleSaveEssay}>
                  Salvar autoavaliação
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowAnswerKey((s) => !s)}
                >
                  {showAnswerKey ? "Ocultar gabarito comentado" : "Ver gabarito comentado"}
                </button>
              </div>
              {essaySavedMsg && <p style={{ color: "var(--success)", fontWeight: 600 }}>{essaySavedMsg}</p>}
              {showAnswerKey && (
                <p style={{ marginTop: "0.75rem", color: "var(--success)" }}>
                  {exercises.rubricEssay.answerKeyPtBR}
                </p>
              )}
            </>
          )}
        </section>
      )}

      {completed && (
        <section className="card" style={{ borderColor: "var(--success)" }}>
          <strong style={{ color: "var(--success)" }}>✓ {t("lessonCompleted")}</strong>
        </section>
      )}

      <nav
        aria-label="Lesson navigation"
        className="card"
        style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}
      >
        <div>
          {prevLesson && (
            <Link href={`/lessons/${prevLesson.id}`} className="btn-secondary" style={{ textDecoration: "none" }}>
              ← {t("prevLesson")}
            </Link>
          )}
        </div>
        <Link href="/" className="btn-secondary" style={{ textDecoration: "none" }}>
          {t("backToMap")}
        </Link>
        <div>
          {nextLesson && (
            <Link href={`/lessons/${nextLesson.id}`} className="btn" style={{ textDecoration: "none" }}>
              {t("nextLesson")}: {locale === "pt-BR" ? nextLesson.title.ptBR : nextLesson.title.en} →
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}
