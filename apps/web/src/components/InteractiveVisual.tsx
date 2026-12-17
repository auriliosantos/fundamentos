"use client";

import React, { useState } from "react";

export function InteractiveVisual({
  type,
}: {
  type: "number-line" | "pemdas-tree" | "fraction-bar" | "ratio-scale" | "percent-grid" | "scientific-scale";
}) {
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);

  if (type === "number-line") {
    const sum = a - b;
    const xPos = (v: number) => 200 + v * 15;
    return (
      <div className="card" style={{ marginBottom: "1rem" }}>
        <strong>Reta Numérica Interativa (Number Line)</strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>
            a = {a}
            <input type="range" min={-8} max={8} value={a} onChange={(e) => setA(Number(e.target.value))} />
          </label>
          <label>
            b = {b}
            <input type="range" min={-8} max={8} value={b} onChange={(e) => setB(Number(e.target.value))} />
          </label>
        </div>
        <svg viewBox="0 0 400 70" width="100%" height="70" role="img" aria-label="Number line">
          <line x1="20" y1="35" x2="380" y2="35" stroke="currentColor" strokeWidth="2" />
          <line x1="200" y1="25" x2="200" y2="45" stroke="currentColor" strokeWidth="2" />
          <circle cx={xPos(a)} cy="35" r="6" fill="var(--accent)" />
          <circle cx={xPos(sum)} cy="35" r="6" fill="var(--success)" />
          <text x={xPos(a) - 10} y="18" fontSize="11" fill="currentColor">a={a}</text>
          <text x={xPos(sum) - 16} y="62" fontSize="11" fill="var(--success)">a-b={sum}</text>
        </svg>
      </div>
    );
  }

  if (type === "fraction-bar") {
    const num = Math.max(1, Math.min(a + 4, b + 4));
    const den = Math.max(2, b + 4);
    const widthPct = Math.round((num / den) * 100);
    return (
      <div className="card" style={{ marginBottom: "1rem" }}>
        <strong>Barra de Frações (Fraction Bar): {num}/{den} ({widthPct}%)</strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>
            Numerador: {num}
            <input type="range" min={1} max={12} value={num} onChange={(e) => setA(Number(e.target.value) - 4)} />
          </label>
          <label>
            Denominador: {den}
            <input type="range" min={2} max={12} value={den} onChange={(e) => setB(Number(e.target.value) - 4)} />
          </label>
        </div>
        <div style={{ display: "flex", border: "1px solid var(--border)", height: "32px", borderRadius: "6px", overflow: "hidden" }}>
          {Array.from({ length: den }, (_, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                background: i < num ? "var(--accent)" : "var(--surface-muted)",
                borderRight: i < den - 1 ? "1px solid var(--border)" : "none",
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (type === "percent-grid") {
    const pct = Math.max(0, Math.min(100, (a + 5) * 8));
    return (
      <div className="card" style={{ marginBottom: "1rem" }}>
        <strong>Grade 10×10 de Porcentagem ({pct}% = {(pct / 100).toFixed(2)})</strong>
        <div style={{ margin: "0.5rem 0" }}>
          <input type="range" min={0} max={100} value={pct} onChange={(e) => setA(Math.round(Number(e.target.value) / 8) - 5)} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 18px)", gap: "2px" }}>
          {Array.from({ length: 100 }, (_, i) => (
            <div
              key={i}
              style={{
                width: "18px",
                height: "18px",
                background: i < pct ? "var(--accent)" : "var(--surface-muted)",
                borderRadius: "2px",
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (type === "scientific-scale") {
    const exp = a - 5; // -4..+5
    const mantissa = (Math.abs(b) % 9) + 1;
    const val = mantissa * Math.pow(10, exp);
    const prefix = exp === -3 ? "m (mili)" : exp === -6 ? "µ (micro)" : exp === 3 ? "k (kilo)" : "";
    return (
      <div className="card" style={{ marginBottom: "1rem" }}>
        <strong>Escala Científica (Scientific Scale): {mantissa} × 10^{exp} = {val.toPrecision(3)} {prefix}</strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>
            Mantissa = {mantissa}
            <input type="range" min={1} max={9} value={mantissa} onChange={(e) => setB(Number(e.target.value))} />
          </label>
          <label>
            Expoente = {exp}
            <input type="range" min={-4} max={5} value={exp} onChange={(e) => setA(Number(e.target.value) + 5)} />
          </label>
        </div>
      </div>
    );
  }

  return (
    <div className="card" style={{ marginBottom: "1rem" }}>
      <strong>Simulador Interativo ({type})</strong>
      <div style={{ display: "flex", gap: "1rem", marginTop: "0.5rem", flexWrap: "wrap" }}>
        <label>
          Parâmetro A = {a}
          <input type="range" min={1} max={10} value={a} onChange={(e) => setA(Number(e.target.value))} />
        </label>
        <label>
          Parâmetro B = {b}
          <input type="range" min={1} max={10} value={b} onChange={(e) => setB(Number(e.target.value))} />
        </label>
      </div>
      <p style={{ marginBottom: 0 }}>
        {type === "pemdas-tree"
          ? `2 + ${a} × ${b} = 2 + ${a * b} = ${2 + a * b} (vs. (2 + ${a}) × ${b} = ${(2 + a) * b})`
          : `Razão ${a} : ${b} → Fator k=2 ⇒ ${a * 2} : ${b * 2}`}
      </p>
    </div>
  );
}
