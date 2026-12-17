# Arquitetura e Stack Técnica — Fundamentos (`tech-stack.md`)

## 1. Visão Geral e Princípios
- **Tipagem Forte:** TypeScript em modo `strict` de ponta a ponta (frontend, backend, pacotes compartilhados e validadores de conteúdo).
- **Monorepo `pnpm`:** Gerenciador de pacotes padrão da comunidade TypeScript, com workspaces isolados (`apps/web`, `packages/core`, `packages/math-engine`, `packages/content-schema`).
- **Conteúdo como Dados:** Lições em MDX com *frontmatter* tipado (`sources:` obrigatório); exercícios em YAML/JSON validados em CI sem necessidade de alterar código da plataforma para adicionar conteúdo.
- **Motor Matemático Único:** A mesma biblioteca TypeScript executa no navegador (feedback imediato) e no CI (validação de gabaritos), eliminando qualquer divergência entre cliente e servidor.

---

## 2. Avaliação de Candidatos de Stack (Full-Stack TypeScript)

| Critério | **Next.js (App Router + TypeScript)** *(Escolhido)* | **Astro + API Node/Hono separada** |
|---|---|---|
| **Modelo Full-Stack** | Unificado: React Server Components + Route Handlers/Server Actions em um único processo Node/Docker. | Dois runtimes/roteamentos distintos (Astro SSR + servidor Hono/Fastify). |
| **Interatividade Visual** | Ilhas React nativas sem fricção de hidratação entre múltiplas ilhas (Mafs, JSXGraph, Monaco, DAG interativo). | Excelente para texto estático, mas exige `client:load` e sincronização de estado entre ilhas React separadas. |
| **Compartilhamento de Tipos** | Importação direta de `@fundamentos/core` e `@fundamentos/math-engine` no cliente, servidor e CI. | Requer fronteira HTTP explícita adicional para cada ação de estado. |
| **Auto-hospedagem** | `pnpm start` local ou 1 container Docker com SQLite em volume local. | 1 ou 2 processos dependendo do adaptador SSR. |

**Decisão:** **Next.js (App Router, TypeScript)** + **SQLite** (via `drizzle-orm` + `better-sqlite3`).

---

## 3. Motor Único de Verificação Matemática (Browser + CI)

Para garantir a regra de **zero divergência** (*no math.js-vs-SymPy drift*), o pacote `@fundamentos/math-engine` encapsula uma única engine em TypeScript executada tanto no navegador quanto no Node.js (Vitest / CI):

| Opção | Vantagens | Desvantagens | Decisão |
|---|---|---|---|
| **`@cortex-js/compute-engine` + camada de forma AST** *(Escolhido)* | 100% TypeScript/JS; validado em *spike* com **68 casos da Trilha 0** (equivalência simbólica/numérica + restrições de forma `lowest-terms`, `simplified`, `factored`, `expanded`, `scientific-notation`, `interval`, `inequality`, `percentage`): **67/68** na primeira execução corrigida (68/68 após ajustar caso de teste) e startup frio de **~285 ms** no Node.js. | Exige camada fina em TypeScript sobre a AST (`InvisibleOperator` → `Multiply`, remoção de `Delimiter`, verificação multi-ponto) para restrições estritas de forma. | **Adotar como motor único (browser + CI)** |
| **Pyodide + SymPy** | Poder simbólico completo do SymPy. | Bundle WASM pesado (~10–15 MB) e inicialização de segundos apenas para checar frações/álgebra de pré-cálculo. | Reservar Pyodide apenas para execução de código Python na Trilha 2+. |
| **`math.js`** | Leve para aritmética numérica. | Equivalência simbólica fraca comparada ao Compute Engine. | Não usar isoladamente. |

---

## 4. Demais Componentes da Stack

* **Visualizações Interativas:**
  * **Mafs** (React): gráficos cartesianos, vetores, tangentes, sliders manipuláveis para Trilhas 0–1.
  * **JSXGraph / D3**: geometria dinâmica e renderização do grafo DAG interativo.
  * **Monaco Editor**: exercícios de código (Trilha 2+).
  * **CircuitJS / Falstad & Wokwi** (*embeds*): simulação de circuitos e microcontroladores (Trilhas 4–5).
* **Persistência & Portabilidade:**
  * **SQLite** local via **Drizzle ORM** para progresso, estado FSRS e histórico de diagnóstico.
  * Endpoints `GET /api/progress/export` e `POST /api/progress/import` para backup/restauração em JSON validado por Zod.
