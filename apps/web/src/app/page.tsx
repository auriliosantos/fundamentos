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
    nodeLessons?: Record<string, Array<{ id: string; order: number; title: { ptBR: string; en: string }; status?: string }>>;
    nodeMasterability?: Record<string, { uniqueItems: number; requiredItems: number; hasGenerator: boolean; masterable: boolean }>;
  } | null>(null);

  useEffect(() => {
    fetch("/api/graph")
      .then((r) => r.json())
      .then(setData);
  }, []);

  if (!data) return <p>Carregando Mapa de Conhecimento...</p>;

  const { graph, states, completedLessons = [], nodeLessons = {}, nodeMasterability = {} } = data;
  const completedSet = new Set(completedLessons);

  return (
    <div>
      <h1>{t("navMap")}</h1>
      <p style={{ color: "var(--text-muted)" }}>{t("masteryRule")}</p>

      {graph.tracks.map((track) => {
        const nodes = graph.nodes.filter((n) => n.track === track.id);
        return (
          <section key={track.id} style={{ marginBottom: "1.5rem" }}>
            <h2>
              {track.id}. {locale === "pt-BR" ? track.title.ptBR : track.title.en}{" "}
              {track.status === "backlog" && (
                <span style={{ fontSize: "0.75rem", color: "var(--warn)" }}>[{t("statusBacklog")}]</span>
              )}
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))",
                gap: "0.75rem",
              }}
            >
              {nodes.map((node) => {
                const st = states[node.id] ?? "locked";
                const lessons = nodeLessons[node.id] ?? [];
                const mInfo = nodeMasterability[node.id];
                return (
                  <article key={node.id} className="card">
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem" }}>
                      <span>{node.estimatedMinutes} min</span>
                      <strong
                        style={{
                          color:
                            st === "mastered"
                              ? "var(--success)"
                              : st === "unlocked"
                                ? "var(--accent)"
                                : "var(--text-muted)",
                        }}
                      >
                        {st === "mastered"
                          ? t("statusMastered")
                          : st === "unlocked"
                            ? t("statusUnlocked")
                            : st === "backlog"
                              ? t("statusBacklog")
                              : st === "draft"
                                ? "⚠ rascunho (draft)"
                                : t("statusLocked")}
                      </strong>
                    </div>
                    <h3 style={{ margin: "0.4rem 0", fontSize: "1rem" }}>
                      {locale === "pt-BR" ? node.title.ptBR : node.title.en}
                    </h3>
                    <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", margin: "0.25rem 0 0.6rem" }}>
                      {node.auditFocus}
                    </p>
                    {mInfo && st !== "backlog" && st !== "draft" && !mInfo.masterable && (
                      <div style={{ fontSize: "0.75rem", color: "var(--warn)", marginBottom: "0.5rem" }}>
                        {locale === "pt-BR"
                          ? `Não dominável (${mInfo.uniqueItems}/${mInfo.requiredItems} itens únicos • Test-out desabilitado)`
                          : `Not masterable (${mInfo.uniqueItems}/${mInfo.requiredItems} unique items • Test-out disabled)`}
                      </div>
                    )}
                    {lessons.length > 0 && st !== "locked" && (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                        {lessons.map((l, idx) => {
                          const isDone = completedSet.has(l.id);
                          return (
                            <Link
                              key={l.id}
                              href={`/lessons/${l.id}`}
                              title={locale === "pt-BR" ? l.title.ptBR : l.title.en}
                              className="btn-secondary"
                              style={{
                                fontSize: "0.75rem",
                                textDecoration: "none",
                                padding: "0.25rem 0.5rem",
                                borderColor: isDone ? "var(--success)" : undefined,
                                color: isDone ? "var(--success)" : undefined,
                              }}
                            >
                              L{idx + 1}{isDone ? " ✓" : ""}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
