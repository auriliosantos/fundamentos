"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AuditCard } from "./AuditCard";
import { PracticeCard } from "./PracticeCard";
import { hasDomainGenerator, MASTERY_MIN_UNIQUE_ITEMS } from "@fundamentos/core";
import type { ExercisePack, LessonFrontmatter } from "@fundamentos/content-schema";
import { useApp } from "@/components/AppShell";
import { InteractiveVisual } from "@/components/InteractiveVisual";

const predictions: Record<LessonFrontmatter["visual"], string> = {
  "number-line":
    "Se você subtrair um número negativo, em que direção vai andar? Inverta o sinal e confira.",
  "pemdas-tree":
    "Qual resultado muda com os parênteses? Preveja o primeiro cálculo de cada lado antes de avançar.",
  "fraction-bar": "Como manter a mesma parte pintada ao dobrar o número de divisões?",
  "ratio-scale": "Qual grupo cresce mais em quantidade quando os dois dobram? E a proporção?",
  "percent-grid": "Quantas linhas inteiras e quantos quadrados avulsos representam 37%?",
  "scientific-scale":
    "Quanto o ponto se desloca quando o expoente aumenta uma unidade? E quando a mantissa dobra?",
  "area-model": "Quais retângulos produzem os termos em x? E qual parte representa a constante?",
  "inequality-ray": "O que acontece com o lado pintado quando o coeficiente muda de sinal?",
  "cartesian-line": "Qual parâmetro desloca a reta sem girá-la?",
  "parabola-explorer": "Como deslocar o vértice sem alterar a abertura?",
  "exp-log-curve": "O que acontece com as curvas quando você troca os eixos de lugar?",
  "unit-circle": "Em qual quadrante o seno é positivo e o cosseno negativo?",
  "complex-plane": "Como mudar o sinal da parte imaginária sem mudar a distância à origem?",
  "vector-2d": "Se as componentes trocarem de posição, o comprimento muda?",
  "tangent-explorer": "Em que ponto a tangente fica horizontal?",
  "matrix-transform": "O que acontece com a área quando apenas uma dimensão dobra?",
  "distribution-curve": "Qual parâmetro espalha a curva sem deslocar seu centro?",
};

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
  body: React.ReactNode;
  exercises: ExercisePack;
  initiallyCompleted?: boolean;
  nodeMastered?: boolean;
  nodeStaticItems?: number;
  initialEssay?: { essayText: string; checkedCriteria: Record<number, boolean> } | null;
  prevLesson?: NavLesson | null;
  nextLesson?: NavLesson | null;
}) {
  const { locale, t } = useApp();
  const [focus, setFocus] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const hasGenerator = hasDomainGenerator(frontmatter.nodeId);
  const uniqueItemsAvailable = hasGenerator
    ? Math.max(nodeStaticItems, MASTERY_MIN_UNIQUE_ITEMS)
    : nodeStaticItems;
  const isNodeMasterable = uniqueItemsAvailable >= MASTERY_MIN_UNIQUE_ITEMS;
  const [practicePassed, setPracticePassed] = useState(initiallyCompleted);
  const [auditPassed, setAuditPassed] = useState(initiallyCompleted);
  const [completed, setCompleted] = useState(initiallyCompleted);
  const [essayText, setEssayText] = useState(initialEssay?.essayText ?? "");
  const [checkedCriteria, setCheckedCriteria] = useState<Record<number, boolean>>(
    initialEssay?.checkedCriteria ?? {},
  );
  const [showAnswerKey, setShowAnswerKey] = useState(false);
  const [essaySavedMsg, setEssaySavedMsg] = useState<string | null>(null);

  async function markCompletedIfReady(nextPractice: boolean, nextAudit: boolean) {
    if (!nextPractice || !nextAudit || completed) return;
    try {
      const res = await fetch("/api/lessons/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId: frontmatter.id, nodeId: frontmatter.nodeId }),
      });
      if (!res.ok) throw Error();
      setSaveFailed(false);
      setCompleted(true);
    } catch {
      setSaveFailed(true);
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
    <article className={focus ? "lesson focused" : "lesson"}>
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
          exigidos pela regra de maestria (≥ 8). Test-out desabilitado até haver gerador específico de
          domínio.
        </div>
      )}
      <header className="card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "0.5rem",
          }}
        >
          <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
            {frontmatter.nodeId} • {frontmatter.estimatedMinutes} min
          </div>
          {completed && <span className="badge">✓ {t("lessonCompleted")}</span>}
        </div>
        <h1 style={{ margin: "0.25rem 0" }}>
          {locale === "pt-BR" ? frontmatter.title.ptBR : frontmatter.title.en}
        </h1>
        <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
          Fontes: {frontmatter.sources.map((s) => s.section).join(" | ")}
        </div>
      </header>

      <nav className="actions lesson-nav" aria-label="Etapas">
        {!focus && (
          <>
            <a href="#explore">Explorar</a>
            <a href="#theory">Teoria</a>
            <a href="#practice">Prática</a>
            <a href="#audit">Audit the AI</a>
          </>
        )}
        <button className="btn-secondary" aria-pressed={focus} onClick={() => setFocus(!focus)}>
          {focus ? "Sair do foco" : "Modo foco"}
        </button>
      </nav>
      <section id="explore">
        <h2>Antes de calcular</h2>
        <p>{predictions[frontmatter.visual]}</p>
        <InteractiveVisual type={frontmatter.visual} />
      </section>
      <section id="theory" className="card prose">
        {body}
      </section>

      <PracticeCard
        pack={exercises}
        onPass={async () => {
          setPracticePassed(true);
          await markCompletedIfReady(true, auditPassed);
        }}
      />
      <AuditCard
        audit={exercises.auditAi}
        onPass={async () => {
          setAuditPassed(true);
          await markCompletedIfReady(practicePassed, true);
        }}
      />
      {saveFailed && (
        <div role="alert">
          Falha ao salvar a conclusão.{" "}
          <button
            className="btn-secondary"
            onClick={() => markCompletedIfReady(practicePassed, auditPassed)}
          >
            Tentar novamente
          </button>
        </div>
      )}

      {exercises.rubricEssay && (
        <section className="card">
          <h2>Ensaio de Raciocínio e Autoavaliação (Rubrica)</h2>
          {!(completed || nodeMastered) ? (
            <p style={{ color: "var(--text-muted)" }}>
              🔒 Desbloqueado após concluir a prática determinística e o Audit the AI desta lição (ou
              dominar o módulo).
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
              {essaySavedMsg && (
                <p style={{ color: "var(--success)", fontWeight: 600 }}>{essaySavedMsg}</p>
              )}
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
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.75rem",
        }}
      >
        <div>
          {prevLesson && (
            <Link href={`/lessons/${prevLesson.id}`} className="btn-secondary">
              ← {t("prevLesson")}
            </Link>
          )}
        </div>
        <Link href="/" className="btn-secondary">
          {t("backToMap")}
        </Link>
        <div>
          {nextLesson && (
            <Link href={`/lessons/${nextLesson.id}`} className="btn">
              {t("nextLesson")}: {locale === "pt-BR" ? nextLesson.title.ptBR : nextLesson.title.en} →
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}
