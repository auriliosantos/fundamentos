export interface ParameterizedItem {
  paramSignature: string;
  objectiveId: string;
  promptPtBR: string;
  promptEn: string;
  expectedLatex: string;
  /** Optional unsimplified/reference expression to verify equivalence in property tests */
  referenceLatex?: string;
  form:
    | "equivalent"
    | "lowest-terms"
    | "simplified"
    | "factored"
    | "expanded"
    | "scientific-notation"
    | "interval"
    | "inequality"
    | "percentage";
}

type TemplateFn = (rand: () => number) => ParameterizedItem;

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randInt(rand: () => number, min: number, max: number): number {
  return Math.floor(rand() * (max - min + 1)) + min;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const tmp = x % y;
    x = y;
    y = tmp;
  }
  return x || 1;
}

const NODE_TEMPLATES: Record<string, TemplateFn[]> = {
  "t0-arithmetic-fluency": [
    (r) => {
      const a = randInt(r, 2, 15);
      const b = randInt(r, 2, 12);
      return {
        paramSignature: `obj-l01-1:${a}-${b}`,
        objectiveId: "obj-l01-1",
        promptPtBR: `Calcule |-${a}| + (-${b}).`,
        promptEn: `Evaluate |-${a}| + (-${b}).`,
        expectedLatex: String(a - b),
        referenceLatex: `|-${a}| + (-${b})`,
        form: "equivalent",
      };
    },
    (r) => {
      const a = randInt(r, 10, 40);
      const b = randInt(r, 2, 15);
      const c = randInt(r, 2, 15);
      return {
        paramSignature: `obj-l02-1:${a}-${b}-${c}`,
        objectiveId: "obj-l02-1",
        promptPtBR: `Calcule ${a} - (${b} - ${c}).`,
        promptEn: `Evaluate ${a} - (${b} - ${c}).`,
        expectedLatex: String(a - (b - c)),
        referenceLatex: `${a} - (${b} - ${c})`,
        form: "equivalent",
      };
    },
    (r) => {
      const q = randInt(r, 2, 12);
      const d = randInt(r, 3, 9);
      const rem = randInt(r, 1, d - 1);
      const n = q * d + rem;
      return {
        paramSignature: `obj-l03-1:${n}%${d}`,
        objectiveId: "obj-l03-1",
        promptPtBR: `Qual é o resto da divisão inteira de ${n} por ${d}?`,
        promptEn: `What is the remainder of ${n} divided by ${d}?`,
        expectedLatex: String(rem),
        form: "equivalent",
      };
    },
    (r) => {
      const a = randInt(r, 2, 12);
      const b = randInt(r, 2, 10);
      const c = randInt(r, 2, 9);
      return {
        paramSignature: `obj-l04-1:${a}+${b}*${c}`,
        objectiveId: "obj-l04-1",
        promptPtBR: `Calcule ${a} + ${b} × ${c}.`,
        promptEn: `Evaluate ${a} + ${b} × ${c}.`,
        expectedLatex: String(a + b * c),
        referenceLatex: `${a} + ${b} * ${c}`,
        form: "simplified",
      };
    },
    (r) => {
      const a = randInt(r, 1, 9);
      const b = randInt(r, 1, 9);
      return {
        paramSignature: `obj-l05-1:${a}.${b}`,
        objectiveId: "obj-l05-1",
        promptPtBR: `Calcule o erro absoluto |${a + 1} - ${a}.${b}|.`,
        promptEn: `Compute the absolute error |${a + 1} - ${a}.${b}|.`,
        expectedLatex: ((10 - b) / 10).toFixed(1),
        referenceLatex: `|${a + 1} - ${a}.${b}|`,
        form: "equivalent",
      };
    },
    (r) => {
      const a = randInt(r, 2, 9);
      const b = randInt(r, 2, 9);
      const c = randInt(r, 2, 9);
      return {
        paramSignature: `obj-l06-1:(${a}+${b})*${c}`,
        objectiveId: "obj-l06-1",
        promptPtBR: `Calcule (${a} + ${b}) × ${c}.`,
        promptEn: `Evaluate (${a} + ${b}) × ${c}.`,
        expectedLatex: String((a + b) * c),
        referenceLatex: `(${a} + ${b}) * ${c}`,
        form: "simplified",
      };
    },
  ],

  "t0-fractions-ratios": [
    (r) => {
      const num = randInt(r, 1, 5);
      const den = num + randInt(r, 1, 5);
      const k = randInt(r, 2, 5);
      const g = gcd(num, den);
      return {
        paramSignature: `obj-l07-1:${num * k}/${den * k}`,
        objectiveId: "obj-l07-1",
        promptPtBR: `Informe a fração equivalente irredutível a ${num * k}/${den * k}.`,
        promptEn: `Give the lowest-terms fraction equivalent to ${num * k}/${den * k}.`,
        expectedLatex: `\\frac{${num / g}}{${den / g}}`,
        form: "lowest-terms",
      };
    },
    (r) => {
      const a = randInt(r, 2, 9);
      const b = a + randInt(r, 1, 9);
      const k = randInt(r, 2, 6);
      const g = gcd(a, b);
      return {
        paramSignature: `obj-l08-1:${a * k}/${b * k}`,
        objectiveId: "obj-l08-1",
        promptPtBR: `Simplifique ${a * k}/${b * k} para a forma irredutível.`,
        promptEn: `Simplify ${a * k}/${b * k} to lowest terms.`,
        expectedLatex: `\\frac{${a / g}}{${b / g}}`,
        form: "lowest-terms",
      };
    },
    (r) => {
      const d = randInt(r, 3, 9);
      const a = randInt(r, 1, d - 1);
      const b = randInt(r, 1, d - 1);
      const sum = a + b;
      const g = gcd(sum, d);
      const num = sum / g;
      const den = d / g;
      return {
        paramSignature: `obj-l09-1:${a}/${d}+${b}/${d}`,
        objectiveId: "obj-l09-1",
        promptPtBR: `Some e simplifique: ${a}/${d} + ${b}/${d}.`,
        promptEn: `Add and simplify: ${a}/${d} + ${b}/${d}.`,
        expectedLatex: den === 1 ? String(num) : `\\frac{${num}}{${den}}`,
        form: "lowest-terms",
      };
    },
    (r) => {
      const a = randInt(r, 1, 5);
      const b = randInt(r, 2, 7);
      const c = randInt(r, 1, 5);
      const d = randInt(r, 2, 7);
      const num = a * c;
      const den = b * d;
      const g = gcd(num, den);
      return {
        paramSignature: `obj-l10-1:${a}/${b}*${c}/${d}`,
        objectiveId: "obj-l10-1",
        promptPtBR: `Multiplique e simplifique: (${a}/${b}) × (${c}/${d}).`,
        promptEn: `Multiply and simplify: (${a}/${b}) × (${c}/${d}).`,
        expectedLatex: den / g === 1 ? String(num / g) : `\\frac{${num / g}}{${den / g}}`,
        form: "lowest-terms",
      };
    },
    (r) => {
      const n = randInt(r, 1, 19);
      const den = 20;
      const g = gcd(n, den);
      const dec = (n / den).toFixed(2);
      return {
        paramSignature: `obj-l11-1:${dec}`,
        objectiveId: "obj-l11-1",
        promptPtBR: `Converta ${dec} para fração irredutível.`,
        promptEn: `Convert ${dec} to a fraction in lowest terms.`,
        expectedLatex: `\\frac{${n / g}}{${den / g}}`,
        form: "lowest-terms",
      };
    },
    (r) => {
      const rate = randInt(r, 2, 10);
      const qty = randInt(r, 2, 10);
      return {
        paramSignature: `obj-l12-1:${rate}*${qty}`,
        objectiveId: "obj-l12-1",
        promptPtBR: `Se 1 L contém ${rate} g, quantos gramas há em ${qty} L?`,
        promptEn: `If 1 L contains ${rate} g, how many grams are in ${qty} L?`,
        expectedLatex: String(rate * qty),
        form: "equivalent",
      };
    },
    (r) => {
      const pct = randInt(r, 1, 9) * 10;
      return {
        paramSignature: `obj-l13-1:${pct}%`,
        objectiveId: "obj-l13-1",
        promptPtBR: `Converta ${(pct / 100).toFixed(2)} para porcentagem (%).`,
        promptEn: `Convert ${(pct / 100).toFixed(2)} to percentage (%).`,
        expectedLatex: `${pct}%`,
        referenceLatex: (pct / 100).toFixed(2),
        form: "percentage",
      };
    },
  ],

  "t0-powers-roots": [
    (r) => {
      const e1 = randInt(r, 2, 5);
      const e2 = randInt(r, 1, 4);
      return {
        paramSignature: `obj-l14-1:${e1}+${e2}`,
        objectiveId: "obj-l14-1",
        promptPtBR: `Calcule 2^${e1} · 2^${e2}.`,
        promptEn: `Evaluate 2^${e1} · 2^${e2}.`,
        expectedLatex: String(Math.pow(2, e1 + e2)),
        referenceLatex: `2^${e1} \\cdot 2^${e2}`,
        form: "equivalent",
      };
    },
    (r) => {
      const base = randInt(r, 2, 9);
      const c = randInt(r, 2, 10);
      return {
        paramSignature: `obj-l15-1:${c}*${base}^0`,
        objectiveId: "obj-l15-1",
        promptPtBR: `Calcule ${c} · ${base}^0.`,
        promptEn: `Evaluate ${c} · ${base}^0.`,
        expectedLatex: String(c),
        referenceLatex: `${c} * ${base}^0`,
        form: "equivalent",
      };
    },
    (r) => {
      const root = randInt(r, 2, 15);
      return {
        paramSignature: `obj-l16-1:${root * root}`,
        objectiveId: "obj-l16-1",
        promptPtBR: `Calcule \\sqrt{${root * root}}.`,
        promptEn: `Evaluate \\sqrt{${root * root}}.`,
        expectedLatex: String(root),
        referenceLatex: `\\sqrt{${root * root}}`,
        form: "equivalent",
      };
    },
    (r) => {
      const m = randInt(r, 2, 9);
      const exp = randInt(r, -4, -1);
      const dec = (m * Math.pow(10, exp)).toFixed(Math.abs(exp));
      return {
        paramSignature: `obj-l17-1:${m}e${exp}`,
        objectiveId: "obj-l17-1",
        promptPtBR: `Escreva ${dec} em notação científica.`,
        promptEn: `Write ${dec} in scientific notation.`,
        expectedLatex: `${m} \\times 10^{${exp}}`,
        referenceLatex: dec,
        form: "scientific-notation",
      };
    },
    (r) => {
      const k = randInt(r, 2, 9);
      const e = randInt(r, 2, 4);
      return {
        paramSignature: `obj-l18-1:${k}*10^${e}`,
        objectiveId: "obj-l18-1",
        promptPtBR: `Calcule ${k} × 10^${e}.`,
        promptEn: `Evaluate ${k} × 10^${e}.`,
        expectedLatex: String(k * Math.pow(10, e)),
        referenceLatex: `${k} \\times 10^{${e}}`,
        form: "equivalent",
      };
    },
  ],

  "t0-algebraic-expressions": [
    (r) => {
      const a = randInt(r, 2, 9);
      const b = randInt(r, 2, 9);
      return {
        paramSignature: `obj-l19-1:${a}x+${b}x`,
        objectiveId: "obj-l19-1",
        promptPtBR: `Reduza: ${a}x + ${b}x.`,
        promptEn: `Combine like terms: ${a}x + ${b}x.`,
        expectedLatex: `${a + b}x`,
        referenceLatex: `${a}x + ${b}x`,
        form: "expanded",
      };
    },
    (r) => {
      const a = randInt(r, 2, 7);
      const b = randInt(r, 2, 7);
      return {
        paramSignature: `obj-l19-2:${a}a+${b}b`,
        objectiveId: "obj-l19-2",
        promptPtBR: `Reduza: ${a + 1}a + ${b}b - a.`,
        promptEn: `Combine like terms: ${a + 1}a + ${b}b - a.`,
        expectedLatex: `${a}a + ${b}b`,
        referenceLatex: `${a + 1}a + ${b}b - a`,
        form: "expanded",
      };
    },
    (r) => {
      const a = randInt(r, 2, 6);
      const b = randInt(r, 2, 7);
      return {
        paramSignature: `obj-l20-1:${a}(x+${b})`,
        objectiveId: "obj-l20-1",
        promptPtBR: `Expanda: ${a}(x + ${b}).`,
        promptEn: `Expand: ${a}(x + ${b}).`,
        expectedLatex: `${a}x + ${a * b}`,
        referenceLatex: `${a}(x + ${b})`,
        form: "expanded",
      };
    },
    (r) => {
      const a = randInt(r, 2, 5);
      const b = randInt(r, 2, 5);
      return {
        paramSignature: `obj-l20-2:${a}(x-${b})`,
        objectiveId: "obj-l20-2",
        promptPtBR: `Expanda: ${a}(x - ${b}).`,
        promptEn: `Expand: ${a}(x - ${b}).`,
        expectedLatex: `${a}x - ${a * b}`,
        referenceLatex: `${a}(x - ${b})`,
        form: "expanded",
      };
    },
    (r) => {
      const a = randInt(r, 2, 6);
      const b = randInt(r, 2, 7);
      return {
        paramSignature: `obj-l21-1:${a}x+${a * b}`,
        objectiveId: "obj-l21-1",
        promptPtBR: `Fatore colocando o fator comum em evidência: ${a}x + ${a * b}.`,
        promptEn: `Factor out the common factor: ${a}x + ${a * b}.`,
        expectedLatex: `${a}(x + ${b})`,
        referenceLatex: `${a}x + ${a * b}`,
        form: "factored",
      };
    },
    (r) => {
      const a = randInt(r, 2, 6);
      const b = randInt(r, 2, 7);
      return {
        paramSignature: `obj-l21-2:${a}x^2+${a * b}x`,
        objectiveId: "obj-l21-2",
        promptPtBR: `Fatore: ${a}x^2 + ${a * b}x.`,
        promptEn: `Factor: ${a}x^2 + ${a * b}x.`,
        expectedLatex: `${a}x(x + ${b})`,
        referenceLatex: `${a}x^2 + ${a * b}x`,
        form: "factored",
      };
    },
    (r) => {
      const a = randInt(r, 2, 9);
      return {
        paramSignature: `obj-l22-1:x^2-${a * a}`,
        objectiveId: "obj-l22-1",
        promptPtBR: `Fatore a diferença de quadrados: x^2 - ${a * a}.`,
        promptEn: `Factor the difference of squares: x^2 - ${a * a}.`,
        expectedLatex: `(x - ${a})(x + ${a})`,
        referenceLatex: `x^2 - ${a * a}`,
        form: "factored",
      };
    },
    (r) => {
      const a = randInt(r, 2, 7);
      return {
        paramSignature: `obj-l22-2:(x+${a})^2`,
        objectiveId: "obj-l22-2",
        promptPtBR: `Expanda (x + ${a})^2.`,
        promptEn: `Expand (x + ${a})^2.`,
        expectedLatex: `x^2 + ${2 * a}x + ${a * a}`,
        referenceLatex: `(x + ${a})^2`,
        form: "expanded",
      };
    },
    (r) => {
      const p = randInt(r, 1, 6);
      const q = randInt(r, p + 1, 9);
      return {
        paramSignature: `obj-l23-1:(x+${p})(x+${q})`,
        objectiveId: "obj-l23-1",
        promptPtBR: `Fatore o trinômio x^2 + ${p + q}x + ${p * q}.`,
        promptEn: `Factor the trinomial x^2 + ${p + q}x + ${p * q}.`,
        expectedLatex: `(x + ${p})(x + ${q})`,
        referenceLatex: `x^2 + ${p + q}x + ${p * q}`,
        form: "factored",
      };
    },
    (r) => {
      const p = randInt(r, 2, 7);
      const q = randInt(r, 1, 6);
      return {
        paramSignature: `obj-l23-2:(x-${p})(x+${q})`,
        objectiveId: "obj-l23-2",
        promptPtBR: `Expanda (x - ${p})(x + ${q}).`,
        promptEn: `Expand (x - ${p})(x + ${q}).`,
        expectedLatex:
          q - p === 0
            ? `x^2 - ${p * q}`
            : q - p > 0
              ? `x^2 + ${q - p}x - ${p * q}`
              : `x^2 - ${p - q}x - ${p * q}`,
        referenceLatex: `(x - ${p})(x + ${q})`,
        form: "expanded",
      };
    },
    (r) => {
      const a = randInt(r, 2, 8);
      return {
        paramSignature: `obj-l24-1:frac:${a}`,
        objectiveId: "obj-l24-1",
        promptPtBR: `Simplifique (x^2 - ${a * a}) / (x - ${a}) para x ≠ ${a}.`,
        promptEn: `Simplify (x^2 - ${a * a}) / (x - ${a}) for x ≠ ${a}.`,
        expectedLatex: `x + ${a}`,
        referenceLatex: `\\frac{x^2 - ${a * a}}{x - ${a}}`,
        form: "expanded",
      };
    },
    (r) => {
      const a = randInt(r, 2, 8);
      return {
        paramSignature: `obj-l24-2:frac2:${a}`,
        objectiveId: "obj-l24-2",
        promptPtBR: `Simplifique (x^2 - ${a * a}) / (x + ${a}) para x ≠ -${a}.`,
        promptEn: `Simplify (x^2 - ${a * a}) / (x + ${a}) for x ≠ -${a}.`,
        expectedLatex: `x - ${a}`,
        referenceLatex: `\\frac{x^2 - ${a * a}}{x + ${a}}`,
        form: "expanded",
      };
    },
  ],

  "t0-linear-equations": [
    (r) => {
      const a = randInt(r, 2, 8);
      const b = randInt(r, 1, 9);
      const x = randInt(r, 2, 10);
      const rhs = a * x - b;
      return {
        paramSignature: `obj-l25-1:${a}x-${b}=${rhs}`,
        objectiveId: "obj-l25-1",
        promptPtBR: `Resolva ${a}x - ${b} = ${rhs} para x.`,
        promptEn: `Solve ${a}x - ${b} = ${rhs} for x.`,
        expectedLatex: String(x),
        form: "equivalent",
      };
    },
    (r) => {
      const k = randInt(r, 2, 6);
      const x = randInt(r, 2, 9);
      const b = randInt(r, 1, 8);
      const rhs = k * x + b;
      return {
        paramSignature: `obj-l25-2:${k + 2}x+${b}=2x+${rhs}`,
        objectiveId: "obj-l25-2",
        promptPtBR: `Resolva ${k + 2}x + ${b} = 2x + ${rhs} para x.`,
        promptEn: `Solve ${k + 2}x + ${b} = 2x + ${rhs} for x.`,
        expectedLatex: String(x),
        form: "equivalent",
      };
    },
    (r) => {
      const a = randInt(r, 2, 5);
      const bound = randInt(r, -5, 5);
      const c = randInt(r, 1, 9);
      const rhs = c - a * bound;
      return {
        paramSignature: `obj-l26-1:-${a}x+${c}<=${rhs}`,
        objectiveId: "obj-l26-1",
        promptPtBR: `Resolva a inequação -${a}x + ${c} <= ${rhs} em termos de x.`,
        promptEn: `Solve the inequality -${a}x + ${c} <= ${rhs} for x.`,
        expectedLatex: `x >= ${bound}`,
        referenceLatex: `-${a}x + ${c} <= ${rhs}`,
        form: "inequality",
      };
    },
    (r) => {
      const b = randInt(r, -6, 8);
      return {
        paramSignature: `obj-l26-2:(${b},inf)`,
        objectiveId: "obj-l26-2",
        promptPtBR: `Escreva x > ${b} em notação de intervalo.`,
        promptEn: `Write x > ${b} in interval notation.`,
        expectedLatex: `(${b}, \\infty)`,
        form: "interval",
      };
    },
  ],

  "t0-cartesian-functions": [
    (r) => {
      const scale = randInt(r, 1, 4);
      const x1 = randInt(r, 0, 3);
      const y1 = randInt(r, 0, 3);
      return {
        paramSignature: `obj-l27-1:${x1},${y1},${scale}`,
        objectiveId: "obj-l27-1",
        promptPtBR: `Calcule a distância euclidiana entre (${x1}, ${y1}) e (${x1 + 3 * scale}, ${y1 + 4 * scale}).`,
        promptEn: `Compute the Euclidean distance between (${x1}, ${y1}) and (${x1 + 3 * scale}, ${y1 + 4 * scale}).`,
        expectedLatex: String(5 * scale),
        form: "equivalent",
      };
    },
    (r) => {
      const x1 = randInt(r, -4, 4);
      const dx = randInt(r, 1, 6) * 2;
      const y1 = randInt(r, 1, 5);
      return {
        paramSignature: `obj-l27-2:${x1},${dx},${y1}`,
        objectiveId: "obj-l27-2",
        promptPtBR: `Qual a coordenada x do ponto médio entre (${x1}, ${y1}) e (${x1 + dx}, ${y1 + 2})?`,
        promptEn: `What is the x-coordinate of the midpoint between (${x1}, ${y1}) and (${x1 + dx}, ${y1 + 2})?`,
        expectedLatex: String(x1 + dx / 2),
        form: "equivalent",
      };
    },
    (r) => {
      const a = randInt(r, 2, 5);
      const b = randInt(r, 1, 6);
      const x = randInt(r, 1, 4);
      return {
        paramSignature: `obj-l28-1:${a},${b},${x}`,
        objectiveId: "obj-l28-1",
        promptPtBR: `Dada f(x) = ${a}x^2 - ${b}x + 1, calcule f(${x}).`,
        promptEn: `Given f(x) = ${a}x^2 - ${b}x + 1, evaluate f(${x}).`,
        expectedLatex: String(a * x * x - b * x + 1),
        form: "equivalent",
      };
    },
    (r) => {
      const k = randInt(r, 1, 9);
      return {
        paramSignature: `obj-l28-2:[${k},inf)`,
        objectiveId: "obj-l28-2",
        promptPtBR: `Determine o domínio real de g(x) = \\sqrt{x - ${k}} em notação de intervalo.`,
        promptEn: `Find the real domain of g(x) = \\sqrt{x - ${k}} in interval notation.`,
        expectedLatex: `[${k}, \\infty)`,
        form: "interval",
      };
    },
  ],

  "t0-linear-functions": [
    (r) => {
      const a = randInt(r, 2, 8);
      const dx = randInt(r, 1, 5);
      const y1 = randInt(r, 1, 8);
      return {
        paramSignature: `obj-l29-1:${a},${dx},${y1}`,
        objectiveId: "obj-l29-1",
        promptPtBR: `Calcule o coeficiente angular da reta por (1, ${y1}) e (${1 + dx}, ${y1 + a * dx}).`,
        promptEn: `Find the slope of the line through (1, ${y1}) and (${1 + dx}, ${y1 + a * dx}).`,
        expectedLatex: String(a),
        form: "equivalent",
      };
    },
    (r) => {
      const a = randInt(r, 2, 8);
      const b = randInt(r, 1, 9);
      return {
        paramSignature: `obj-l29-2:${a}x-${b}`,
        objectiveId: "obj-l29-2",
        promptPtBR: `Escreva a expressão (em x) da função afim com coeficiente angular ${a} e intercepto -${b}.`,
        promptEn: `Write the expression (in x) of the affine function with slope ${a} and y-intercept -${b}.`,
        expectedLatex: `${a}x - ${b}`,
        form: "expanded",
      };
    },
    (r) => {
      const gain = randInt(r, 2, 9);
      const offset = randInt(r, 10, 30);
      const x = randInt(r, 1, 5);
      return {
        paramSignature: `obj-l30-1:${gain},${offset},${x}`,
        objectiveId: "obj-l30-1",
        promptPtBR: `Para T(x) = ${gain}x + ${offset}, calcule T(${x}).`,
        promptEn: `For T(x) = ${gain}x + ${offset}, evaluate T(${x}).`,
        expectedLatex: String(gain * x + offset),
        form: "equivalent",
      };
    },
    (r) => {
      const init = randInt(r, 50, 150);
      const rate = randInt(r, 5, 20);
      return {
        paramSignature: `obj-l30-2:${init}-${rate}x`,
        objectiveId: "obj-l30-2",
        promptPtBR: `Escreva a função linear (em x) para um tanque que inicia com ${init} L e esvazia a ${rate} L/min.`,
        promptEn: `Write the linear function (in x) for a tank starting at ${init} L draining at ${rate} L/min.`,
        expectedLatex: `${init} - ${rate}x`,
        form: "expanded",
      };
    },
  ],

  "t0-quadratic-functions": [
    (r) => {
      const a = randInt(r, 1, 4);
      const b = randInt(r, 5, 9);
      const c = randInt(r, 1, 4);
      const disc = b * b - 4 * a * c;
      return {
        paramSignature: `obj-l31-1:${a},${b},${c}`,
        objectiveId: "obj-l31-1",
        promptPtBR: `Calcule o discriminante Δ de ${a}x^2 - ${b}x + ${c} = 0.`,
        promptEn: `Compute the discriminant Δ of ${a}x^2 - ${b}x + ${c} = 0.`,
        expectedLatex: String(disc),
        form: "equivalent",
      };
    },
    (r) => {
      const r1 = randInt(r, 1, 6);
      const r2 = r1 + randInt(r, 1, 4);
      return {
        paramSignature: `obj-l31-2:${r1},${r2}`,
        objectiveId: "obj-l31-2",
        promptPtBR: `Informe a maior raiz real de x^2 - ${r1 + r2}x + ${r1 * r2} = 0.`,
        promptEn: `Find the larger real root of x^2 - ${r1 + r2}x + ${r1 * r2} = 0.`,
        expectedLatex: String(r2),
        form: "equivalent",
      };
    },
    (r) => {
      const a = randInt(r, 1, 4);
      const xv = randInt(r, 1, 6);
      const b = -2 * a * xv;
      const c = randInt(r, 1, 9);
      return {
        paramSignature: `obj-l32-1:${a},${xv},${c}`,
        objectiveId: "obj-l32-1",
        promptPtBR: `Calcule a abscissa x_v do vértice de f(x) = ${a}x^2 - ${Math.abs(b)}x + ${c}.`,
        promptEn: `Find the vertex x-coordinate x_v of f(x) = ${a}x^2 - ${Math.abs(b)}x + ${c}.`,
        expectedLatex: String(xv),
        form: "equivalent",
      };
    },
    (r) => {
      const h = randInt(r, 1, 5);
      const k = randInt(r, 2, 9);
      return {
        paramSignature: `obj-l32-2:${h},${k}`,
        objectiveId: "obj-l32-2",
        promptPtBR: `Qual o valor máximo de f(x) = -(x - ${h})^2 + ${k}?`,
        promptEn: `What is the maximum value of f(x) = -(x - ${h})^2 + ${k}?`,
        expectedLatex: String(k),
        form: "equivalent",
      };
    },
  ],

  "t0-exp-log-functions": [
    (r) => {
      const init = randInt(r, 1, 9) * 16;
      const periods = randInt(r, 2, 4);
      const rem = init / Math.pow(2, periods);
      return {
        paramSignature: `obj-l33-1:${init},${periods}`,
        objectiveId: "obj-l33-1",
        promptPtBR: `Uma amostra de ${init} mg reduz à metade por período. Quanto resta após ${periods} períodos?`,
        promptEn: `A ${init} mg sample halves each period. How much remains after ${periods} periods?`,
        expectedLatex: String(rem),
        form: "equivalent",
      };
    },
    (r) => {
      const x = randInt(r, 2, 7);
      return {
        paramSignature: `obj-l33-2:2^${x}`,
        objectiveId: "obj-l33-2",
        promptPtBR: `Resolva 2^x = ${Math.pow(2, x)} para x.`,
        promptEn: `Solve 2^x = ${Math.pow(2, x)} for x.`,
        expectedLatex: String(x),
        form: "equivalent",
      };
    },
    (r) => {
      const x = randInt(r, 2, 7);
      return {
        paramSignature: `obj-l34-1:log2(${Math.pow(2, x)})`,
        objectiveId: "obj-l34-1",
        promptPtBR: `Calcule log_2(${Math.pow(2, x)}).`,
        promptEn: `Evaluate log_2(${Math.pow(2, x)}).`,
        expectedLatex: String(x),
        form: "equivalent",
      };
    },
    (r) => {
      const k = randInt(r, 1, 9);
      return {
        paramSignature: `obj-l34-2:(${k},inf)`,
        objectiveId: "obj-l34-2",
        promptPtBR: `Determine o domínio real de f(x) = ln(x - ${k}) em notação de intervalo.`,
        promptEn: `Find the real domain of f(x) = ln(x - ${k}) in interval notation.`,
        expectedLatex: `(${k}, \\infty)`,
        form: "interval",
      };
    },
  ],

  "t0-trigonometry": [
    (r) => {
      const triples = [
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
      ];
      const tr = triples[randInt(r, 0, triples.length - 1)]!;
      const scale = randInt(r, 1, 4);
      const opp = tr[0]! * scale;
      const hyp = tr[2]! * scale;
      const g = gcd(opp, hyp);
      return {
        paramSignature: `obj-l35-1:${opp}/${hyp}`,
        objectiveId: "obj-l35-1",
        promptPtBR: `Em um triângulo retângulo com cateto oposto ${opp} e hipotenusa ${hyp}, informe sin(θ) em fração irredutível.`,
        promptEn: `In a right triangle with opposite side ${opp} and hypotenuse ${hyp}, give sin(θ) in lowest terms.`,
        expectedLatex: `\\frac{${opp / g}}{${hyp / g}}`,
        form: "lowest-terms",
      };
    },
    (r) => {
      const k = randInt(r, 2, 9);
      return {
        paramSignature: `obj-l35-2:${k}`,
        objectiveId: "obj-l35-2",
        promptPtBR: `Calcule ${k}(sin^2(\\pi/7) + cos^2(\\pi/7)).`,
        promptEn: `Evaluate ${k}(sin^2(\\pi/7) + cos^2(\\pi/7)).`,
        expectedLatex: String(k),
        form: "equivalent",
      };
    },
    (r) => {
      const degOptions = [30, 45, 60, 90, 120, 135, 150, 180, 210, 240, 270, 300, 315, 330];
      const deg = degOptions[randInt(r, 0, degOptions.length - 1)]!;
      const g = gcd(deg, 180);
      const num = deg / g;
      const den = 180 / g;
      const latex =
        den === 1
          ? num === 1
            ? `\\pi`
            : `${num}\\pi`
          : num === 1
            ? `\\frac{\\pi}{${den}}`
            : `\\frac{${num}\\pi}{${den}}`;
      return {
        paramSignature: `obj-l36-1:${deg}deg`,
        objectiveId: "obj-l36-1",
        promptPtBR: `Converta ${deg}° para radianos em função de \\pi.`,
        promptEn: `Convert ${deg}° to radians in terms of \\pi.`,
        expectedLatex: latex,
        form: "equivalent",
      };
    },
    (r) => {
      const a = randInt(r, 1, 5);
      const b = randInt(r, 1, 5);
      return {
        paramSignature: `obj-l36-2:${a},${b}`,
        objectiveId: "obj-l36-2",
        promptPtBR: `Calcule ${a}·cos(0) + ${b}·sin(\\pi/2).`,
        promptEn: `Evaluate ${a}·cos(0) + ${b}·sin(\\pi/2).`,
        expectedLatex: String(a + b),
        form: "equivalent",
      };
    },
  ],

  "t0-complex-numbers": [
    (r) => {
      const triples = [
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
      ];
      const tr = triples[randInt(r, 0, triples.length - 1)]!;
      const scale = randInt(r, 1, 4);
      const re = tr[0]! * scale;
      const im = tr[1]! * scale;
      const mod = tr[2]! * scale;
      return {
        paramSignature: `obj-l37-1:${re}+${im}i`,
        objectiveId: "obj-l37-1",
        promptPtBR: `Calcule o módulo |z| de z = ${re} + ${im}i.`,
        promptEn: `Find the modulus |z| of z = ${re} + ${im}i.`,
        expectedLatex: String(mod),
        form: "equivalent",
      };
    },
    (r) => {
      const a = randInt(r, 1, 8);
      const b = randInt(r, 1, 8);
      return {
        paramSignature: `obj-l37-2:${a}+${b}i`,
        objectiveId: "obj-l37-2",
        promptPtBR: `Calcule z · z̄ para z = ${a} + ${b}i.`,
        promptEn: `Compute z · z̄ for z = ${a} + ${b}i.`,
        expectedLatex: String(a * a + b * b),
        form: "equivalent",
      };
    },
  ],

  "t0-vectors-2d": [
    (r) => {
      const triples = [
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
      ];
      const tr = triples[randInt(r, 0, triples.length - 1)]!;
      const scale = randInt(r, 1, 4);
      const vx = tr[0]! * scale;
      const vy = tr[1]! * scale;
      const norm = tr[2]! * scale;
      return {
        paramSignature: `obj-l38-1:(${vx},${vy})`,
        objectiveId: "obj-l38-1",
        promptPtBR: `Calcule a norma euclidiana ||v|| de v = (${vx}, ${vy}).`,
        promptEn: `Compute the Euclidean norm ||v|| of v = (${vx}, ${vy}).`,
        expectedLatex: String(norm),
        form: "equivalent",
      };
    },
    (r) => {
      const ux = randInt(r, 1, 7);
      const uy = randInt(r, 1, 7);
      const vx = randInt(r, 1, 7);
      const vy = randInt(r, 1, 7);
      return {
        paramSignature: `obj-l38-2:(${ux},${uy}).(${vx},-${vy})`,
        objectiveId: "obj-l38-2",
        promptPtBR: `Calcule o produto escalar u · v para u = (${ux}, ${uy}) e v = (${vx}, -${vy}).`,
        promptEn: `Compute the dot product u · v for u = (${ux}, ${uy}) and v = (${vx}, -${vy}).`,
        expectedLatex: String(ux * vx - uy * vy),
        form: "equivalent",
      };
    },
  ],
};

