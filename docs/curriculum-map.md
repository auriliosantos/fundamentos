# Mapa Curricular — Fundamentos (`curriculum-map.md`)

> **Escopo da Fase 1:** Mapeamento detalhado e granular para as **Trilhas 0 e 1** (Pré-Cálculo e Matemática para Computação/Engenharia), com nós macro (*coarse nodes*) para as **Trilhas 2 a 6** e trilha de backlog **Trilha 7**, cujo mapeamento detalhado será realizado nas fases seguintes.

**Definição de Granularidade de Nó:**
- Cada **nó** no grafo de conhecimento (`docs/knowledge-graph.json`) representa um **módulo de ~2 a 6 horas** (`estimatedMinutes` entre `120` e `360`), que será decomposto na Fase 3+ em **lições curtas de 15 a 25 minutos**.
- Nós macro (`granularity: "coarse"`) nas Trilhas 2–7 representam blocos provisórios que serão subdivididos em módulos de 2–6 h quando cada trilha for detalhada.

**Data de referência das consultas (`retrievedAt`):** `2026-12-17`

---

## 1. Trilha 0 — Diagnóstico e Fundações (Pré-Cálculo)

A Trilha 0 cobre o nivelamento do **Ensino Fundamental II (6º–9º ano)** ao **Ensino Médio**, mapeado diretamente para os códigos verificados no PDF oficial da **BNCC** (`BNCC_EI_EF_110518_versaofinal_site.pdf`, contendo 121 códigos `EF06MA–EF09MA` e 43 códigos `EM13MAT`) e para o curso de **Pré-Cálculo da Unicamp (IMECC)**.

