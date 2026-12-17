# Escopo do Produto — Fundamentos (`scope.md`)

## 1. Visão
O **Fundamentos** é uma plataforma web interativa, versionada em Git e auto-hospedada (*self-hosted*), projetada para conduzir um aprendiz autodidata desde o nivelamento em aritmética e pré-cálculo (Trilha 0) até a validação técnica e regulatória de sistemas médicos em software e hardware (Trilhas 1–6).

O objetivo final não é formar um pesquisador acadêmico, mas capacitar o aprendiz a **ler, questionar, testar, auditar e rejeitar** código, arquiteturas, provas, esquemáticos, firmwares e documentações geradas por agentes de IA para sistemas médicos.

---

## 2. Perfil do Aprendiz
- **Contexto:** Profissional de TI atuando em ambientes clínicos/hospitalares, com experiência prática em bancos de dados, desenvolvimento de sistemas, pipelines de dados clínicos, Git, Linux e stacks web.
- **Lacuna inicial:** Base fraca de ensino médio em matemática, física e química (não assumir conhecimento prévio além de aritmética básica até que o diagnóstico comprove).
- **Estilo de aprendizagem:** Visual e manipulativo (sliders, gráficos interativos, simulações passo a passo), com estudo em sessões curtas (~15–25 min por lição, ~6–8 h/semana).

---

## 3. Funcionalidades Principais

1. **Mapa de Conhecimento (DAG Interativo):**
   - Grafo acíclico dirigido clicável mostrando todas as trilhas e pré-requisitos.
   - Desbloqueio baseado em **maestria** (*mastery-based*), com opção de **test-out** em qualquer nó.
   - **Definição explícita de Maestria:** acerto **≥ 80%** em **≥ 8 itens randomizados** ao longo de **≥ 2 sessões distintas**, sem repetição de conjuntos de parâmetros. A mesma régua (≥ 80% em ≥ 8 itens com parâmetros inéditos) governa o **desbloqueio de nós**, o **test-out** e o **posicionamento diagnóstico**.
2. **Diagnóstico Adaptativo:**
   - Posicionamento inicial no começo de cada trilha (na Fase 3/MVP, cobre a Trilha 0 do simples ao complexo).
3. **Ciclo Pedagógico de Cada Lição (15–25 min):**
   - *Intuição / História* → *Visual Interativo Manipulável* → *Definição Formal* → *Exemplo Resolvido* → *Prática Auto-Corrigida (parâmetros aleatórios, restrições de forma + dicas por passo)* → **"Audit the AI"** → *Recap*.
   - **Formato de "Audit the AI" na Trilha 0:** apresentar uma solução passo a passo realista escrita por IA contendo um erro sutil; o aprendiz deve **identificar o passo defeituoso e classificar o tipo de erro** (correção 100% determinística).
   - **Rastreabilidade de fontes:** cada seção em prosa da lição cita a seção específica da fonte (ex.: OpenStax, BNCC) e passa pelo checklist `docs/content-review-checklist.md`.
4. **Revisão Espaçada (FSRS):**
   - Fila diária de revisão para conceitos, fórmulas e armadilhas de auditoria usando o algoritmo **FSRS** (*Free Spaced Repetition Scheduler*).
5. **Modelo Graduado de Avaliação ("Audit the AI" e Progressão Geral):**
   - **Nível inicial:** Questões determinísticas de múltipla escolha, verdadeiro/falso e respostas numéricas/simbólicas verificadas por código.
   - **Nível avançado (após atingir limiar sólido de maestria/sequência):** Desbloqueio de **ensaios de raciocínio** (*reasoning essays*) e estudos de caso avaliados por **autoavaliação contra uma rubrica estruturada e gabarito comentado**.
   - **Regra estrita:** Ensaios **nunca** são corrigidos por LLM para fins de maestria ou desbloqueio. Qualquer feedback opcional futuro por IA deve ser explicitamente rotulado como **não autoritativo** e não pode alterar o progresso.
6. **Idioma e Glossário Bilíngue:**
   - **Interface (UI):** Bilíngue (`pt-BR` e `en`) desde o MVP, permitindo alternar idiomas para praticar comunicação técnica nos dois contextos.
   - **Conteúdo das Lições:** Em `pt-BR` no MVP, mantendo termos técnicos em inglês entre parênteses no primeiro uso — ex.: *"notação assintótica (Big-O)"* — acompanhados de um **glossário bilíngue** pesquisável. Tradução integral das lições para `en` fica no backlog.
7. **Privacidade, Segurança e Portabilidade:**
   - Sem contas de usuário, sem autenticação, sem telemetria/rastreamento.
   - Por padrão, o servidor escuta apenas em **`127.0.0.1`** (*loopback*); acesso em rede local (LAN) exige flag/variável de configuração explícita.
   - Persistência local em banco SQLite no servidor auto-hospedado, com **exportação e importação completa de progresso em JSON**.

---

## 4. Trilhas e Integração entre Trilha 6 e Trilha 7
- **Trilhas 0–6 (Escopo Principal):** Fundações/Pré-Cálculo (0), Matemática para Computação/Engenharia (1), Ciência da Computação (2), Física & Química (3), Eletrônica & Embarcados (4), Ponte Biomédica (5) e Validação de Sistemas Médicos — IEC 62304, ISO 14971, IEC 60601-1, IEC 62366-1, ISO 13485, IEC 81001-5-1, ANVISA RDC 657/2022 e RDC 751/2022 (6).
- **Trilha 7 — *Product, Design & Human Factors* (`status: "backlog"`):** Cobre *design thinking*, pesquisa com usuários, elicitação de requisitos, escrita técnica, comunicação de risco e trabalho com equipe clínica, com avaliação por rubricas de autoavaliação e estudos de caso. **Excluída do MVP.**
- **Trilha 8 — *AI/ML for Medical Systems* (`status: "backlog"`):** Foca exclusivamente na **validação de sistemas de ML** em saúde (métricas para dados clínicos desbalanceados, *data leakage*, calibração, viés/equidade, *dataset shift*, validação clínica e expectativas regulatórias para SaMD baseado em ML). Como o aprendiz já estudou *deep learning*, todos os nós suportam *test-out*. **Excluída do MVP.**
- **Vínculo Trilha 6 ↔ Trilha 7:** Quando a **Trilha 6** for detalhada em fases futuras, os tópicos de usabilidade (**IEC 62366-1**) e qualidade/testabilidade de requisitos serão trazidos diretamente para a Trilha 6 e **referenciados cruzadamente** (*cross-linked*) com os nós da Trilha 7.

---

## 5. Não-Objetivos (*Non-Goals*)
- Correção automática de texto livre ou maestria decidida por LLM.
- Recursos sociais, rankings, gamificação competitiva ou multi-tenancy em nuvem.
- Reprodução de texto protegido por direitos autorais de normas técnicas (IEC/ISO).
- Aplicativo mobile nativo (a UI web responsiva deve funcionar bem em desktop e tablet).
