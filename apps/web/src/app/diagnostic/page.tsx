"use client";

import { useState } from "react";
import Link from "next/link";
import { TRACK0_ORDERED_MODULES, MASTERY_MIN_UNIQUE_ITEMS } from "@fundamentos/core";
import { questions } from "@/lib/questions";
import { useApp } from "@/components/AppShell";

export default function Diagnostic() {
  const { locale, t } = useApp();
  const [seed, setSeed] = useState<number | null>(null);
  const [rounds, setRounds] = useState<string[][]>([]);
  const [answers, setAnswers] = useState<string[]>([]);
  const [screening, setScreening] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const [done, setDone] = useState("");
  const node = TRACK0_ORDERED_MODULES[rounds.length];
  const items = node && seed !== null ? questions(node, seed) : [];
  const visible = screening ? items.slice(0, 2) : items;
  async function submit() {
    setBusy(true);
    setError(false);
    try {
      const next = [...rounds, answers];
      const res = await fetch("/api/diagnostic/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ seed, rounds: next, screening }),
      });
      if (!res.ok) throw Error();
      const result = await res.json();
      if (screening) {
        if (result.stop) setDone(node!);
        else setScreening(false);
        return;
      }
      if (result.masteredNodeIds.length < next.length || next.length === TRACK0_ORDERED_MODULES.length) {
        setDone(result.recommendedStartNodeId);
      } else {
        setRounds(next);
        setAnswers([]);
        setScreening(true);
        window.scrollTo(0, 0);
      }
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="card reading">
      <h1>{t("navDiagnostic")}</h1>
      {seed === null ? (
        <>
          <p>
            Cada módulo começa com duas questões. Se errar as duas, comece por esse módulo. Caso
            contrário, responda mais seis. Acerte pelo menos sete para avançar. Cada módulo aprovado fica
            salvo.
          </p>
          <button
            className="btn"
            onClick={() => setSeed(crypto.getRandomValues(new Uint32Array(1))[0]!)}
          >
            Iniciar diagnóstico
          </button>
        </>
      ) : done ? (
        <p role="status">
          Ponto de partida recomendado <strong>{done}</strong>
        </p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void submit();
          }}
        >
          <h2>
            Módulo {rounds.length + 1} de {TRACK0_ORDERED_MODULES.length}
          </h2>
          <progress
            value={answers.filter((a) => a?.trim()).length}
            max={MASTERY_MIN_UNIQUE_ITEMS}
            aria-label="Questões respondidas"
          />
          {visible.map((item, i) => (
            <label className="question" key={item.paramSignature}>
              {i + 1}. {locale === "pt-BR" ? item.promptPtBR : item.promptEn}
              <input
                required
                disabled={busy || (!screening && i < 2)}
                value={answers[i] ?? ""}
                onChange={(e) => {
                  const updated = [...answers];
                  updated[i] = e.target.value;
                  setAnswers(updated);
                }}
              />
            </label>
          ))}
          <button className="btn" disabled={busy || visible.some((_, i) => !answers[i]?.trim())}>
            {screening ? "Continuar" : "Verificar módulo"}
          </button>
          {error && <p role="alert">Falha ao verificar. Tente novamente.</p>}
        </form>
      )}
      <p>
        <Link href="/">{t("navMap")}</Link>
      </p>
    </section>
  );
}
