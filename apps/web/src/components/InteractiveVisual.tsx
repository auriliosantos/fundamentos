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
  const [step, setStep] = useState(0);
  const [percent, setPercent] = useState(50);
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);

  if (type === "number-line") {
    const end = a - b;
    const x = (v: number) => 200 + v * 11;
    const direction = Math.sign(end - a);
    return (
      <div className="card">
        <strong>Subtração como deslocamento</strong>
        <div className="actions">
          <label>
            Partida {a}
            <input type="range" min={-8} max={8} value={a} onChange={(e) => setA(+e.target.value)} />
          </label>
          <label>
            Subtrair {b}
            <input type="range" min={-8} max={8} value={b} onChange={(e) => setB(+e.target.value)} />
          </label>
        </div>
        <svg
          viewBox="0 0 400 122"
          width="100%"
          role="img"
          aria-label={a + " menos " + b + " resulta em " + end}
        >
          <path d="M20 64H380" stroke="currentColor" />
          {Array.from({ length: 33 }, (_, i) => i - 16).map((v) => (
            <g key={v}>
              <path d={`M${x(v)} 60v${v % 4 ? 8 : 13}`} stroke="currentColor" />
              {v % 4 === 0 && (
                <text x={x(v)} y={88} fontSize="12" textAnchor="middle" fill="currentColor">
                  {v}
                </text>
              )}
            </g>
          ))}
          <path d={`M${x(a)} 64V38H${x(end)}V64`} fill="none" stroke="var(--accent)" strokeWidth={2} />
          {b !== 0 && <path d={`M${x(end)} 38l${-8 * direction} -5v10Z`} fill="var(--accent)" />}
          <circle cx={x(a)} cy="64" r="5" fill="var(--accent)" />
          <circle cx={x(end)} cy="64" r="5" fill="var(--success)" />
          <text x={x(a)} y={23} textAnchor="middle" fill="var(--accent)">
            {a}
          </text>
          <text x={x(end)} y={112} textAnchor="middle" fill="var(--success)">
            {end}
          </text>
        </svg>
        <output>
          {a} − ({b}) = {end}.{" "}
          {b === 0
            ? "Sem deslocamento."
            : Math.abs(b) + " unidade(s) para a " + (b > 0 ? "esquerda." : "direita.")}
        </output>
        <p>
          <button className="btn-secondary" onClick={() => setB(-b)}>
            Inverter o sinal de b
          </button>
        </p>
      </div>
    );
  }

  if (type === "fraction-bar") {
    const num = Math.max(1, Math.min(a + 4, b + 4));
    const den = Math.max(2, b + 4);
    const widthPct = Math.round((num / den) * 100);
    return (
      <div className="card" style={{ marginBottom: "1rem" }}>
        <strong>
          Barra de Frações (Fraction Bar): {num}/{den} ({widthPct}%)
        </strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>
            Numerador: {num}
            <input
              type="range"
              min={1}
              max={12}
              value={num}
              onChange={(e) => setA(Number(e.target.value) - 4)}
            />
          </label>
          <label>
            Denominador: {den}
            <input
              type="range"
              min={2}
              max={12}
              value={den}
              onChange={(e) => setB(Number(e.target.value) - 4)}
            />
          </label>
        </div>
        <div
          style={{
            display: "flex",
            border: "1px solid var(--border)",
            height: "32px",
            borderRadius: "6px",
            overflow: "hidden",
          }}
        >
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
    const pct = percent;
    return (
      <div className="card" style={{ marginBottom: "1rem" }}>
        <strong>
          Grade 10×10 de Porcentagem ({pct}% = {(pct / 100).toFixed(2)})
        </strong>
        <div style={{ margin: "0.5rem 0" }}>
          <input
            type="range"
            min={0}
            max={100}
            aria-label="Percentual"
            value={pct}
            onChange={(e) => setPercent(+e.target.value)}
          />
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
    const mantissa = b;
    const val = mantissa * Math.pow(10, exp);
    const prefix = exp === -3 ? "m (mili)" : exp === -6 ? "µ (micro)" : exp === 3 ? "k (kilo)" : "";
    return (
      <div className="card" style={{ marginBottom: "1rem" }}>
        <strong>
          Escala Científica (Scientific Scale): {mantissa} × 10<sup>{exp}</sup> = {val.toPrecision(3)}{" "}
          {prefix}
        </strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>
            Mantissa = {mantissa}
            <input
              type="range"
              min={1}
              max={9}
              value={mantissa}
              onChange={(e) => setB(Number(e.target.value))}
            />
          </label>
          <label>
            Expoente = {exp}
            <input
              type="range"
              min={-4}
              max={5}
              value={exp}
              onChange={(e) => setA(Number(e.target.value) + 5)}
            />
          </label>
        </div>
        <svg width="100%" viewBox="0 0 400 74" role="img" aria-label="Escala logarítmica decimal">
          <path d="M16 30H384" stroke="currentColor" />
          {Array.from({ length: 11 }, (_, i) => (
            <g key={i}>
              <path d={`M${16 + i * 36.8} 24v12`} stroke="currentColor" />
              <text x={16 + i * 36.8} y={54} fill="currentColor" fontSize={12} textAnchor="middle">
                10
                <tspan dy="-5" fontSize="9">
                  {i - 4}
                </tspan>
              </text>
            </g>
          ))}
          <circle cx={16 + (Math.log10(val) + 4) * 36.8} cy={30} r={6} fill="var(--accent)" />
        </svg>
      </div>
    );
  }

  if (type === "area-model") {
    const p = Math.max(1, Math.min(6, (Math.abs(a) % 6) + 1));
    const q = Math.max(1, Math.min(6, (Math.abs(b) % 6) + 1));
    return (
      <div className="card" style={{ marginBottom: "1rem" }}>
        <strong>
          Modelo de Área (Area Model): (x + {p})(x + {q}) = x² + {p + q}x + {p * q}
        </strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>
            p = {p}{" "}
            <input
              type="range"
              min={1}
              max={6}
              value={p}
              onChange={(e) => setA(Number(e.target.value) - 1)}
            />
          </label>
          <label>
            q = {q}{" "}
            <input
              type="range"
              min={1}
              max={6}
              value={q}
              onChange={(e) => setB(Number(e.target.value) - 1)}
            />
          </label>
        </div>
        <svg
          viewBox="0 0 260 150"
          width="100%"
          height="150"
          role="img"
          aria-label="Algebraic area model"
        >
          <rect
            x="30"
            y="20"
            width="110"
            height="65"
            fill="var(--accent)"
            opacity="0.25"
            stroke="var(--accent)"
          />
          <rect
            x="140"
            y="20"
            width="90"
            height="65"
            fill="var(--success)"
            opacity="0.2"
            stroke="var(--success)"
          />
          <rect
            x="30"
            y="85"
            width="110"
            height="45"
            fill="var(--success)"
            opacity="0.2"
            stroke="var(--success)"
          />
          <rect
            x="140"
            y="85"
            width="90"
            height="45"
            fill="var(--accent)"
            opacity="0.15"
            stroke="currentColor"
          />
          <text x="80" y="56" fontSize="13" textAnchor="middle" fill="currentColor">
            x²
          </text>
          <text x="185" y="56" fontSize="13" textAnchor="middle" fill="currentColor">
            {p}x
          </text>
          <text x="80" y="112" fontSize="13" textAnchor="middle" fill="currentColor">
            {q}x
          </text>
          <text x="185" y="112" fontSize="13" textAnchor="middle" fill="currentColor">
            {p * q}
          </text>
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
        <strong>
          Semirreta de Inequação ({k}x ≤ {b * 2} ⇒ x {op} {bound})
        </strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>
            Coeficiente k = {k} {flipped ? "(sinal invertido!)" : ""}{" "}
            <input
              type="range"
              min={-4}
              max={4}
              value={k}
              onChange={(e) => setA(Number(e.target.value) || 1)}
            />
          </label>
          <label>
            Termo b = {b * 2}{" "}
            <input
              type="range"
              min={-6}
              max={6}
              value={b}
              onChange={(e) => setB(Number(e.target.value))}
            />
          </label>
        </div>
        <svg viewBox="0 0 400 70" width="100%" height="70" role="img" aria-label="Inequality ray">
          <line x1="20" y1="35" x2="380" y2="35" stroke="currentColor" strokeWidth="1.5" />
          <line x1="200" y1="25" x2="200" y2="45" stroke="currentColor" strokeWidth="1.5" />
          <line
            x1={bx}
            y1="35"
            x2={flipped ? 380 : 20}
            y2="35"
            stroke="var(--accent)"
            strokeWidth="5"
            opacity="0.75"
          />
          <circle cx={bx} cy="35" r="6" fill="var(--accent)" />
          <text x={bx - 12} y="18" fontSize="11" fill="currentColor">
            {clampedBound}
          </text>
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
        <strong>
          Plano Cartesiano: f(x) = {slope}x{" "}
          {intercept >= 0 ? `+ ${intercept}` : `- ${Math.abs(intercept)}`}
        </strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>
            Coeficiente angular a = {slope}{" "}
            <input
              type="range"
              min={-3}
              max={3}
              value={slope}
              onChange={(e) => setA(Number(e.target.value))}
            />
          </label>
          <label>
            Intercepto b = {intercept}{" "}
            <input
              type="range"
              min={-4}
              max={4}
              value={intercept}
              onChange={(e) => setB(Number(e.target.value))}
            />
          </label>
        </div>
        <svg
          viewBox="0 0 300 200"
          width="100%"
          height="200"
          role="img"
          aria-label="Cartesian plane line"
        >
          <line x1="20" y1="100" x2="280" y2="100" stroke="currentColor" strokeWidth="1.5" />
          <line x1="150" y1="10" x2="150" y2="190" stroke="currentColor" strokeWidth="1.5" />
          <line
            x1={toSvgX(-6)}
            y1={toSvgY(slope * -6 + intercept)}
            x2={toSvgX(6)}
            y2={toSvgY(slope * 6 + intercept)}
            stroke="var(--accent)"
            strokeWidth="3"
          />
          <circle cx={toSvgX(0)} cy={toSvgY(intercept)} r="5" fill="var(--success)" />
          <text x={toSvgX(0) + 8} y={toSvgY(intercept) - 6} fontSize="11" fill="var(--success)">
            (0, {intercept})
          </text>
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
        <strong>
          Explorador de Parábola: f(x) = {coeffA}(x{" "}
          {vertexH >= 0 ? `- ${vertexH}` : `+ ${Math.abs(vertexH)}`})² - 2
        </strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>
            Concavidade a = {coeffA}{" "}
            <input
              type="range"
              min={-2}
              max={2}
              value={coeffA}
              onChange={(e) => setA(Number(e.target.value) || 1)}
            />
          </label>
          <label>
            Vértice h = {vertexH}{" "}
            <input
              type="range"
              min={-3}
              max={3}
              value={vertexH}
              onChange={(e) => setB(Number(e.target.value))}
            />
          </label>
        </div>
        <svg viewBox="0 0 300 200" width="100%" height="200" role="img" aria-label="Parabola explorer">
          <line x1="20" y1="130" x2="280" y2="130" stroke="currentColor" strokeWidth="1.5" />
          <line x1="150" y1="10" x2="150" y2="190" stroke="currentColor" strokeWidth="1.5" />
          <polyline fill="none" stroke="var(--accent)" strokeWidth="2.5" points={pts} />
          <circle cx={toSvgX(vertexH)} cy={toSvgY(-2)} r="5" fill="var(--success)" />
          <text x={toSvgX(vertexH) + 8} y={toSvgY(-2) + 14} fontSize="11" fill="var(--success)">
            V({vertexH}, -2)
          </text>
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
        <strong>
          Exponencial e Logaritmo (base {base}): {base}^x e log_{base}(x)
        </strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>
            Base b = {base}{" "}
            <input
              type="range"
              min={2}
              max={4}
              value={base}
              onChange={(e) => setA(Number(e.target.value))}
            />
          </label>
        </div>
        <svg
          viewBox="0 0 300 200"
          width="100%"
          height="200"
          role="img"
          aria-label="Exponential and logarithmic curves"
        >
          <line x1="20" y1="130" x2="280" y2="130" stroke="currentColor" strokeWidth="1.5" />
          <line x1="120" y1="10" x2="120" y2="190" stroke="currentColor" strokeWidth="1.5" />
          <line
            x1={toSvgX(-3)}
            y1={toSvgY(-3)}
            x2={toSvgX(5)}
            y2={toSvgY(5)}
            stroke="currentColor"
            strokeDasharray="4 4"
            opacity="0.4"
          />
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
        <strong>
          Ciclo Trigonométrico: θ = {deg}° ({rad.toFixed(2)} rad) | cos θ = {Math.cos(rad).toFixed(2)},
          sin θ = {Math.sin(rad).toFixed(2)}
        </strong>
        <div style={{ margin: "0.75rem 0" }}>
          <label>
            Ângulo (°): {deg}{" "}
            <input
              type="range"
              min={0}
              max={360}
              step={15}
              value={deg}
              onChange={(e) => setA(Number(e.target.value) / 15 - 12)}
            />
          </label>
        </div>
        <svg viewBox="0 0 240 200" width="100%" height="200" role="img" aria-label="Unit circle">
          <line x1="20" y1="100" x2="220" y2="100" stroke="currentColor" strokeWidth="1" />
          <line x1="120" y1="10" x2="120" y2="190" stroke="currentColor" strokeWidth="1" />
          <circle cx="120" cy="100" r="70" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <line x1="120" y1="100" x2={cx} y2={cy} stroke="var(--accent)" strokeWidth="2.5" />
          <line
            x1={cx}
            y1="100"
            x2={cx}
            y2={cy}
            stroke="var(--success)"
            strokeWidth="2"
            strokeDasharray="3 3"
          />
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
        <strong>
          Plano de Argand-Gauss: z = {re} {im >= 0 ? `+ ${im}i` : `- ${Math.abs(im)}i`} (|z| ={" "}
          {Math.hypot(re, im).toFixed(2)})
        </strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>
            Re(z) = {re}{" "}
            <input
              type="range"
              min={-4}
              max={4}
              value={re}
              onChange={(e) => setA(Number(e.target.value))}
            />
          </label>
          <label>
            Im(z) = {im}{" "}
            <input
              type="range"
              min={-4}
              max={4}
              value={im}
              onChange={(e) => setB(Number(e.target.value))}
            />
          </label>
        </div>
        <svg viewBox="0 0 240 200" width="100%" height="200" role="img" aria-label="Complex plane">
          <line x1="20" y1="100" x2="220" y2="100" stroke="currentColor" strokeWidth="1.2" />
          <line x1="120" y1="10" x2="120" y2="190" stroke="currentColor" strokeWidth="1.2" />
          <line
            x1="120"
            y1="100"
            x2={toSvgX(re)}
            y2={toSvgY(im)}
            stroke="var(--accent)"
            strokeWidth="2.5"
          />
          <circle cx={toSvgX(re)} cy={toSvgY(im)} r="5" fill="var(--accent)" />
          <line
            x1="120"
            y1="100"
            x2={toSvgX(re)}
            y2={toSvgY(-im)}
            stroke="var(--success)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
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
        <strong>
          Vetor 2D: v = ({vx}, {vy}) | ||v|| = {Math.hypot(vx, vy).toFixed(2)}
        </strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>
            v_x = {vx}{" "}
            <input
              type="range"
              min={-4}
              max={4}
              value={vx}
              onChange={(e) => setA(Number(e.target.value))}
            />
          </label>
          <label>
            v_y = {vy}{" "}
            <input
              type="range"
              min={-4}
              max={4}
              value={vy}
              onChange={(e) => setB(Number(e.target.value))}
            />
          </label>
        </div>
        <svg viewBox="0 0 240 200" width="100%" height="200" role="img" aria-label="2D vector">
          <line x1="20" y1="100" x2="220" y2="100" stroke="currentColor" strokeWidth="1.2" />
          <line x1="120" y1="10" x2="120" y2="190" stroke="currentColor" strokeWidth="1.2" />
          <line
            x1="120"
            y1="100"
            x2={toSvgX(vx)}
            y2={toSvgY(vy)}
            stroke="var(--accent)"
            strokeWidth="3"
          />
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
        <strong>
          Explorador de Tangente (f(x) = x², x₀ = {x0.toFixed(1)}, f'(x₀) = {slope.toFixed(1)})
        </strong>
        <div style={{ margin: "0.75rem 0" }}>
          <label>
            x₀ = {x0.toFixed(1)}{" "}
            <input
              type="range"
              min={-4}
              max={4}
              value={a}
              onChange={(e) => setA(Number(e.target.value))}
            />
          </label>
        </div>
        <svg viewBox="0 0 300 180" width="100%" height="180" role="img" aria-label="Tangent explorer">
          <line x1="20" y1="160" x2="280" y2="160" stroke="currentColor" strokeWidth="1" />
          <line x1="150" y1="10" x2="150" y2="170" stroke="currentColor" strokeWidth="1" />
          <polyline fill="none" stroke="var(--accent)" strokeWidth="2.5" points={curvePts} />
          <line
            x1={toSvgX(x0 - 1.5)}
            y1={toSvgY(y0 - 1.5 * slope)}
            x2={toSvgX(x0 + 1.5)}
            y2={toSvgY(y0 + 1.5 * slope)}
            stroke="var(--success)"
            strokeWidth="2"
          />
          <circle cx={toSvgX(x0)} cy={toSvgY(y0)} r="5" fill="var(--success)" />
        </svg>
      </div>
    );
  }

  if (type === "matrix-transform") {
    const sx = Math.max(1, Math.min(3, (Math.abs(a) % 3) + 1));
    const sy = Math.max(1, Math.min(3, (Math.abs(b) % 3) + 1));
    const det = sx * sy;
    return (
      <div className="card" style={{ marginBottom: "1rem" }}>
        <strong>
          Transformação Linear 2×2: diag({sx}, {sy}) | det(A) = {det}
        </strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>
            Escala x = {sx}{" "}
            <input
              type="range"
              min={1}
              max={3}
              value={sx}
              onChange={(e) => setA(Number(e.target.value) - 1)}
            />
          </label>
          <label>
            Escala y = {sy}{" "}
            <input
              type="range"
              min={1}
              max={3}
              value={sy}
              onChange={(e) => setB(Number(e.target.value) - 1)}
            />
          </label>
        </div>
        <svg viewBox="0 0 240 160" width="100%" height="160" role="img" aria-label="Matrix transform">
          <rect
            x="40"
            y="100"
            width="35"
            height="35"
            fill="none"
            stroke="currentColor"
            strokeDasharray="3 3"
          />
          <rect
            x="40"
            y={135 - 35 * sy}
            width={35 * sx}
            height={35 * sy}
            fill="var(--accent)"
            opacity="0.25"
            stroke="var(--accent)"
            strokeWidth="2"
          />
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
        <strong>
          Distribuição Normal: μ = {mu.toFixed(1)}, σ = {sigma.toFixed(1)}
        </strong>
        <div style={{ display: "flex", gap: "1rem", margin: "0.75rem 0", flexWrap: "wrap" }}>
          <label>
            Média μ = {mu.toFixed(1)}{" "}
            <input
              type="range"
              min={-4}
              max={4}
              value={a}
              onChange={(e) => setA(Number(e.target.value))}
            />
          </label>
          <label>
            Desvio σ = {sigma.toFixed(1)}{" "}
            <input
              type="range"
              min={1}
              max={5}
              value={Math.abs(b) || 2}
              onChange={(e) => setB(Number(e.target.value))}
            />
          </label>
        </div>
        <svg
          viewBox="0 0 300 180"
          width="100%"
          height="180"
          role="img"
          aria-label="Normal distribution curve"
        >
          <line x1="20" y1="160" x2="280" y2="160" stroke="currentColor" strokeWidth="1" />
          <polyline fill="none" stroke="var(--accent)" strokeWidth="2.5" points={pts} />
        </svg>
      </div>
    );
  }

  const tree = type === "pemdas-tree";
  return (
    <div className="card">
      <div className="actions">
        <label>
          A = {a}
          <input type="range" min={1} max={10} value={a} onChange={(e) => setA(+e.target.value)} />
        </label>
        <label>
          B = {b}
          <input type="range" min={1} max={10} value={b} onChange={(e) => setB(+e.target.value)} />
        </label>
      </div>
      {tree ? (
        <>
          <svg
            viewBox="0 0 400 186"
            width="100%"
            role="img"
            aria-label="Duas árvores de operações com agrupamentos diferentes"
          >
            {[false, true].map((group, i) => (
              <g key={i} transform={`translate(${i * 200},0)`} textAnchor="middle" fill="currentColor">
                <text x={100} y={21}>
                  {group ? `(2 + ${a}) × ${b}` : `2 + ${a} × ${b}`}
                </text>
                <path
                  d={
                    group
                      ? "M24 55L68 98L108 55M68 98L100 154L162 55"
                      : "M86 55L132 98L176 55M132 98L100 154L38 55"
                  }
                  stroke="var(--border)"
                  strokeWidth={2}
                  fill="none"
                />
                {[2, a, b].map((v, j) => (
                  <g key={j} transform={`translate(${(group ? [24, 108, 162] : [38, 86, 176])[j]},50)`}>
                    <circle r={15} fill="var(--surface-muted)" />
                    <text y={5}>{v}</text>
                  </g>
                ))}
                <g transform={`translate(${group ? 68 : 132},98)`}>
                  <circle r={21} fill="var(--accent)" />
                  <text y={5} fill="var(--accent-contrast)">
                    {step >= 1 ? (group ? 2 + a : a * b) : group ? "+" : "×"}
                  </text>
                </g>
                <circle cx={100} cy={154} r={23} fill="var(--success)" />
                <text x={100} y={159} fill="var(--accent-contrast)">
                  {step === 2 ? (group ? (2 + a) * b : 2 + a * b) : group ? "×" : "+"}
                </text>
              </g>
            ))}
          </svg>
          <button className="btn-secondary" onClick={() => setStep((step + 1) % 3)}>
            {["Resolver a primeira operação", "Comparar resultados", "Reiniciar"][step]}
          </button>
          <p role="status">
            {
              [
                "Siga os caminhos até o primeiro encontro de dois números.",
                "À esquerda, só A é multiplicado por B. À direita, a soma inteira é multiplicada por B.",
                `A diferença é 2 × (B − 1) = ${2 * (b - 1)}. Experimente B = 1.`,
              ][step]
            }
          </p>
        </>
      ) : (
        <>
          <svg
            viewBox="0 0 400 152"
            width="100%"
            role="img"
            aria-label="Razões equivalentes com uma e duas cópias"
          >
            {[1, 2].map((k) => (
              <g key={k} transform={`translate(0,${(k - 1) * 74})`}>
                <text x={10} y={21} fill="currentColor">
                  {a * k} : {b * k}
                </text>
                {[a, b].map((v, i) =>
                  Array.from({ length: v * k }, (_, j) => (
                    <rect
                      key={i + "-" + j}
                      x={10 + 19 * j}
                      y={28 + i * 20}
                      width={17}
                      height={16}
                      rx={3}
                      fill={i ? "var(--success)" : "var(--accent)"}
                    />
                  )),
                )}
              </g>
            ))}
          </svg>
          <p>
            Ao duplicar os dois grupos, a razão permanece igual. {a}/{b} = {2 * a}/{2 * b}.
          </p>
        </>
      )}
    </div>
  );
}
