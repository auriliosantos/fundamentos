# Checklist de Revisão de Conteúdo (`content-review-checklist.md`)

Toda lição e conjunto de exercícios deve passar por este checklist antes de ser mesclado (*merged*) no repositório:

## 1. Fontes e Proveniência
- [ ] O *frontmatter* possui `sources:` apontando para um `id` válido em `docs/knowledge-graph.json` e para as referências bibliográficas abertas (OpenStax, BNCC, UNIVESP, etc.).
- [ ] **Cada seção em prosa da lição** cita a seção/capítulo específico da fonte (ex.: `OpenStax Precalculus 2e §1.1` ou `BNCC EF06MA07`).
- [ ] Nenhum texto protegido por direitos autorais (normas IEC/ISO, livros fechados) foi reproduzido.
- [ ] Qualquer item ainda não verificado está marcado com `> ⚠ unverified`.

## 2. Ciclo Pedagógico e Idioma
- [ ] Duração estimada da lição entre **15 e 25 minutos**.
- [ ] Segue o ciclo completo: *Intuição → Visual Interativo → Definição Formal → Exemplo Resolvido → Prática Auto-Corrigida → Audit the AI → Recap*.
- [ ] Texto em **pt-BR**, com termos técnicos em inglês entre parênteses no primeiro uso e adicionados ao glossário bilíngue.

## 3. Corretude e Exercícios Determinísticos
- [ ] Exercícios parametrizados geram instâncias distintas sem repetição trivial; dicas por passo (*step-level hints*) estão presentes.
- [ ] Restrições de **forma** (`simplified`, `lowest-terms`, `factored`, `expanded`, `scientific-notation`, etc.) estão declaradas quando aplicável — não apenas equivalência numérica/algébrica.
- [ ] O item **"Audit the AI"** na Trilha 0 segue o formato **"escolher o passo com erro + tipo de erro"** sobre uma solução passo a passo gerada por IA (correção 100% determinística).
- [ ] O job de CI **content-validation** passa ao verificar todas as soluções de referência contra o `@fundamentos/math-engine`.

## 4. Acessibilidade e UI
- [ ] Visual interativo operável via teclado e utilizável em tela de tablet, com contraste compatível com **WCAG AA** em modo claro e escuro.
