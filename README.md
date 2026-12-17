# Fundamentos

Plataforma web interativa, auto-hospedada (*self-hosted*) e versionada em Git para aprender desde aritmética e pré-cálculo até engenharia de sistemas embarcados e validação de sistemas médicos (IEC 62304, ISO 14971, IEC 60601-1, ANVISA RDC 657/2022 & RDC 751/2022).

## Princípios
- **Mapa de Conhecimento (DAG):** Progressão baseada em maestria (`≥ 80%` em `≥ 8` itens randomizados ao longo de `≥ 2` sessões), com suporte a *test-out* e diagnóstico adaptativo.
- **Audit the AI:** Cada módulo termina com um exercício realista de auditoria de saídas geradas por IA.
- **Correção Determinística:** Um único motor matemático em TypeScript (`@fundamentos/math-engine` sobre `@cortex-js/compute-engine`) valida respostas no navegador e no CI — nunca um LLM.
- **Privacidade & Segurança:** Sem contas, sem telemetria, SQLite local, exportação/importação JSON e binding padrão em `127.0.0.1` (`FUNDAMENTOS_HOST` configurável).

## Documentação
- [Mapa Curricular](docs/curriculum-map.md)
- [Grafo de Conhecimento](docs/knowledge-graph.json)
- [Escopo](docs/scope.md)
- [Stack Técnica](docs/tech-stack.md)
- [Checklist de Revisão de Conteúdo](docs/content-review-checklist.md)

## Desenvolvimento Local
```bash
pnpm install
pnpm test
pnpm validate:content
pnpm dev
```
Por padrão, o servidor escuta em `http://127.0.0.1:3000`. Para expor na LAN, defina `FUNDAMENTOS_HOST=0.0.0.0`.
