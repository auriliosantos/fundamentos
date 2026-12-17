"use client";

import React, { useEffect, useState } from "react";
import type { FsrsCard, FsrsRating } from "@fundamentos/core";
import { useApp } from "@/components/AppShell";

export default function ReviewPage() {
  const { t } = useApp();
  const [due, setDue] = useState<FsrsCard[]>([]);
  const [revealed, setRevealed] = useState(false);

  function loadDue() {
    fetch("/api/fsrs")
      .then((r) => r.json())
      .then((d) => {
        setDue(d.due ?? []);
        setRevealed(false);
      });
  }

  useEffect(() => {
    loadDue();
  }, []);

  async function rate(cardId: string, rating: FsrsRating) {
    await fetch("/api/fsrs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cardId, rating }),
    });
    loadDue();
  }

  const current = due[0];

  return (
    <div className="card">
      <h1>{t("navReview")}</h1>
      <p>
        {t("dueCards")}: <strong>{due.length}</strong>
      </p>
      {!current ? (
        <p>{t("noDueCards")}</p>
      ) : (
        <div className="card">
          <p><strong>{current.prompt}</strong></p>
          {!revealed ? (
            <button type="button" className="btn" onClick={() => setRevealed(true)}>
              {t("showAnswer")}
            </button>
          ) : (
            <div>
              <p>Resposta: <code>{current.answer}</code></p>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                <button type="button" className="btn-secondary" onClick={() => rate(current.id, 1)}>Again (1)</button>
                <button type="button" className="btn-secondary" onClick={() => rate(current.id, 2)}>Hard (2)</button>
                <button type="button" className="btn" onClick={() => rate(current.id, 3)}>Good (3)</button>
                <button type="button" className="btn-secondary" onClick={() => rate(current.id, 4)}>Easy (4)</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
