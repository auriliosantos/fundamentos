"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { KnowledgeGraph } from "@fundamentos/core";
import { useApp } from "@/components/AppShell";

export default function KnowledgeMapPage() {
  const { locale, t } = useApp();
  const [data, setData] = useState<{
    graph: KnowledgeGraph;
    states: Record<string, string>;
    completedLessons?: string[];
    nodeLessons?: Record<
      string,
      Array<{ id: string; order: number; title: { ptBR: string; en: string }; status?: string }>
    >;
    nodeMasterability?: Record<
      string,
      { uniqueItems: number; requiredItems: number; hasGenerator: boolean; masterable: boolean }
    >;
  } | null>(null);

  const [due, setDue] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    fetch("/api/graph")
      .then((r) => r.json())
      .then(setData)
      .catch(() => setFailed(true));
    fetch("/api/fsrs")
      .then((r) => r.json())
      .then((d) => setDue(d.due.length))
      .catch(() => setDue(null));
  }, []);

  if (failed) return <p role="alert">Não foi possível carregar o mapa.</p>;
  if (!data) return <p>Carregando Mapa de Conhecimento...</p>;

  const { graph, states, completedLessons = [], nodeLessons = {}, nodeMasterability = {} } = data;
  const completedSet = new Set(completedLessons);

  const pt = locale === "pt-BR";
  const eligible = graph.nodes.filter((n) => ["mastered", "unlocked"].includes(states[n.id] ?? ""));
  const next = eligible
    .filter((n) => states[n.id] === "unlocked")
    .flatMap((n) => nodeLessons[n.id] ?? [])
    .find((l) => !completedSet.has(l.id) && l.status !== "draft");
  const mastered = eligible.filter((n) => states[n.id] === "mastered").length;

  return (
    <div>
      <section className="card overview">
        <div>
          <strong className="eyebrow">{pt ? "Plano de estudos" : "Study plan"}</strong>
          <h1>{next ? (pt ? next.title.ptBR : next.title.en) : t("navMap")}</h1>
          <div className="actions">
            {next && (
              <Link className="btn" href={"/lessons/" + next.id}>
                {pt ? "Estudar agora" : "Study now"} →
              </Link>
            )}
            <Link className="btn-secondary" href="/review">
              {t("navReview")} {due ?? ""}
            </Link>
          </div>
        </div>
        <div className="metrics">
          <span>
            <b>{completedSet.size}</b>
            {pt ? "Lições concluídas" : "Lessons completed"}
          </span>
          <span>
            <b>{mastered}</b>
            {pt ? "Módulos dominados" : "Modules mastered"}
          </span>
        </div>
      </section>
      <h2>{t("navMap")}</h2>
      <p className="meta">{t("masteryRule")}</p>
      {graph.tracks.map((track) => {
        const nodes = graph.nodes.filter((n) => n.track === track.id);
        return (
          <details key={track.id} open={track.status !== "backlog"}>
            <summary>
              {pt ? track.title.ptBR : track.title.en} · {nodes.length}
            </summary>
            <div className="modules">
              {nodes.map((node) => {
                const st = states[node.id] ?? "locked";
                const lessons = nodeLessons[node.id] ?? [];
                const count = lessons.filter((l) => completedSet.has(l.id)).length;
                const available = st === "unlocked" || st === "mastered";
                const labels: Record<string, string> = {
                  mastered: t("statusMastered"),
                  unlocked: t("statusUnlocked"),
                  locked: t("statusLocked"),
                  draft: pt ? "Rascunho" : "Draft",
                  backlog: t("statusBacklog"),
                };
                return (
                  <article className="card module" key={node.id} data-state={st}>
                    <div className="row">
                      <span className="badge">{labels[st]}</span>
                      <small>{node.estimatedMinutes} min</small>
                    </div>
                    <h3>{pt ? node.title.ptBR : node.title.en}</h3>
                    <p className="meta">{node.auditFocus}</p>
                    {available && lessons.length > 0 && (
                      <footer>
                        <small>
                          {count}/{lessons.length} {pt ? "lições" : "lessons"}
                        </small>
                        <progress
                          max={lessons.length}
                          value={count}
                          aria-label={pt ? "Lições concluídas" : "Completed lessons"}
                        />
                        <div className="actions">
                          {lessons.map((l, i) => (
                            <Link
                              key={l.id}
                              href={"/lessons/" + l.id}
                              className="btn-secondary"
                              title={pt ? l.title.ptBR : l.title.en}
                              aria-label={
                                (pt ? l.title.ptBR : l.title.en) + (completedSet.has(l.id) ? " ✓" : "")
                              }
                            >
                              {i + 1}
                              {completedSet.has(l.id) && " ✓"}
                            </Link>
                          ))}
                        </div>
                        {nodeMasterability[node.id]?.masterable === false && (
                          <small>
                            {pt ? "Maestria indisponível neste módulo" : "Mastery unavailable"}
                          </small>
                        )}
                      </footer>
                    )}
                  </article>
                );
              })}
            </div>
          </details>
        );
      })}
    </div>
  );
}
