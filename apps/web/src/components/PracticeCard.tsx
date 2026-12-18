import { useEffect, useState } from "react";
import type { ExercisePack } from "@fundamentos/content-schema";
import { hasDomainGenerator } from "@fundamentos/core";
import { questions } from "@/lib/questions";
import { useApp } from "./AppShell";

type Mode = "module" | "practice" | "test-out";

export function PracticeCard({ pack, onPass }: { pack: ExercisePack; onPass: () => Promise<void> }) {
  const { t, locale } = useApp();
  const [mode, setMode] = useState<Mode>(hasDomainGenerator(pack.nodeId) ? "practice" : "module");
  const [seed, setSeed] = useState(() =>
    Array.from(pack.lessonId).reduce((s, c) => (31 * s + c.charCodeAt(0)) >>> 0, 0),
  );
  useEffect(() => {
    setSeed(crypto.getRandomValues(new Uint32Array(1))[0]!);
  }, []);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [hints, setHints] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [busy, setBusy] = useState(false);
  const [checked, setChecked] = useState(false);
  const guided = mode === "module";
  const exam = mode === "test-out";
  const items = guided ? pack.exercises : questions(pack.nodeId, seed);
  const item = items[index]!;
  const last = index === items.length - 1;
  function reset(next: number) {
    setIndex(next);
    setAnswer("");
    setHints(0);
    setFeedback("");
    setChecked(false);
  }
  function start(next: Mode) {
    setMode(next);
    setSeed(crypto.getRandomValues(new Uint32Array(1))[0]!);
    reset(0);
  }
  async function submit() {
    if (busy || checked || !answer.trim()) return;
    setBusy(true);
    try {
      const res = await fetch("/api/practice/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, seed, index, lessonId: pack.lessonId, userLatex: answer }),
      });
      if (!res.ok) throw Error();
      const { check, mastery } = await res.json();
      setFeedback(
        (check.ok ? t("correctMsg") : guided ? t("incorrectMsg") : "Resposta incorreta.") +
          (exam ? " · " + mastery.correctCount + "/" + mastery.uniqueItems + " acertos" : "") +
          (mastery.mastered ? " · " + t("statusMastered") : ""),
      );
      setChecked(exam || check.ok);
      if (!exam && check.ok && (guided || "hint" in item)) await onPass();
    } catch {
      setFeedback("Falha ao verificar a resposta. Tente novamente.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="card" id="practice">
      <h2>Prática</h2>
      {hasDomainGenerator(pack.nodeId) && (
        <div className="actions">
          {(["module", "practice", "test-out"] as const).map((m, i) => (
            <button
              key={m}
              className="btn-secondary"
              aria-pressed={m === mode}
              disabled={busy || m === mode}
              onClick={() => start(m)}
            >
              {["Guiada", "Desafio do módulo", "Test-out"][i]}
            </button>
          ))}
        </div>
      )}
      {!guided && !exam && (
        <p>
          Acerte um problema de aplicação (1 ou 5) ou uma questão guiada para cumprir a prática da lição.
          Se precisar, volte à <a href="#theory">teoria</a> ou faça a prática guiada da lição.
        </p>
      )}
      <p className="meta">
        Questão {index + 1} de {items.length}
      </p>
      <progress value={index + Number(checked)} max={items.length} aria-label="Progresso da série" />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void submit();
        }}
      >
        <label className="question">
          {locale === "en" && "promptEn" in item ? item.promptEn : item.promptPtBR}
          <input
            value={answer}
            required
            disabled={busy || checked}
            autoComplete="off"
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Sua resposta"
          />
        </label>
        <div className="actions">
          {!checked && (
            <button className="btn" disabled={busy || !answer.trim()}>
              {t("checkAnswer")}
            </button>
          )}
          {guided && !checked && (
            <button
              type="button"
              className="btn-secondary"
              disabled={busy || hints >= pack.exercises[index]!.hintsPtBR.length}
              onClick={() => setHints(hints + 1)}
            >
              {t("showHint")}
            </button>
          )}
          {(!exam || checked) && (!last || !guided || items.length > 1) && (
            <button
              type="button"
              disabled={busy}
              className={checked ? "btn" : "btn-secondary"}
              onClick={() => (last ? start(mode) : reset(index + 1))}
            >
              {last ? "Nova série" : "Próxima questão"}
            </button>
          )}
        </div>
      </form>
      {!exam && "hint" in item && (
        <details key={item.paramSignature}>
          <summary>Como começar?</summary>
          <p>{item.hint}</p>
          <details>
            <summary>Ver um exemplo com outros valores</summary>
            <p>{item.example}</p>
          </details>
          <p>
            <a href="#explore">Explorar visualmente</a> · <a href="#theory">Rever a explicação</a>
          </p>
        </details>
      )}
      {guided &&
        pack.exercises[index]!.hintsPtBR.slice(0, hints).map((hint, i) => <p key={i}>{hint}</p>)}
      <p role="status">{feedback}</p>
    </section>
  );
}