| Módulo (`id`) | Duração (`min`) | Título (`pt-BR` / `en`) | Referência BNCC / Pré-Cálculo | Trecho oficial (`excerpt`) | Fonte (`url`) |
|---|---|---|---|---|---|
| `t0-arithmetic-fluency` | 120 | Aritmética e Ordem de Operações / *Arithmetic Fluency & Order of Operations* | BNCC `EF06MA03`; Unicamp Pré-Cálculo | *"Resolver e elaborar problemas que envolvam cálculos (mentais ou escritos, exatos ou aproximados) com números naturais, por meio de estratégias variadas, com compreensão dos processos neles envolvidos."* | [BNCC PDF MEC](http://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf) |
| `t0-fractions-ratios` | 150 | Frações, Razões e Porcentagens / *Fractions, Ratios & Percentages* | BNCC `EF06MA07`, `EF07MA02`, `EF07MA17` | *"Compreender, comparar e ordenar frações associadas às ideias de partes de inteiros e resultado de divisão, identificando frações equivalentes."* | [BNCC PDF MEC](http://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf) |
| `t0-powers-roots` | 120 | Potenciação, Radiciação e Notação Científica / *Powers, Roots & Scientific Notation* | BNCC `EF08MA02`, `EF09MA03` | *"Resolver e elaborar problemas usando a relação entre potenciação e radiciação, para representar uma raiz como potência de expoente fracionário."* | [BNCC PDF MEC](http://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf) |
| `t0-algebraic-expressions` | 180 | Expressões Algébricas e Fatoração / *Algebraic Expressions & Factoring* | BNCC `EF08MA06`, `EF09MA09` | *"Compreender os processos de fatoração de expressões algébricas, com base em suas relações com os produtos notáveis, para resolver e elaborar problemas."* | [BNCC PDF MEC](http://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf) |
| `t0-linear-equations` | 150 | Equações e Inequações Lineares / *Linear Equations & Inequalities* | BNCC `EF07MA17`, `EM13MAT301` | *"Resolver e elaborar problemas do cotidiano, da Matemática e de outras áreas do conhecimento, que envolvem equações lineares simultâneas, usando técnicas algébricas e gráficas."* | [BNCC PDF MEC](http://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf) |
| `t0-cartesian-functions` | 150 | Plano Cartesiano e Conceito de Função / *Cartesian Plane & Concept of Function* | BNCC `EM13MAT101`, `EM13MAT401` | *"Interpretar criticamente situações econômicas, sociais e fatos relativos às Ciências da Natureza que envolvam a variação de grandezas, pela análise dos gráficos das funções representadas."* | [BNCC PDF MEC](http://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf) |
| `t0-linear-functions` | 150 | Função Afim / *Linear Functions* | BNCC `EM13MAT401`, `EM13MAT501` | *"Investigar relações entre números expressos em tabelas para representá-los no plano cartesiano, identificando padrões... reconhecendo quando essa representação é de função polinomial de 1º grau."* | [BNCC PDF MEC](http://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf) |
| `t0-quadratic-functions` | 180 | Função Quadrática e Equações do 2º Grau / *Quadratic Functions & Equations* | BNCC `EM13MAT302`, `EM13MAT402` | *"Converter representações algébricas de funções polinomiais de 2º grau em representações geométricas no plano cartesiano, distinguindo os casos nos quais uma variável for diretamente proporcional ao quadrado da outra."* | [BNCC PDF MEC](http://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf) |
| `t0-exp-log-functions` | 180 | Funções Exponenciais e Logarítmicas / *Exponential & Logarithmic Functions* | BNCC `EM13MAT304`, `EM13MAT305`, `EM13MAT403` | *"Analisar e estabelecer relações, com ou sem apoio de tecnologias digitais, entre as representações de funções exponencial e logarítmica expressas em tabelas e em plano cartesiano."* | [BNCC PDF MEC](http://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf) |
| `t0-trigonometry` | 210 | Trigonometria no Triângulo e no Ciclo / *Triangle & Unit-Circle Trigonometry* | BNCC `EM13MAT306`, `EM13MAT308`; Unicamp Pré-Cálculo | *"Resolver e elaborar problemas em contextos que envolvem fenômenos periódicos reais (ondas sonoras, fases da lua, movimentos cíclicos, entre outros) e comparar suas representações com as funções seno e cosseno."* | [BNCC PDF MEC](http://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf) |
| `t0-complex-numbers` | 150 | Números Complexos / *Complex Numbers* | Unicamp Pré-Cálculo (IMECC) | *"Esse curso foi criado para os alunos do ProFIS - Unicamp e contém aulas e exercícios de tópicos de matemática necessários para que se tenha um bom desempenho nos cursos universitários de cálculo."* | [Unicamp Pré-Cálculo](https://www.ime.unicamp.br/~chico/pre-calculo/) |
| `t0-vectors-2d` | 150 | Vetores no Plano e Geometria Analítica Básica / *2D Vectors & Basic Analytic Geometry* | Unicamp `MA141` (ponte) | *"Sistemas lineares. Vetores, operações. Bases, sistemas de coordenadas. Distância, norma e ângulo."* | [Unicamp DAC MA141](https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/ma.html#MA141) |

---

## 2. Trilha 1 — Matemática para Computação e Engenharia

### 2.1 Tabela de Mapeamento Curricular (USP, Unicamp, UFPE)

| Módulo (`id`) | Duração (`min`) | USP (JúpiterWeb) | Unicamp (DAC 2026) | UFPE (CIn PPC 2024.1) |
|---|---|---|---|---|
| `t1-logic-proofs` | 240 | **MAC0105** — Fundamentos de Matemática para a Computação | **MC358** — Fundamentos Matemáticos da Computação | **Matemática Discreta** & **Lógica para Computação** |
| `t1-sets-relations-induction` | 240 | **MAC0105** — Fundamentos de Matemática para a Computação | **MC358** — Fundamentos Matemáticos da Computação | **Matemática Discreta** |
| `t1-combinatorics-recurrences` | 240 | **MAC0105** — Fundamentos de Matemática para a Computação | **MC358** — Fundamentos Matemáticos da Computação | **Matemática Discreta** |
| `t1-calc1-limits-continuity` | 240 | **MAT2453** / **MAT0111** — Cálculo Diferencial e Integral I | **MA111** — Cálculo I | **MA026** — Cálculo Diferencial e Integral 1 |
| `t1-calc1-derivatives` | 300 | **MAT2453** / **MAT0111** — Cálculo Diferencial e Integral I | **MA111** — Cálculo I | **MA026** — Cálculo Diferencial e Integral 1 |
| `t1-calc1-integrals` | 300 | **MAT2453** / **MAT0111** — Cálculo Diferencial e Integral I | **MA111** — Cálculo I | **MA026** — Cálculo Diferencial e Integral 1 |
| `t1-analytic-geo-vectors` | 240 | **MAT3457** / **MAT0112** — Vetores e Geometria | **MA141** — Geometria Analítica e Vetores | **Álgebra Vetorial e Linear para Computação** |
| `t1-linear-algebra-systems` | 240 | **MAT3457** — Álgebra Linear I | **MA327** — Álgebra Linear | **Álgebra Vetorial e Linear para Computação** |
| `t1-linear-algebra-eigen` | 300 | **MAT0222** — Álgebra Linear II | **MA327** — Álgebra Linear | **Álgebra Vetorial e Linear para Computação** |
| `t1-calc2-multivariable` | 240 | **MAT2454** — Cálculo Diferencial e Integral II | **MA211** — Cálculo II | **MA027** — Cálculo Diferencial e Integral 2 (IA0001) |
| `t1-calc2-vector-integrals` | 300 | **MAT2455** — Cálculo Diferencial e Integral III | **MA211** — Cálculo II | **MA027** — Cálculo Diferencial e Integral 2 (IA0001) |
| `t1-series-taylor` | 240 | **MAT2456** — Cálculo Diferencial e Integral IV | **MA311** — Cálculo III | — |
| `t1-odes-laplace` | 300 | **MAT2456** — Cálculo Diferencial e Integral IV | **MA311** — Cálculo III | — |
| `t1-prob-foundations` | 240 | **MAE0119** — Introdução à Probabilidade e à Estatística | **ME210** / **ME323** | **Estatística e Probabilidade para Computação** |
| `t1-prob-distributions-clt` | 240 | **MAE0119** — Introdução à Probabilidade e à Estatística | **ME210** / **ME310** | **Estatística e Probabilidade para Computação** |
| `t1-statistical-inference` | 300 | **MAE0119** — Introdução à Probabilidade e à Estatística | **ME323** — Introdução aos Modelos Probabilísticos | **Estatística e Probabilidade para Computação** |

> ⚠ unverified (ITA): O portal oficial do ITA (`https://www.ita.br/graduacao`) retornou HTTP 403 (proteção Cloudflare) na coleta automatizada — **fonte bloqueada, não verificada**. Códigos de disciplinas apareceram apenas em agregadores de terceiros não verificados e snippets de busca, e por isso foram **removidos do `knowledge-graph.json`** até eventual verificação manual.

### 2.2 Fontes Oficiais Verificadas (URLs, Datas e Trechos)

* **USP `MAT2453` (Cálculo I):** *"Funções trigonométricas e exponenciais. Limites, derivadas e aplicações."* — [JúpiterWeb MAT2453](https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAT2453) (`retrievedAt: 2026-12-17`)
* **USP `MAT2454` (Cálculo II):** *"Limites e derivadas de funções de duas ou mais variáveis; Teorema de Schwarz; Fórmula de Taylor."* — [JúpiterWeb MAT2454](https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAT2454) (`retrievedAt: 2026-12-17`)
* **USP `MAT2455` (Cálculo III):** *"Cálculo integral de funções de duas e três variáveis."* — [JúpiterWeb MAT2455](https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAT2455) (`retrievedAt: 2026-12-17`)
* **USP `MAT2456` (Cálculo IV):** *"Integrais impróprias. Sequências e séries. Convergência. Equações diferenciais."* — [JúpiterWeb MAT2456](https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAT2456) (`retrievedAt: 2026-12-17`)
* **USP `MAT3457` (Álgebra Linear I):** *"O espaço dos vetores da geometria, V3, dependência linear, base, produto escalar e vetorial. Sistemas de coordenadas, equações da reta."* — [JúpiterWeb MAT3457](https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAT3457) (`retrievedAt: 2026-12-17`)
* **USP `MAT0222` (Álgebra Linear II):** *"Somas diretas; espaços quociente. Espaço dual, bidual (dimensão finita); transpostas de transformações."* — [JúpiterWeb MAT0222](https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAT0222) (`retrievedAt: 2026-12-17`)
* **USP `MAC0105` (Fundamentos de Matemática para a Computação):** *"Discurso matemático: leitura e escrita matemática, a linguagem da lógica e da teoria dos conjuntos."* — [JúpiterWeb MAC0105](https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAC0105) (`retrievedAt: 2026-12-17`)
* **USP `MAE0119` (Introdução à Probabilidade e à Estatística):** *"1) Estatística Descritiva uni e bidimensional; 2) Probabilidade; 3) Variáveis aleatórias."* — [JúpiterWeb MAE0119](https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAE0119) (`retrievedAt: 2026-12-17`)
* **Unicamp `MA111` (Cálculo I):** *"Intervalos e desigualdades. Funções. Limites. Continuidade. Derivada e diferencial. Integral. Técnicas de integração."* — [DAC Unicamp 2026 MA111](https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/ma.html#MA111) (`retrievedAt: 2026-12-17`)
* **Unicamp `MA141` (Geometria Analítica e Vetores):** *"Sistemas lineares. Vetores, operações. Bases, sistemas de coordenadas. Distância, norma e ângulo. Produtos escalar e vetorial."* — [DAC Unicamp 2026 MA141](https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/ma.html#MA141) (`retrievedAt: 2026-12-17`)
* **Unicamp `MA211` (Cálculo II):** *"Funções de várias variáveis reais. Fórmula de Taylor. Máximos e mínimos. Integrais múltiplas. Integrais de linha. Teorema da divergência. Teorema de Stokes."* — [DAC Unicamp 2026 MA211](https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/ma.html#MA211) (`retrievedAt: 2026-12-17`)
* **Unicamp `MA311` (Cálculo III):** *"Séries numéricas e séries de funções. Equações diferenciais ordinárias. Transformadas de Laplace. Sistemas de equações de primeira ordem."* — [DAC Unicamp 2026 MA311](https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/ma.html#MA311) (`retrievedAt: 2026-12-17`)
* **Unicamp `MA327` (Álgebra Linear):** *"Espaços vetoriais reais. Subespaços. Base e dimensão. Transformações lineares e matrizes. Núcleo e imagem. Projeções. Autovalores e autovetores."* — [DAC Unicamp 2026 MA327](https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/ma.html#MA327) (`retrievedAt: 2026-12-17`)
* **Unicamp `MC358` (Fundamentos Matemáticos da Computação):** *"Conceitos básicos de conjuntos e lógica proposicional. Estratégias de prova. Princípio de Indução Matemática. Relações. Funções."* — [DAC Unicamp 2026 MC358](https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/mc.html#MC358) (`retrievedAt: 2026-12-17`)
* **Unicamp `ME210` (Probabilidade I):** *"Espaço de probabilidade. Axiomas de Kolmogorov, propriedades, independência, probabilidade condicional, Teorema de Bayes."* — [DAC Unicamp 2026 ME210](https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/me.html#ME210) (`retrievedAt: 2026-12-17`)
* **Unicamp `ME323` (Introdução aos Modelos Probabilísticos):** *"Introdução à probabilidade. Variáveis aleatórias. Esperança de variável aleatória. Vetor aleatório. Noções de inferência estatística."* — [DAC Unicamp 2026 ME323](https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/me.html#ME323) (`retrievedAt: 2026-12-17`)
* **UFPE CIn — PPC Ciência da Computação (Perfil 2024.1):**
  * **Matemática Discreta (60h):** *"Provas e Proposições; Teoria de Conjuntos; Indução Matemática e Definições Recursivas; Princípios de Contagem; Introdução a teoria dos números; Relações e Ordens Parciais."* — [PPC CIn UFPE 2024.1 PDF](https://drive.google.com/file/d/1931WD8m8MimDtOrrSzdlWB27CdP_wE4f/view?usp=sharing) (vinculado em [SecGrad CIn](https://secgrad.cin.ufpe.br/ciencia-da-computacao), `retrievedAt: 2026-12-17`)
  * **Lógica para Computação (60h):** *"Lógica proposicional: Sintaxe e Semântica. Provas por indução sobre conjuntos indutivos. Satisfatibilidade. Métodos de prova para lógica proposicional."* — [PPC CIn UFPE 2024.1 PDF](https://drive.google.com/file/d/1931WD8m8MimDtOrrSzdlWB27CdP_wE4f/view?usp=sharing) (`retrievedAt: 2026-12-17`)
  * **MA026 — Cálculo Diferencial e Integral 1 (60h):** *"Derivada de funções de uma variável; Propriedades básicas das funções de uma variável; Integrais de funções de uma variável."* — [PPC CIn UFPE 2024.1 PDF](https://drive.google.com/file/d/1931WD8m8MimDtOrrSzdlWB27CdP_wE4f/view?usp=sharing) (`retrievedAt: 2026-12-17`)
* **UFPE CIn — Bacharelado em IA (`IA0001`, 2025) — Fontes Locais Verificadas:**
  * **Grade `IA0001`:** Lista oficial com 76 componentes, incluindo `CIN0132` (Matemática Discreta para Computação, 60h), `CIN0138` (Álgebra Vetorial e Linear para Computação, 60h), `CIN0141` (Lógica para Computação, 60h), `CIN0142` (Estatística e Probabilidade para Computação, 60h), `MA026` e `MA027` (Cálculo 1 e 2, 60h cada), além de `CIN0215` (Avaliação de Modelos de IA, 60h), `CIN0211` (Ética em IA, 30h) e `CIN0220` (Inovações em Saúde com IA, 60h). — [ufpe-ia-IA0001.pdf](sources/ufpe-ia-IA0001.pdf) (`retrievedAt: 2026-12-17`)
  * **`CIN0211` — Ética em Inteligência Artificial (30h):** *"Este curso aborda os desafios éticos e os impactos sociais da Inteligência Artificial (IA). O curso oferece uma visão abrangente sobre frameworks éticos, governança e aplicações práticas da ética em IA."* — [PPC IA completo.pdf](sources/PPC%20IA%20completo.pdf) (`retrievedAt: 2026-12-17`)

### 2.3 Decisões de Desenho onde as Universidades Divergem
1. **Sequência de Cálculo (3 vs. 4 semestres):** A USP divide o cálculo em 4 disciplinas (`MAT2453`–`MAT2456`), enquanto a Unicamp condensa em 3 (`MA111`, `MA211`, `MA311`). **Escolha:** granularidade modular de 2–6 h (limites → derivadas → integrais → várias variáveis → cálculo vetorial → séries → EDOs/Laplace).
2. **Geometria Analítica + Álgebra Linear:** A Unicamp separa `MA141` de `MA327`; a UFPE consolida em *Álgebra Vetorial e Linear para Computação*. **Escolha:** iniciar com `t1-analytic-geo-vectors` (ponte visual 2D→3D) antes de sistemas/espaços abstratos (`t1-linear-algebra-systems`).
3. **Inferência Estatística para Validação Clínica:** `t1-statistical-inference` recebe peso dedicado (5 h) por ser pré-requisito direto de validação clínica e SaMD.

* **Modelagem de Fenômenos Estocásticos e Simulação (`t1-stochastic-simulation`, `granularity: "coarse"`, `status: "draft"`, sem lições ainda):**
  * **Escopo:** revisão de variáveis aleatórias e distribuições, geração pseudo-aleatória e *seeding*, Monte Carlo (integração, estimação, convergência, erro padrão, redução de variância), *bootstrap*, cadeias de Markov, processos de Poisson e teoria de filas, simulação a eventos discretos e propagação de incerteza (GUM / JCGM 101).
  * **Pré-requisitos:** Probabilidade e Estatística (Trilha 1: `t1-prob-distributions-clt`, `t1-statistical-inference`) e Programação (Trilha 2: `t2-programming-fundamentals`).
  * **Vínculos cruzados (*cross-links*):** Trilha 4 (análise de tolerância por Monte Carlo em circuitos/PCB), Trilha 5 (incerteza de medição em instrumentação biomédica), Trilha 6 (estimativa de probabilidade e confiabilidade na ISO 14971) e Trilha 8 (incerteza em métricas de modelos).
  * **Regra de avaliação:** exercícios estocásticos usam **seeds fixas** ou **bandas de aceitação derivadas do erro padrão** — nunca comparação exata (*exact-match*) sobre saída aleatória.
  * **Ideias de "Audit the AI":** amostras insuficientes sem estimativa de erro, escolha errada de distribuição, correlação entre entradas ignorada, mau uso de *seed* e ausência de checagem de convergência.
  * **Recursos abertos (MIT OCW):**
    * **MIT 6.262 (Discrete Stochastic Processes):** *"Probabilistic systems that evolve in time via random changes at discrete fixed or random intervals."* — [MIT OCW 6.262](https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/) (`retrievedAt: 2026-12-17`)
    * **MIT 6.0002 (Lecture 6 — Monte Carlo Simulation):** *"Monte Carlo methods, inferential statistics, population vs. sample variance."* — [MIT OCW 6.0002 L6](https://ocw.mit.edu/courses/6-0002-introduction-to-computational-thinking-and-data-science-fall-2016/resources/lecture-6-monte-carlo-simulation/) (`retrievedAt: 2026-12-17`)
    * > ⚠ unverified: guia metrológico **GUM / JCGM 101** — pendente de verificação de URL canônica direta; disciplinas brasileiras de Processos Estocásticos / Simulação aguardando verificação de PPC PDF oficial.

---

## 3. Trilhas 2 a 7 — Nós Macro (Mapeamento Detalhado em Fases Futuras)

* **Trilha 2 (Ciência da Computação):** Programação (`CIN0133`), Algoritmos & Complexidade (`CIN0135`, `CIN0140`), Arquitetura & Testes (`CIN0136`, `CIN0163`, `CIN0168`), Bancos de Dados (`CIN0137`), Arquitetura de Computadores/SO/Redes (`CIN0134`, `CIN0018`), Teoria da Computação (`CIN0148`).
* **Trilha 3 (Física & Química):** Mecânica essencial, Eletricidade & Magnetismo, Ondas & Semicondutores.
* **Trilha 4 (Eletrônica & Embarcados):** Análise de Circuitos, Sinais/Sistemas/DSP/Controle, Eletrônica Analógica/Digital/Instrumentação, Microcontroladores/RTOS/Barramentos, PCB (KiCad)/Potência/EMC.
* **Trilha 5 (Ponte Biomédica):** Fisiologia para Biossinais (ECG, SpO2, EEG, PA), Instrumentação Biomédica & Segurança Elétrica do Paciente.
* **Trilha 6 (Validação de Sistemas Médicos):** IEC 62304, ISO 14971, ISO 13485, ANVISA RDC 657/2022 & RDC 751/2022, IEC 60601-1, IEC 62366-1, IEC 81001-5-1 e Projeto Integrador.
* **Trilha 7 — Backlog (`status: "backlog"`, fora do MVP):** *Product, Design & Human Factors* (design thinking, pesquisa com usuários, elicitação de requisitos, escrita técnica, comunicação de risco, trabalho com equipe clínica). Avaliação via rubricas de autoavaliação + estudos de caso (nunca corrigida por LLM).
* **Trilha 8 — Backlog (`status: "backlog"`, fora do MVP):** *AI/ML for Medical Systems* — foco em **validação de sistemas de ML**: métricas para dados clínicos desbalanceados, *data leakage*, calibração, viés/equidade (*bias/fairness*), *dataset shift*, validação clínica e expectativas regulatórias para SaMD baseado em ML. Todos os nós suportam *test-out*. Referências verificadas do currículo **UFPE CIn IA (`IA0001`, 2025)** em [ufpe-ia-IA0001.pdf](sources/ufpe-ia-IA0001.pdf) e [PPC IA completo.pdf](sources/PPC%20IA%20completo.pdf): `CIN0215` (*Avaliação de Modelos de IA*, 60h), `CIN0211` (*Ética em IA*, 30h), `CIN0220` (*Inovações em Saúde com IA*, 60h), `CIN0221` (*IA Explicável*, 60h) e `CIN0223` (*MLOps*, 60h).

---

## 4. Recursos Abertos Recomendados (Trilhas 0–1)
* **OpenStax:** *Precalculus 2e*, *Calculus Vol. 1–3*, *Introductory Statistics*.
* **UNIVESP / USP e-Disciplinas:** Videoaulas abertas de Pré-Cálculo, Cálculo e Álgebra Linear em português.
* **MIT OCW:** *18.01 Single Variable Calculus*, *18.06 Linear Algebra*, *6.042J Mathematics for Computer Science*.
* **Blitzstein & Hwang:** *Introduction to Probability* (versão gratuita online via Harvard).
