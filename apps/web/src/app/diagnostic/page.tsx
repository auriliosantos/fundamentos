"use client";

import React, { useState } from "react";
import { checkMath } from "@fundamentos/math-engine";
import { useApp } from "@/components/AppShell";

const DIAG_ITEMS = [
  { nodeId: "t0-arithmetic-fluency", prompt: "2 + 3 * 4 =", expected: "14", form: "simplified" as const },
  { nodeId: "t0-fractions-ratios", prompt: "Simplifique 6/8 (forma irredutível):", expected: "\\frac{3}{4}", form: "lowest-terms" as const },
  { nodeId: "t0-powers-roots", prompt: "Calcule 2^3 * 2^2:", expected: "32", form: "equivalent" as const },
  { nodeId: "t0-algebraic-expressions", prompt: "Fatore x^2 - 9:", expected: "(x-3)(x+3)", form: "factored" as const },
  { nodeId: "t0-linear-equations", prompt: "Resolva 3x - 7 = 14 (valor de x):", expected: "7", form: "equivalent" as const },
  { nodeId: "t0-cartesian-functions", prompt: "Distância entre (0,0) e (3,4):", expected: "5", form: "equivalent" as const },
  { nodeId: "t0-linear-functions", prompt: "Coeficiente angular entre (1,2) e (3,10):", expected: "4", form: "equivalent" as const },
  { nodeId: "t0-quadratic-functions", prompt: "Discriminante de x^2 - 5x + 6 = 0:", expected: "1", form: "equivalent" as const },
  { nodeId: "t0-exp-log-functions", prompt: "Calcule log_2(32):", expected: "5", form: "equivalent" as const },
  { nodeId: "t0-trigonometry", prompt: "Calcule sin^2(1) + cos^2(1):", expected: "1", form: "equivalent" as const },
  { nodeId: "t0-complex-numbers", prompt: "Módulo |z| de z = 3 + 4i:", expected: "5", form: "equivalent" as const },
  { nodeId: "t0-vectors-2d", prompt: "Norma euclidiana de v = (6, 8):", expected: "10", form: "equivalent" as const },
];

export default function DiagnosticPage() {
  const { t } = useApp();
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [result, setResult] = useState<{ masteredNodeIds: string[]; recommendedStartNodeId: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const byNode = new Map<string, Array<{ sessionId: string; paramSignature: string; correct: boolean }>>();

    DIAG_ITEMS.forEach((item, idx) => {
      const ok = checkMath(answers[idx] ?? "", item.expected, item.form).ok;
      const list = byNode.get(item.nodeId) ?? [];
      // In diagnostic, expand to 8 distinct param signatures per module
      for (let k = 0; k < 8; k++) {
        list.push({ sessionId: "diag-web", paramSignature: `diag-${idx}-${k}`, correct: ok });
      }
      byNode.set(item.nodeId, list);
    });

    const results = Array.from(byNode.entries()).map(([nodeId, attempts]) => ({ nodeId, attempts }));
    const res = await fetch("/api/diagnostic/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ results }),
    });
    setResult(await res.json());
  }

  return (
    <div className="card">
      <h1>{t("navDiagnostic")} (Trilha 0)</h1>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "0.75rem" }}>
        {DIAG_ITEMS.map((item, idx) => (
          <label key={idx} style={{ display: "grid", gap: "0.25rem" }}>
            <span>{item.prompt}</span>
            <input
              type="text"
              value={answers[idx] ?? ""}
              onChange={(e) => setAnswers((a) => ({ ...a, [idx]: e.target.value }))}
              style={{ padding: "0.45rem", maxWidth: "260px" }}
            />
          </label>
        ))}
        <button type="submit" className="btn" style={{ width: "fit-content" }}>
          {t("checkAnswer")}
        </button>
      </form>
      {result && (
        <div style={{ marginTop: "1rem" }}>
          <strong>Nós dominados:</strong> {result.masteredNodeIds.join(", ") || "Nenhum"} <br />
          <strong>Ponto de partida recomendado:</strong> {result.recommendedStartNodeId}
        </div>
      )}
    </div>
  );
}
