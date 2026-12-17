# Contribuindo para o Fundamentos

## Commits Convencionais
Use [Conventional Commits](https://www.conventionalcommits.org/):
- `feat:` nova funcionalidade
- `fix:` correção de bug
- `docs:` documentação e mapas curriculares
- `content:` novas lições ou exercícios
- `test:` testes automatizados
- `chore:` manutenção e CI

## Adicionando Lições ou Exercícios
1. Siga obrigatoriamente o [Checklist de Revisão de Conteúdo](docs/content-review-checklist.md).
2. Todo arquivo MDX deve conter `sources:` no *frontmatter* e citar a seção da fonte em cada seção de prosa.
3. Rode `pnpm test` e `pnpm validate:content` antes de abrir o PR.