export const DOMAIN_GENERATOR_NODES = new Set<string>(Object.keys(NODE_TEMPLATES));

export function hasDomainGenerator(nodeId: string): boolean {
  return DOMAIN_GENERATOR_NODES.has(nodeId);
}

export function getGeneratorObjectiveIds(nodeId: string): string[] {
  const templates = NODE_TEMPLATES[nodeId];
  if (!templates) return [];
  const rand = mulberry32(1);
  return templates.map((fn) => fn(rand).objectiveId);
}

/**
 * Generates deterministic, non-repeating parameterized practice items ONLY for modules
 * that have a dedicated domain-specific generator. Uses round-robin sampling across
 * every objective template of the node. Returns [] otherwise (no generic fallback).
 */
export function generateParameterizedItems(
  nodeId: string,
  seed = 42,
  count = 8
): ParameterizedItem[] {
  const templates = NODE_TEMPLATES[nodeId];
  if (!templates || templates.length === 0) {
    return [];
  }

  const rand = mulberry32(seed);
  const items: ParameterizedItem[] = [];
  const seen = new Set<string>();

  let tplIdx = 0;
  let guard = 0;
  while (items.length < count && guard < count * 30) {
    guard++;
    const fn = templates[tplIdx % templates.length]!;
    const item = fn(rand);
    if (!seen.has(item.paramSignature)) {
      seen.add(item.paramSignature);
      items.push(item);
      tplIdx++;
    }
  }

  return items;
}
