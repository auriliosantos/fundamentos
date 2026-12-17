"use client";

import React, { useState } from "react";

export function InteractiveVisual({
  type,
}: {
  type:
    | "number-line"
    | "pemdas-tree"
    | "fraction-bar"
    | "ratio-scale"
    | "percent-grid"
    | "scientific-scale"
    | "area-model"
    | "inequality-ray"
    | "cartesian-line"
    | "parabola-explorer"
    | "exp-log-curve"
    | "unit-circle"
    | "complex-plane"
    | "vector-2d"
    | "tangent-explorer"
    | "matrix-transform"
    | "distribution-curve";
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

  if (type === "area-model") {
    const p = Math.max(1, Math.min(6, Math.abs(a) % 6 + 1));
    const q = Math.max(1, Math.min(6, Math.abs(b) % 6 + 1));
    return (
      <div className="card" style={{ marginBottom: "1rem" }}>
        <strong>Modelo de Área (Area Model): (x + {p})(x + {q}) = x² + {p + q}x + {p * q}</strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>p = {p} <input type="range" min={1} max={6} value={p} onChange={(e) => setA(Number(e.target.value) - 1)} /></label>
          <label>q = {q} <input type="range" min={1} max={6} value={q} onChange={(e) => setB(Number(e.target.value) - 1)} /></label>
        </div>
        <svg viewBox="0 0 260 150" width="100%" height="150" role="img" aria-label="Algebraic area model">
          <rect x="30" y="20" width="110" height="65" fill="var(--accent)" opacity="0.25" stroke="var(--accent)" />
          <rect x="140" y="20" width="90" height="65" fill="var(--success)" opacity="0.2" stroke="var(--success)" />
          <rect x="30" y="85" width="110" height="45" fill="var(--success)" opacity="0.2" stroke="var(--success)" />
          <rect x="140" y="85" width="90" height="45" fill="var(--accent)" opacity="0.15" stroke="currentColor" />
          <text x="80" y="56" fontSize="13" textAnchor="middle" fill="currentColor">x²</text>
          <text x="185" y="56" fontSize="13" textAnchor="middle" fill="currentColor">{p}x</text>
          <text x="80" y="112" fontSize="13" textAnchor="middle" fill="currentColor">{q}x</text>
          <text x="185" y="112" fontSize="13" textAnchor="middle" fill="currentColor">{p * q}</text>
        </svg>
      </div>
    );
  }

  if (type === "inequality-ray") {
    const k = a === 0 ? -1 : a;
    const bound = Math.round(((b * 2) / k) * 10) / 10;
    const flipped = k < 0;
    const op = flipped ? ">=" : "<=";
    const clampedBound = Math.max(-8, Math.min(8, bound));
    const bx = 200 + clampedBound * 18;
    return (
      <div className="card" style={{ marginBottom: "1rem" }}>
        <strong>Semirreta de Inequação ({k}x ≤ {b * 2} ⇒ x {op} {bound})</strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>Coeficiente k = {k} {flipped ? "(sinal invertido!)" : ""} <input type="range" min={-4} max={4} value={k} onChange={(e) => setA(Number(e.target.value) || 1)} /></label>
          <label>Termo b = {b * 2} <input type="range" min={-6} max={6} value={b} onChange={(e) => setB(Number(e.target.value))} /></label>
        </div>
        <svg viewBox="0 0 400 70" width="100%" height="70" role="img" aria-label="Inequality ray">
          <line x1="20" y1="35" x2="380" y2="35" stroke="currentColor" strokeWidth="1.5" />
          <line x1="200" y1="25" x2="200" y2="45" stroke="currentColor" strokeWidth="1.5" />
          <line x1={bx} y1="35" x2={flipped ? 380 : 20} y2="35" stroke="var(--accent)" strokeWidth="5" opacity="0.75" />
          <circle cx={bx} cy="35" r="6" fill="var(--accent)" />
          <text x={bx - 12} y="18" fontSize="11" fill="currentColor">{clampedBound}</text>
        </svg>
      </div>
    );
  }

  if (type === "cartesian-line") {
    const slope = Math.max(-3, Math.min(3, a));
    const intercept = Math.max(-4, Math.min(4, b));
    const toSvgX = (x: number) => 150 + x * 20;
    const toSvgY = (y: number) => 100 - y * 15;
    return (
      <div className="card" style={{ marginBottom: "1rem" }}>
        <strong>Plano Cartesiano: f(x) = {slope}x {intercept >= 0 ? `+ ${intercept}` : `- ${Math.abs(intercept)}`}</strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>Coeficiente angular a = {slope} <input type="range" min={-3} max={3} value={slope} onChange={(e) => setA(Number(e.target.value))} /></label>
          <label>Intercepto b = {intercept} <input type="range" min={-4} max={4} value={intercept} onChange={(e) => setB(Number(e.target.value))} /></label>
        </div>
        <svg viewBox="0 0 300 200" width="100%" height="200" role="img" aria-label="Cartesian plane line">
          <line x1="20" y1="100" x2="280" y2="100" stroke="currentColor" strokeWidth="1.5" />
          <line x1="150" y1="10" x2="150" y2="190" stroke="currentColor" strokeWidth="1.5" />
          <line x1={toSvgX(-6)} y1={toSvgY(slope * -6 + intercept)} x2={toSvgX(6)} y2={toSvgY(slope * 6 + intercept)} stroke="var(--accent)" strokeWidth="3" />
          <circle cx={toSvgX(0)} cy={toSvgY(intercept)} r="5" fill="var(--success)" />
          <text x={toSvgX(0) + 8} y={toSvgY(intercept) - 6} fontSize="11" fill="var(--success)">(0, {intercept})</text>
        </svg>
      </div>
    );
  }

  if (type === "parabola-explorer") {
    const coeffA = a === 0 ? 1 : Math.max(-2, Math.min(2, a));
    const vertexH = Math.max(-3, Math.min(3, b));
    const toSvgX = (x: number) => 150 + x * 20;
    const toSvgY = (y: number) => 130 - y * 10;
    const pts = Array.from({ length: 25 }, (_, i) => {
      const x = -6 + i * 0.5;
      const y = coeffA * (x - vertexH) * (x - vertexH) - 2;
      return `${toSvgX(x).toFixed(1)},${toSvgY(y).toFixed(1)}`;
    }).join(" ");
    return (
      <div className="card" style={{ marginBottom: "1rem" }}>
        <strong>Explorador de Parábola: f(x) = {coeffA}(x {vertexH >= 0 ? `- ${vertexH}` : `+ ${Math.abs(vertexH)}`})² - 2</strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>Concavidade a = {coeffA} <input type="range" min={-2} max={2} value={coeffA} onChange={(e) => setA(Number(e.target.value) || 1)} /></label>
          <label>Vértice h = {vertexH} <input type="range" min={-3} max={3} value={vertexH} onChange={(e) => setB(Number(e.target.value))} /></label>
        </div>
        <svg viewBox="0 0 300 200" width="100%" height="200" role="img" aria-label="Parabola explorer">
          <line x1="20" y1="130" x2="280" y2="130" stroke="currentColor" strokeWidth="1.5" />
          <line x1="150" y1="10" x2="150" y2="190" stroke="currentColor" strokeWidth="1.5" />
          <polyline fill="none" stroke="var(--accent)" strokeWidth="2.5" points={pts} />
          <circle cx={toSvgX(vertexH)} cy={toSvgY(-2)} r="5" fill="var(--success)" />
          <text x={toSvgX(vertexH) + 8} y={toSvgY(-2) + 14} fontSize="11" fill="var(--success)">V({vertexH}, -2)</text>
        </svg>
      </div>
    );
  }

  if (type === "exp-log-curve") {
    const base = Math.max(2, Math.min(4, (Math.abs(a) % 3) + 2));
    const toSvgX = (x: number) => 120 + x * 22;
    const toSvgY = (y: number) => 130 - y * 15;
    const expPts = Array.from({ length: 17 }, (_, i) => {
      const x = -2.5 + i * 0.3;
      return `${toSvgX(x).toFixed(1)},${toSvgY(Math.pow(base, x)).toFixed(1)}`;
    }).join(" ");
    const logPts = Array.from({ length: 16 }, (_, i) => {
      const x = 0.25 + i * 0.45;
      return `${toSvgX(x).toFixed(1)},${toSvgY(Math.log(x) / Math.log(base)).toFixed(1)}`;
    }).join(" ");
    return (
      <div className="card" style={{ marginBottom: "1rem" }}>
        <strong>Exponencial e Logaritmo (base {base}): {base}^x e log_{base}(x)</strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>Base b = {base} <input type="range" min={2} max={4} value={base} onChange={(e) => setA(Number(e.target.value))} /></label>
        </div>
        <svg viewBox="0 0 300 200" width="100%" height="200" role="img" aria-label="Exponential and logarithmic curves">
          <line x1="20" y1="130" x2="280" y2="130" stroke="currentColor" strokeWidth="1.5" />
          <line x1="120" y1="10" x2="120" y2="190" stroke="currentColor" strokeWidth="1.5" />
          <line x1={toSvgX(-3)} y1={toSvgY(-3)} x2={toSvgX(5)} y2={toSvgY(5)} stroke="currentColor" strokeDasharray="4 4" opacity="0.4" />
          <polyline fill="none" stroke="var(--accent)" strokeWidth="2.5" points={expPts} />
          <polyline fill="none" stroke="var(--success)" strokeWidth="2.5" points={logPts} />
        </svg>
      </div>
    );
  }

  if (type === "unit-circle") {
    const deg = ((a + 12) * 15) % 360;
    const rad = (deg * Math.PI) / 180;
    const cx = 120 + 70 * Math.cos(rad);
    const cy = 100 - 70 * Math.sin(rad);
    return (
      <div className="card" style={{ marginBottom: "1rem" }}>
        <strong>Ciclo Trigonométrico: θ = {deg}° ({rad.toFixed(2)} rad) | cos θ = {Math.cos(rad).toFixed(2)}, sin θ = {Math.sin(rad).toFixed(2)}</strong>
        <div style={{ margin: "0.75rem 0" }}>
          <label>Ângulo (°): {deg} <input type="range" min={0} max={360} step={15} value={deg} onChange={(e) => setA(Number(e.target.value) / 15 - 12)} /></label>
        </div>
        <svg viewBox="0 0 240 200" width="100%" height="200" role="img" aria-label="Unit circle">
          <line x1="20" y1="100" x2="220" y2="100" stroke="currentColor" strokeWidth="1" />
          <line x1="120" y1="10" x2="120" y2="190" stroke="currentColor" strokeWidth="1" />
          <circle cx="120" cy="100" r="70" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <line x1="120" y1="100" x2={cx} y2={cy} stroke="var(--accent)" strokeWidth="2.5" />
          <line x1={cx} y1="100" x2={cx} y2={cy} stroke="var(--success)" strokeWidth="2" strokeDasharray="3 3" />
          <circle cx={cx} cy={cy} r="5" fill="var(--accent)" />
        </svg>
      </div>
    );
  }

  if (type === "complex-plane") {
    const re = Math.max(-4, Math.min(4, a));
    const im = Math.max(-4, Math.min(4, b));
    const toSvgX = (x: number) => 120 + x * 20;
    const toSvgY = (y: number) => 100 - y * 20;
    return (
      <div className="card" style={{ marginBottom: "1rem" }}>
        <strong>Plano de Argand-Gauss: z = {re} {im >= 0 ? `+ ${im}i` : `- ${Math.abs(im)}i`} (|z| = {Math.hypot(re, im).toFixed(2)})</strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>Re(z) = {re} <input type="range" min={-4} max={4} value={re} onChange={(e) => setA(Number(e.target.value))} /></label>
          <label>Im(z) = {im} <input type="range" min={-4} max={4} value={im} onChange={(e) => setB(Number(e.target.value))} /></label>
        </div>
        <svg viewBox="0 0 240 200" width="100%" height="200" role="img" aria-label="Complex plane">
          <line x1="20" y1="100" x2="220" y2="100" stroke="currentColor" strokeWidth="1.2" />
          <line x1="120" y1="10" x2="120" y2="190" stroke="currentColor" strokeWidth="1.2" />
          <line x1="120" y1="100" x2={toSvgX(re)} y2={toSvgY(im)} stroke="var(--accent)" strokeWidth="2.5" />
          <circle cx={toSvgX(re)} cy={toSvgY(im)} r="5" fill="var(--accent)" />
          <line x1="120" y1="100" x2={toSvgX(re)} y2={toSvgY(-im)} stroke="var(--success)" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx={toSvgX(re)} cy={toSvgY(-im)} r="4" fill="var(--success)" />
        </svg>
      </div>
    );
  }

  if (type === "vector-2d") {
    const vx = Math.max(-4, Math.min(4, a));
    const vy = Math.max(-4, Math.min(4, b));
    const toSvgX = (x: number) => 120 + x * 20;
    const toSvgY = (y: number) => 100 - y * 20;
    return (
      <div className="card" style={{ marginBottom: "1rem" }}>
        <strong>Vetor 2D: v = ({vx}, {vy}) | ||v|| = {Math.hypot(vx, vy).toFixed(2)}</strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>v_x = {vx} <input type="range" min={-4} max={4} value={vx} onChange={(e) => setA(Number(e.target.value))} /></label>
          <label>v_y = {vy} <input type="range" min={-4} max={4} value={vy} onChange={(e) => setB(Number(e.target.value))} /></label>
        </div>
        <svg viewBox="0 0 240 200" width="100%" height="200" role="img" aria-label="2D vector">
          <line x1="20" y1="100" x2="220" y2="100" stroke="currentColor" strokeWidth="1.2" />
          <line x1="120" y1="10" x2="120" y2="190" stroke="currentColor" strokeWidth="1.2" />
          <line x1="120" y1="100" x2={toSvgX(vx)} y2={toSvgY(vy)} stroke="var(--accent)" strokeWidth="3" />
          <circle cx={toSvgX(vx)} cy={toSvgY(vy)} r="5" fill="var(--accent)" />
        </svg>
      </div>
    );
  }

  if (type === "tangent-explorer") {
    const x0 = Math.max(-2, Math.min(2, a * 0.5));
    const slope = 2 * x0;
    const y0 = x0 * x0;
    const toSvgX = (x: number) => 150 + x * 30;
    const toSvgY = (y: number) => 160 - y * 20;
    const curvePts = Array.from({ length: 21 }, (_, i) => {
      const x = -2.5 + i * 0.25;
      return `${toSvgX(x).toFixed(1)},${toSvgY(x * x).toFixed(1)}`;
    }).join(" ");
    return (
      <div className="card" style={{ marginBottom: "1rem" }}>
        <strong>Explorador de Tangente (f(x) = x², x₀ = {x0.toFixed(1)}, f'(x₀) = {slope.toFixed(1)})</strong>
        <div style={{ margin: "0.75rem 0" }}>
          <label>x₀ = {x0.toFixed(1)} <input type="range" min={-4} max={4} value={a} onChange={(e) => setA(Number(e.target.value))} /></label>
        </div>
        <svg viewBox="0 0 300 180" width="100%" height="180" role="img" aria-label="Tangent explorer">
          <line x1="20" y1="160" x2="280" y2="160" stroke="currentColor" strokeWidth="1" />
          <line x1="150" y1="10" x2="150" y2="170" stroke="currentColor" strokeWidth="1" />
          <polyline fill="none" stroke="var(--accent)" strokeWidth="2.5" points={curvePts} />
          <line x1={toSvgX(x0 - 1.5)} y1={toSvgY(y0 - 1.5 * slope)} x2={toSvgX(x0 + 1.5)} y2={toSvgY(y0 + 1.5 * slope)} stroke="var(--success)" strokeWidth="2" />
          <circle cx={toSvgX(x0)} cy={toSvgY(y0)} r="5" fill="var(--success)" />
        </svg>
      </div>
    );
  }

  if (type === "matrix-transform") {
    const sx = Math.max(1, Math.min(3, Math.abs(a) % 3 + 1));
    const sy = Math.max(1, Math.min(3, Math.abs(b) % 3 + 1));
    const det = sx * sy;
    return (
      <div className="card" style={{ marginBottom: "1rem" }}>
        <strong>Transformação Linear 2×2: diag({sx}, {sy}) | det(A) = {det}</strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>Escala x = {sx} <input type="range" min={1} max={3} value={sx} onChange={(e) => setA(Number(e.target.value) - 1)} /></label>
          <label>Escala y = {sy} <input type="range" min={1} max={3} value={sy} onChange={(e) => setB(Number(e.target.value) - 1)} /></label>
        </div>
        <svg viewBox="0 0 240 160" width="100%" height="160" role="img" aria-label="Matrix transform">
          <rect x="40" y="100" width="35" height="35" fill="none" stroke="currentColor" strokeDasharray="3 3" />
          <rect x="40" y={135 - 35 * sy} width={35 * sx} height={35 * sy} fill="var(--accent)" opacity="0.25" stroke="var(--accent)" strokeWidth="2" />
        </svg>
      </div>
    );
  }

  if (type === "distribution-curve") {
    const mu = Math.max(-2, Math.min(2, a * 0.5));
    const sigma = Math.max(0.6, Math.min(2, Math.abs(b) * 0.3 + 0.6));
    const toSvgX = (x: number) => 150 + x * 30;
    const toSvgY = (y: number) => 160 - y * 180;
    const pts = Array.from({ length: 33 }, (_, i) => {
      const x = -4 + i * 0.25;
      const z = (x - mu) / sigma;
      const pdf = Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
      return `${toSvgX(x).toFixed(1)},${toSvgY(pdf).toFixed(1)}`;
    }).join(" ");
    return (
      <div className="card" style={{ marginBottom: "1rem" }}>
        <strong>Distribuição Normal: μ = {mu.toFixed(1)}, σ = {sigma.toFixed(1)}</strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>Média μ = {mu.toFixed(1)} <input type="range" min={-4} max={4} value={a} onChange={(e) => setA(Number(e.target.value))} /></label>
          <label>Desvio σ = {sigma.toFixed(1)} <input type="range" min={1} max={5} value={Math.abs(b) || 2} onChange={(e) => setB(Number(e.target.value))} /></label>
        </div>
        <svg viewBox="0 0 300 180" width="100%" height="180" role="img" aria-label="Normal distribution curve">
          <line x1="20" y1="160" x2="280" y2="160" stroke="currentColor" strokeWidth="1" />
          <polyline fill="none" stroke="var(--accent)" strokeWidth="2.5" points={pts} />
        </svg>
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