* **Conteúdo como Dados & Schema de Exercícios:**
  * Lições em MDX com *frontmatter* tipado (`sources:` obrigatório + citação por seção conforme `docs/content-review-checklist.md`).
  * Exercícios em YAML/JSON com suporte explícito a restrições de forma (`form: "equivalent" | "lowest-terms" | "simplified" | "factored" | "expanded" | "scientific-notation" | "interval" | "inequality" | "percentage"`).
* **Auto-hospedagem & Segurança de Rede:**
  * Por padrão, o servidor Next.js escuta exclusivamente em **`127.0.0.1`** (*loopback*). Acesso em rede local (LAN) requer configuração explícita via variável de ambiente (`FUNDAMENTOS_HOST=0.0.0.0`).
* **i18n:**
  * `next-intl` (ou dicionário tipado `pt-BR` / `en`) para toda a interface; glossário bilíngue em JSON tipado.
* **Qualidade, Acessibilidade e CI (GitHub Actions):**
  * **Testes:** `Vitest` (unitário para DAG, FSRS, `@fundamentos/math-engine` e geradores de exercícios) + `Playwright` (E2E e acessibilidade WCAG AA / teclado / dark mode).
  * **Content-Validation CI:** Script que percorre todos os exercícios YAML/JSON e valida a solução de referência contra o `@fundamentos/math-engine`, falhando o build em caso de divergência.
  * **Link Checker CI:** `lychee` verificando URLs em `docs/curriculum-map.md`, `docs/knowledge-graph.json` e frontmatter `sources:` das lições.

---

## 5. Definição do MVP (Fase 3)

O **MVP** entrega uma plataforma funcional de ponta a ponta com profundidade na base da Trilha 0:

1. **Infraestrutura e Repositório:** Monorepo `pnpm` com TypeScript `strict`, repositório público no GitHub via `gh`, `.editorconfig`, `LICENSE` (MIT para código + CC-BY-SA-4.0 para conteúdo), `README.md`, `CONTRIBUTING.md`, *conventional commits* e GitHub Actions (typecheck, testes TDD, validação de conteúdo, `lychee`).
2. **UI Bilíngue (`pt-BR` / `en`) & Acessibilidade:** Alternador de idioma, modo escuro, navegação por teclado, layout responsivo para desktop e tablet (WCAG AA).
3. **Mapa de Conhecimento Interativo:** Renderização do `docs/knowledge-graph.json` (Trilhas 0–6 visíveis; Trilha 7 marcada como backlog/fora do MVP), estados de bloqueado/disponível/dominado e suporte a *test-out*.
4. **Diagnóstico Adaptativo (Trilha 0):** Fluxo simples → complexo posicionando o aprendiz nos nós iniciais da Trilha 0.
5. **Fila de Revisão FSRS:** Agendamento e revisão diária de cartões vinculados aos módulos dominados.
6. **Primeiros 2 Módulos da Trilha 0 Decompostos em 13 Lições (15–25 min cada):**
   * **Módulo 1 — `t0-arithmetic-fluency` (120 min total, 6 lições × 20 min):**
     1. *L01:* Números inteiros, reta numérica e sinal (*Integers & Number Line*)
     2. *L02:* Adição, subtração e propriedades (*Addition, Subtraction & Properties*)
     3. *L03:* Multiplicação, divisão e resto (*Multiplication, Division & Remainder*)
     4. *L04:* Ordem de operações — PEMDAS/BODMAS (*Order of Operations*)
     5. *L05:* Arredondamento, estimativa e erro numérico (*Rounding, Estimation & Numerical Error*)
     6. *L06:* Revisão integrada e Auditoria de Expressões Numéricas (*Module Mastery & Audit*)
   * **Módulo 2 — `t0-fractions-ratios` (150 min total, 7 lições × ~21 min):**
     7. *L07:* Conceito de fração e frações equivalentes (*Fractions & Equivalence*)
     8. *L08:* Simplificação para forma irredutível (*Lowest Terms & Simplification*)
     9. *L09:* Soma e subtração de frações — MMC (*Adding & Subtracting Fractions*)
     10. *L10:* Multiplicação e divisão de frações (*Multiplying & Dividing Fractions*)
     11. *L11:* Decimais, conversão fração ↔ decimal (*Decimals & Conversions*)
     12. *L12:* Razões, proporções e regra de três (*Ratios & Proportions*)
     13. *L13:* Porcentagens e variação percentual (*Percentages & Percent Change*)
   * Cada lição inclui: `sources:` no *frontmatter* + citação por seção, visual interativo em Mafs/React, exercícios parametrizados verificados pelo `@fundamentos/math-engine` (com restrições de forma e dicas por passo), e um exercício **"Audit the AI"** no formato **escolher o passo com erro + tipo de erro**.
7. **Exportar/Importar Progresso (JSON):** Backup e restauração completos via UI e API SQLite.
