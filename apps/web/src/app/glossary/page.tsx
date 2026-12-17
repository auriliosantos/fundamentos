import React from "react";
import { loadGlossary } from "@/lib/content";

export default function GlossaryPage() {
  const entries = loadGlossary();
  return (
    <div className="card">
      <h1>Glossário Bilíngue (pt-BR / en)</h1>
      <div style={{ display: "grid", gap: "0.75rem" }}>
        {entries.map((e, i) => (
          <div key={i} className="card">
            <strong>{e.termPtBR}</strong> (<em>{e.termEn}</em>)
            <p style={{ margin: "0.25rem 0 0", color: "var(--text-muted)" }}>{e.definitionPtBR}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
